using System.IO;
using System.Runtime.InteropServices;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Interop;
using System.Windows.Media;
using System.Windows.Media.Animation;
using System.Windows.Media.Imaging;
using System.Windows.Shapes;
using System.Windows.Threading;

namespace GuardPulse.Agent.Session;

public partial class LockWindow : Window
{
    private const int PinLength = 6;
    private static readonly TimeSpan BlockedRefresh = TimeSpan.FromSeconds(1);
    private static Window? _hiddenOwner;

    private readonly PipeClient _pipe;
    private readonly DispatcherTimer _blockedTimer = new() { Interval = BlockedRefresh };
    private readonly DispatcherTimer _focusTimer = new() { Interval = BlockedRefresh };
    private readonly Ellipse[] _dots = new Ellipse[PinLength];
    private readonly Dictionary<string, ImageSource?> _iconCache = new(StringComparer.OrdinalIgnoreCase);
    private string _pin = "";
    private string _appKey = "";
    private long _blockedUntilMs;

    private static readonly string[] FocusChallengeWords =
    {
        "apple", "river", "stone", "cloud", "forest", "silver",
        "bridge", "candle", "planet", "window", "garden", "harbor",
        "meadow", "lantern", "compass", "pebble", "valley", "breeze",
        "shadow", "crystal", "beacon", "summit", "timber", "feather",
    };

    private bool _focusStrictActive;
    private long _focusUntilMs;
    private bool _focusChallengeRequired;
    private int _focusCooldownRemaining;
    private string _focusChallengePhrase = "";

    public LockWindow(PipeClient pipe)
    {
        _pipe = pipe;
        InitializeComponent();

        if (_hiddenOwner == null)
        {
            _hiddenOwner = new Window
            {
                Width = 1,
                Height = 1,
                Left = -20000,
                Top = -20000,
                WindowStyle = WindowStyle.None,
                ShowInTaskbar = false,
                ShowActivated = false
            };
            _hiddenOwner.Show();
            _hiddenOwner.Hide();
        }
        Owner = _hiddenOwner;

        _dots[0] = PinDot0; _dots[1] = PinDot1; _dots[2] = PinDot2;
        _dots[3] = PinDot3; _dots[4] = PinDot4; _dots[5] = PinDot5;
        _blockedTimer.Tick += (_, _) => RefreshBlockedText();
        _focusTimer.Tick += (_, _) => OnFocusTimerTick();
        ApplyLocalizedLabels();
        PreviewKeyDown += OnPreviewKeyDown;
        StateChanged += OnWindowStateChanged;
        // Something moved the wall (z-order/activation tricks, shell placement): snap
        // it back over the whole virtual desktop.
        LocationChanged += (_, _) =>
        {
            if (IsVisible && !_coveringDesktop) CoverVirtualDesktop();
        };
        SourceInitialized += (_, _) =>
        {
            DwmBlur.Enable(this, System.Windows.Media.Color.FromRgb(0xFC, 0xF8, 0xFB), 0.75);
        };
        CoverVirtualDesktop();
    }

    private bool _coveringDesktop;

    /// <summary>
    /// Covers the FULL virtual desktop (every monitor): a single-monitor Maximized
    /// window leaves the other screens usable while the wall is up. Explicit bounds
    /// require a Manual (Normal, non-maximized) state.
    /// </summary>
    private void CoverVirtualDesktop()
    {
        _coveringDesktop = true;
        try
        {
            if (WindowState != WindowState.Normal)
            {
                WindowState = WindowState.Normal;
            }

            WindowStyle = WindowStyle.None;
            Left = SystemParameters.VirtualScreenLeft;
            Top = SystemParameters.VirtualScreenTop;
            Width = SystemParameters.VirtualScreenWidth;
            Height = SystemParameters.VirtualScreenHeight;
        }
        finally
        {
            _coveringDesktop = false;
        }
    }

    public event Action? DesktopMinimized;
    public event Action<string, string?>? AskParentRequested;
    private readonly Dictionary<int, string> _minimizedByPid = new();
    private volatile bool _isMinimizingBlockedApp;
    private long _minimizeGuardUntilTick;

    public bool IsMinimizingBlockedApp =>
        _isMinimizingBlockedApp && Environment.TickCount64 < _minimizeGuardUntilTick;

    public string CurrentAppKey => _appKey;

    public void ShowFor(string appKey, string appLabel, string? reason)
    {
        _appKey = appKey; // needed so AskParent can name the locked app & hide-on-switch can match
        AppLabel.Text = appLabel;
        LoadAppIcon(appKey);
        ReasonText.Text = reason switch
        {
            "dailyLimit" => "Daily time limit reached",
            "sessionLimit" => "Session limit reached",
            "blockedSite" => "Blocked site",
            "manual" => "Locked by parent",
            "bypass" => "Restricted tool",
            "schedule" => "Outside allowed hours",
            "budget" => "Daily screen time is over",
            "notApproved" => "Not on the approved app list",
            _ => "Locked by parent"
        };
        ClearPin();
        RecoveryCodeBox.Text = "";
        RecoveryPanel.Visibility = Visibility.Collapsed;
        RecoveryStatusText.Visibility = Visibility.Collapsed;
        AskNoteBox.Text = "";
        AskReasonPanel.IsEnabled = true;
        WaitingPanel.Visibility = Visibility.Collapsed;
        AskParentButton.IsEnabled = true;
        RefreshBlockedText();
        RefreshFocusUi();
        CoverVirtualDesktop();

        if (!IsVisible)
        {
            Show();
        }

        InstallKeyboardHook();
        Topmost = false;
        Topmost = true;
        Activate();
        Focus();
    }

