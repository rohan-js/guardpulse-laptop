// Real-time Microsoft-Windows-Kernel-Process ETW consumer with graceful fallback
// to Toolhelp32 polling when running non-elevated or when trace creation fails.

namespace GuardPulse.Agent.Service;

using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using Microsoft.Extensions.Logging;

[SupportedOSPlatform("windows")]
public sealed unsafe class EtwProcessMonitor : IDisposable
{
    // Microsoft-Windows-Kernel-Process provider GUID: {22FB2CD6-0E7B-422B-A0C7-2FAD1FD0E716}
    private static readonly Guid KernelProcessProviderGuid = new("22FB2CD6-0E7B-422B-A0C7-2FAD1FD0E716");
    private const ulong WINEVENT_KEYWORD_PROCESS = 0x10;
    private const string SessionName = "GuardPulse-KernelProcess-ETW";

    private const uint EVENT_TRACE_REAL_TIME_MODE = 0x00000100;
    private const uint WNODE_FLAG_TRACED_GUID = 0x00020000;
    private const uint PROCESS_TRACE_MODE_REAL_TIME = 0x00000100;
    private const uint PROCESS_TRACE_MODE_EVENT_RECORD = 0x10000000;
    private const uint EVENT_CONTROL_CODE_ENABLE_PROVIDER = 1;
    private const uint EVENT_TRACE_CONTROL_STOP = 1;
    private const byte TRACE_LEVEL_INFORMATION = 4;
    private const uint ERROR_ALREADY_EXISTS = 183;
    private const ulong INVALID_PROCESSTRACE_HANDLE = unchecked((ulong)-1);
    private const ushort EVENT_ID_PROCESS_START = 1;

    private readonly ILogger _logger;
    private readonly object _gate = new();
    private readonly TimeSpan _pollFallbackInterval = TimeSpan.FromMilliseconds(750);

    private ulong _sessionHandle;
    private ulong _traceHandle = INVALID_PROCESSTRACE_HANDLE;
    private Thread? _etwThread;
    private CancellationTokenSource? _cts;
    private GCHandle _selfHandle;
    private volatile bool _etwActive;
    private volatile bool _disposed;
    private readonly HashSet<int> _knownPids = new();

    /// <summary>(pid, parentPid, sessionId, imageName) raised on process creation.</summary>
    public event Action<int, int, int, string?>? ProcessStarted;

    public EtwProcessMonitor(ILogger logger)
    {
        _logger = logger;
    }

    private static readonly HashSet<string> ManagedBrowserExes = new(StringComparer.OrdinalIgnoreCase)
    {
        "chrome.exe",
        "msedge.exe",
        "brave.exe",
        "vivaldi.exe",
        "firefox.exe",
    };

    private static readonly string[] CommonTamperFlags =
    [
        "--disable-extensions",
        "--disable-extensions-except",
        "--load-extension",
        "--remote-debugging-port",
        "--proxy-server",
    ];

    private static readonly string[] FirefoxTamperFlags =
    [
        "-safe-mode",
        "--safe-mode",
    ];

    private const int ProcessCommandLineInformationClass = 60;

    /// <summary>
    /// Returns true if <paramref name="exePath"/> is a managed browser launched with
    /// command-line flags that attempt to bypass extensions, debugging restrictions, or proxy rules.
    /// Fails open (returns false) when <paramref name="commandLine"/> is null or empty.
    /// </summary>
    public static bool IsManagedBrowserTamperLaunch(string? exePath, string? commandLine)
    {
        if (string.IsNullOrWhiteSpace(exePath) || string.IsNullOrWhiteSpace(commandLine))
        {
            return false;
        }

        var exeName = Path.GetFileName(exePath.Trim());
        if (string.IsNullOrEmpty(exeName) || !ManagedBrowserExes.Contains(exeName))
        {
            return false;
        }

        foreach (var flag in CommonTamperFlags)
        {
            if (ContainsCliFlag(commandLine, flag))
            {
                return true;
            }
        }

        if (string.Equals(exeName, "firefox.exe", StringComparison.OrdinalIgnoreCase))
        {
            foreach (var flag in FirefoxTamperFlags)
            {
                if (ContainsCliFlag(commandLine, flag))
                {
                    return true;
                }
            }
        }

        return false;
    }

