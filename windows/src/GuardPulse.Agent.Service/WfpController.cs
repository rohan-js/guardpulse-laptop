// Dynamic User-Mode Windows Filtering Platform (WFP) controller.
// Opens the engine with FWPM_SESSION_FLAG_DYNAMIC so every filter installed by this
// controller is automatically purged by the kernel the instant the handle closes or
// the process terminates — ZERO orphaned filters or broken internet.

namespace GuardPulse.Agent.Service;

using System.Buffers.Binary;
using System.Net;
using System.Net.Sockets;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using Microsoft.Extensions.Logging;

[SupportedOSPlatform("windows")]
internal sealed unsafe class WfpController : IDisposable
{
    private const uint RPC_C_AUTHN_WINNT = 10;
    private const uint FWPM_SESSION_FLAG_DYNAMIC = 0x00000001;

    private const uint FWP_ACTION_BLOCK = 0x00001001;
    private const uint FWP_ACTION_PERMIT = 0x00001002;
    private const uint FWP_MATCH_EQUAL = 0;
    private const uint FWP_DATA_TYPE_UINT8 = 1;
    private const uint FWP_DATA_TYPE_UINT16 = 2;
    private const uint FWP_DATA_TYPE_UINT32 = 3;
    private const uint FWP_DATA_TYPE_BYTE_BLOB = 12;      // FWP_BYTE_BLOB_TYPE (fwptypes.h)
    private const uint FWP_DATA_TYPE_V4_ADDR_MASK = 0x100; // FWP_V4_ADDR_MASK = FWP_SINGLE_DATA_TYPE_MAX + 1 (fwptypes.h)
    private const uint FWP_DATA_TYPE_V6_ADDR_MASK = 0x101; // FWP_V6_ADDR_MASK = FWP_SINGLE_DATA_TYPE_MAX + 2 (fwptypes.h)

    private const byte IPPROTO_TCP = 6;
    private const byte IPPROTO_UDP = 17;

    private static readonly Guid FWPM_LAYER_ALE_AUTH_CONNECT_V4 = new("c38d57d1-05a7-4c33-904f-7fbceee60e82");
    private static readonly Guid FWPM_LAYER_ALE_AUTH_CONNECT_V6 = new("4a72393b-319f-44bc-84c3-ba54dcb3b6b4");
    private static readonly Guid FWPM_CONDITION_IP_REMOTE_ADDRESS = new("b235ae9a-1d64-49b8-a44c-5ff3d9095045");
    private static readonly Guid FWPM_CONDITION_IP_REMOTE_PORT = new("c35a604d-d22b-4e1a-91b4-68f674ee674b");
    private static readonly Guid FWPM_CONDITION_IP_PROTOCOL = new("3971ef2b-623e-4f9a-8cb1-6e79b806b9a7");
    private static readonly Guid FWPM_CONDITION_ALE_APP_ID = new("d78e1e87-8644-4ea5-9437-d809ecefc971");

    // Well-known public DoH resolver IPv4 addresses (Cloudflare, Google, Quad9, AdGuard, OpenDNS).
    private static readonly string[] KnownDohResolverIpv4 =
    [
        "1.1.1.1", "1.0.0.1",
        "8.8.8.8", "8.8.4.4",
        "9.9.9.9", "149.112.112.112",
        "94.140.14.14", "94.140.15.15",
        "208.67.222.222", "208.67.220.220",
    ];

    // Well-known public DoH resolver IPv6 addresses (Cloudflare, Google, Quad9, AdGuard, OpenDNS).
    private static readonly string[] KnownDohResolverIpv6 =
    [
        "2606:4700:4700::1111", "2606:4700:4700::1001",
        "2001:4860:4860::8888", "2001:4860:4860::8844",
        "2620:fe::fe", "2620:fe::9",
        "2a10:50c0::ad1:ff", "2a10:50c0::ad2:ff",
        "2620:119:35::35", "2620:119:53::53",
    ];

    private readonly ILogger _logger;
    private readonly object _gate = new();
    private readonly Dictionary<string, List<ulong>> _appFilterIds = new(StringComparer.OrdinalIgnoreCase);
    private readonly List<ulong> _encryptedDnsFilterIds = new();
    private readonly List<ulong> _baselineFilterIds = new();
    private IntPtr _engineHandle;
    private bool _disposed;

    public WfpController(ILogger logger)
    {
        _logger = logger;
    }

    public bool IsInitialized
    {
        get { lock (_gate) return _engineHandle != IntPtr.Zero && !_disposed; }
    }