    public void HideLock()
    {
        UninstallKeyboardHook();
        _appKey = "";
        _blockedTimer.Stop();
        _focusTimer.Stop();
        ClearPin();
        RecoveryCodeBox.Text = "";
        RecoveryPanel.Visibility = Visibility.Collapsed;
        RecoveryStatusText.Visibility = Visibility.Collapsed;
        PruneMinimized();
        if (IsVisible) Hide();
    }

    /// <summary>Drops minimized-window entries whose process has exited, so the
    /// table never grows with dead PIDs across repeated hide paths.</summary>
    private void PruneMinimized()
    {
        if (_minimizedByPid.Count == 0) return;
        var dead = new List<int>();
        foreach (var pid in _minimizedByPid.Keys)
        {
            bool alive;
            try
            {
                using var proc = System.Diagnostics.Process.GetProcessById(pid);
                alive = !proc.HasExited;
            }
            catch
            {
                alive = false;
            }

            if (!alive) dead.Add(pid);
        }

        foreach (var pid in dead) _minimizedByPid.Remove(pid);
    }

    /// <summary>Clears all tracked minimized windows (explicit service unlock):
    /// every entry is restored-or-dead, so nothing must survive the unlock.</summary>
    public void ClearMinimized()
    {
        _minimizedByPid.Clear();
    }

    /// <summary>Uncloaks and restores EVERY minimized blocked app (used on unlock while
    /// the wall was in HoldDesktop, where CurrentAppKey is empty and per-key restore
    /// would leave the blocked app cloaked and invisible).</summary>
    public void RestoreAllMinimized()
    {
        if (_minimizedByPid.Count == 0) return;
        foreach (var pid in _minimizedByPid.Keys.ToList())
        {
            try
            {
                using var proc = System.Diagnostics.Process.GetProcessById(pid);
                var hwnd = proc.MainWindowHandle;
                if (hwnd != IntPtr.Zero)
                {
                    ShowWindow(hwnd, SwRestore);
                    CloakWindow(hwnd, cloak: false);
                }
            }
            catch
            {
                // pid gone: nothing to restore
            }
        }

        _minimizedByPid.Clear();
    }

    /// <summary>
    /// Full-desktop hold: keeps the wall visible across every monitor without naming a
    /// locked app (used while a suspended/blocked app is still running behind an allowed
    /// foreground window — the wall must not auto-hide just because focus moved).
    /// The wall still hides via its own PIN success / service unlock paths.
    /// </summary>
    public void HoldDesktop()
    {
        if (_appKey.Length > 0)
        {
            AppLabel.Text = "Protected apps are locked";
            ReasonText.Text = "Locked by parent";
            ClearPin();
        }

        _appKey = "";
        RefreshBlockedText();
        CoverVirtualDesktop();

        if (!IsVisible)
        {
            Show();
        }

        InstallKeyboardHook();
        Topmost = false;
        Topmost = true;
        Activate();
        Focus();
    }

    private void OnWindowStateChanged(object? sender, EventArgs e)
    {
        if (WindowState == WindowState.Minimized)
        {
            // An external minimize (taskbar, Win+D handled by the shell) must
            // never hand the desktop back: cloak + minimize the blocked app and
            // restore the wall instead of staying minimized/hidden.
            DesktopMinimized?.Invoke();
            var key = _appKey;
            if (!string.IsNullOrEmpty(key))
            {
                MinimizeBlockedApp(key);
            }

            WindowState = WindowState.Normal;
            CoverVirtualDesktop();
            Topmost = false;
            Topmost = true;
            Activate();
            Focus();
        }
        else
        {
            // Manual/Normal: re-snap over the virtual desktop instead of restoring
            // a single-monitor Maximized state.
            CoverVirtualDesktop();
            Topmost = false;
            Topmost = true;
            Activate();
            Focus();
        }
    }

    public void MinimizeBlockedApp(string appKey)
    {
        if (string.IsNullOrEmpty(appKey)) return;
        _minimizeGuardUntilTick = Environment.TickCount64 + 400;
        _isMinimizingBlockedApp = true;
        try
        {
            foreach (var process in System.Diagnostics.Process.GetProcesses())
            {
                using (process)
                {
                    if (!MatchesAppKey(process, appKey)) continue;
                    if (process.HasExited) continue;
                    var pid = process.Id;
                    _minimizedByPid[pid] = appKey;

                    try
                    {
                        var hwnd = process.MainWindowHandle;
                        if (hwnd != IntPtr.Zero && IsWindowVisible(hwnd))
                        {
                            CloakWindow(hwnd, true);
                            ShowWindow(hwnd, SwMinimize);
                        }
                    }
                    catch { }

                    EnumWindows((hwnd, _) =>
                    {
                        try
                        {
                            GetWindowThreadProcessId(hwnd, out var winPid);
                            if (winPid == (uint)pid && IsWindowVisible(hwnd))
                            {
                                CloakWindow(hwnd, true);
                                ShowWindow(hwnd, SwMinimize);
                            }
                        }
                        catch { }

                        return true;
                    }, IntPtr.Zero);
                }
            }
        }
        catch { }
        finally
        {
            _isMinimizingBlockedApp = false;
        }
    }

