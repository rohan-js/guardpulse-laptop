using System.Runtime.InteropServices;

namespace GuardPulse.Agent.Session;

/// <summary>
/// Pure Win32/COM engagement sensor (zero WPF/WinForms dependencies).
/// Combines wrap-safe <c>GetLastInputInfo</c> idle detection with passive WASAPI
/// audio peak metering so watching a lecture or video still counts as engaged,
/// while sleeping through an auto-playing video stops counting after 45 minutes.
/// </summary>
internal sealed class EngagementSensor : IDisposable
{
    public const uint IdleThresholdMs = 90_000;
    public const float AudioPeakThreshold = 0.005f;
    public const int AudioHistoryWindowSeconds = 5;
    public const int AudioActiveRequiredSeconds = 2;
    public const long MaxPassiveAudioMs = 2_700_000; // 45 minutes

    private const long AudioRetryCooldownMs = 30_000;
    private const long AudioMaxRetryCooldownMs = 300_000;

    private readonly object _gate = new();
    private readonly bool[] _audioSamples = new bool[AudioHistoryWindowSeconds];
    private readonly Timer _sampleTimer;
    private int _sampleIndex;
    private int _sampleCount;
    private long _passiveAudioStartTick;
    private volatile bool _isEngaged = true;
    private long _audioRetryAfterTick;
    private int _audioFailureCount;
    private bool _disposed;

    public EngagementSensor()
    {
        _sampleTimer = new Timer(SampleCallback, null, TimeSpan.Zero, TimeSpan.FromSeconds(1));
    }

    /// <summary>True when the user had input within 90s or passive audio is active within the 45-minute cap.</summary>
    public bool IsEngaged => _isEngaged;

    private void SampleCallback(object? state)
    {
        if (_disposed) return;

        try
        {
            var idleMs = GetIdleMilliseconds();
            var inputActive = idleMs < IdleThresholdMs;
            var audioActive = CheckAudioPeakActive();
            var now = Environment.TickCount64;

            lock (_gate)
            {
                if (_disposed) return;

                if (inputActive)
                {
                    _passiveAudioStartTick = 0;
                    _isEngaged = true;
                    return;
                }

                if (audioActive)
                {
                    if (_passiveAudioStartTick == 0)
                    {
                        _passiveAudioStartTick = now;
                    }

                    _isEngaged = (now - _passiveAudioStartTick) < MaxPassiveAudioMs;
                }
                else
                {
                    _passiveAudioStartTick = 0;
                    // Fall back to input-only idle detection when audio is silent or unavailable.
                    _isEngaged = false;
                }
            }
        }
        catch
        {
            _isEngaged = true;
        }
    }

    /// <summary>
    /// Wrap-safe idle duration using <c>GetLastInputInfo</c> and unchecked 32-bit subtraction.
    /// </summary>
    internal static uint GetIdleMilliseconds()
    {
        var info = new LASTINPUTINFO
        {
            cbSize = (uint)Marshal.SizeOf<LASTINPUTINFO>()
        };
        if (!GetLastInputInfo(ref info))
        {
            return 0;
        }

        return unchecked((uint)Environment.TickCount - info.dwTime);
    }

    private bool CheckAudioPeakActive()
    {
        var now = Environment.TickCount64;
        if (now < Volatile.Read(ref _audioRetryAfterTick))
        {
            return false;
        }

        float peak = 0f;
        try
        {
            peak = ReadCurrentAudioPeak();
            Volatile.Write(ref _audioFailureCount, 0);
            Volatile.Write(ref _audioRetryAfterTick, 0);
        }
        catch
        {
            var failures = Interlocked.Increment(ref _audioFailureCount);
            var backoffMs = Math.Min(AudioMaxRetryCooldownMs, AudioRetryCooldownMs * (1L << Math.Min(failures - 1, 4)));
            Volatile.Write(ref _audioRetryAfterTick, now + backoffMs);
            return false;
        }

        lock (_gate)
        {
            _audioSamples[_sampleIndex] = peak > AudioPeakThreshold;
            _sampleIndex = (_sampleIndex + 1) % AudioHistoryWindowSeconds;
            if (_sampleCount < AudioHistoryWindowSeconds)
            {
                _sampleCount++;
            }

            var activeHits = 0;
            for (var i = 0; i < _sampleCount; i++)
            {
                if (_audioSamples[i]) activeHits++;
            }

            return activeHits >= AudioActiveRequiredSeconds;
        }
    }