    private static bool ContainsCliFlag(string commandLine, string flag)
    {
        var searchStart = 0;
        while (searchStart < commandLine.Length)
        {
            var idx = commandLine.IndexOf(flag, searchStart, StringComparison.OrdinalIgnoreCase);
            if (idx < 0)
            {
                return false;
            }

            var beforeOk = idx == 0 || char.IsWhiteSpace(commandLine[idx - 1]) || commandLine[idx - 1] is '"' or '\'';
            var end = idx + flag.Length;
            var afterOk = end >= commandLine.Length
                || char.IsWhiteSpace(commandLine[end])
                || commandLine[end] is '=' or ':' or '"' or '\'';

            if (beforeOk && afterOk)
            {
                return true;
            }

            searchStart = idx + 1;
        }

        return false;
    }

    /// <summary>
    /// WMI-free process command-line lookup via <c>NtQueryInformationProcess(ProcessCommandLineInformation)</c>.
    /// Fails open (returns null) on any access error or unsupported payload so normal launches are never killed.
    /// </summary>
    public static string? TryReadProcessCommandLine(int pid)
    {
        if (pid <= 0)
        {
            return null;
        }

        var handle = NativeMethods.OpenProcess(NativeMethods.PROCESS_QUERY_LIMITED_INFORMATION, false, pid);
        if (handle == IntPtr.Zero)
        {
            return null;
        }

        try
        {
            var status = NtQueryInformationProcessCmdLine(
                handle,
                ProcessCommandLineInformationClass,
                IntPtr.Zero,
                0,
                out var requiredBytes);

            if (requiredBytes < (uint)sizeof(UNICODE_STRING) || requiredBytes > 128 * 1024)
            {
                return null;
            }

            var buffer = Marshal.AllocHGlobal((int)requiredBytes);
            try
            {
                status = NtQueryInformationProcessCmdLine(
                    handle,
                    ProcessCommandLineInformationClass,
                    buffer,
                    requiredBytes,
                    out _);
                if (status != 0)
                {
                    return null;
                }

                var us = (UNICODE_STRING*)buffer;
                if (us->Buffer == IntPtr.Zero || us->Length == 0)
                {
                    return null;
                }

                var charCount = us->Length / sizeof(char);
                return Marshal.PtrToStringUni(us->Buffer, charCount);
            }
            finally
            {
                Marshal.FreeHGlobal(buffer);
            }
        }
        catch
        {
            return null;
        }
        finally
        {
            NativeMethods.CloseHandle(handle);
        }
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct UNICODE_STRING
    {
        public ushort Length;
        public ushort MaximumLength;
        public IntPtr Buffer;
    }

    [DllImport("ntdll.dll", EntryPoint = "NtQueryInformationProcess")]
    private static extern int NtQueryInformationProcessCmdLine(
        IntPtr processHandle,
        int processInformationClass,
        IntPtr processInformation,
        uint processInformationLength,
        out uint returnLength);

    public bool IsSessionAlive() => _etwActive && _etwThread is { IsAlive: true };

    public void Start(CancellationToken ct)
    {
        lock (_gate)
        {
            if (_disposed || _cts is not null)
            {
                return;
            }

            _cts = CancellationTokenSource.CreateLinkedTokenSource(ct);
        }

        if (TryStartEtwSession())
        {
            _logger.LogInformation("ETW process monitor active on {SessionName}", SessionName);
            return;
        }

        _logger.LogInformation("ETW session unavailable; falling back to Toolhelp32 process polling");
        StartPollingFallback(_cts.Token);
    }

    private bool TryStartEtwSession()
    {
        try
        {
            StopStaleSession();

            var propsSize = (uint)(sizeof(EVENT_TRACE_PROPERTIES) + (SessionName.Length + 1) * sizeof(char) + 1024);
            var propsPtr = Marshal.AllocHGlobal((int)propsSize);
            try
            {
                new Span<byte>((void*)propsPtr, (int)propsSize).Clear();
                var props = (EVENT_TRACE_PROPERTIES*)propsPtr;
                props->Wnode.BufferSize = propsSize;
                props->Wnode.Flags = WNODE_FLAG_TRACED_GUID;
                props->Wnode.ClientContext = 1; // QPC clock resolution
                props->Wnode.Guid = Guid.NewGuid();
                props->LogFileMode = EVENT_TRACE_REAL_TIME_MODE;
                props->LoggerNameOffset = (uint)sizeof(EVENT_TRACE_PROPERTIES);
                props->FlushTimer = 1;

                var status = StartTraceW(out var sessionHandle, SessionName, propsPtr);
                if (status == ERROR_ALREADY_EXISTS)
                {
                    StopStaleSession();
                    status = StartTraceW(out sessionHandle, SessionName, propsPtr);
                }

                if (status != 0)
                {
                    _logger.LogDebug("StartTraceW failed with error {Status}", status);
                    return false;
                }

                _sessionHandle = sessionHandle;
            }
            finally
            {
                Marshal.FreeHGlobal(propsPtr);
            }

            var provider = KernelProcessProviderGuid;
            var enableStatus = EnableTraceEx2(
                _sessionHandle,
                ref provider,
                EVENT_CONTROL_CODE_ENABLE_PROVIDER,
                TRACE_LEVEL_INFORMATION,
                WINEVENT_KEYWORD_PROCESS,
                0,
                0,
                IntPtr.Zero);

            if (enableStatus != 0)
            {
                _logger.LogDebug("EnableTraceEx2 failed with error {Status}", enableStatus);
                StopSessionHandle();
                return false;
            }

            _selfHandle = GCHandle.Alloc(this);
            var logfile = new EVENT_TRACE_LOGFILEW
            {
                LoggerName = Marshal.StringToHGlobalUni(SessionName),
                ProcessTraceMode = PROCESS_TRACE_MODE_REAL_TIME | PROCESS_TRACE_MODE_EVENT_RECORD,
                EventRecordCallback = &OnEventRecord,
                Context = GCHandle.ToIntPtr(_selfHandle),
            };

            try
            {
                _traceHandle = OpenTraceW(ref logfile);
            }
            finally
            {
                Marshal.FreeHGlobal(logfile.LoggerName);
            }

            if (_traceHandle == INVALID_PROCESSTRACE_HANDLE)
            {
                _logger.LogDebug("OpenTraceW failed with error {Error}", Marshal.GetLastWin32Error());
                StopSessionHandle();
                FreeSelfHandle();
                return false;
            }

            _etwActive = true;
            _etwThread = new Thread(ProcessTraceWorker)
            {
                IsBackground = true,
                Name = "GuardPulse-ETW-ProcessMonitor",
            };
            _etwThread.Start();
            return true;
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "ETW initialization failed");
            StopSessionHandle();
            FreeSelfHandle();
            _etwActive = false;
            return false;
        }
    }