    public void RestoreMinimized(string appKey)
    {
        if (string.IsNullOrEmpty(appKey) || _minimizedByPid.Count == 0) return;
        var pids = _minimizedByPid.Where(kv => string.Equals(kv.Value, appKey, StringComparison.OrdinalIgnoreCase))
            .Select(kv => kv.Key).ToList();
        foreach (var pid in pids)
        {
            try
            {
                try
                {
                    using var proc = System.Diagnostics.Process.GetProcessById(pid);
                    var hwnd = proc.MainWindowHandle;
                    if (hwnd != IntPtr.Zero)
                    {
                        CloakWindow(hwnd, false);
                        ShowWindow(hwnd, SwRestore);
                    }
                }
                catch { }

                EnumWindows((hwnd, _) =>
                {
                    try
                    {
                        GetWindowThreadProcessId(hwnd, out var winPid);
                        if (winPid == (uint)pid)
                        {
                            CloakWindow(hwnd, false);
                            ShowWindow(hwnd, SwRestore);
                        }
                    }
                    catch { }

                    return true;
                }, IntPtr.Zero);
            }
            catch { }

            _minimizedByPid.Remove(pid);
        }
    }

    /// <summary>Win+D / Escape shell gesture: cloak + minimize the blocked app's
    /// windows but NEVER hide the wall itself. The wall lifts only on service
    /// unlock (or Alt+F4 close after verified process exit), so a shell gesture
    /// must leave it up.</summary>
    public void TriggerShowDesktop()
    {
        DesktopMinimized?.Invoke();
        var key = _appKey;
        if (!string.IsNullOrEmpty(key))
        {
            MinimizeBlockedApp(key);
        }

        // Keep the wall visible: re-assert it over the virtual desktop instead
        // of minimizing/hiding (a minimized wall would hand the desktop back).
        Reassert();
    }

