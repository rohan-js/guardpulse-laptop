namespace GuardPulse.Agent.Core.Tests;

using System.Buffers.Binary;
using System.Net;
using System.Net.Sockets;
using System.Text;
using GuardPulse.Agent.Core;
using Xunit;

public sealed class LocalDnsProxyTests
{
    [Fact]
    public void TryStart_ReturnsFalse_WhenPortIsAlreadyInUse()
    {
        using var blocker = new UdpClient(new IPEndPoint(IPAddress.Loopback, 0));
        var occupiedPort = ((IPEndPoint)blocker.Client.LocalEndPoint!).Port;

        using var proxy = new LocalDnsProxy(port: occupiedPort);
        var started = proxy.TryStart();

        Assert.False(started);
        Assert.False(proxy.IsRunning);
    }

    [Fact]
    public async Task BlockedDomain_Udp_ReturnsZeroIpWithOneSecondTtl_ForA_Aaaa_AndNxDomainForOtherTypes()
    {
        using var proxy = new LocalDnsProxy(port: 0);
        Assert.True(proxy.TryStart());
        Assert.True(proxy.IsRunning);

        proxy.UpdateRules(
            blockedDomains: new[] { "ads.example.com" },
            exactBlockedDomains: new[] { "exact.example.org" },
            safeSearchEnabled: false);

        // Suffix match for A -> 0.0.0.0, TTL = 1
        var aQuery = BuildDnsQuery(0x1234, "sub.ads.example.com", qtype: 1);
        var aResp = await SendUdpAsync(proxy.BoundPort, aQuery);
        AssertBlockedAResponse(aResp, expectedId: 0x1234, expectedIp: new byte[] { 0, 0, 0, 0 }, expectedTtl: 1);

        // Exact match for AAAA -> ::, TTL = 1
        var aaaaQuery = BuildDnsQuery(0x2345, "exact.example.org", qtype: 28);
        var aaaaResp = await SendUdpAsync(proxy.BoundPort, aaaaQuery);
        AssertBlockedAaaaResponse(aaaaResp, expectedId: 0x2345, expectedTtl: 1);

        // Other QTYPE (MX = 15) -> NXDOMAIN (RCODE = 3)
        var mxQuery = BuildDnsQuery(0x3456, "ads.example.com", qtype: 15);
        var mxResp = await SendUdpAsync(proxy.BoundPort, mxQuery);
        Assert.Equal(0x3456, BinaryPrimitives.ReadUInt16BigEndian(mxResp.AsSpan(0, 2)));
        Assert.Equal(3, mxResp[3] & 0x0F); // NXDOMAIN
        Assert.Equal(0, BinaryPrimitives.ReadUInt16BigEndian(mxResp.AsSpan(6, 2)));
    }

    [Fact]
    public async Task ExactBlockedDomain_DoesNotBlockSubdomain_AndForwardsToUpstream()
    {
        string? observedUpstreamQname = null;
        using var upstream = StartMockUdpUpstream((qname, req) =>
        {
            observedUpstreamQname = qname;
            return BuildMockAResponse(req, new byte[] { 93, 184, 216, 34 }, ttl: 60);
        }, out var upstreamPort);

        using var proxy = new LocalDnsProxy(port: 0, upstreamDns: "127.0.0.1", upstreamPort: upstreamPort);
        Assert.True(proxy.TryStart());

        proxy.UpdateRules(
            blockedDomains: Array.Empty<string>(),
            exactBlockedDomains: new[] { "example.org" },
            safeSearchEnabled: false);

        var subQuery = BuildDnsQuery(0x4567, "www.example.org", qtype: 1);
        var resp = await SendUdpAsync(proxy.BoundPort, subQuery);

        Assert.Equal("www.example.org", observedUpstreamQname);
        Assert.Equal(1, BinaryPrimitives.ReadUInt16BigEndian(resp.AsSpan(6, 2)));
        Assert.Equal(new byte[] { 93, 184, 216, 34 }, resp[^4..]);
    }

    [Fact]
    public async Task TcpQuery_BlockedDomain_RespondsWithBlockedARecord()
    {
        using var proxy = new LocalDnsProxy(port: 0);
        Assert.True(proxy.TryStart());

        proxy.UpdateRules(new[] { "tiktok.com" }, Array.Empty<string>(), safeSearchEnabled: false);

        var query = BuildDnsQuery(0x5678, "www.tiktok.com", qtype: 1);
        var resp = await SendTcpAsync(proxy.BoundPort, query);

        AssertBlockedAResponse(resp, expectedId: 0x5678, expectedIp: new byte[] { 0, 0, 0, 0 }, expectedTtl: 1);
    }