    private void ProcessTraceWorker()
    {
        try
        {
            var handle = _traceHandle;
            if (handle == INVALID_PROCESSTRACE_HANDLE)
            {
                return;
            }

            var status = ProcessTrace(&handle, 1, IntPtr.Zero, IntPtr.Zero);
            if (!_disposed && status != 0)
            {
                _logger.LogDebug("ProcessTrace exited with status {Status}", status);
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "ETW ProcessTrace worker threw");
        }
        finally
        {
            _etwActive = false;
            CloseTraceHandle();
            FreeSelfHandle();

            if (!_disposed && _cts is { IsCancellationRequested: false })
            {
                StartPollingFallback(_cts.Token);
            }
        }
    }

    [UnmanagedCallersOnly]
    private static void OnEventRecord(EVENT_RECORD* record)
    {
        if (record == null || record->UserContext == IntPtr.Zero)
        {
            return;
        }

        if (record->EventHeader.EventDescriptor.Id != EVENT_ID_PROCESS_START)
        {
            return;
        }

        if (record->EventHeader.ProviderId != KernelProcessProviderGuid)
        {
            return;
        }

        try
        {
            var gch = GCHandle.FromIntPtr(record->UserContext);
            if (gch.Target is not EtwProcessMonitor monitor || monitor._disposed)
            {
                return;
            }

            var data = record->UserData;
            var len = record->UserDataLength;
            if (data == null)
            {
                return;
            }

            var version = record->EventHeader.EventDescriptor.Version;
            int pid;
            int parentPid;
            int sessionId;
            if (version == 0)
            {
                // ProcessStart v0: ProcessID (uint32, 0), CreateTime (uint64, 4), ParentProcessID (uint32, 12), SessionID (uint32, 16)
                if (len < 20)
                {
                    return;
                }

                pid = unchecked((int)*(uint*)data);
                parentPid = unchecked((int)*(uint*)((byte*)data + 12));
                sessionId = unchecked((int)*(uint*)((byte*)data + 16));
            }
            else
            {
                // ProcessStart v1+: accounts for 8-byte ProcessSequenceNumber shift:
                // ProcessID (uint32, 0), ParentProcessID (uint32, 20), SessionID (uint32, 32)
                if (len < 36)
                {
                    return;
                }

                pid = unchecked((int)*(uint*)data);
                parentPid = unchecked((int)*(uint*)((byte*)data + 20));
                sessionId = unchecked((int)*(uint*)((byte*)data + 32));
            }

            string? imageName = TryExtractImageName(data, len, version == 0 ? 20 : 36);
            monitor.RaiseProcessStarted(pid, parentPid, sessionId, imageName);
        }
        catch
        {
            // Never allow managed exceptions to unwind across the unmanaged ETW callback boundary.
        }
    }