    private static bool MatchesAppKey(System.Diagnostics.Process process, string appKey)
    {
        if (appKey.StartsWith("pid:", StringComparison.OrdinalIgnoreCase)
            && int.TryParse(appKey.AsSpan("pid:".Length), out var targetPid))
        {
            try
            {
                return process.Id == targetPid;
            }
            catch
            {
                return false;
            }
        }

        var exePath = string.Empty;
        try
        {
            exePath = process.MainModule?.FileName ?? string.Empty;
        }
        catch
        {
            // Elevated/protected processes throw Win32Exception on MainModule; fall back to ProcessName.
        }

        if (!string.IsNullOrEmpty(exePath) && string.Equals(exePath, appKey, StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        var fileName = !string.IsNullOrEmpty(exePath)
            ? System.IO.Path.GetFileName(exePath)
            : string.Empty;

        if (string.IsNullOrEmpty(fileName))
        {
            try
            {
                var procName = process.ProcessName;
                if (!string.IsNullOrEmpty(procName))
                {
                    fileName = procName + ".exe";
                }
            }
            catch
            {
                return false;
            }
        }

        if (string.IsNullOrEmpty(fileName)) return false;

        if (appKey.StartsWith("guardpulse.windows.", StringComparison.OrdinalIgnoreCase))
        {
            var bypassNames = appKey switch
            {
                "guardpulse.windows.taskmgr" => new[] { "taskmgr.exe" },
                "guardpulse.windows.commandline" => new[] { "cmd.exe", "powershell.exe", "pwsh.exe", "wt.exe", "windowsterminal.exe", "conhost.exe" },
                "guardpulse.windows.registry" => new[] { "regedit.exe", "regedt32.exe" },
                "guardpulse.windows.settings" => new[] { "systemsettings.exe" },
                "guardpulse.windows.installers" => new[] { "msiexec.exe" },
                _ => Array.Empty<string>()
            };
            foreach (var n in bypassNames)
            {
                if (string.Equals(fileName, n, StringComparison.OrdinalIgnoreCase)) return true;
            }

            return false;
        }

        if (appKey.StartsWith("process:", StringComparison.OrdinalIgnoreCase))
        {
            var expectedProc = appKey["process:".Length..];
            var procNoExt = System.IO.Path.GetFileNameWithoutExtension(fileName);
            return string.Equals(procNoExt, expectedProc, StringComparison.OrdinalIgnoreCase);
        }

        var appFileName = System.IO.Path.GetFileName(appKey);
        return !string.IsNullOrEmpty(appFileName)
            && string.Equals(fileName, appFileName, StringComparison.OrdinalIgnoreCase);
    }

    /// <summary>
    /// Re-asserts topmost + activation for the visible overlay. Called when a foreign
    /// process takes foreground while the lock is up (z-order/activation tricks, input
    /// races); a no-op when the overlay is not showing.
    /// </summary>
    public void Reassert()
    {
        if (!IsVisible)
        {
            return;
        }

        CoverVirtualDesktop();
        Topmost = false;
        Topmost = true;
        Activate();
        Focus();
    }

    public void UpdatePinState(bool configured, long blockedUntilMs)
    {
        var wasBlocked = _blockedUntilMs > DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        _blockedUntilMs = blockedUntilMs;
        if (blockedUntilMs > 0)
        {
            if (!_blockedTimer.IsEnabled) _blockedTimer.Start();
        }
        else
        {
            _blockedTimer.Stop();
        }

        RefreshBlockedText();
        if (!wasBlocked && blockedUntilMs > DateTimeOffset.UtcNow.ToUnixTimeMilliseconds())
        {
            ShowWrongPinFeedback();
        }

        if (!configured && IsVisible)
        {
            ReasonText.Text = "A parent PIN must be set from the parent app first";
        }
    }

    private void RefreshBlockedText()
    {
        var remaining = _blockedUntilMs - DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        if (remaining > 0)
        {
            BlockedText.Text = $"Too many attempts. Try again in {remaining / 1000 + 1}s";
            BlockedText.Visibility = Visibility.Visible;
            KeypadGrid.IsEnabled = false;
        }
        else
        {
            BlockedText.Text = "";
            BlockedText.Visibility = Visibility.Collapsed;
            KeypadGrid.IsEnabled = true;
        }
    }

    private void OnKeypad(object sender, RoutedEventArgs e)
    {
        if (sender is Button { Content: string key } && key.Length > 0 && char.IsDigit(key[0]))
        {
            AppendPinDigit(key[0]);
        }
    }

    private void OnKeyClear(object sender, RoutedEventArgs e) => ClearPin();

    private void OnKeyBack(object sender, RoutedEventArgs e) => RemoveLastPinDigit();

    private void AppendPinDigit(char digit)
    {
        if (_blockedUntilMs > DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()) return;
        if (_pin.Length < PinLength) _pin += digit;
        RenderPin();
        if (_pin.Length == PinLength)
        {
            _pipe.SendPin(_pin);
            ClearPin();
        }
    }

    private void RemoveLastPinDigit()
    {
        if (_blockedUntilMs > DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()) return;
        if (_pin.Length > 0) _pin = _pin[..^1];
        RenderPin();
    }

    private void OnPreviewKeyDown(object sender, KeyEventArgs e)
    {
        if (!IsVisible) return;
        if ((Keyboard.IsKeyDown(Key.LeftAlt) || Keyboard.IsKeyDown(Key.RightAlt))
            && (e.Key == Key.F4 || e.SystemKey == Key.F4))
        {
            e.Handled = true;
            CloseBlockedApp(_appKey);
            return;
        }

        if (e.Key == Key.System || e.Key == Key.D)
        {
            var sysKey = e.SystemKey == Key.None ? e.Key : e.SystemKey;
            if (sysKey == Key.D && (Keyboard.IsKeyDown(Key.LWin) || Keyboard.IsKeyDown(Key.RWin)))
            {
                e.Handled = true;
                TriggerShowDesktop();
                return;
            }
        }

        if (e.Key == Key.Escape)
        {
            e.Handled = true;
            TriggerShowDesktop();
            return;
        }

        if (AskNoteBox.IsKeyboardFocusWithin
            || RecoveryCodeBox.IsKeyboardFocusWithin
            || FocusChallengeBox.IsKeyboardFocusWithin)
        {
            return;
        }

        if (_focusStrictActive || _blockedUntilMs > DateTimeOffset.UtcNow.ToUnixTimeMilliseconds())
        {
            e.Handled = true;
            return;
        }

        if (e.Key >= Key.D0 && e.Key <= Key.D9 || e.Key >= Key.NumPad0 && e.Key <= Key.NumPad9)
        {
            var digit = ((int)e.Key - (int)Key.D0) % 10;
            AppendPinDigit((char)('0' + digit));
            e.Handled = true;
        }
        else if (e.Key == Key.Back)
        {
            RemoveLastPinDigit();
            e.Handled = true;
        }
    }

    private void OnReasonChipClick(object sender, RoutedEventArgs e)
    {
        if (sender is Button { Tag: string reason })
        {
            AskNoteBox.Text = string.Equals(AskNoteBox.Text.Trim(), reason, StringComparison.Ordinal)
                ? ""
                : reason;
            AskNoteBox.CaretIndex = AskNoteBox.Text.Length;
        }
    }

    private void OnAskNoteTextChanged(object sender, TextChangedEventArgs e)
    {
        AskNotePlaceholder.Visibility = string.IsNullOrEmpty(AskNoteBox.Text)
            ? Visibility.Visible
            : Visibility.Collapsed;
    }

    private void OnAskParent(object sender, RoutedEventArgs e)
    {
        var rawNote = AskNoteBox.Text.Trim();
        var note = string.IsNullOrEmpty(rawNote) ? null : rawNote;
        if (!string.IsNullOrEmpty(_appKey))
        {
            _pipe.SendAskParent(_appKey, note);
            AskParentRequested?.Invoke(_appKey, note);
        }
        WaitingPanel.Visibility = Visibility.Visible;
        AskParentButton.IsEnabled = false;
        AskReasonPanel.IsEnabled = false;
    }

    private void ClearPin()
    {
        _pin = "";
        RenderPin();
    }

    private void RenderPin()
    {
        for (var i = 0; i < _dots.Length; i++)
        {
            _dots[i].Fill = i < _pin.Length
                ? (Brush)FindResource("Brush.Primary")
                : Brushes.Transparent;
        }
    }

    private void ShowWrongPinFeedback()
    {
        ErrorText.Opacity = 1;
        var shake = new DoubleAnimationUsingKeyFrames { Duration = TimeSpan.FromSeconds(0.4) };
        var offsets = new[] { -4, 4, -4, 4, -2, 2, 0 };
        for (var i = 0; i < offsets.Length; i++)
        {
            shake.KeyFrames.Add(new LinearDoubleKeyFrame(offsets[i],
                KeyTime.FromTimeSpan(TimeSpan.FromSeconds(0.05 * i))));
        }

        PinRowShake.BeginAnimation(TranslateTransform.XProperty, shake);
    }

    public void CloseBlockedApp(string appKey)
    {
        // Empty key (HoldDesktop cleared it after an app switch) means we cannot
        // verify any process exit: treat as still-alive and keep the wall up.
        // Hiding here was a protection bypass (Alt+F4 during HoldDesktop).
        if (string.IsNullOrEmpty(appKey)) { Reassert(); return; }
        try
        {
            var matchedPids = new List<int>();
            foreach (var process in System.Diagnostics.Process.GetProcesses())
            {
                bool isMatch = false;
                int pid = -1;
                try
                {
                    pid = process.Id;
                    isMatch = MatchesAppKey(process, appKey);
                }
                catch { }

                process.Dispose();

                if (!isMatch || pid < 0) continue;
                matchedPids.Add(pid);
                try
                {
                    using var target = System.Diagnostics.Process.GetProcessById(pid);
                    if (target.HasExited) continue;
                    if (target.CloseMainWindow())
                    {
                        if (target.WaitForExit(1000)) continue;
                    }
                    target.Kill(entireProcessTree: true);
                }
                catch { }
            }

            // Alt+F4 / close hides the wall ONLY after verified process exit:
            // if no process could be matched (e.g. elevated target), treat as
            // still alive so the wall stays up; otherwise poll HasExited with
            // a 2s timeout.
            var deadline = Environment.TickCount64 + 2000;
            var stillAlive = matchedPids.Count == 0;
            foreach (var pid in matchedPids)
            {
                try
                {
                    using var proc = System.Diagnostics.Process.GetProcessById(pid);
                    while (!proc.HasExited && Environment.TickCount64 < deadline)
                    {
                        Thread.Sleep(50);
                    }

                    if (!proc.HasExited) stillAlive = true;
                }
                catch (ArgumentException)
                {
                    // pid gone: exited, as required
                }
                catch { }
            }

            PruneMinimized();
            if (stillAlive)
            {
                // The app survived the close attempt: keep the wall up.
                Reassert();
                return;
            }

            ClearMinimized();
            HideLock();
        }
        catch
        {
            // Verification path itself failed: keep the wall up (fail closed) —
            // hiding here was an Alt+F4 bypass when no process could be matched.
            Reassert();
        }
    }

    private void LoadAppIcon(string appKey)
    {
        try
        {
            if (!_iconCache.TryGetValue(appKey, out var icon))
            {
                icon = null;
                if (appKey.Contains(".exe", StringComparison.OrdinalIgnoreCase)
                    && File.Exists(appKey))
                {
                    using var extracted = System.Drawing.Icon.ExtractAssociatedIcon(appKey);
                    if (extracted != null)
                    {
                        using var bitmap = extracted.ToBitmap();
                        using var stream = new MemoryStream();
                        bitmap.Save(stream, System.Drawing.Imaging.ImageFormat.Png);
                        stream.Position = 0;
                        icon = System.Windows.Media.Imaging.BitmapFrame.Create(
                            stream,
                            System.Windows.Media.Imaging.BitmapCreateOptions.None,
                            System.Windows.Media.Imaging.BitmapCacheOption.OnLoad);
                    }
                }

                _iconCache[appKey] = icon;
            }

            if (icon != null)
            {
                AppIcon.Source = icon;
                AppIcon.Visibility = Visibility.Visible;
            }
            else
            {
                AppIcon.Source = null;
                AppIcon.Visibility = Visibility.Collapsed;
            }
        }
        catch
        {
            AppIcon.Source = null;
            AppIcon.Visibility = Visibility.Collapsed;
        }
    }

    protected override void OnClosing(System.ComponentModel.CancelEventArgs e)
    {
        if (IsEnabledForClose)
        {
            UninstallKeyboardHook();
            base.OnClosing(e);
            return;
        }

        e.Cancel = true;
        var key = _appKey;
        CloseBlockedApp(key);
    }

    private const int SwMinimize = 6;
    private const int SwRestore = 9;
    private const int DwmwaCloak = 13;
    private const int DwmwaForceIconicRepresentation = 7;

    private static void CloakWindow(IntPtr hwnd, bool cloak)
    {
        try
        {
            int val = cloak ? 1 : 0;
            _ = DwmSetWindowAttribute(hwnd, DwmwaCloak, ref val, sizeof(int));
            _ = DwmSetWindowAttribute(hwnd, DwmwaForceIconicRepresentation, ref val, sizeof(int));
        }
        catch { }
    }

    [DllImport("dwmapi.dll")]
    private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int attrValue, int attrSize);

    [DllImport("user32.dll")]
    private static extern bool ShowWindow(IntPtr hwnd, int cmdShow);

    [DllImport("user32.dll")]
    private static extern bool EnumWindows(EnumWindowsProc callback, IntPtr param);

    [DllImport("user32.dll")]
    private static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint pid);

