// Fallback enforcement for Windows: suspends processes that belong to a locked app
// via NtSuspendProcess/NtResumeProcess, tracking every pid we suspended so we can
// resume exactly those. Never touches our own processes, session-0 services, or
// critical system processes (explorer, csrss, svchost, ...).

using System.ComponentModel;
using System.Diagnostics;
using System.Runtime.InteropServices;
using GuardPulse.Agent.Core;
using GuardPulse.Protocol;
using Microsoft.Extensions.Logging;

namespace GuardPulse.Agent.Service;

internal sealed class ProcessSuspender : IDisposable
{
    /// <summary>Process names that must never be suspended (would destabilize the OS/shell).</summary>
    private static readonly HashSet<string> NeverSuspendNames = new(StringComparer.OrdinalIgnoreCase)
    {
        "system",
        "registry",
        "memcompression",
        "smss.exe",
        "csrss.exe",
        "wininit.exe",
        "winlogon.exe",
        "services.exe",
        "lsass.exe",
        "lsm.exe",
        "svchost.exe",
        "dwm.exe",
        "explorer.exe",
        "conhost.exe",
        "sihost.exe",
        "taskhostw.exe",
        "fontdrvhost.exe",
        "runtimebroker.exe",
        "applicationframehost.exe",
        "shellexperiencehost.exe",
        "startmenuexperiencehost.exe",
        "dllhost.exe",
        "audiodg.exe",
        "spoolsv.exe",
        "searchindexer.exe",
        "ctfmon.exe"
    };

    /// <summary>
    /// Executable names matched for the Windows bypass virtual app ids
    /// (mirrors Core InventoryScanner bypass semantics per CONTRACTS.md).
    /// </summary>
    private static readonly Dictionary<string, string[]> BypassExeNames = new(StringComparer.Ordinal)
    {
        [PolicyConstants.WINDOWS_TASK_MANAGER_PACKAGE] = ["taskmgr.exe"],
        [PolicyConstants.WINDOWS_COMMAND_LINE_PACKAGE] = [
            "cmd.exe", "powershell.exe", "pwsh.exe", "powershell_ise.exe",
            "wt.exe", "windowsterminal.exe", "conhost.exe", "openconsole.exe",
            "wsl.exe", "wscript.exe", "cscript.exe", "mshta.exe"
        ],
        [PolicyConstants.WINDOWS_REGISTRY_EDITOR_PACKAGE] = ["regedit.exe", "regedt32.exe"],
        [PolicyConstants.WINDOWS_SETTINGS_PACKAGE] = ["systemsettings.exe", "mmc.exe"],
        [PolicyConstants.WINDOWS_INSTALLERS_PACKAGE] = ["msiexec.exe"]
    };

    // Ownership: once a SuspendedProcess is stored in _suspendedByPid, BOTH the safe
    // handle and the Process object belong to the table — they are disposed only in
    // PurgeExited (exited) or after a successful resume (ResumeAll/ExitLockdown).
    // Disposing the Process earlier makes HasExited throw and strands the suspended
    // process frozen forever (resume is then impossible).
    private sealed record SuspendedProcess(string AppKey, Microsoft.Win32.SafeHandles.SafeProcessHandle Handle, Process Process);

    /// <summary>Tag used for processes suspended by the dead-man lockdown (not tied to one app).</summary>
    public const string LockdownTag = "__lockdown__";

    private sealed record CachedIdentity(long Length, long LastWriteTicksUtc, AppIdentityInfo? Identity);

    private readonly ILogger _logger;
    private readonly AppIdentityResolver _identityResolver = new();
    private readonly object _gate = new();
    private readonly object _identityCacheGate = new();
    private readonly Dictionary<string, CachedIdentity> _identityCache = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<int, SuspendedProcess> _suspendedByPid = new();
    private readonly Dictionary<string, IntPtr> _jobHandlesByApp = new(StringComparer.OrdinalIgnoreCase);

    public ProcessSuspender(ILogger logger)
    {
        _logger = logger;
    }