    /// <summary>Opens a dynamic WFP session and installs the weight-15 baseline PERMIT filters. Never throws.</summary>
    public bool TryInitialize()
    {
        lock (_gate)
        {
            if (_disposed || _engineHandle != IntPtr.Zero)
            {
                return _engineHandle != IntPtr.Zero;
            }

            try
            {
                var session = new FWPM_SESSION0
                {
                    sessionKey = Guid.NewGuid(),
                    flags = FWPM_SESSION_FLAG_DYNAMIC,
                };

                var status = FwpmEngineOpen0(null, RPC_C_AUTHN_WINNT, IntPtr.Zero, ref session, out var handle);
                if (status != 0 || handle == IntPtr.Zero)
                {
                    _logger.LogDebug("WfpController: FwpmEngineOpen0 returned 0x{Status:X8} (dynamic WFP disabled)", status);
                    return false;
                }

                _engineHandle = handle;
                InstallBaselinePermitsLocked();
                _logger.LogInformation("WfpController initialized with dynamic session ({Count} baseline permits)", _baselineFilterIds.Count);
                return true;
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "WfpController initialization failed (non-fatal)");
                return false;
            }
        }
    }

    /// <summary>Installs weight-15 PERMIT rules for loopback, RFC1918 LAN, link-local, and DHCP/DHCPv6.</summary>
    private void InstallBaselinePermitsLocked()
    {
        // IPv4 baseline subnets (loopback, RFC1918 private LAN, link-local)
        (string Network, string Mask)[] permitSubnets =
        [
            ("127.0.0.0", "255.0.0.0"),
            ("10.0.0.0", "255.0.0.0"),
            ("172.16.0.0", "255.240.0.0"),
            ("192.168.0.0", "255.255.0.0"),
            ("169.254.0.0", "255.255.0.0"),
        ];

        foreach (var (network, mask) in permitSubnets)
        {
            if (TryAddV4SubnetFilterLocked(FWPM_LAYER_ALE_AUTH_CONNECT_V4, $"GuardPulse Permit {network}", network, mask, FWP_ACTION_PERMIT, 15, out var id))
            {
                _baselineFilterIds.Add(id);
            }
        }

        // DHCP (67, 68) and DHCPv6 (546, 547) UDP permits
        foreach (ushort port in new ushort[] { 67, 68 })
        {
            if (TryAddPortFilterLocked(FWPM_LAYER_ALE_AUTH_CONNECT_V4, $"GuardPulse Permit DHCP {port}", IPPROTO_UDP, port, FWP_ACTION_PERMIT, 15, out var id))
            {
                _baselineFilterIds.Add(id);
            }
        }

        foreach (ushort port in new ushort[] { 546, 547 })
        {
            if (TryAddPortFilterLocked(FWPM_LAYER_ALE_AUTH_CONNECT_V6, $"GuardPulse Permit DHCPv6 {port}", IPPROTO_UDP, port, FWP_ACTION_PERMIT, 15, out var id))
            {
                _baselineFilterIds.Add(id);
            }
        }

        // IPv6 loopback (::1/128) weight-15 permit
        if (TryAddV6SubnetFilterLocked(FWPM_LAYER_ALE_AUTH_CONNECT_V6, "GuardPulse Permit ::1/128", "::1", 128, FWP_ACTION_PERMIT, 15, out var loopbackV6Id))
        {
            _baselineFilterIds.Add(loopbackV6Id);
        }
    }

    /// <summary>Blocks or unblocks outbound internet traffic for a specific executable path via ALE_APP_ID.</summary>
    public bool SetAppInternetBlocked(string appExePath, bool blocked)
    {
        if (string.IsNullOrWhiteSpace(appExePath))
        {
            return false;
        }

        lock (_gate)
        {
            if (_engineHandle == IntPtr.Zero || _disposed)
            {
                return false;
            }

            if (!blocked)
            {
                if (_appFilterIds.Remove(appExePath, out var existingIds))
                {
                    foreach (var id in existingIds)
                    {
                        _ = FwpmFilterDeleteById0(_engineHandle, id);
                    }
                }

                return true;
            }

            if (_appFilterIds.ContainsKey(appExePath))
            {
                return true;
            }

            var status = FwpmGetAppIdFromFileName0(appExePath, out var appIdBlob);
            if (status != 0 || appIdBlob == IntPtr.Zero)
            {
                _logger.LogDebug("WfpController: FwpmGetAppIdFromFileName0 failed for {Path} (0x{Status:X8})", appExePath, status);
                return false;
            }

            try
            {
                var ids = new List<ulong>(2);
                if (TryAddAppBlockFilterLocked(FWPM_LAYER_ALE_AUTH_CONNECT_V4, appExePath, appIdBlob, out var idV4))
                {
                    ids.Add(idV4);
                }

                if (TryAddAppBlockFilterLocked(FWPM_LAYER_ALE_AUTH_CONNECT_V6, appExePath, appIdBlob, out var idV6))
                {
                    ids.Add(idV6);
                }

                if (ids.Count > 0)
                {
                    _appFilterIds[appExePath] = ids;
                    return true;
                }

                return false;
            }
            finally
            {
                FwpmFreeMemory0(ref appIdBlob);
            }
        }
    }

    /// <summary>
    /// Opt-in encrypted DNS bypass block: blocks outbound TCP/UDP 853 (DoT/DoQ) and known
    /// public DoH resolver IPs on port 443. When <paramref name="blockEncryptedDns"/> is false,
    /// all encrypted-DNS block filters are cleanly removed.
    /// </summary>
    public bool SetEncryptedDnsBlocked(bool blockEncryptedDns)
    {
        lock (_gate)
        {
            if (_engineHandle == IntPtr.Zero || _disposed)
            {
                return false;
            }

            if (!blockEncryptedDns)
            {
                foreach (var id in _encryptedDnsFilterIds)
                {
                    _ = FwpmFilterDeleteById0(_engineHandle, id);
                }

                _encryptedDnsFilterIds.Clear();
                return true;
            }

            if (_encryptedDnsFilterIds.Count > 0)
            {
                return true;
            }

            // DoT / DoQ port 853 (IPv4 & IPv6, TCP & UDP)
            foreach (var layer in new[] { FWPM_LAYER_ALE_AUTH_CONNECT_V4, FWPM_LAYER_ALE_AUTH_CONNECT_V6 })
            {
                foreach (var proto in new[] { IPPROTO_TCP, IPPROTO_UDP })
                {
                    if (TryAddPortFilterLocked(layer, $"GuardPulse Block DoT/DoQ {proto}:853", proto, 853, FWP_ACTION_BLOCK, 10, out var id))
                    {
                        _encryptedDnsFilterIds.Add(id);
                    }
                }
            }

            // Known public DoH resolvers on TCP 443 and UDP 443 (QUIC/HTTP3 DoH)
            foreach (var ip in KnownDohResolverIpv4)
            {
                foreach (var proto in new[] { IPPROTO_TCP, IPPROTO_UDP })
                {
                    if (TryAddV4HostPortBlockFilterLocked(FWPM_LAYER_ALE_AUTH_CONNECT_V4, $"GuardPulse Block DoH {ip} {proto}:443", ip, proto, 443, 10, out var id))
                    {
                        _encryptedDnsFilterIds.Add(id);
                    }
                }
            }

            foreach (var ip in KnownDohResolverIpv6)
            {
                foreach (var proto in new[] { IPPROTO_TCP, IPPROTO_UDP })
                {
                    if (TryAddV6HostPortBlockFilterLocked(FWPM_LAYER_ALE_AUTH_CONNECT_V6, $"GuardPulse Block DoH6 {ip} {proto}:443", ip, proto, 443, 10, out var id))
                    {
                        _encryptedDnsFilterIds.Add(id);
                    }
                }
            }

            _logger.LogInformation("WfpController: encrypted DNS blocking enabled ({Count} filters)", _encryptedDnsFilterIds.Count);
            return true;
        }
    }

    private bool TryAddV4SubnetFilterLocked(
        Guid layerKey,
        string name,
        string addrStr,
        string maskStr,
        uint actionType,
        byte weight,
        out ulong filterId)
    {
        filterId = 0;
        var addrMask = new FWP_V4_ADDR_AND_MASK
        {
            addr = ToHostOrderUInt32(addrStr),
            mask = ToHostOrderUInt32(maskStr),
        };

        var cond = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_REMOTE_ADDRESS,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0
            {
                type = FWP_DATA_TYPE_V4_ADDR_MASK,
                value = (nint)(&addrMask),
            },
        };

        return AddFilterLocked(layerKey, name, &cond, 1, actionType, weight, out filterId);
    }

    private bool TryAddPortFilterLocked(
        Guid layerKey,
        string name,
        byte protocol,
        ushort port,
        uint actionType,
        byte weight,
        out ulong filterId)
    {
        filterId = 0;
        var conds = stackalloc FWPM_FILTER_CONDITION0[2];
        conds[0] = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_PROTOCOL,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0 { type = FWP_DATA_TYPE_UINT8, value = protocol },
        };
        conds[1] = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_REMOTE_PORT,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0 { type = FWP_DATA_TYPE_UINT16, value = port },
        };

        return AddFilterLocked(layerKey, name, conds, 2, actionType, weight, out filterId);
    }

    private bool TryAddV4HostPortBlockFilterLocked(
        Guid layerKey,
        string name,
        string ipStr,
        byte protocol,
        ushort port,
        byte weight,
        out ulong filterId)
    {
        filterId = 0;
        var addrMask = new FWP_V4_ADDR_AND_MASK
        {
            addr = ToHostOrderUInt32(ipStr),
            mask = 0xFFFFFFFFu,
        };

        var conds = stackalloc FWPM_FILTER_CONDITION0[3];
        conds[0] = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_REMOTE_ADDRESS,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0 { type = FWP_DATA_TYPE_V4_ADDR_MASK, value = (nint)(&addrMask) },
        };
        conds[1] = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_PROTOCOL,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0 { type = FWP_DATA_TYPE_UINT8, value = protocol },
        };
        conds[2] = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_REMOTE_PORT,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0 { type = FWP_DATA_TYPE_UINT16, value = port },
        };

        return AddFilterLocked(layerKey, name, conds, 3, FWP_ACTION_BLOCK, weight, out filterId);
    }

    private bool TryAddV6SubnetFilterLocked(
        Guid layerKey,
        string name,
        string addrStr,
        byte prefixLength,
        uint actionType,
        byte weight,
        out ulong filterId)
    {
        filterId = 0;
        var addrMask = BuildV6AddrMask(addrStr, prefixLength);
        var cond = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_REMOTE_ADDRESS,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0
            {
                type = FWP_DATA_TYPE_V6_ADDR_MASK,
                value = (nint)(&addrMask),
            },
        };

        return AddFilterLocked(layerKey, name, &cond, 1, actionType, weight, out filterId);
    }

    private bool TryAddV6HostPortBlockFilterLocked(
        Guid layerKey,
        string name,
        string ipStr,
        byte protocol,
        ushort port,
        byte weight,
        out ulong filterId)
    {
        filterId = 0;
        var addrMask = BuildV6AddrMask(ipStr, 128);
        var conds = stackalloc FWPM_FILTER_CONDITION0[3];
        conds[0] = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_REMOTE_ADDRESS,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0 { type = FWP_DATA_TYPE_V6_ADDR_MASK, value = (nint)(&addrMask) },
        };
        conds[1] = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_PROTOCOL,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0 { type = FWP_DATA_TYPE_UINT8, value = protocol },
        };
        conds[2] = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_IP_REMOTE_PORT,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0 { type = FWP_DATA_TYPE_UINT16, value = port },
        };

        return AddFilterLocked(layerKey, name, conds, 3, FWP_ACTION_BLOCK, weight, out filterId);
    }

    private static FWP_V6_ADDR_AND_MASK BuildV6AddrMask(string ipv6, byte prefixLength)
    {
        var ip = IPAddress.Parse(ipv6);
        if (ip.AddressFamily != AddressFamily.InterNetworkV6)
        {
            throw new ArgumentException($"Not an IPv6 address: {ipv6}", nameof(ipv6));
        }

        FWP_V6_ADDR_AND_MASK result = default;
        ip.TryWriteBytes(new Span<byte>(result.addr, 16), out _);
        result.prefixLength = prefixLength;
        return result;
    }

    private bool TryAddAppBlockFilterLocked(Guid layerKey, string appExePath, IntPtr appIdBlob, out ulong filterId)
    {
        filterId = 0;
        var cond = new FWPM_FILTER_CONDITION0
        {
            fieldKey = FWPM_CONDITION_ALE_APP_ID,
            matchType = FWP_MATCH_EQUAL,
            conditionValue = new FWP_CONDITION_VALUE0
            {
                type = FWP_DATA_TYPE_BYTE_BLOB,
                value = appIdBlob,
            },
        };

        return AddFilterLocked(layerKey, $"GuardPulse Block App {Path.GetFileName(appExePath)}", &cond, 1, FWP_ACTION_BLOCK, 12, out filterId);
    }

    private bool AddFilterLocked(
        Guid layerKey,
        string name,
        FWPM_FILTER_CONDITION0* conditions,
        uint conditionCount,
        uint actionType,
        byte weight,
        out ulong filterId)
    {
        filterId = 0;
        var namePtr = Marshal.StringToHGlobalUni(name);
        try
        {
            var filter = new FWPM_FILTER0
            {
                filterKey = Guid.NewGuid(),
                displayData = new FWPM_DISPLAY_DATA0 { name = namePtr },
                layerKey = layerKey,
                weight = new FWP_VALUE0 { type = FWP_DATA_TYPE_UINT8, value = weight },
                numFilterConditions = conditionCount,
                filterCondition = (IntPtr)conditions,
                action = new FWPM_ACTION0 { type = actionType },
            };

            var status = FwpmFilterAdd0(_engineHandle, ref filter, IntPtr.Zero, out filterId);
            if (status != 0)
            {
                _logger.LogDebug("WfpController: FwpmFilterAdd0({Name}) failed 0x{Status:X8}", name, status);
                return false;
            }

            return true;
        }
        finally
        {
            Marshal.FreeHGlobal(namePtr);
        }
    }

    private static uint ToHostOrderUInt32(string ipv4)
    {
        var ip = IPAddress.Parse(ipv4);
        if (ip.AddressFamily != AddressFamily.InterNetwork)
        {
            throw new ArgumentException($"Not an IPv4 address: {ipv4}", nameof(ipv4));
        }

        Span<byte> bytes = stackalloc byte[4];
        ip.TryWriteBytes(bytes, out _);
        return BinaryPrimitives.ReadUInt32BigEndian(bytes);
    }

    public void Dispose()
    {
        lock (_gate)
        {
            if (_disposed)
            {
                return;
            }

            _disposed = true;
            _appFilterIds.Clear();
            _encryptedDnsFilterIds.Clear();
            _baselineFilterIds.Clear();

            if (_engineHandle != IntPtr.Zero)
            {
                try
                {
                    // Closing a FWPM_SESSION_FLAG_DYNAMIC engine handle immediately
                    // deletes every filter created within this session.
                    _ = FwpmEngineClose0(_engineHandle);
                }
                catch
                {
                    // best-effort close
                }

                _engineHandle = IntPtr.Zero;
            }
        }
    }

    // ------------------------------------------------------------- P/Invoke
    [DllImport("fwpuclnt.dll", CharSet = CharSet.Unicode)]
    private static extern uint FwpmEngineOpen0(
        string? serverName,
        uint authnService,
        IntPtr authIdentity,
        ref FWPM_SESSION0 session,
        out IntPtr engineHandle);

    [DllImport("fwpuclnt.dll")]
    private static extern uint FwpmEngineClose0(IntPtr engineHandle);

    [DllImport("fwpuclnt.dll")]
    private static extern uint FwpmFilterAdd0(
        IntPtr engineHandle,
        ref FWPM_FILTER0 filter,
        IntPtr sd,
        out ulong id);

    [DllImport("fwpuclnt.dll")]
    private static extern uint FwpmFilterDeleteById0(IntPtr engineHandle, ulong id);

    [DllImport("fwpuclnt.dll", CharSet = CharSet.Unicode)]
    private static extern uint FwpmGetAppIdFromFileName0(string fileName, out IntPtr appId);

    [DllImport("fwpuclnt.dll")]
    private static extern void FwpmFreeMemory0(ref IntPtr p);

    [StructLayout(LayoutKind.Sequential)]
    private struct FWPM_DISPLAY_DATA0
    {
        public IntPtr name;
        public IntPtr description;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct FWP_BYTE_BLOB
    {
        public uint size;
        public IntPtr data;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct FWPM_SESSION0
    {
        public Guid sessionKey;
        public FWPM_DISPLAY_DATA0 displayData;
        public uint flags;
        public uint txnWaitTimeoutInMSec;
        public uint processId;
        public IntPtr sid;
        public IntPtr username;
        public int kernelMod;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct FWP_V4_ADDR_AND_MASK
    {
        public uint addr;
        public uint mask;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct FWP_V6_ADDR_AND_MASK
    {
        public fixed byte addr[16];
        public byte prefixLength;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct FWP_VALUE0
    {
        public uint type;
        public nint value;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct FWP_CONDITION_VALUE0
    {
        public uint type;
        public nint value;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct FWPM_FILTER_CONDITION0
    {
        public Guid fieldKey;
        public uint matchType;
        public FWP_CONDITION_VALUE0 conditionValue;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct FWPM_ACTION0
    {
        public uint type;
        public Guid filterType;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct FWPM_FILTER0
    {
        public Guid filterKey;
        public FWPM_DISPLAY_DATA0 displayData;
        public uint flags;
        public IntPtr providerKey;
        public FWP_BYTE_BLOB providerData;
        public Guid layerKey;
        public Guid subLayerKey;
        public FWP_VALUE0 weight;
        public uint numFilterConditions;
        public IntPtr filterCondition;
        public FWPM_ACTION0 action;
        private uint _rawContextPad;
        public Guid rawContext;
        public IntPtr reserved;
        public ulong filterId;
        public FWP_VALUE0 effectiveWeight;
    }
}