    [DllImport("user32.dll")]
    private static extern bool IsWindowVisible(IntPtr hwnd);

    private delegate bool EnumWindowsProc(IntPtr hwnd, IntPtr param);

    private bool IsEnabledForClose { get; set; }
    private bool _teardown;

    public void ForceClose()
    {
        IsEnabledForClose = true;
        Close();
    }

    /// <summary>Stops the PIN-blocked countdown and destroys the hidden owner
    /// window (called on app exit so neither outlives the session agent).</summary>
    private const int WhKeyboardLl = 13;
    private const int WmKeyDown = 0x0100;
    private const int WmSysKeyDown = 0x0104;
    private const uint VkTab = 0x09;
    private const uint VkLeft = 0x25;
    private const uint VkRight = 0x27;
    private const uint VkD = 0x44;
    private const int VkLWin = 0x5B;
    private const int VkRWin = 0x5C;
    private const int VkControl = 0x11;
    private const int VkLControl = 0xA2;
    private const int VkRControl = 0xA3;
    private const int VkMenu = 0x12;
    private const int VkLMenu = 0xA4;
    private const int VkRMenu = 0xA5;
    private const uint LlkhfAltDown = 0x20;

    private nint _keyboardHook;
    private LowLevelKeyboardProc? _keyboardHookProc;

    private void InstallKeyboardHook()
    {
        if (_keyboardHook != nint.Zero) return;
        _keyboardHookProc ??= OnLowLevelKeyboard;
        var mod = GetModuleHandle(null);
        _keyboardHook = SetWindowsHookEx(WhKeyboardLl, _keyboardHookProc, mod, 0);
    }