    private static float ReadCurrentAudioPeak()
    {
        IMMDeviceEnumerator? enumerator = null;
        IMMDevice? device = null;
        IAudioSessionManager2? sessionManager = null;
        IAudioSessionEnumerator? sessions = null;

        try
        {
            var clsid = new Guid("BCDE0395-E52F-467C-8E3D-C4579291692E");
            var enumeratorType = Type.GetTypeFromCLSID(clsid, throwOnError: false);
            if (enumeratorType is null) return 0f;

            enumerator = (IMMDeviceEnumerator?)Activator.CreateInstance(enumeratorType);
            if (enumerator is null) return 0f;

            var hr = enumerator.GetDefaultAudioEndpoint(EDataFlow.eRender, ERole.eMultimedia, out device);
            if (hr != 0 || device is null) return 0f;

            var iidManager = typeof(IAudioSessionManager2).GUID;
            hr = device.Activate(ref iidManager, ClsCtx.All, nint.Zero, out var managerObj);
            if (hr != 0 || managerObj is null) return 0f;

            sessionManager = (IAudioSessionManager2)managerObj;
            hr = sessionManager.GetSessionEnumerator(out sessions);
            if (hr != 0 || sessions is null) return 0f;

            hr = sessions.GetCount(out var count);
            if (hr != 0 || count <= 0) return 0f;

            var maxPeak = 0f;
            for (var i = 0; i < count; i++)
            {
                IAudioSessionControl? control = null;
                try
                {
                    if (sessions.GetSession(i, out control) != 0 || control is null) continue;
                    if (control is IAudioMeterInformation meter && meter.GetPeakValue(out var value) == 0)
                    {
                        if (value > maxPeak) maxPeak = value;
                    }
                }
                finally
                {
                    if (control is not null && Marshal.IsComObject(control))
                    {
                        Marshal.ReleaseComObject(control);
                    }
                }
            }

            return maxPeak;
        }
        finally
        {
            if (sessions is not null && Marshal.IsComObject(sessions)) Marshal.ReleaseComObject(sessions);
            if (sessionManager is not null && Marshal.IsComObject(sessionManager)) Marshal.ReleaseComObject(sessionManager);
            if (device is not null && Marshal.IsComObject(device)) Marshal.ReleaseComObject(device);
            if (enumerator is not null && Marshal.IsComObject(enumerator)) Marshal.ReleaseComObject(enumerator);
        }
    }

    public void Dispose()
    {
        lock (_gate)
        {
            if (_disposed) return;
            _disposed = true;
        }

        _sampleTimer.Dispose();
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct LASTINPUTINFO
    {
        public uint cbSize;
        public uint dwTime;
    }

    [DllImport("user32.dll")]
    private static extern bool GetLastInputInfo(ref LASTINPUTINFO plii);

    private enum EDataFlow
    {
        eRender = 0,
        eCapture = 1,
        eAll = 2
    }

    private enum ERole
    {
        eConsole = 0,
        eMultimedia = 1,
        eCommunications = 2
    }

    [Flags]
    private enum ClsCtx : uint
    {
        InprocServer = 0x1,
        InprocHandler = 0x2,
        LocalServer = 0x4,
        RemoteServer = 0x10,
        All = InprocServer | InprocHandler | LocalServer | RemoteServer
    }

    [ComImport]
    [Guid("A95664D2-9614-4F35-A746-DE8DB63617E6")]
    [InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    private interface IMMDeviceEnumerator
    {
        [PreserveSig]
        int EnumAudioEndpoints(EDataFlow dataFlow, uint dwStateMask, out nint ppDevices);
        [PreserveSig]
        int GetDefaultAudioEndpoint(EDataFlow dataFlow, ERole role, out IMMDevice ppEndpoint);
    }

    [ComImport]
    [Guid("D666063F-1587-4E43-81F1-B948E807363F")]
    [InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    private interface IMMDevice
    {
        [PreserveSig]
        int Activate(ref Guid iid, ClsCtx dwClsCtx, nint pActivationParams, [MarshalAs(UnmanagedType.IUnknown)] out object ppInterface);
    }

    [ComImport]
    [Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F")]
    [InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    private interface IAudioSessionManager2
    {
        [PreserveSig]
        int GetAudioSessionControl(nint audioSessionGuid, uint streamFlags, out nint sessionControl);
        [PreserveSig]
        int GetSimpleAudioVolume(nint audioSessionGuid, uint streamFlags, out nint audioVolume);
        [PreserveSig]
        int GetSessionEnumerator(out IAudioSessionEnumerator sessionEnum);
    }

    [ComImport]
    [Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8")]
    [InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    private interface IAudioSessionEnumerator
    {
        [PreserveSig]
        int GetCount(out int sessionCount);
        [PreserveSig]
        int GetSession(int sessionCount, out IAudioSessionControl session);
    }

    [ComImport]
    [Guid("F4B1A599-7266-4319-A8CA-E70ACB11E8CD")]
    [InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    private interface IAudioSessionControl
    {
    }

    [ComImport]
    [Guid("C02216F6-8C67-4B5B-9D00-D008E73E0064")]
    [InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    private interface IAudioMeterInformation
    {
        [PreserveSig]
        int GetPeakValue(out float pfPeak);
    }
}
