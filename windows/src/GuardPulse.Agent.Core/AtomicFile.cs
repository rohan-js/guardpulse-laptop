namespace GuardPulse.Agent.Core;

using System.IO;
using System.Security.AccessControl;
using System.Security.Principal;
using System.Text;

/// <summary>
/// Crash-safe file writes: content is written to a unique temp file in the same
/// directory, flushed to disk, then atomically moved over the destination. A crash
/// mid-write leaves the destination untouched (at worst an orphaned temp file).
/// </summary>
public static class AtomicFile
{
    /// <summary>Writes <paramref name="content"/> to <paramref name="path"/> atomically (UTF-8, no BOM).</summary>
    public static void WriteAllText(string path, string content)
    {
        WriteAllText(path, content, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
    }

    /// <summary>
    /// Writes <paramref name="content"/> atomically under a restricted ACL (SYSTEM,
    /// Administrators, and the current user) on Windows. Best-effort ACL hardening so
    /// non-elevated unit tests still succeed cleanly.
    /// </summary>
    public static void WriteAllTextPrivate(string path, string content)
    {
        WriteAllText(path, content);
        if (!OperatingSystem.IsWindows())
        {
            return;
        }

        try
        {
            var info = new FileInfo(path);
            var security = new FileSecurity();
            security.SetAccessRuleProtection(isProtected: true, preserveInheritance: false);
            security.AddAccessRule(new FileSystemAccessRule(
                new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null),
                FileSystemRights.FullControl,
                AccessControlType.Allow));
            security.AddAccessRule(new FileSystemAccessRule(
                new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null),
                FileSystemRights.FullControl,
                AccessControlType.Allow));
            using var current = WindowsIdentity.GetCurrent();
            if (current.User is not null)
            {
                security.AddAccessRule(new FileSystemAccessRule(
                    current.User,
                    FileSystemRights.FullControl,
                    AccessControlType.Allow));
            }

            info.SetAccessControl(security);
        }
        catch (Exception ex) when (ex is UnauthorizedAccessException or IOException or PlatformNotSupportedException)
        {
            // best-effort ACL tightening
        }
    }

    public static void WriteAllText(string path, string content, Encoding encoding)
    {
        var directory = Path.GetDirectoryName(path);
        if (!string.IsNullOrEmpty(directory))
        {
            Directory.CreateDirectory(directory);
        }

        var tempPath = path + "." + Guid.NewGuid().ToString("N") + ".tmp";
        try
        {
            using (var stream = new FileStream(tempPath, FileMode.Create, FileAccess.Write, FileShare.None))
            {
                var bytes = encoding.GetBytes(content);
                stream.Write(bytes, 0, bytes.Length);
                stream.Flush(flushToDisk: true);
            }

            File.Move(tempPath, path, overwrite: true);
        }
        catch
        {
            try
            {
                File.Delete(tempPath);
            }
            catch (IOException)
            {
                // best-effort cleanup of the orphaned temp file
            }

            throw;
        }
    }
}
