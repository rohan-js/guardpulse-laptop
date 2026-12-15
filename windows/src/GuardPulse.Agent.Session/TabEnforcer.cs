namespace GuardPulse.Agent.Session;

using System.Runtime.InteropServices;
using System.Windows.Automation;

/// <summary>
/// Closes the SELECTED tab of a browser window through UI Automation: find the tab
/// strip's selected TabItem, locate its per-tab "Close tab" button child, invoke it.
/// Falls back to WindowPattern.Close() for single-tab/PWA windows or focus-and-Ctrl+W
/// for pinned tabs that have no per-tab close button.
/// </summary>
internal static class TabEnforcer
{
    /// <summary>Attempts to redirect the active tab of a foreground browser window
    /// to <paramref name="targetUrl"/> by setting the omnibox/address-bar value and
    /// pressing Enter. Returns false if the window is not foreground, has no address bar
    /// (e.g. PWA/app-mode), or UIA fails.</summary>
    public static bool RedirectSelectedTab(nint browserHwnd, string targetUrl)
    {
        if (browserHwnd == nint.Zero || string.IsNullOrWhiteSpace(targetUrl)) return false;
        if (GetForegroundWindow() != browserHwnd) return false;

        try
        {
            var root = AutomationElement.FromHandle(browserHwnd);
            var edits = root.FindAll(TreeScope.Descendants,
                new PropertyCondition(AutomationElement.ControlTypeProperty, ControlType.Edit));
            if (edits is null || edits.Count == 0) return false;

            AutomationElement? addressBar = null;
            foreach (AutomationElement el in edits)
            {
                try
                {
                    if (!el.Current.IsEnabled || el.Current.IsOffscreen) continue;
                    var automationId = el.Current.AutomationId ?? string.Empty;
                    var name = el.Current.Name ?? string.Empty;
                    if (ContainsAddressBarToken(automationId) || ContainsAddressBarToken(name))
                    {
                        addressBar = el;
                        break;
                    }
                }
                catch (InvalidOperationException) { }
                catch (ElementNotAvailableException) { }
            }

            if (addressBar is null) return false;
            if (addressBar.GetCurrentPattern(ValuePattern.Pattern) is not ValuePattern vp) return false;

            try { addressBar.SetFocus(); } catch { }
            vp.SetValue(targetUrl);

            var inputs = new INPUT[]
            {
                MakeKeyInput(VkReturn, keyUp: false),
                MakeKeyInput(VkReturn, keyUp: true),
            };
            return SendInput((uint)inputs.Length, inputs, Marshal.SizeOf<INPUT>()) == inputs.Length;
        }
        catch (ElementNotAvailableException)
        {
            return false;
        }
        catch (InvalidOperationException)
        {
            return false;
        }
    }

    private static bool ContainsAddressBarToken(string text) =>
        text.Contains("address", StringComparison.OrdinalIgnoreCase)
        || text.Contains("omnibox", StringComparison.OrdinalIgnoreCase)
        || text.Contains("urlbar", StringComparison.OrdinalIgnoreCase)
        || text.Contains("search or enter", StringComparison.OrdinalIgnoreCase);

    /// <summary>Attempts a UIA close of the selected tab on the given browser window.
    /// Returns true when the close action was delivered.</summary>
    public static bool CloseSelectedTab(nint browserHwnd)
    {
        if (browserHwnd == nint.Zero) return false;
        try
        {
            var root = AutomationElement.FromHandle(browserHwnd);
            var tabs = root.FindAll(TreeScope.Descendants,
                new PropertyCondition(AutomationElement.ControlTypeProperty, ControlType.TabItem));
            if (tabs is null || tabs.Count == 0)
            {
                // PWA / app-mode window with no tab strip.
                return TryCloseWindowPattern(root) || TryFocusAndCtrlW(browserHwnd);
            }

            foreach (AutomationElement tab in tabs)
            {
                bool selected;
                try
                {
                    var selection = tab.GetCurrentPattern(SelectionItemPattern.Pattern) as SelectionItemPattern;
                    selected = selection?.Current.IsSelected == true;
                }
                catch (InvalidOperationException)
                {
                    continue; // not a real tab item (e.g. list-item stand-in)
                }

                if (!selected) continue;

                var closeBtn = FindCloseButton(tab);
                if (closeBtn is not null)
                {
                    if (closeBtn.GetCurrentPattern(InvokePattern.Pattern) is InvokePattern invoke)
                    {
                        invoke.Invoke();
                        return true;
                    }

                    return false;
                }

                // No per-tab close button (e.g. pinned tab or single-tab PWA window).
                if (tabs.Count == 1 && TryCloseWindowPattern(root))
                {
                    return true;
                }

                return TryFocusAndCtrlW(browserHwnd);
            }

            if (tabs.Count == 1)
            {
                return TryCloseWindowPattern(root) || TryFocusAndCtrlW(browserHwnd);
            }

            return false;
        }
        catch (ElementNotAvailableException)
        {
            return false; // window/tab vanished mid-walk
        }
        catch (InvalidOperationException)
        {
            return false;
        }
    }