    /// <summary>
    /// Creates (or reuses) a Windows Job Object for <paramref name="appKey"/> and assigns
    /// <paramref name="pid"/> to it so child processes can be terminated cleanly together.
    /// Gracefully returns false if the process is already in an incompatible job.
    /// </summary>
    public bool TryAssignToJobObject(string appKey, int pid)
    {
        if (string.IsNullOrWhiteSpace(appKey) || pid <= 0)
        {
            return false;
        }

        lock (_gate)
        {
            if (!_jobHandlesByApp.TryGetValue(appKey, out var jobHandle) || jobHandle == IntPtr.Zero)
            {
                jobHandle = CreateJobObjectW(IntPtr.Zero, null);
                if (jobHandle == IntPtr.Zero)
                {
                    return false;
                }

                _jobHandlesByApp[appKey] = jobHandle;
            }

            var processHandle = NativeMethods.OpenProcess(
                PROCESS_SET_QUOTA | NativeMethods.PROCESS_TERMINATE,
                false,
                pid);
            if (processHandle == IntPtr.Zero)
            {
                return false;
            }

            try
            {
                if (!AssignProcessToJobObject(jobHandle, processHandle))
                {
                    _logger.LogDebug("AssignProcessToJobObject failed for pid {Pid} (win32 error {Error}); continuing without job containment",
                        pid, Marshal.GetLastWin32Error());
                    return false;
                }

                return true;
            }
            finally
            {
                NativeMethods.CloseHandle(processHandle);
            }
        }
    }

    /// <summary>Terminates all processes contained in the Job Object for <paramref name="appKey"/>.</summary>
    public bool TerminateJobForApp(string appKey, uint exitCode = 1)
    {
        IntPtr jobHandle;
        lock (_gate)
        {
            if (!_jobHandlesByApp.Remove(appKey, out jobHandle) || jobHandle == IntPtr.Zero)
            {
                return false;
            }
        }

        try
        {
            return TerminateJobObject(jobHandle, exitCode);
        }
        finally
        {
            NativeMethods.CloseHandle(jobHandle);
        }
    }

    /// <summary>
    /// Verifies that every tracked suspended PID is still suspended. If a thread is no longer
    /// in WaitReason.Suspended, logs a warning and returns the externally resumed PIDs.
    /// </summary>
    public IReadOnlyList<int> VerifySuspendedNotResumed()
    {
        var resumed = new List<int>();
        List<SuspendedProcess> snapshot;
        lock (_gate)
        {
            snapshot = [.. _suspendedByPid.Values];
        }

        foreach (var entry in snapshot)
        {
            try
            {
                if (entry.Process.HasExited)
                {
                    continue;
                }

                entry.Process.Refresh();
                var hasRunningThread = false;
                foreach (ProcessThread thread in entry.Process.Threads)
                {
                    try
                    {
                        if (thread.ThreadState != System.Diagnostics.ThreadState.Wait
                            || thread.WaitReason != ThreadWaitReason.Suspended)
                        {
                            hasRunningThread = true;
                            break;
                        }
                    }
                    finally
                    {
                        thread.Dispose();
                    }
                }

                if (hasRunningThread)
                {
                    resumed.Add(entry.Process.Id);
                    _logger.LogWarning(
                        "Externally resumed process detected: pid {Pid} ({AppKey}) has active non-suspended thread(s); re-suspending",
                        entry.Process.Id, entry.AppKey);
                    var added = false;
                    try
                    {
                        entry.Handle.DangerousAddRef(ref added);
                        _ = NativeMethods.NtSuspendProcess(entry.Handle.DangerousGetHandle());
                    }
                    catch (ObjectDisposedException)
                    {
                        // handle already disposed concurrently
                    }
                    finally
                    {
                        if (added)
                        {
                            entry.Handle.DangerousRelease();
                        }
                    }
                }
            }
            catch
            {
                // exited or access denied
            }
        }

        return resumed;
    }

    private const int PROCESS_SET_QUOTA = 0x0100;

