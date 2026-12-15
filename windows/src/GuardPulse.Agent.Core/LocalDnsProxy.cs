namespace GuardPulse.Agent.Core;

using System.Buffers.Binary;
using System.Collections.Concurrent;
using System.Net;
using System.Net.Sockets;
using System.Text;
using Microsoft.Extensions.Logging;

/// <summary>
/// Lightweight asynchronous UDP and TCP DNS forwarder bound to <see cref="IPAddress.Loopback"/>.
/// Enforces domain blocklists (exact and suffix matches) with a 1-second TTL so unblocking takes
/// effect immediately, optionally rewrites SafeSearch domains, and maintains a circular log of
/// recent DNS queries.
/// </summary>
public sealed class LocalDnsProxy : IDisposable
{
    private const int DnsHeaderSize = 12;
    private const ushort TypeA = 1;
    private const ushort TypeCname = 5;
    private const ushort TypeAaaa = 28;
    private const ushort ClassIn = 1;
    private const uint BlockedTtlSeconds = 1;
    private const int MaxQueryLogEntries = 500;
    private const int UpstreamTimeoutMs = 3000;

    private static readonly IReadOnlyDictionary<string, string> SafeSearchRewrites =
        new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            ["google.com"] = "forcesafesearch.google.com",
            ["www.google.com"] = "forcesafesearch.google.com",
            ["bing.com"] = "strict.bing.com",
            ["www.bing.com"] = "strict.bing.com",
            ["youtube.com"] = "restrict.youtube.com",
            ["www.youtube.com"] = "restrict.youtube.com",
        };

    private readonly int _requestedPort;
    private readonly int _upstreamPort;
    private readonly ILogger? _logger;
    private readonly object _lifecycleGate = new();
    private readonly object _rulesGate = new();
    private readonly object _logGate = new();
    private readonly Queue<(string Domain, bool Blocked, long TimestampMs)> _queryLog = new();

    private HashSet<string> _blockedDomains = new(StringComparer.OrdinalIgnoreCase);
    private HashSet<string> _exactBlockedDomains = new(StringComparer.OrdinalIgnoreCase);
    private bool _safeSearchEnabled;
    private string _upstreamDns;

    private UdpClient? _udpListener;
    private TcpListener? _tcpListener;
    private CancellationTokenSource? _cts;
    private Task? _udpLoopTask;
    private Task? _tcpLoopTask;
    private volatile bool _isRunning;
    private bool _disposed;

    /// <summary>
    /// Initializes a new <see cref="LocalDnsProxy"/> instance.
    /// </summary>
    /// <param name="port">Local loopback port to bind (defaults to 53; pass 0 for an ephemeral port in tests).</param>
    /// <param name="upstreamDns">Upstream DNS resolver IP address (defaults to <c>1.1.1.1</c>).</param>
    /// <param name="upstreamPort">Upstream DNS resolver port (defaults to 53).</param>
    /// <param name="logger">Optional diagnostic logger.</param>
    public LocalDnsProxy(int port = 53, string upstreamDns = "1.1.1.1", int upstreamPort = 53, ILogger? logger = null)
    {
        if (port < 0 || port > 65535)
        {
            throw new ArgumentOutOfRangeException(nameof(port), "Port must be between 0 and 65535.");
        }

        if (upstreamPort <= 0 || upstreamPort > 65535)
        {
            throw new ArgumentOutOfRangeException(nameof(upstreamPort), "Upstream port must be between 1 and 65535.");
        }

        _requestedPort = port;
        _upstreamDns = string.IsNullOrWhiteSpace(upstreamDns) ? "1.1.1.1" : upstreamDns.Trim();
        _upstreamPort = upstreamPort;
        _logger = logger;
    }

    /// <summary>Gets whether the proxy is currently bound and serving DNS requests.</summary>
    public bool IsRunning => _isRunning;

    /// <summary>Gets the actual bound loopback port once started (or the configured port before start).</summary>
    public int BoundPort { get; private set; }

    /// <summary>Gets or sets the upstream DNS resolver IP address used for non-blocked queries.</summary>
    public string UpstreamDns
    {
        get
        {
            lock (_rulesGate)
            {
                return _upstreamDns;
            }
        }
        set
        {
            if (string.IsNullOrWhiteSpace(value))
            {
                throw new ArgumentException("Upstream DNS address must not be empty.", nameof(value));
            }

            lock (_rulesGate)
            {
                _upstreamDns = value.Trim();
            }
        }
    }

    /// <summary>
    /// Attempts to bind UDP and TCP sockets on <see cref="IPAddress.Loopback"/> and start serving DNS queries.
    /// Returns <see langword="false"/> without throwing if the port is already in use or access is denied.
    /// </summary>
    public bool TryStart()
    {
        lock (_lifecycleGate)
        {
            ObjectDisposedException.ThrowIf(_disposed, this);
            if (_isRunning)
            {
                return true;
            }

            UdpClient? udp = null;
            TcpListener? tcp = null;
            try
            {
                udp = new UdpClient(new IPEndPoint(IPAddress.Loopback, _requestedPort));
                var actualPort = ((IPEndPoint)udp.Client.LocalEndPoint!).Port;

                tcp = new TcpListener(IPAddress.Loopback, actualPort);
                tcp.Start();

                var cts = new CancellationTokenSource();
                _udpListener = udp;
                _tcpListener = tcp;
                _cts = cts;
                BoundPort = actualPort;
                _isRunning = true;

                _udpLoopTask = Task.Run(() => RunUdpLoopAsync(udp, cts.Token), cts.Token);
                _tcpLoopTask = Task.Run(() => RunTcpLoopAsync(tcp, cts.Token), cts.Token);
                return true;
            }
            catch (SocketException ex)
            {
                _logger?.LogWarning(ex, "LocalDnsProxy could not bind loopback port {Port}.", _requestedPort);
                CleanupSockets(udp, tcp);
                _isRunning = false;
                return false;
            }
            catch (Exception ex)
            {
                _logger?.LogWarning(ex, "LocalDnsProxy failed to start on port {Port}.", _requestedPort);
                CleanupSockets(udp, tcp);
                _isRunning = false;
                return false;
            }
        }
    }

    /// <summary>
    /// Atomically replaces the active domain blocklists and SafeSearch enforcement flag.
    /// </summary>
    /// <param name="blockedDomains">Domains blocked by exact or parent-suffix match.</param>
    /// <param name="exactBlockedDomains">Domains blocked by exact host match only.</param>
    /// <param name="safeSearchEnabled">Whether Google, Bing, and YouTube SafeSearch rewriting is active.</param>
    public void UpdateRules(
        IEnumerable<string> blockedDomains,
        IEnumerable<string> exactBlockedDomains,
        bool safeSearchEnabled)
    {
        ArgumentNullException.ThrowIfNull(blockedDomains);
        ArgumentNullException.ThrowIfNull(exactBlockedDomains);

        var nextBlocked = NormalizeDomainSet(blockedDomains);
        var nextExact = NormalizeDomainSet(exactBlockedDomains);

        lock (_rulesGate)
        {
            _blockedDomains = nextBlocked;
            _exactBlockedDomains = nextExact;
            _safeSearchEnabled = safeSearchEnabled;
        }
    }

    /// <summary>
    /// Returns up to <paramref name="max"/> recent DNS queries recorded by the proxy, ordered oldest to newest.
    /// </summary>
    public IReadOnlyList<(string Domain, bool Blocked, long TimestampMs)> GetRecentQueries(int max = 50)
    {
        if (max <= 0)
        {
            return Array.Empty<(string, bool, long)>();
        }

        lock (_logGate)
        {
            var count = _queryLog.Count;
            if (count == 0)
            {
                return Array.Empty<(string, bool, long)>();
            }

            var take = Math.Min(max, count);
            return _queryLog.Skip(count - take).ToArray();
        }
    }

    /// <summary>Stops the DNS proxy and releases bound UDP and TCP sockets.</summary>
    public void Dispose()
    {
        lock (_lifecycleGate)
        {
            if (_disposed)
            {
                return;
            }

            _disposed = true;
            _isRunning = false;

            try
            {
                _cts?.Cancel();
            }
            catch
            {
                // Best-effort cancellation.
            }

            CleanupSockets(_udpListener, _tcpListener);
            _udpListener = null;
            _tcpListener = null;

            _cts?.Dispose();
            _cts = null;
        }
    }

    private async Task RunUdpLoopAsync(UdpClient udp, CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            try
            {
                var result = await udp.ReceiveAsync(ct).ConfigureAwait(false);
                _ = Task.Run(async () =>
                {
                    try
                    {
                        var response = await HandleDnsPacketAsync(result.Buffer, useTcpUpstream: false, ct)
                            .ConfigureAwait(false);
                        if (response is { Length: > 0 })
                        {
                            await udp.SendAsync(response, result.RemoteEndPoint, ct).ConfigureAwait(false);
                        }
                    }
                    catch (OperationCanceledException)
                    {
                    }
                    catch (Exception ex)
                    {
                        _logger?.LogDebug(ex, "LocalDnsProxy UDP request handling failed.");
                    }
                }, ct);
            }
            catch (OperationCanceledException)
            {
                break;
            }
            catch (ObjectDisposedException)
            {
                break;
            }
            catch (SocketException) when (ct.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger?.LogDebug(ex, "LocalDnsProxy UDP receive loop error.");
            }
        }
    }

    private async Task RunTcpLoopAsync(TcpListener tcp, CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            try
            {
                var client = await tcp.AcceptTcpClientAsync(ct).ConfigureAwait(false);
                _ = Task.Run(() => HandleTcpClientAsync(client, ct), ct);
            }
            catch (OperationCanceledException)
            {
                break;
            }
            catch (ObjectDisposedException)
            {
                break;
            }
            catch (SocketException) when (ct.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger?.LogDebug(ex, "LocalDnsProxy TCP accept loop error.");
            }
        }
    }

    private async Task HandleTcpClientAsync(TcpClient client, CancellationToken ct)
    {
        using (client)
        {
            try
            {
                using var stream = client.GetStream();
                var lenBuf = new byte[2];
                while (!ct.IsCancellationRequested)
                {
                    if (!await ReadExactAsync(stream, lenBuf, 2, ct).ConfigureAwait(false))
                    {
                        break;
                    }

                    var messageLength = BinaryPrimitives.ReadUInt16BigEndian(lenBuf);
                    if (messageLength == 0)
                    {
                        break;
                    }

                    var request = new byte[messageLength];
                    if (!await ReadExactAsync(stream, request, messageLength, ct).ConfigureAwait(false))
                    {
                        break;
                    }

                    var response = await HandleDnsPacketAsync(request, useTcpUpstream: true, ct)
                        .ConfigureAwait(false);
                    if (response is { Length: > 0 })
                    {
                        var respLenBuf = new byte[2];
                        BinaryPrimitives.WriteUInt16BigEndian(respLenBuf, (ushort)response.Length);
                        await stream.WriteAsync(respLenBuf, ct).ConfigureAwait(false);
                        await stream.WriteAsync(response, ct).ConfigureAwait(false);
                        await stream.FlushAsync(ct).ConfigureAwait(false);
                    }
                }
            }
            catch (OperationCanceledException)
            {
            }
            catch (Exception ex)
            {
                _logger?.LogDebug(ex, "LocalDnsProxy TCP client error.");
            }
        }
    }

    internal async Task<byte[]?> HandleDnsPacketAsync(byte[] packet, bool useTcpUpstream, CancellationToken ct)
    {
        if (!TryParseQuestion(packet, out var qname, out var qtype, out var qclass, out var questionEndOffset))
        {
            return BuildServFailResponse(packet);
        }

        var normalizedDomain = NormalizeDomain(qname);

        HashSet<string> blocked;
        HashSet<string> exactBlocked;
        bool safeSearch;
        string upstream;
        lock (_rulesGate)
        {
            blocked = _blockedDomains;
            exactBlocked = _exactBlockedDomains;
            safeSearch = _safeSearchEnabled;
            upstream = _upstreamDns;
        }

        var isBlocked = IsDomainBlocked(normalizedDomain, blocked, exactBlocked);
        RecordQuery(normalizedDomain, isBlocked);

        if (isBlocked)
        {
            return BuildBlockedResponse(packet, questionEndOffset, qtype);
        }

        if (safeSearch && SafeSearchRewrites.TryGetValue(normalizedDomain, out var safeTarget))
        {
            return await ForwardSafeSearchAsync(
                packet,
                qname,
                qtype,
                qclass,
                questionEndOffset,
                safeTarget,
                upstream,
                useTcpUpstream,
                ct).ConfigureAwait(false);
        }

        var upstreamResponse = await ForwardToUpstreamAsync(packet, upstream, useTcpUpstream, ct)
            .ConfigureAwait(false);
        return upstreamResponse ?? BuildServFailResponse(packet);
    }

    private async Task<byte[]> ForwardSafeSearchAsync(
        byte[] originalPacket,
        string originalQname,
        ushort qtype,
        ushort qclass,
        int questionEndOffset,
        string safeTarget,
        string upstream,
        bool useTcpUpstream,
        CancellationToken ct)
    {
        if (qtype == TypeCname)
        {
            return BuildCnameOnlyResponse(originalPacket, questionEndOffset, safeTarget, Array.Empty<byte>(), 0);
        }

        var rewrittenPacket = BuildRewrittenQuery(originalPacket, safeTarget, qtype, qclass);
        var upstreamResponse = await ForwardToUpstreamAsync(rewrittenPacket, upstream, useTcpUpstream, ct)
            .ConfigureAwait(false);

        if (upstreamResponse is null || upstreamResponse.Length < DnsHeaderSize)
        {
            return BuildCnameOnlyResponse(originalPacket, questionEndOffset, safeTarget, Array.Empty<byte>(), 0);
        }

        if (!TryParseQuestion(upstreamResponse, out _, out _, out _, out var upQuestionEnd))
        {
            return BuildCnameOnlyResponse(originalPacket, questionEndOffset, safeTarget, Array.Empty<byte>(), 0);
        }

        var upAnswerCount = BinaryPrimitives.ReadUInt16BigEndian(upstreamResponse.AsSpan(6, 2));
        if (upAnswerCount == 0)
        {
            return BuildCnameOnlyResponse(originalPacket, questionEndOffset, safeTarget, Array.Empty<byte>(), 0);
        }

        // Prepend a CNAME (originalQname -> safeTarget) and copy upstream answer bytes when uncompressed/self-contained,
        // or return the CNAME record cleanly when upstream used name compression pointers into its own packet.
        var rcode = (byte)(upstreamResponse[3] & 0x0F);
        if (rcode != 0)
        {
            return BuildCnameOnlyResponse(originalPacket, questionEndOffset, safeTarget, Array.Empty<byte>(), 0);
        }

        var answerBytes = upstreamResponse.AsSpan(upQuestionEnd).ToArray();
        return BuildCnameOnlyResponse(
            originalPacket,
            questionEndOffset,
            safeTarget,
            ContainsCompressionPointer(upstreamResponse, upQuestionEnd) ? Array.Empty<byte>() : answerBytes,
            ContainsCompressionPointer(upstreamResponse, upQuestionEnd) ? (ushort)0 : upAnswerCount);
    }

    private async Task<byte[]?> ForwardToUpstreamAsync(
        byte[] packet,
        string upstream,
        bool useTcp,
        CancellationToken ct)
    {
        if (!IPAddress.TryParse(upstream, out var upstreamIp))
        {
            return null;
        }

        using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
        timeoutCts.CancelAfter(UpstreamTimeoutMs);

        try
        {
            if (useTcp)
            {
                using var tcp = new TcpClient(upstreamIp.AddressFamily);
                await tcp.ConnectAsync(upstreamIp, _upstreamPort, timeoutCts.Token).ConfigureAwait(false);
                using var stream = tcp.GetStream();

                var lenBuf = new byte[2];
                BinaryPrimitives.WriteUInt16BigEndian(lenBuf, (ushort)packet.Length);
                await stream.WriteAsync(lenBuf, timeoutCts.Token).ConfigureAwait(false);
                await stream.WriteAsync(packet, timeoutCts.Token).ConfigureAwait(false);
                await stream.FlushAsync(timeoutCts.Token).ConfigureAwait(false);

                if (!await ReadExactAsync(stream, lenBuf, 2, timeoutCts.Token).ConfigureAwait(false))
                {
                    return null;
                }

                var respLen = BinaryPrimitives.ReadUInt16BigEndian(lenBuf);
                if (respLen == 0)
                {
                    return null;
                }

                var respBuf = new byte[respLen];
                return await ReadExactAsync(stream, respBuf, respLen, timeoutCts.Token).ConfigureAwait(false)
                    ? respBuf
                    : null;
            }

            using var udp = new UdpClient(upstreamIp.AddressFamily);
            var endpoint = new IPEndPoint(upstreamIp, _upstreamPort);
            await udp.SendAsync(packet, endpoint, timeoutCts.Token).ConfigureAwait(false);
            var result = await udp.ReceiveAsync(timeoutCts.Token).ConfigureAwait(false);
            return result.Buffer;
        }
        catch (OperationCanceledException)
        {
            return null;
        }
        catch (Exception ex)
        {
            _logger?.LogDebug(ex, "LocalDnsProxy upstream forward to {Upstream}:{Port} failed.", upstream, _upstreamPort);
            return null;
        }
    }

    internal static bool IsDomainBlocked(
        string normalizedDomain,
        IReadOnlySet<string> blockedDomains,
        IReadOnlySet<string> exactBlockedDomains)
    {
        if (string.IsNullOrEmpty(normalizedDomain))
        {
            return false;
        }

        if (exactBlockedDomains.Contains(normalizedDomain) || blockedDomains.Contains(normalizedDomain))
        {
            return true;
        }

        var dotIndex = normalizedDomain.IndexOf('.');
        while (dotIndex >= 0 && dotIndex + 1 < normalizedDomain.Length)
        {
            var parent = normalizedDomain[(dotIndex + 1)..];
            if (blockedDomains.Contains(parent))
            {
                return true;
            }

            dotIndex = normalizedDomain.IndexOf('.', dotIndex + 1);
        }

        return false;
    }

    internal static bool TryParseQuestion(
        ReadOnlySpan<byte> packet,
        out string qname,
        out ushort qtype,
        out ushort qclass,
        out int questionEndOffset)
    {
        qname = string.Empty;
        qtype = 0;
        qclass = 0;
        questionEndOffset = 0;

        if (packet.Length < DnsHeaderSize + 5)
        {
            return false;
        }

        var qdCount = BinaryPrimitives.ReadUInt16BigEndian(packet.Slice(4, 2));
        if (qdCount == 0)
        {
            return false;
        }

        var offset = DnsHeaderSize;
        var sb = new StringBuilder();
        while (offset < packet.Length)
        {
            var len = packet[offset++];
            if (len == 0)
            {
                break;
            }

            if ((len & 0xC0) != 0 || offset + len > packet.Length)
            {
                return false;
            }

            if (sb.Length > 0)
            {
                sb.Append('.');
            }

            sb.Append(Encoding.ASCII.GetString(packet.Slice(offset, len)));
            offset += len;
        }

        if (offset + 4 > packet.Length)
        {
            return false;
        }

        qtype = BinaryPrimitives.ReadUInt16BigEndian(packet.Slice(offset, 2));
        qclass = BinaryPrimitives.ReadUInt16BigEndian(packet.Slice(offset + 2, 2));
        questionEndOffset = offset + 4;
        qname = sb.ToString();
        return true;
    }

    internal static byte[] BuildBlockedResponse(ReadOnlySpan<byte> request, int questionEndOffset, ushort qtype)
    {
        if (qtype == TypeA)
        {
            var response = new byte[questionEndOffset + 16];
            request[..questionEndOffset].CopyTo(response);
            WriteResponseHeader(response, rcode: 0, answerCount: 1);

            var pos = questionEndOffset;
            BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos, 2), 0xC00C); // Pointer to QNAME at offset 12
            BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos + 2, 2), TypeA);
            BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos + 4, 2), ClassIn);
            BinaryPrimitives.WriteUInt32BigEndian(response.AsSpan(pos + 6, 4), BlockedTtlSeconds);
            BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos + 10, 2), 4);
            // 4 zero bytes = 0.0.0.0
            return response;
        }

        if (qtype == TypeAaaa)
        {
            var response = new byte[questionEndOffset + 28];
            request[..questionEndOffset].CopyTo(response);
            WriteResponseHeader(response, rcode: 0, answerCount: 1);

            var pos = questionEndOffset;
            BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos, 2), 0xC00C);
            BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos + 2, 2), TypeAaaa);
            BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos + 4, 2), ClassIn);
            BinaryPrimitives.WriteUInt32BigEndian(response.AsSpan(pos + 6, 4), BlockedTtlSeconds);
            BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos + 10, 2), 16);
            // 16 zero bytes = ::
            return response;
        }

        var nxResponse = new byte[questionEndOffset];
        request[..questionEndOffset].CopyTo(nxResponse);
        WriteResponseHeader(nxResponse, rcode: 3, answerCount: 0);
        return nxResponse;
    }

    private static byte[] BuildCnameOnlyResponse(
        ReadOnlySpan<byte> originalPacket,
        int questionEndOffset,
        string targetDomain,
        byte[] extraAnswerSection,
        ushort extraAnswerCount)
    {
        var encodedTarget = EncodeDomainName(targetDomain);
        var cnameRrLength = 2 + 2 + 2 + 4 + 2 + encodedTarget.Length;
        var response = new byte[questionEndOffset + cnameRrLength + extraAnswerSection.Length];

        originalPacket[..questionEndOffset].CopyTo(response);
        WriteResponseHeader(response, rcode: 0, answerCount: (ushort)(1 + extraAnswerCount));

        var pos = questionEndOffset;
        BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos, 2), 0xC00C);
        BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos + 2, 2), TypeCname);
        BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos + 4, 2), ClassIn);
        BinaryPrimitives.WriteUInt32BigEndian(response.AsSpan(pos + 6, 4), BlockedTtlSeconds);
        BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(pos + 10, 2), (ushort)encodedTarget.Length);
        encodedTarget.CopyTo(response.AsSpan(pos + 12));

        if (extraAnswerSection.Length > 0)
        {
            extraAnswerSection.CopyTo(response.AsSpan(pos + cnameRrLength));
        }

        return response;
    }

    private static byte[] BuildRewrittenQuery(
        ReadOnlySpan<byte> originalPacket,
        string newQname,
        ushort qtype,
        ushort qclass)
    {
        var encodedName = EncodeDomainName(newQname);
        var rewritten = new byte[DnsHeaderSize + encodedName.Length + 4];
        originalPacket[..DnsHeaderSize].CopyTo(rewritten);
        BinaryPrimitives.WriteUInt16BigEndian(rewritten.AsSpan(4, 2), 1); // QDCOUNT = 1
        BinaryPrimitives.WriteUInt16BigEndian(rewritten.AsSpan(6, 2), 0);
        BinaryPrimitives.WriteUInt16BigEndian(rewritten.AsSpan(8, 2), 0);
        BinaryPrimitives.WriteUInt16BigEndian(rewritten.AsSpan(10, 2), 0);

        encodedName.CopyTo(rewritten.AsSpan(DnsHeaderSize));
        var tail = DnsHeaderSize + encodedName.Length;
        BinaryPrimitives.WriteUInt16BigEndian(rewritten.AsSpan(tail, 2), qtype);
        BinaryPrimitives.WriteUInt16BigEndian(rewritten.AsSpan(tail + 2, 2), qclass);
        return rewritten;
    }

    private static byte[] BuildServFailResponse(ReadOnlySpan<byte> packet)
    {
        if (packet.Length < DnsHeaderSize)
        {
            return Array.Empty<byte>();
        }

        var response = packet.ToArray();
        WriteResponseHeader(response, rcode: 2, answerCount: 0);
        return response;
    }

    private static void WriteResponseHeader(byte[] response, byte rcode, ushort answerCount)
    {
        // Set QR=1, preserve RD (bit 0 of byte 2), clear Z, set RA=1, set RCODE.
        response[2] = (byte)(0x80 | (response[2] & 0x01));
        response[3] = (byte)(0x80 | (rcode & 0x0F));
        BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(4, 2), 1);
        BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(6, 2), answerCount);
        BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(8, 2), 0);
        BinaryPrimitives.WriteUInt16BigEndian(response.AsSpan(10, 2), 0);
    }

    private static byte[] EncodeDomainName(string domain)
    {
        var labels = domain.Trim('.').Split('.', StringSplitOptions.RemoveEmptyEntries);
        var total = 1;
        foreach (var label in labels)
        {
            total += 1 + Encoding.ASCII.GetByteCount(label);
        }

        var buf = new byte[total];
        var offset = 0;
        foreach (var label in labels)
        {
            var bytes = Encoding.ASCII.GetBytes(label);
            buf[offset++] = (byte)bytes.Length;
            bytes.CopyTo(buf, offset);
            offset += bytes.Length;
        }

        buf[offset] = 0;
        return buf;
    }

    private static bool ContainsCompressionPointer(ReadOnlySpan<byte> packet, int startOffset)
    {
        for (var i = startOffset; i < packet.Length; i++)
        {
            if ((packet[i] & 0xC0) == 0xC0)
            {
                return true;
            }
        }

        return false;
    }

    private static async Task<bool> ReadExactAsync(NetworkStream stream, byte[] buffer, int count, CancellationToken ct)
    {
        var readTotal = 0;
        while (readTotal < count)
        {
            var read = await stream.ReadAsync(buffer.AsMemory(readTotal, count - readTotal), ct).ConfigureAwait(false);
            if (read == 0)
            {
                return false;
            }

            readTotal += read;
        }

        return true;
    }

    private void RecordQuery(string domain, bool blocked)
    {
        var nowMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        lock (_logGate)
        {
            if (_queryLog.Count >= MaxQueryLogEntries)
            {
                _queryLog.Dequeue();
            }

            _queryLog.Enqueue((domain, blocked, nowMs));
        }
    }

    private static HashSet<string> NormalizeDomainSet(IEnumerable<string> domains)
    {
        var set = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var raw in domains)
        {
            var normalized = NormalizeDomain(raw);
            if (!string.IsNullOrEmpty(normalized))
            {
                set.Add(normalized);
            }
        }

        return set;
    }

    private static string NormalizeDomain(string? domain) =>
        string.IsNullOrWhiteSpace(domain)
            ? string.Empty
            : domain.Trim().TrimEnd('.').ToLowerInvariant();

    private static void CleanupSockets(UdpClient? udp, TcpListener? tcp)
    {
        try
        {
            udp?.Dispose();
        }
        catch
        {
        }

        try
        {
            tcp?.Stop();
        }
        catch
        {
        }
    }
}
