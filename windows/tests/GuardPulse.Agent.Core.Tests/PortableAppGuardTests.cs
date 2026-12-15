namespace GuardPulse.Agent.Core.Tests;

using GuardPulse.Agent.Core;
using Xunit;

public sealed class PortableAppGuardTests
{
    [Theory]
    [InlineData(@"C:\Users\kid\Downloads\portable-game.exe", true)]
    [InlineData(@"C:\Users\kid\Desktop\launcher.exe", true)]
    [InlineData(@"C:\Users\kid\AppData\Local\Temp\unpacked\tool.exe", true)]
    [InlineData(@"C:\Program Files\Mozilla Firefox\firefox.exe", false)]
    [InlineData(@"C:\Windows\System32\notepad.exe", false)]
    public void IsBlockedUserSpaceOrUsb_PortablePaths_MatchExpected(string exePath, bool expectedBlocked)
    {
        var blocked = PortableAppGuard.IsBlockedUserSpaceOrUsb(
            exePath,
            blockPortableApps: true,
            blockUsbExecution: false);

        Assert.Equal(expectedBlocked, blocked);
    }

    [Fact]
    public void IsBlockedUserSpaceOrUsb_ExplicitlyAllowedKey_ExemptsPortableApp()
    {
        var path = @"C:\Users\kid\Downloads\approved-installer.exe";
        var allowed = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            path.ToLowerInvariant(),
        };

        Assert.False(PortableAppGuard.IsBlockedUserSpaceOrUsb(
            path,
            blockPortableApps: true,
            blockUsbExecution: false,
            explicitlyAllowedKeys: allowed));
    }

    [Fact]
    public void IsBlockedUserSpaceOrUsb_DisabledFlags_ReturnsFalse()
    {
        Assert.False(PortableAppGuard.IsBlockedUserSpaceOrUsb(
            @"C:\Users\kid\Downloads\tool.exe",
            blockPortableApps: false,
            blockUsbExecution: false));

        Assert.False(PortableAppGuard.IsBlockedUserSpaceOrUsb(
            null,
            blockPortableApps: true,
            blockUsbExecution: true));
    }

    [Fact]
    public void IsBlockedUserSpaceOrUsb_RemovableDrive_RespectsBlockUsbExecutionFlag()
    {
        var usbPath = @"E:\games\portable.exe";

        Assert.True(PortableAppGuard.IsBlockedUserSpaceOrUsb(
            usbPath,
            blockPortableApps: false,
            blockUsbExecution: true,
            explicitlyAllowedKeys: null,
            driveTypeResolver: _ => DriveType.Removable));

        Assert.False(PortableAppGuard.IsBlockedUserSpaceOrUsb(
            usbPath,
            blockPortableApps: false,
            blockUsbExecution: false,
            explicitlyAllowedKeys: null,
            driveTypeResolver: _ => DriveType.Removable));

        Assert.False(PortableAppGuard.IsBlockedUserSpaceOrUsb(
            usbPath,
            blockPortableApps: false,
            blockUsbExecution: true,
            explicitlyAllowedKeys: null,
            driveTypeResolver: _ => DriveType.Fixed));
    }

    [Fact]
    public void ApplyUsbExecuteRegistryPolicy_DoesNotThrow_WhenCalled()
    {
        // On non-elevated test runners HKLM write returns false; on elevated runners it returns true.
        var ex = Record.Exception(() => _ = PortableAppGuard.ApplyUsbExecuteRegistryPolicy(false));
        Assert.Null(ex);
    }
}