    [Fact]
    public async Task SafeSearchEnabled_RewritesGoogleBingYoutubeQueries_AndReturnsCname()
    {
        var observedUpstreamNames = new List<string>();
        using var upstream = StartMockUdpUpstream((qname, req) =>
        {
            observedUpstreamNames.Add(qname);
            return BuildMockAResponse(req, new byte[] { 216, 239, 38, 120 }, ttl: 60);
        }, out var upstreamPort);

        using var proxy = new LocalDnsProxy(port: 0, upstreamDns: "127.0.0.1", upstreamPort: upstreamPort);
        Assert.True(proxy.TryStart());

        proxy.UpdateRules(Array.Empty<string>(), Array.Empty<string>(), safeSearchEnabled: true);

        var googleResp = await SendUdpAsync(proxy.BoundPort, BuildDnsQuery(0x6001, "www.google.com", qtype: 1));
        var bingResp = await SendUdpAsync(proxy.BoundPort, BuildDnsQuery(0x6002, "bing.com", qtype: 1));
        var ytResp = await SendUdpAsync(proxy.BoundPort, BuildDnsQuery(0x6003, "www.youtube.com", qtype: 1));

        Assert.Contains("forcesafesearch.google.com", observedUpstreamNames);
        Assert.Contains("strict.bing.com", observedUpstreamNames);
        Assert.Contains("restrict.youtube.com", observedUpstreamNames);

        Assert.True(BinaryPrimitives.ReadUInt16BigEndian(googleResp.AsSpan(6, 2)) >= 1);
        Assert.True(BinaryPrimitives.ReadUInt16BigEndian(bingResp.AsSpan(6, 2)) >= 1);
        Assert.True(BinaryPrimitives.ReadUInt16BigEndian(ytResp.AsSpan(6, 2)) >= 1);
    }

    [Fact]
    public async Task GetRecentQueries_RecordsBlockedAndAllowedQueries()
    {
        using var upstream = StartMockUdpUpstream((_, req) =>
            BuildMockAResponse(req, new byte[] { 1, 2, 3, 4 }, ttl: 60), out var upstreamPort);

        using var proxy = new LocalDnsProxy(port: 0, upstreamDns: "127.0.0.1", upstreamPort: upstreamPort);
        Assert.True(proxy.TryStart());

        proxy.UpdateRules(new[] { "blocked.test" }, Array.Empty<string>(), safeSearchEnabled: false);

        await SendUdpAsync(proxy.BoundPort, BuildDnsQuery(0x7001, "blocked.test", qtype: 1));
        await SendUdpAsync(proxy.BoundPort, BuildDnsQuery(0x7002, "allowed.test", qtype: 1));

        var recent = proxy.GetRecentQueries(max: 10);
        Assert.Equal(2, recent.Count);
        Assert.Equal("blocked.test", recent[0].Domain);
        Assert.True(recent[0].Blocked);
        Assert.True(recent[0].TimestampMs > 0);

        Assert.Equal("allowed.test", recent[1].Domain);
        Assert.False(recent[1].Blocked);
    }

    private static byte[] BuildDnsQuery(ushort id, string domain, ushort qtype)
    {
        var labels = domain.Split('.');
        var nameLen = labels.Sum(l => 1 + l.Length) + 1;
        var packet = new byte[12 + nameLen + 4];
        BinaryPrimitives.WriteUInt16BigEndian(packet.AsSpan(0, 2), id);
        packet[2] = 0x01; // RD=1
        BinaryPrimitives.WriteUInt16BigEndian(packet.AsSpan(4, 2), 1); // QDCOUNT=1

        var pos = 12;
        foreach (var label in labels)
        {
            packet[pos++] = (byte)label.Length;
            Encoding.ASCII.GetBytes(label, packet.AsSpan(pos, label.Length));
            pos += label.Length;
        }

        packet[pos++] = 0;
        BinaryPrimitives.WriteUInt16BigEndian(packet.AsSpan(pos, 2), qtype);
        BinaryPrimitives.WriteUInt16BigEndian(packet.AsSpan(pos + 2, 2), 1); // IN
        return packet;
    }