    private void UninstallKeyboardHook()
    {
        if (_keyboardHook == nint.Zero) return;
        UnhookWindowsHookEx(_keyboardHook);
        _keyboardHook = nint.Zero;
    }

    private nint OnLowLevelKeyboard(int nCode, nint wParam, nint lParam)
    {
        if (nCode >= 0 && IsVisible && (wParam == WmKeyDown || wParam == WmSysKeyDown))
        {
            var kbd = Marshal.PtrToStructure<KBDLLHOOKSTRUCT>(lParam);
            var winDown = IsKeyDown(VkLWin) || IsKeyDown(VkRWin);
            var ctrlDown = IsKeyDown(VkControl) || IsKeyDown(VkLControl) || IsKeyDown(VkRControl);
            var altDown = (kbd.flags & LlkhfAltDown) != 0
                || IsKeyDown(VkMenu) || IsKeyDown(VkLMenu) || IsKeyDown(VkRMenu);

            var block =
                (winDown && kbd.vkCode == VkTab) ||
                (winDown && kbd.vkCode == VkD) ||
                (winDown && ctrlDown && (kbd.vkCode == VkLeft || kbd.vkCode == VkRight)) ||
                (altDown && kbd.vkCode == VkTab);

            if (block)
            {
                return 1;
            }
        }

        return CallNextHookEx(_keyboardHook, nCode, wParam, lParam);
    }

    private static bool IsKeyDown(int vk) => (GetAsyncKeyState(vk) & 0x8000) != 0;

    private delegate nint LowLevelKeyboardProc(int nCode, nint wParam, nint lParam);

    [StructLayout(LayoutKind.Sequential)]
    private struct KBDLLHOOKSTRUCT
    {
        public uint vkCode;
        public uint scanCode;
        public uint flags;
        public uint time;
        public nint dwExtraInfo;
    }

    [DllImport("user32.dll", SetLastError = true)]
    private static extern nint SetWindowsHookEx(int idHook, LowLevelKeyboardProc lpfn, nint hMod, uint dwThreadId);

    [DllImport("user32.dll", SetLastError = true)]
    private static extern bool UnhookWindowsHookEx(nint hhk);

    [DllImport("user32.dll")]
    private static extern nint CallNextHookEx(nint hhk, int nCode, nint wParam, nint lParam);

    [DllImport("user32.dll")]
    private static extern short GetAsyncKeyState(int vKey);

    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern nint GetModuleHandle(string? lpModuleName);

    private void ApplyLocalizedLabels()
    {
        RecoveryToggleButton.Content = Localization.Get("lock.recoveryToggle", "Use Offline Recovery Code");
        RecoverySubmitButton.Content = Localization.Get("lock.recoverySubmit", "Verify Code");
        FocusChallengePromptLabel.Text = Localization.Get("lock.focusChallengePrompt", "Type this phrase to override:");
        FocusSubmitOverrideButton.Content = Localization.Get("lock.focusChallengeSubmit", "Submit Override");
        FocusChallengeErrorText.Text = Localization.Get("lock.focusChallengeMismatch", "Phrase does not match. Try again.");
    }

    public void SetFocusState(bool strictActive, long untilMs, bool challengeRequired)
    {
        var wasStrict = _focusStrictActive;
        _focusStrictActive = strictActive;
        _focusUntilMs = untilMs;
        _focusChallengeRequired = challengeRequired;

        if (!strictActive)
        {
            _focusCooldownRemaining = 0;
            _focusChallengePhrase = "";
            _focusTimer.Stop();
        }
        else if (!wasStrict)
        {
            _focusCooldownRemaining = 0;
            _focusChallengePhrase = "";
            FocusChallengeBox.Text = "";
            FocusChallengePanel.Visibility = Visibility.Collapsed;
            FocusChallengeErrorText.Visibility = Visibility.Collapsed;
            FocusStatusText.Visibility = Visibility.Collapsed;
            FocusOverrideButton.IsEnabled = true;
            FocusOverrideButton.Visibility = Visibility.Visible;
            FocusOverrideButton.Content = Localization.Get("lock.focusEmergencyOverride", "Emergency Override (60s cooldown)");
        }

        RefreshFocusUi();
    }

    private void RefreshFocusUi()
    {
        if (_focusStrictActive)
        {
            PinSection.Visibility = Visibility.Collapsed;
            KeypadGrid.IsEnabled = false;
            FocusLockPanel.Visibility = Visibility.Visible;
            UpdateFocusCountdownText();
            if (!_focusTimer.IsEnabled) _focusTimer.Start();
        }
        else
        {
            FocusLockPanel.Visibility = Visibility.Collapsed;
            PinSection.Visibility = Visibility.Visible;
            KeypadGrid.IsEnabled = _blockedUntilMs <= DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
            _focusTimer.Stop();
        }
    }