    private static string? TryExtractImageName(void* userData, ushort userDataLength, int fixedHeaderOffset)
    {
        // In v0 ProcessStart payloads the fixed header is 20 bytes; in v1+ it is 36+ bytes
        // (accounting for the 8-byte ProcessSequenceNumber shift). Scan safely from there
        // for a null-terminated UTF-16 exe path without risking overreads.
        if (userDataLength <= fixedHeaderOffset + 4)
        {
            return null;
        }

        var span = new ReadOnlySpan<byte>((byte*)userData + fixedHeaderOffset, userDataLength - fixedHeaderOffset);
        // Find the last null-terminated UTF-16 string in the tail if it looks like a device/exe path.
        var chars = MemoryMarshal.Cast<byte, char>(span[..(span.Length & ~1)]);
        for (var i = 0; i < chars.Length; i++)
        {
            if (chars[i] is '\\' or >= 'A' and <= 'Z' or >= 'a' and <= 'z')
            {
                var start = i;
                while (i < chars.Length && chars[i] != '\0')
                {
                    i++;
                }

                var candidate = new string(chars[start..i]);
                if (candidate.EndsWith(".exe", StringComparison.OrdinalIgnoreCase))
                {
                    return candidate;
                }
            }
        }

        return null;
    }

    private void StartPollingFallback(CancellationToken ct)
    {
        // Seed known PIDs so we only emit newly started processes.
        foreach (var pid in NativeMethods.GetParentPidMap().Keys)
        {
            _knownPids.Add(pid);
        }

        _ = EtwPollingLoop.RunAsync(_knownPids, _pollFallbackInterval, () => _disposed, RaiseProcessStarted, ct);
    }

    private void RaiseProcessStarted(int pid, int parentPid, int sessionId, string? imageName)
    {
        try
        {
            ProcessStarted?.Invoke(pid, parentPid, sessionId, imageName);
        }
        catch
        {
            // subscriber exceptions must not tear down monitoring
        }
    }

    private static void StopStaleSession()
    {
        var propsSize = (uint)(sizeof(EVENT_TRACE_PROPERTIES) + (SessionName.Length + 1) * sizeof(char) + 1024);
        var propsPtr = Marshal.AllocHGlobal((int)propsSize);
        try
        {
            new Span<byte>((void*)propsPtr, (int)propsSize).Clear();
            var props = (EVENT_TRACE_PROPERTIES*)propsPtr;
            props->Wnode.BufferSize = propsSize;
            props->LoggerNameOffset = (uint)sizeof(EVENT_TRACE_PROPERTIES);
            _ = ControlTraceW(0, SessionName, propsPtr, EVENT_TRACE_CONTROL_STOP);
        }
        finally
        {
            Marshal.FreeHGlobal(propsPtr);
        }
    }

