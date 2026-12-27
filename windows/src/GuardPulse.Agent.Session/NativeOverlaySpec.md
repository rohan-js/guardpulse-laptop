# Native Overlay Replacement Blueprint (DirectComposition + Win32 HWND)

This document specifies the optional Phase 3 replacement for `LockWindow.xaml` / `LockWindow.xaml.cs` so the session agent can drop its WPF/WinForms dependency entirely and compile as NativeAOT (~5–8 MB RAM instead of ~55 MB).

## Why Replace WPF?
- Lower resident memory (5–8 MB vs 50+ MB) and instant cold start (<50 ms).
- Full NativeAOT compatibility with `SessionJsonContext` and `EngagementSensor`.
- Eliminates WPF airspace issues and dispatcher stalls under high CPU load.

## Architecture

1. **Window Creation (`CreateWindowExW`)**
   - Extended styles: `WS_EX_TOPMOST | WS_EX_TOOLWINDOW | WS_EX_NOREDIRECTIONBITMAP` (required for DirectComposition without GDI backing bitmap).
   - Window styles: `WS_POPUP | WS_VISIBLE`.
   - Span virtual desktop (`SM_XVIRTUALSCREEN`, `SM_YVIRTUALSCREEN`, `SM_CXVIRTUALSCREEN`, `SM_CYVIRTUALSCREEN`).
   - Re-assert on `WM_WINDOWPOSCHANGING` / `WM_DISPLAYCHANGE` and `WH_KEYBOARD_LL` virtual-desktop guard.

2. **Graphics Stack**
   - `D3D11CreateDevice` with `D3D11_CREATE_DEVICE_BGRA_SUPPORT` (hardware first, WARP fallback for VMs/RDP).
   - `IDXGIFactory2::CreateSwapChainForComposition` (`DXGI_FORMAT_B8G8R8A8_UNORM`, `DXGI_SWAP_EFFECT_FLIP_DISCARD`, `BufferCount = 2`).
   - `DCompositionCreateDevice` -> `CreateTargetForHwnd` -> `CreateVisual` -> `SetContent(swapChain)` -> `Commit()`.
   - Render text & rounded card/keypad via **Direct2D (`ID2D1DeviceContext`)** + **DirectWrite (`IDWriteFactory`)** directly onto the DXGI surface.

3. **Input & Focus Handling**
   - Handle `WM_KEYDOWN` / `WM_CHAR` / `WM_LBUTTONDOWN` directly in `WndProc`.
   - Route 6-digit PIN entry, recovery code entry, and strict-focus override phrase directly to `PipeClient` (`SendPin`, `SendRecoveryCode`, `SendFocusOverride`).
   - Keep existing `WH_KEYBOARD_LL` hook for blocking `Win+D`, `Win+Tab`, `Alt+Tab`, `Ctrl+Win+Left/Right` while locked.

4. **Migration Checklist**
   - [ ] Extract keypad/timer state machine from `LockWindow.xaml.cs` into a pure C# `LockStateMachine`.
   - [ ] Implement `NativeOverlayWindow` (Win32 + DComp + D2D + DirectWrite).
   - [ ] Replace `ToastWindow.xaml` with a lightweight secondary layered HWND (`WS_EX_NOACTIVATE | WS_EX_LAYERED | WS_EX_TOPMOST`).
   - [ ] Replace `TrayHost.cs` (`System.Windows.Forms.NotifyIcon`) with `Shell_NotifyIconW`.
   - [ ] Remove `<UseWPF>true</UseWPF>` and `<UseWindowsForms>true</UseWindowsForms>` and enable `<PublishAot>true</PublishAot>`.