    private void UpdateFocusCountdownText()
    {
        if (_focusUntilMs > 0)
        {
            var remMs = Math.Max(0, _focusUntilMs - DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
            var ts = TimeSpan.FromMilliseconds(remMs);
            var formatted = ts.TotalHours >= 1
                ? $"{(int)ts.TotalHours}:{ts.Minutes:D2}:{ts.Seconds:D2}"
                : $"{ts.Minutes:D2}:{ts.Seconds:D2}";
            FocusCountdownText.Text = string.Format(
                Localization.Get("lock.focusRemaining", "Focus lock remaining: {0}"),
                formatted);
        }
        else
        {
            FocusCountdownText.Text = Localization.Get("lock.focusActive", "Strict Focus Lock active");
        }
    }

    private void OnFocusTimerTick()
    {
        if (!_focusStrictActive)
        {
            _focusTimer.Stop();
            return;
        }

        UpdateFocusCountdownText();

        if (_focusCooldownRemaining > 0)
        {
            _focusCooldownRemaining--;
            if (_focusCooldownRemaining > 0)
            {
                FocusOverrideButton.Content = string.Format(
                    Localization.Get("lock.focusCooldown", "Cooldown: {0}s"),
                    _focusCooldownRemaining);
            }
            else
            {
                if (_focusChallengeRequired)
                {
                    ShowFocusChallenge();
                }
                else
                {
                    FocusOverrideButton.Visibility = Visibility.Collapsed;
                    _pipe.SendFocusOverride("");
                    FocusStatusText.Text = Localization.Get("lock.focusOverrideSent", "Override submitted. Waiting for service...");
                    FocusStatusText.Visibility = Visibility.Visible;
                }
            }
        }
    }

    private void OnFocusOverrideClick(object sender, RoutedEventArgs e)
    {
        if (!_focusStrictActive || _focusCooldownRemaining > 0) return;
        _focusCooldownRemaining = 60;
        FocusOverrideButton.IsEnabled = false;
        FocusOverrideButton.Content = string.Format(
            Localization.Get("lock.focusCooldown", "Cooldown: {0}s"),
            _focusCooldownRemaining);
        if (!_focusTimer.IsEnabled) _focusTimer.Start();
    }

    private void ShowFocusChallenge()
    {
        var words = new string[4];
        for (var i = 0; i < words.Length; i++)
        {
            words[i] = FocusChallengeWords[Random.Shared.Next(FocusChallengeWords.Length)];
        }

        _focusChallengePhrase = string.Join(' ', words);
        FocusChallengePhraseText.Text = _focusChallengePhrase;
        FocusChallengeBox.Text = "";
        FocusChallengeErrorText.Visibility = Visibility.Collapsed;
        FocusOverrideButton.Visibility = Visibility.Collapsed;
        FocusChallengePanel.Visibility = Visibility.Visible;
        FocusSubmitOverrideButton.IsEnabled = true;
        FocusChallengeBox.Focus();
    }

    private void OnFocusChallengeKeyDown(object sender, KeyEventArgs e)
    {
        if (e.Key == Key.Enter)
        {
            e.Handled = true;
            SubmitFocusOverride();
        }
    }

    private void OnFocusSubmitOverrideClick(object sender, RoutedEventArgs e) => SubmitFocusOverride();

    private void SubmitFocusOverride()
    {
        var typed = FocusChallengeBox.Text.Trim();
        if (!string.Equals(typed, _focusChallengePhrase, StringComparison.OrdinalIgnoreCase))
        {
            FocusChallengeErrorText.Visibility = Visibility.Visible;
            return;
        }

        FocusChallengeErrorText.Visibility = Visibility.Collapsed;
        FocusSubmitOverrideButton.IsEnabled = false;
        FocusChallengeBox.IsEnabled = false;
        _pipe.SendFocusOverride(_focusChallengePhrase);
        FocusStatusText.Text = Localization.Get("lock.focusOverrideSent", "Override submitted. Waiting for service...");
        FocusStatusText.Visibility = Visibility.Visible;
    }

    private void OnRecoveryToggleClick(object sender, RoutedEventArgs e)
    {
        if (RecoveryPanel.Visibility == Visibility.Visible)
        {
            RecoveryPanel.Visibility = Visibility.Collapsed;
        }
        else
        {
            RecoveryPanel.Visibility = Visibility.Visible;
            RecoveryStatusText.Visibility = Visibility.Collapsed;
            RecoveryCodeBox.Focus();
        }
    }

    private void OnRecoveryCodeKeyDown(object sender, KeyEventArgs e)
    {
        if (e.Key == Key.Enter)
        {
            e.Handled = true;
            SubmitRecoveryCode();
        }
    }

    private void OnRecoverySubmitClick(object sender, RoutedEventArgs e) => SubmitRecoveryCode();

    private void SubmitRecoveryCode()
    {
        var code = RecoveryCodeBox.Text.Trim();
        if (string.IsNullOrEmpty(code)) return;

        _pipe.SendRecoveryCode(code);
        RecoveryCodeBox.Text = "";
        RecoveryStatusText.Text = Localization.Get("lock.recoverySent", "Recovery code submitted...");
        RecoveryStatusText.Visibility = Visibility.Visible;
    }

    /// <summary>
    /// Captures the full virtual screen, downscales to max 960px width, and
    /// JPEG-encodes to &lt;= 180 KB base64.
    /// </summary>
    public static string? CaptureBlurredDesktopBase64()
    {
        var bounds = System.Windows.Forms.SystemInformation.VirtualScreen;
        if (bounds.Width <= 0 || bounds.Height <= 0) return null;

        using var raw = new System.Drawing.Bitmap(
            bounds.Width, bounds.Height, System.Drawing.Imaging.PixelFormat.Format24bppRgb);
        using (var g = System.Drawing.Graphics.FromImage(raw))
        {
            g.CopyFromScreen(bounds.Left, bounds.Top, 0, 0, bounds.Size);
        }

        var targetW = bounds.Width > 960 ? 960 : bounds.Width;
        var targetH = Math.Max(1, (int)Math.Round(bounds.Height * (targetW / (double)bounds.Width)));

        using var scaled = DownscaleBitmap(raw, targetW, targetH);

        const int maxBase64Bytes = 180 * 1024;
        var jpegCodec = System.Drawing.Imaging.ImageCodecInfo.GetImageEncoders()
            .FirstOrDefault(c => c.FormatID == System.Drawing.Imaging.ImageFormat.Jpeg.Guid);

        var current = scaled;
        var ownsCurrent = false;
        try
        {
            for (var attempt = 0; attempt < 3; attempt++)
            {
                foreach (var quality in new[] { 75L, 55L, 35L, 20L })
                {
                    using var ms = new MemoryStream();
                    if (jpegCodec is not null)
                    {
                        using var encParams = new System.Drawing.Imaging.EncoderParameters(1);
                        encParams.Param[0] = new System.Drawing.Imaging.EncoderParameter(
                            System.Drawing.Imaging.Encoder.Quality, quality);
                        current.Save(ms, jpegCodec, encParams);
                    }
                    else
                    {
                        current.Save(ms, System.Drawing.Imaging.ImageFormat.Jpeg);
                    }

                    var expectedB64Len = ((ms.Length + 2) / 3) * 4;
                    if (expectedB64Len <= maxBase64Bytes)
                    {
                        return Convert.ToBase64String(ms.GetBuffer(), 0, (int)ms.Length);
                    }
                }

                var nextW = Math.Max(160, (int)(current.Width * 0.75));
                var nextH = Math.Max(90, (int)(current.Height * 0.75));
                var nextBmp = DownscaleBitmap(current, nextW, nextH);
                if (ownsCurrent) current.Dispose();
                current = nextBmp;
                ownsCurrent = true;
            }
        }
        finally
        {
            if (ownsCurrent) current.Dispose();
        }

        return null;
    }

    private static System.Drawing.Bitmap DownscaleBitmap(System.Drawing.Bitmap src, int width, int height)
    {
        var dst = new System.Drawing.Bitmap(width, height, System.Drawing.Imaging.PixelFormat.Format24bppRgb);
        using var g = System.Drawing.Graphics.FromImage(dst);
        g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.Bilinear;
        g.DrawImage(src, 0, 0, width, height);
        return dst;
    }

    private static void ApplyFastBoxBlur(System.Drawing.Bitmap bmp, int radius, int passes)
    {
        var w = bmp.Width;
        var h = bmp.Height;
        if (w <= 1 || h <= 1 || radius <= 0) return;

        var rect = new System.Drawing.Rectangle(0, 0, w, h);
        var data = bmp.LockBits(
            rect,
            System.Drawing.Imaging.ImageLockMode.ReadWrite,
            System.Drawing.Imaging.PixelFormat.Format24bppRgb);
        try
        {
            var stride = Math.Abs(data.Stride);
            var len = stride * h;
            var src = new byte[len];
            var tmp = new byte[len];
            Marshal.Copy(data.Scan0, src, 0, len);

            var window = radius * 2 + 1;
            for (var p = 0; p < passes; p++)
            {
                // Horizontal pass: src -> tmp
                for (var y = 0; y < h; y++)
                {
                    var rowOffset = y * stride;
                    int sumB = 0, sumG = 0, sumR = 0;
                    for (var kx = -radius; kx <= radius; kx++)
                    {
                        var sx = Math.Clamp(kx, 0, w - 1) * 3;
                        sumB += src[rowOffset + sx];
                        sumG += src[rowOffset + sx + 1];
                        sumR += src[rowOffset + sx + 2];
                    }

                    for (var x = 0; x < w; x++)
                    {
                        var dstIdx = rowOffset + x * 3;
                        tmp[dstIdx] = (byte)(sumB / window);
                        tmp[dstIdx + 1] = (byte)(sumG / window);
                        tmp[dstIdx + 2] = (byte)(sumR / window);

                        var removeX = Math.Clamp(x - radius, 0, w - 1) * 3;
                        var addX = Math.Clamp(x + radius + 1, 0, w - 1) * 3;
                        sumB += src[rowOffset + addX] - src[rowOffset + removeX];
                        sumG += src[rowOffset + addX + 1] - src[rowOffset + removeX + 1];
                        sumR += src[rowOffset + addX + 2] - src[rowOffset + removeX + 2];
                    }
                }

                // Vertical pass: tmp -> src
                for (var x = 0; x < w; x++)
                {
                    var colOffset = x * 3;
                    int sumB = 0, sumG = 0, sumR = 0;
                    for (var ky = -radius; ky <= radius; ky++)
                    {
                        var sy = Math.Clamp(ky, 0, h - 1) * stride + colOffset;
                        sumB += tmp[sy];
                        sumG += tmp[sy + 1];
                        sumR += tmp[sy + 2];
                    }

                    for (var y = 0; y < h; y++)
                    {
                        var dstIdx = y * stride + colOffset;
                        src[dstIdx] = (byte)(sumB / window);
                        src[dstIdx + 1] = (byte)(sumG / window);
                        src[dstIdx + 2] = (byte)(sumR / window);

                        var removeY = Math.Clamp(y - radius, 0, h - 1) * stride + colOffset;
                        var addY = Math.Clamp(y + radius + 1, 0, h - 1) * stride + colOffset;
                        sumB += tmp[addY] - tmp[removeY];
                        sumG += tmp[addY + 1] - tmp[removeY + 1];
                        sumR += tmp[addY + 2] - tmp[removeY + 2];
                    }
                }
            }

            Marshal.Copy(src, 0, data.Scan0, len);
        }
        finally
        {
            bmp.UnlockBits(data);
        }
    }

    public void Teardown()
    {
        if (_teardown) return;
        _teardown = true;
        UninstallKeyboardHook();
        _blockedTimer.Stop();
        _focusTimer.Stop();
        _iconCache.Clear();
        if (_hiddenOwner != null)
        {
            var owner = _hiddenOwner;
            _hiddenOwner = null;
            try
            {
                Owner = null;
                owner.Close();
            }
            catch { }
        }
    }
}