    private void StopSessionHandle()
    {
        if (_sessionHandle == 0)
        {
            return;
        }

        var propsSize = (uint)(sizeof(EVENT_TRACE_PROPERTIES) + (SessionName.Length + 1) * sizeof(char) + 1024);
        var propsPtr = Marshal.AllocHGlobal((int)propsSize);
        try
        {
            new Span<byte>((void*)propsPtr, (int)propsSize).Clear();
            var props = (EVENT_TRACE_PROPERTIES*)propsPtr;
            props->Wnode.BufferSize = propsSize;
            props->LoggerNameOffset = (uint)sizeof(EVENT_TRACE_PROPERTIES);
            _ = ControlTraceW(_sessionHandle, SessionName, propsPtr, EVENT_TRACE_CONTROL_STOP);
        }
        finally
        {
            Marshal.FreeHGlobal(propsPtr);
            _sessionHandle = 0;
        }
    }

    private void FreeSelfHandle()
    {
        lock (_gate)
        {
            if (_selfHandle.IsAllocated)
            {
                _selfHandle.Free();
            }
        }
    }

    private void CloseTraceHandle()
    {
        ulong handle;
        lock (_gate)
        {
            handle = _traceHandle;
            _traceHandle = INVALID_PROCESSTRACE_HANDLE;
        }

        if (handle != INVALID_PROCESSTRACE_HANDLE)
        {
            try { CloseTrace(handle); } catch { }
        }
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
        }

        try { _cts?.Cancel(); } catch { }
        StopSessionHandle();
        CloseTraceHandle();

        try
        {
            _etwThread?.Join(TimeSpan.FromSeconds(2));
        }
        catch
        {
            // best-effort shutdown
        }