    private static byte[] BuildMockAResponse(byte[] request, byte[] ipBytes, uint ttl)
    {
        var resp = new byte[request.Length + 16];
        request.CopyTo(resp, 0);
        resp[2] = 0x81;
        resp[3] = 0x80;
        BinaryPrimitives.WriteUInt16BigEndian(resp.AsSpan(6, 2), 1);

        var pos = request.Length;
        BinaryPrimitives.WriteUInt16BigEndian(resp.AsSpan(pos, 2), 0xC00C);
        BinaryPrimitives.WriteUInt16BigEndian(resp.AsSpan(pos + 2, 2), 1);
        BinaryPrimitives.WriteUInt16BigEndian(resp.AsSpan(pos + 4, 2), 1);
        BinaryPrimitives.WriteUInt32BigEndian(resp.AsSpan(pos + 6, 4), ttl);
        BinaryPrimitives.WriteUInt16BigEndian(resp.AsSpan(pos + 10, 2), 4);
        ipBytes.CopyTo(resp.AsSpan(pos + 12, 4));
        return resp;
    }

    private static void AssertBlockedAResponse(byte[] resp, ushort expectedId, byte[] expectedIp, uint expectedTtl)
    {
        Assert.Equal(expectedId, BinaryPrimitives.ReadUInt16BigEndian(resp.AsSpan(0, 2)));
        Assert.Equal(0, resp[3] & 0x0F);
        Assert.Equal(1, BinaryPrimitives.ReadUInt16BigEndian(resp.AsSpan(6, 2)));
        Assert.Equal(expectedTtl, BinaryPrimitives.ReadUInt32BigEndian(resp.AsSpan(resp.Length - 10, 4)));
        Assert.Equal(expectedIp, resp[^4..]);
    }

    private static void AssertBlockedAaaaResponse(byte[] resp, ushort expectedId, uint expectedTtl)
    {
        Assert.Equal(expectedId, BinaryPrimitives.ReadUInt16BigEndian(resp.AsSpan(0, 2)));
        Assert.Equal(0, resp[3] & 0x0F);
        Assert.Equal(1, BinaryPrimitives.ReadUInt16BigEndian(resp.AsSpan(6, 2)));
        Assert.Equal(expectedTtl, BinaryPrimitives.ReadUInt32BigEndian(resp.AsSpan(resp.Length - 22, 4)));
        Assert.All(resp[^16..], b => Assert.Equal(0, b));
    }

    private static async Task<byte[]> SendUdpAsync(int port, byte[] query)
    {
        using var client = new UdpClient();
        await client.SendAsync(query, new IPEndPoint(IPAddress.Loopback, port));
        using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(10));
        var result = await client.ReceiveAsync(cts.Token);
        return result.Buffer;
    }

    private static async Task<byte[]> SendTcpAsync(int port, byte[] query)
    {
        using var client = new TcpClient();
        await client.ConnectAsync(IPAddress.Loopback, port);
        using var stream = client.GetStream();

        var lenBuf = new byte[2];
        BinaryPrimitives.WriteUInt16BigEndian(lenBuf, (ushort)query.Length);
        await stream.WriteAsync(lenBuf);
        await stream.WriteAsync(query);
        await stream.FlushAsync();

        await stream.ReadExactlyAsync(lenBuf);
        var respLen = BinaryPrimitives.ReadUInt16BigEndian(lenBuf);
        var resp = new byte[respLen];
        await stream.ReadExactlyAsync(resp);
        return resp;
    }

    private static IDisposable StartMockUdpUpstream(Func<string, byte[], byte[]> handler, out int port)
    {
        var udp = new UdpClient(new IPEndPoint(IPAddress.Loopback, 0));
        port = ((IPEndPoint)udp.Client.LocalEndPoint!).Port;
        var cts = new CancellationTokenSource();

        _ = Task.Run(async () =>
        {
            while (!cts.IsCancellationRequested)
            {
                try
                {
                    var req = await udp.ReceiveAsync(cts.Token);
                    if (LocalDnsProxy.TryParseQuestion(req.Buffer, out var qname, out _, out _, out _))
                    {
                        var resp = handler(qname, req.Buffer);
                        await udp.SendAsync(resp, req.RemoteEndPoint, cts.Token);
                    }
                }
                catch
                {
                    break;
                }
            }
        }, cts.Token);

        return new CallbackDisposable(() =>
        {
            cts.Cancel();
            udp.Dispose();
            cts.Dispose();
        });
    }

    private sealed class CallbackDisposable(Action onDispose) : IDisposable
    {
        public void Dispose() => onDispose();
    }
}