    [DllImport("kernel32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
    private static extern IntPtr CreateJobObjectW(IntPtr lpJobAttributes, string? lpName);

    [DllImport("kernel32.dll", SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool AssignProcessToJobObject(IntPtr hJob, IntPtr hProcess);

    [DllImport("kernel32.dll", SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool TerminateJobObject(IntPtr hJob, uint uExitCode);

    public int SuspendedCount
    {
        get { lock (_gate) return _suspendedByPid.Count; }
    }

    public bool IsSuspended(string appKey)
    {
        lock (_gate)
        {
            return _suspendedByPid.Values.Any(s =>
                string.Equals(s.AppKey, appKey, StringComparison.OrdinalIgnoreCase));
        }
    }

    /// <summary>Suspends every interactive process belonging to the app and its descendants. Returns the suspended count.</summary>
    public int SuspendProcessesForApp(string appKey)
    {
        if (string.IsNullOrEmpty(appKey))
        {
            return 0;
        }

        var windowsDir = Environment.GetFolderPath(Environment.SpecialFolder.Windows);
        var parentMap = NativeMethods.GetParentPidMap();
        var allProcesses = Process.GetProcesses();
        var matchedPids = new HashSet<int>();

        // First pass: identify root processes directly matching appKey.
        foreach (var process in allProcesses)
        {
            try
            {
                if (MatchesApp(process, appKey))
                {
                    matchedPids.Add(process.Id);
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "Suspend match failed for pid {Pid}", TryGetId(process));
            }
        }

        // Collect descendant PIDs whose ParentProcessId traces back to a matched PID.
        var targetPids = new HashSet<int>(matchedPids);
        if (matchedPids.Count > 0 && parentMap.Count > 0)
        {
            var childrenByParent = new Dictionary<int, List<int>>();
            foreach (var (pid, parentPid) in parentMap)
            {
                if (pid <= 0 || parentPid <= 0 || pid == parentPid)
                {
                    continue;
                }

                if (!childrenByParent.TryGetValue(parentPid, out var list))
                {
                    list = [];
                    childrenByParent[parentPid] = list;
                }

                list.Add(pid);
            }

            var queue = new Queue<int>(matchedPids);
            while (queue.Count > 0)
            {
                var current = queue.Dequeue();
                if (!childrenByParent.TryGetValue(current, out var children))
                {
                    continue;
                }

                foreach (var childPid in children)
                {
                    if (targetPids.Add(childPid))
                    {
                        queue.Enqueue(childPid);
                    }
                }
            }
        }

        var suspended = 0;
        foreach (var process in allProcesses)
        {
            // TrySuspend TRANSFERS ownership of `process` to the suspend table when it
            // stores it; only unowned objects may be disposed here. Disposing a stored
            // entry's Process breaks its later resume (HasExited throws after dispose)
            // and strands the app suspended forever.
            var stored = false;
            try
            {
                var pid = process.Id;
                if (!targetPids.Contains(pid))
                {
                    continue;
                }

                if (!matchedPids.Contains(pid) && !IsSafeToSuspendDescendant(process, windowsDir))
                {
                    continue;
                }

                lock (_gate)
                {
                    if (_suspendedByPid.TryGetValue(pid, out var existing))
                    {
                        // Already suspended (e.g. by the lockdown): retag as app-suspended
                        // so a later ExitLockdown does not resume it while still locked.
                        if (!string.Equals(existing.AppKey, appKey, StringComparison.OrdinalIgnoreCase))
                        {
                            _suspendedByPid[pid] = existing with { AppKey = appKey };
                        }

                        suspended++;
                        continue;
                    }
                }

                var count = TrySuspend(process, appKey);
                suspended += count;
                stored = count > 0;
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "Suspend match failed for pid {Pid}", TryGetId(process));
            }
            finally
            {
                if (!stored) process.Dispose();
            }
        }

        PurgeExited();
        return suspended;
    }

    private static bool IsSafeToSuspendDescendant(Process process, string windowsDir)
    {
        if (process.SessionId == 0)
        {
            return false;
        }

        var exeName = process.ProcessName + ".exe";
        if (NeverSuspendNames.Contains(exeName)
            || exeName.StartsWith("GuardPulse.Agent", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        try
        {
            var modulePath = process.MainModule?.FileName;
            if (!string.IsNullOrEmpty(modulePath)
                && !string.IsNullOrEmpty(windowsDir)
                && modulePath.StartsWith(windowsDir, StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }
        }
        catch (Exception ex) when (ex is Win32Exception or InvalidOperationException)
        {
            // access denied or exited: fall through
        }

        return true;
    }

    /// <summary>
    /// Dead-man lockdown: suspends every interactive process that is not system-critical
    /// (shell/OS essentials, anything running from the Windows directory, our own exes).
    /// Used when the session agent disappears while a lock decision is active.
    /// </summary>
    public int SuspendAllForLockdown()
    {
        var windowsDir = Environment.GetFolderPath(Environment.SpecialFolder.Windows);
        var suspended = 0;
        foreach (var process in Process.GetProcesses())
        {
            // Same ownership rule as SuspendProcessesForApp: stored entries belong to
            // the suspend table until they are resumed or found exited.
            var stored = false;
            try
            {
                if (process.SessionId == 0)
                {
                    continue; // never touch session-0 services
                }

                var exeName = process.ProcessName + ".exe";
                if (NeverSuspendNames.Contains(exeName)
                    || exeName.StartsWith("GuardPulse.Agent", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                try
                {
                    var modulePath = process.MainModule?.FileName;
                    if (!string.IsNullOrEmpty(modulePath)
                        && modulePath.StartsWith(windowsDir, StringComparison.OrdinalIgnoreCase))
                    {
                        continue; // OS/shell infrastructure lives in the Windows dir
                    }
                }
                catch (Exception ex) when (ex is Win32Exception or InvalidOperationException)
                {
                    // Protected OS helper (AccessDenied) or process exited during scan — skip safely.
                    continue;
                }

                lock (_gate)
                {
                    if (_suspendedByPid.ContainsKey(process.Id))
                    {
                        continue; // already held (app lock or an earlier lockdown pass)
                    }
                }

                var count = TrySuspend(process, LockdownTag);
                suspended += count;
                stored = count > 0;
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "Lockdown suspend failed for pid {Pid}", TryGetId(process));
            }
            finally
            {
                if (!stored) process.Dispose();
            }
        }

        PurgeExited();
        return suspended;
    }

    /// <summary>Resumes only lockdown-tagged processes; app-locked processes stay suspended.</summary>
    public void ExitLockdown()
    {
        List<SuspendedProcess> snapshot;
        lock (_gate) snapshot = _suspendedByPid.Where(kv => kv.Value.AppKey == LockdownTag).Select(kv => kv.Value).ToList();
        var (ok, failed) = ResumeEntriesWithResult(snapshot);
        lock (_gate) foreach (var entry in ok) _suspendedByPid.Remove(entry.Process.Id);
        foreach (var entry in ok) { entry.Handle.Dispose(); entry.Process.Dispose(); }
        if (ok.Count > 0) _logger.LogInformation("Lockdown lifted: resumed {Count} processes", ok.Count);
        if (failed.Count > 0) _logger.LogWarning("ExitLockdown kept {Count} failed pids for retry", failed.Count);
    }

    private int TrySuspend(Process process, string tag)
    {
        // Open + suspend + insert must be ATOMIC under _gate: a concurrent suspend
        // loop could otherwise insert the same pid between our table check and this
        // insert — double NtSuspend means one NtResume never resumes it, and the
        // overwritten entry would strand the first suspended handle forever.
        lock (_gate)
        {
            if (_suspendedByPid.ContainsKey(process.Id))
            {
                // Lost the race: the concurrent loop now owns this pid.
                return 0;
            }

            var handle = NativeMethods.OpenProcess(
                NativeMethods.PROCESS_SUSPEND_RESUME | NativeMethods.PROCESS_QUERY_LIMITED_INFORMATION,
                false,
                process.Id);
            if (handle == IntPtr.Zero)
            {
                _logger.LogWarning("Could not open pid {Pid} for suspend (win32 error {Error})",
                    process.Id, Marshal.GetLastWin32Error());
                return 0;
            }

            var safe = new Microsoft.Win32.SafeHandles.SafeProcessHandle(handle, true);
            var status = NativeMethods.NtSuspendProcess(safe.DangerousGetHandle());
            if (status != 0)
            {
                _logger.LogWarning("NtSuspendProcess failed for pid {Pid} (status 0x{Status:X8})", process.Id, status);
                safe.Dispose();
                return 0;
            }

            // The pid cannot appear in the table here: the insert above and every
            // reader/writer hold _gate, and we re-checked at entry.
            _suspendedByPid[process.Id] = new SuspendedProcess(tag, safe, process);
        }

        _logger.LogDebug("Suspended pid {Pid} for {Tag}", process.Id, tag);
        return 1;
    }

    /// <summary>True when at least one live interactive process belongs to the app.</summary>
    public bool HasMatchingProcesses(string appKey)
    {
        if (string.IsNullOrEmpty(appKey))
        {
            return false;
        }

        foreach (var process in Process.GetProcesses())
        {
            using (process)
            {
                try
                {
                    if (MatchesApp(process, appKey))
                    {
                        return true;
                    }
                }
                catch
                {
                    // ignore and continue
                }
            }
        }

        return false;
    }

    /// <summary>Used when suspension fails: terminates the app's processes instead.</summary>
    public void TerminateFallback(string appKey)
    {
        if (string.IsNullOrEmpty(appKey))
        {
            return;
        }

        foreach (var process in Process.GetProcesses())
        {
            using (process)
            {
                try
                {
                    if (!MatchesApp(process, appKey))
                    {
                        continue;
                    }

                    process.Kill(entireProcessTree: true);
                    _logger.LogWarning("Terminated pid {Pid} for {AppKey} (suspend fallback)", process.Id, appKey);
                }
                catch (Exception ex) when (ex is Win32Exception or InvalidOperationException)
                {
                    _logger.LogDebug(ex, "Terminate fallback failed for pid {Pid}", TryGetId(process));
                }
            }
        }
    }

    /// <summary>Resumes only the suspended processes belonging to one app (hello-path
    /// selective resume: ResumeAll would free OTHER still-locked apps until the next
    /// boundary re-suspension).</summary>
    public void ResumeProcessesForApp(string appKey)
    {
        if (string.IsNullOrEmpty(appKey)) return;
        List<SuspendedProcess> all;
        lock (_gate)
        {
            all = [.. _suspendedByPid.Values];
        }

        // Evaluate MatchesApp outside _gate so disk/PE/SHA-256 identity work
        // does not stall concurrent suspend/resume operations.
        var snapshot = all.Where(e =>
            string.Equals(e.AppKey, appKey, StringComparison.OrdinalIgnoreCase) || MatchesApp(e.Process, appKey)).ToList();

        var (ok, failed) = ResumeEntriesWithResult(snapshot);
        lock (_gate)
        {
            foreach (var entry in ok) _suspendedByPid.Remove(entry.Process.Id);
        }
        foreach (var entry in ok) { entry.Handle.Dispose(); entry.Process.Dispose(); }
        if (ok.Count > 0) _logger.LogDebug("Resumed {Count} processes for {AppKey}", ok.Count, appKey);
    }

    /// <summary>Resumes every process this suspender suspended.</summary>
    public void ResumeAll()
    {
        List<SuspendedProcess> snapshot;
        lock (_gate) snapshot = [.. _suspendedByPid.Values];
        var (ok, failed) = ResumeEntriesWithResult(snapshot);
        lock (_gate)
        {
            foreach (var entry in ok) _suspendedByPid.Remove(entry.Process.Id);
        }
        foreach (var entry in ok) { entry.Handle.Dispose(); entry.Process.Dispose(); }
        if (ok.Count > 0) _logger.LogDebug("Resumed {Count} processes", ok.Count);
        if (failed.Count > 0) _logger.LogWarning("ResumeAll kept {Count} failed pids for retry", failed.Count);
    }

    private void ResumeEntries(List<SuspendedProcess> toResume)
    {
        var (ok, failed) = ResumeEntriesWithResult(toResume);
        lock (_gate) foreach (var entry in ok) _suspendedByPid.Remove(entry.Process.Id);
        foreach (var entry in ok) { entry.Handle.Dispose(); entry.Process.Dispose(); }
    }

    private (List<SuspendedProcess> ok, List<SuspendedProcess> failed) ResumeEntriesWithResult(List<SuspendedProcess> toResume)
    {
        var ok = new List<SuspendedProcess>();
        var failed = new List<SuspendedProcess>();
        foreach (var entry in toResume)
        {
            var resumed = false;
            try
            {
                if (entry.Process.HasExited)
                {
                    resumed = true;
                }
                else
                {
                    var added = false;
                    try
                    {
                        entry.Handle.DangerousAddRef(ref added);
                        var status = NativeMethods.NtResumeProcess(entry.Handle.DangerousGetHandle());
                        if (status == 0) resumed = true;
                        else _logger.LogWarning("NtResumeProcess failed for pid {Pid} (status 0x{Status:X8})", entry.Process.Id, status);
                    }
                    catch (ObjectDisposedException)
                    {
                        // handle already disposed concurrently
                    }
                    finally
                    {
                        if (added)
                        {
                            entry.Handle.DangerousRelease();
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "Resume failed for pid {Pid}", entry.Process.Id);
            }
            if (resumed) ok.Add(entry);
            else failed.Add(entry);
        }
        return (ok, failed);
    }

    private bool MatchesApp(Process process, string appKey)
    {
        try
        {
            if (process.SessionId == 0)
            {
                return false; // never touch session-0 services
            }

            var exeName = process.ProcessName + ".exe";
            if (NeverSuspendNames.Contains(exeName))
            {
                return false;
            }

            // Self-exemption: never lock our own agent/service.
            if (exeName.StartsWith("GuardPulse.Agent", StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }

            string? modulePath = null;
            try
            {
                modulePath = process.MainModule?.FileName;
            }
            catch (Win32Exception)
            {
                // access denied (elevated/protected process) - only name-based bypass matching remains
            }
            catch (InvalidOperationException)
            {
                // process exited between enumeration and query
            }

            if (!string.IsNullOrEmpty(modulePath))
            {
                if (string.Equals(modulePath, appKey, StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }

                // Multi-signal identity match (PE OriginalFilename / Authenticode publisher / SHA-256 digest)
                // catches renamed copies of a blocked executable path. Metadata is cached before hashing
                // so hot-path scans never re-hash unchanged executables.
                if (File.Exists(appKey) && !BypassExeNames.ContainsKey(appKey))
                {
                    var targetId = ResolveIdentityCached(appKey);
                    var candidateId = ResolveIdentityCached(modulePath);
                    if (targetId is not null && candidateId is not null)
                    {
                        if (!string.IsNullOrEmpty(targetId.Digest)
                            && string.Equals(targetId.Digest, candidateId.Digest, StringComparison.OrdinalIgnoreCase))
                        {
                            return true;
                        }

                        if (!string.IsNullOrEmpty(targetId.OriginalFilename)
                            && !string.IsNullOrEmpty(candidateId.OriginalFilename)
                            && string.Equals(targetId.OriginalFilename, candidateId.OriginalFilename, StringComparison.OrdinalIgnoreCase)
                            && !string.IsNullOrEmpty(targetId.PublisherThumbprint)
                            && string.Equals(targetId.PublisherThumbprint, candidateId.PublisherThumbprint, StringComparison.OrdinalIgnoreCase))
                        {
                            return true;
                        }
                    }
                }
            }
            else
            {
                exeName = process.ProcessName.ToLowerInvariant() + ".exe";
            }

            if (BypassExeNames.TryGetValue(appKey, out var bypassExes))
            {
                var filePart = string.IsNullOrEmpty(modulePath)
                    ? exeName
                    : Path.GetFileName(modulePath);
                if (bypassExes.Contains(filePart, StringComparer.OrdinalIgnoreCase))
                {
                    return true;
                }

                // Copied/renamed bypass binaries (e.g., powershell.exe copied to foo.exe)
                // still carry the original PE OriginalFilename version resource.
                if (!string.IsNullOrEmpty(modulePath))
                {
                    try
                    {
                        var origName = FileVersionInfo.GetVersionInfo(modulePath).OriginalFilename;
                        if (!string.IsNullOrWhiteSpace(origName) &&
                            bypassExes.Contains(Path.GetFileName(origName.Trim()), StringComparer.OrdinalIgnoreCase))
                        {
                            return true;
                        }
                    }
                    catch
                    {
                        // unreadable version info or exited process
                    }
                }
            }

            // Path-based bypass rows (mirror InventoryScanner.MatchBypassRow):
            // control.exe is a Settings host, and \Windows\Installer\ +
            // unins*/_unins* are installer/uninstaller binaries. Without these,
            // an "Installers locked" / "Settings locked" policy never trips on
            // exactly the exes that remove apps or change settings.
            if (!string.IsNullOrEmpty(modulePath))
            {
                if (appKey == PolicyConstants.WINDOWS_SETTINGS_PACKAGE &&
                    string.Equals(Path.GetFileName(modulePath), "control.exe", StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }

                if (appKey == PolicyConstants.WINDOWS_INSTALLERS_PACKAGE)
                {
                    if (modulePath.Contains("\\Windows\\Installer\\", StringComparison.OrdinalIgnoreCase))
                    {
                        return true;
                    }

                    var fileLower = Path.GetFileName(modulePath).ToLowerInvariant();
                    if (fileLower.StartsWith("unins", StringComparison.Ordinal) ||
                        fileLower.StartsWith("_unins", StringComparison.Ordinal))
                    {
                        return true;
                    }
                }
            }

            return false;
        }
        catch
        {
            return false;
        }
    }

    private void PurgeExited()
    {
        List<int> dead = [];
        lock (_gate)
        {
            foreach (var (pid, entry) in _suspendedByPid)
            {
                try
                {
                    if (entry.Process.HasExited)
                    {
                        dead.Add(pid);
                    }
                }
                catch
                {
                    dead.Add(pid);
                }
            }

            foreach (var pid in dead)
            {
                if (_suspendedByPid.Remove(pid, out var entry))
                {
                    entry.Handle.Dispose();
                    entry.Process.Dispose();
                }
            }
        }
    }

    public void Dispose() => DisposeJobHandles();

    public void DisposeJobHandles()
    {
        List<IntPtr> handles;
        lock (_gate)
        {
            handles = [.. _jobHandlesByApp.Values];
            _jobHandlesByApp.Clear();
        }

        foreach (var handle in handles)
        {
            if (handle != IntPtr.Zero)
            {
                try { NativeMethods.CloseHandle(handle); } catch { }
            }
        }
    }

    private AppIdentityInfo? ResolveIdentityCached(string path)
    {
        try
        {
            var info = new FileInfo(path);
            if (!info.Exists)
            {
                return null;
            }

            var length = info.Length;
            var writeTicks = info.LastWriteTimeUtc.Ticks;
            lock (_identityCacheGate)
            {
                if (_identityCache.TryGetValue(path, out var cached)
                    && cached.Length == length
                    && cached.LastWriteTicksUtc == writeTicks)
                {
                    return cached.Identity;
                }
            }

            var resolved = _identityResolver.Resolve(path);
            lock (_identityCacheGate)
            {
                if (_identityCache.Count > 512)
                {
                    _identityCache.Clear();
                }

                _identityCache[path] = new CachedIdentity(length, writeTicks, resolved);
            }

            return resolved;
        }
        catch
        {
            return null;
        }
    }

    private static int TryGetId(Process process)
    {
        try
        {
            return process.Id;
        }
        catch
        {
            return -1;
        }
    }
}