        // _selfHandle is intentionally freed ONLY in ProcessTraceWorker's finally block
        // so an in-flight [UnmanagedCallersOnly] callback can never observe a freed GCHandle.
        _cts?.Dispose();
        _cts = null;
    }

    // ------------------------------------------------------------- P/Invoke
    [DllImport("advapi32.dll", CharSet = CharSet.Unicode)]
    private static extern uint StartTraceW(out ulong traceHandle, string instanceName, IntPtr properties);

    [DllImport("advapi32.dll", CharSet = CharSet.Unicode)]
    private static extern uint ControlTraceW(ulong traceHandle, string instanceName, IntPtr properties, uint controlCode);

    [DllImport("advapi32.dll")]
    private static extern uint EnableTraceEx2(
        ulong traceHandle,
        ref Guid providerId,
        uint controlCode,
        byte level,
        ulong matchAnyKeyword,
        ulong matchAllKeyword,
        uint timeout,
        IntPtr enableParameters);

    [DllImport("advapi32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern ulong OpenTraceW(ref EVENT_TRACE_LOGFILEW logfile);

    [DllImport("advapi32.dll")]
    private static extern uint ProcessTrace(ulong* handleArray, uint handleCount, IntPtr startTime, IntPtr endTime);

    [DllImport("advapi32.dll")]
    private static extern uint CloseTrace(ulong traceHandle);

    [StructLayout(LayoutKind.Sequential)]
    private struct WNODE_HEADER
    {
        public uint BufferSize;
        public uint ProviderId;
        public ulong HistoricalContext;
        public long TimeStamp;
        public Guid Guid;
        public uint ClientContext;
        public uint Flags;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct EVENT_TRACE_PROPERTIES
    {
        public WNODE_HEADER Wnode;
        public uint BufferSize;
        public uint MinimumBuffers;
        public uint MaximumBuffers;
        public uint MaximumFileSize;
        public uint LogFileMode;
        public uint FlushTimer;
        public uint EnableFlags;
        public int AgeLimit;
        public uint NumberOfBuffers;
        public uint FreeBuffers;
        public uint EventsLost;
        public uint BuffersWritten;
        public uint LogBuffersLost;
        public uint RealTimeBuffersLost;
        public IntPtr LoggerThreadId;
        public uint LogFileNameOffset;
        public uint LoggerNameOffset;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct EVENT_DESCRIPTOR
    {
        public ushort Id;
        public byte Version;
        public byte Channel;
        public byte Level;
        public byte Opcode;
        public ushort Task;
        public ulong Keyword;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct EVENT_HEADER
    {
        public ushort Size;
        public ushort HeaderType;
        public ushort Flags;
        public ushort EventProperty;
        public uint ThreadId;
        public uint ProcessId;
        public long TimeStamp;
        public Guid ProviderId;
        public EVENT_DESCRIPTOR EventDescriptor;
        public ulong ProcessorTime;
        public Guid ActivityId;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct ETW_BUFFER_CONTEXT
    {
        public byte ProcessorNumber;
        public byte Alignment;
        public ushort LoggerId;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct EVENT_RECORD
    {
        public EVENT_HEADER EventHeader;
        public ETW_BUFFER_CONTEXT BufferContext;
        public ushort ExtendedDataCount;
        public ushort UserDataLength;
        public IntPtr ExtendedData;
        public void* UserData;
        public IntPtr UserContext;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct SYSTEMTIME
    {
        public ushort Year, Month, DayOfWeek, Day, Hour, Minute, Second, Milliseconds;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct TIME_ZONE_INFORMATION
    {
        public int Bias;
        public fixed char StandardName[32];
        public SYSTEMTIME StandardDate;
        public int StandardBias;
        public fixed char DaylightName[32];
        public SYSTEMTIME DaylightDate;
        public int DaylightBias;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct TRACE_LOGFILE_HEADER
    {
        public uint BufferSize;
        public uint Version;
        public uint ProviderVersion;
        public uint NumberOfProcessors;
        public long EndTime;
        public uint TimerResolution;
        public uint MaximumFileSize;
        public uint LogFileMode;
        public uint BuffersWritten;
        public uint StartBuffers;
        public uint PointerSize;
        public uint EventsLost;
        public uint CpuSpeedInMHz;
        public IntPtr LoggerName;
        public IntPtr LogFileName;
        public TIME_ZONE_INFORMATION TimeZone;
        public long BootTime;
        public long PerfFreq;
        public long StartTime;
        public uint ReservedFlags;
        public uint BuffersLost;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct EVENT_TRACE_LOGFILEW
    {
        public IntPtr LogFileName;
        public IntPtr LoggerName;
        public long CurrentTime;
        public uint BuffersRead;
        public uint ProcessTraceMode;
        public uint CurrentEvent_Header_Size;
        public uint CurrentEvent_Header_Other;
        // Padding to match native EVENT_TRACE size (88 bytes total on x64; EventRecordCallback @ 424, Context @ 440, struct size 448)
        public fixed byte CurrentEventPad[80];
        public TRACE_LOGFILE_HEADER LogfileHeader;
        public IntPtr BufferCallback;
        public uint BufferSize;
        public uint Filled;
        public uint EventsLost;
        public delegate* unmanaged<EVENT_RECORD*, void> EventRecordCallback;
        public uint IsKernelTrace;
        public IntPtr Context;
    }
}

[SupportedOSPlatform("windows")]
internal static class EtwPollingLoop
{
    public static Task RunAsync(
        HashSet<int> knownPids,
        TimeSpan interval,
        Func<bool> isDisposed,
        Action<int, int, int, string?> onProcessStarted,
        CancellationToken ct) => Task.Run(async () =>
    {
        while (!ct.IsCancellationRequested && !isDisposed())
        {
            try
            {
                var current = NativeMethods.GetParentPidMap();
                var currentSet = new HashSet<int>(current.Keys);
                foreach (var (pid, parentPid) in current)
                {
                    if (knownPids.Add(pid))
                    {
                        onProcessStarted(pid, parentPid, -1, null);
                    }
                }

                knownPids.IntersectWith(currentSet);
            }
            catch
            {
                // polling is best-effort
            }

            try
            {
                await Task.Delay(interval, ct).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                break;
            }
        }
    }, ct);
}