    private static bool TryCloseWindowPattern(AutomationElement root)
    {
        try
        {
            if (root.GetCurrentPattern(WindowPattern.Pattern) is WindowPattern wp)
            {
                wp.Close();
                return true;
            }
        }
        catch (InvalidOperationException)
        {
        }
        catch (ElementNotAvailableException)
        {
        }

        return false;
    }

    private static bool TryFocusAndCtrlW(nint browserHwnd)
    {
        try
        {
            if (GetForegroundWindow() != browserHwnd)
            {
                SetForegroundWindow(browserHwnd);
                Thread.Sleep(50);
            }

            if (GetForegroundWindow() != browserHwnd)
            {
                return false;
            }

            var inputs = new INPUT[]
            {
                MakeKeyInput(VkControl, keyUp: false),
                MakeKeyInput(VkW, keyUp: false),
                MakeKeyInput(VkW, keyUp: true),
                MakeKeyInput(VkControl, keyUp: true),
            };
            return SendInput((uint)inputs.Length, inputs, Marshal.SizeOf<INPUT>()) == inputs.Length;
        }
        catch
        {
            return false;
        }
    }

    private static INPUT MakeKeyInput(ushort vk, bool keyUp) => new()
    {
        type = InputKeyboard,
        u = new InputUnion
        {
            ki = new KEYBDINPUT
            {
                wVk = vk,
                dwFlags = keyUp ? KeyEventFKeyUp : 0,
            }
        }
    };

    private const uint InputKeyboard = 1;
    private const uint KeyEventFKeyUp = 0x0002;
    private const ushort VkControl = 0x11;
    private const ushort VkReturn = 0x0D;
    private const ushort VkW = 0x57;

    [DllImport("user32.dll")]
    private static extern nint GetForegroundWindow();

    [DllImport("user32.dll")]
    private static extern bool SetForegroundWindow(nint hWnd);

    [DllImport("user32.dll", SetLastError = true)]
    private static extern uint SendInput(uint nInputs, INPUT[] pInputs, int cbSize);

    [StructLayout(LayoutKind.Sequential)]
    private struct INPUT
    {
        public uint type;
        public InputUnion u;
    }

    [StructLayout(LayoutKind.Explicit)]
    private struct InputUnion
    {
        [FieldOffset(0)] public MOUSEINPUT mi;
        [FieldOffset(0)] public KEYBDINPUT ki;
        [FieldOffset(0)] public HARDWAREINPUT hi;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct MOUSEINPUT
    {
        public int dx;
        public int dy;
        public uint mouseData;
        public uint dwFlags;
        public uint time;
        public nint dwExtraInfo;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct KEYBDINPUT
    {
        public ushort wVk;
        public ushort wScan;
        public uint dwFlags;
        public uint time;
        public nint dwExtraInfo;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct HARDWAREINPUT
    {
        public uint uMsg;
        public ushort wParamL;
        public ushort wParamH;
    }

    private static readonly HashSet<string> CloseTabNames =
        new(Localization.CloseTabButtonNames, StringComparer.OrdinalIgnoreCase);

    /// <summary>Finds the per-tab close button. Fallback order, each documented:
    /// 1. Localized close-tab name match (<see cref="Localization.CloseTabButtonNames"/>);
    /// 2. AutomationId containing "close" (case-insensitive) — covers Firefox
    ///    and localized Chromium strips where the accessible name is translated
    ///    but the automation id keeps the English token;
    /// 3. the LAST button descendant — Chromium renders the close affordance at
    ///    the tab's trailing edge, so with >=1 button the final one is the
    ///    close button (single-button strips keep the old behavior as a subset).</summary>
    private static AutomationElement? FindCloseButton(AutomationElement tab)
    {
        AutomationElementCollection? buttons = null;
        try
        {
            buttons = tab.FindAll(TreeScope.Descendants,
                new PropertyCondition(AutomationElement.ControlTypeProperty, ControlType.Button));
        }
        catch (ElementNotAvailableException)
        {
        }

        if (buttons is null || buttons.Count == 0) return null;

        // 1. Exact localized accessible-name match.
        foreach (AutomationElement button in buttons)
        {
            string? name;
            try
            {
                name = button.Current.Name;
            }
            catch (ElementNotAvailableException)
            {
                continue;
            }

            if (!string.IsNullOrEmpty(name) && CloseTabNames.Contains(name))
            {
                return button;
            }
        }

        // Fallback 2: automation id keeps the English "close" token on
        // Firefox/localized strips where the accessible name is translated.
        foreach (AutomationElement button in buttons)
        {
            string? automationId;
            try
            {
                automationId = button.Current.AutomationId;
            }
            catch (ElementNotAvailableException)
            {
                continue;
            }

            if (!string.IsNullOrEmpty(automationId)
                && automationId.Contains("close", StringComparison.OrdinalIgnoreCase))
            {
                return button;
            }
        }

        // Fallback 3: Chromium puts the close button at the tab's trailing edge,
        // so the last button descendant is the close affordance.
        return buttons[buttons.Count - 1];
    }
}
