// Browser Native Messaging stdio-to-pipe bridge for GuardPulse.
// Protocol (Chrome / Edge / Firefox Native Messaging):
//   stdin/stdout carry UTF-8 JSON frames prefixed by a 4-byte little-endian uint32 length.
// Forwards browser telemetry/rule frames to/from \\.\pipe\guardpulse-laptop-nativehost
// as newline-delimited JSON.

using System.Buffers.Binary;
using System.Diagnostics;
using System.IO.Pipes;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using System.Security.Principal;
using System.Text;
using Microsoft.Win32.SafeHandles;

namespace GuardPulse.NativeHost;

internal static class Program
{
    private const string PipeName = "guardpulse-laptop-nativehost";
    private const int MaxMessageBytes = 1024 * 1024; // 1 MiB safety cap

    public static async Task<int> Main()
    {
        using var cts = new CancellationTokenSource();
        var stdin = Console.OpenStandardInput();
        var stdout = Console.OpenStandardOutput();

        using var pipe = new NamedPipeClientStream(".", PipeName, PipeDirection.InOut, PipeOptions.Asynchronous);
        try
        {
            await pipe.ConnectAsync(5_000, cts.Token).ConfigureAwait(false);
        }
        catch
        {
            return 1;
        }

        if (!VerifyPipeServerIsTrustedService(pipe))
        {
            await WriteNativeMessageAsync(stdout, "{\"ok\":false,\"error\":\"untrusted_pipe_server\"}", cts.Token).ConfigureAwait(false);
            return 3;
        }

        using var pipeWriter = new StreamWriter(pipe, new UTF8Encoding(false), bufferSize: 4096, leaveOpen: true)
        {
            AutoFlush = true,
        };
        using var pipeReader = new StreamReader(pipe, Encoding.UTF8, detectEncodingFromByteOrderMarks: false, bufferSize: 4096, leaveOpen: true);

        var stdinToPipe = PumpStdinToPipeAsync(stdin, pipeWriter, cts.Token);
        var pipeToStdout = PumpPipeToStdoutAsync(pipeReader, stdout, cts.Token);

        var completed = await Task.WhenAny(stdinToPipe, pipeToStdout).ConfigureAwait(false);
        cts.Cancel();

        // Do not await Task.WhenAll here: Console.OpenStandardInput().ReadAsync on Windows
        // blocks in synchronous ReadFile ignoring CancellationToken, so waiting for stdinToPipe
        // after the named pipe closes hangs until the browser closes stdin.
        _ = completed.Exception;

        if (stdinToPipe.IsCompletedSuccessfully && stdinToPipe.Result)
        {
            return 2;
        }

        return 0;
    }

    private static async Task<bool> PumpStdinToPipeAsync(Stream stdin, StreamWriter pipeWriter, CancellationToken ct)
    {
        var lenBuf = new byte[4];
        while (!ct.IsCancellationRequested)
        {
            if (!await ReadExactAsync(stdin, lenBuf, ct).ConfigureAwait(false))
            {
                return false;
            }

            var length = BinaryPrimitives.ReadUInt32LittleEndian(lenBuf);
            if (length == 0 || length > MaxMessageBytes)
            {
                return true;
            }

            var payload = new byte[length];
            if (!await ReadExactAsync(stdin, payload, ct).ConfigureAwait(false))
            {
                return false;
            }

            var json = Encoding.UTF8.GetString(payload).ReplaceLineEndings(" ");
            await pipeWriter.WriteLineAsync(json.AsMemory(), ct).ConfigureAwait(false);
        }

        return false;
    }

    private static async Task PumpPipeToStdoutAsync(StreamReader pipeReader, Stream stdout, CancellationToken ct)
    {
        var lenBuf = new byte[4];
        while (!ct.IsCancellationRequested)
        {
            var line = await pipeReader.ReadLineAsync(ct).ConfigureAwait(false);
            if (line is null)
            {
                break;
            }

            if (line.Length == 0)
            {
                continue;
            }

            var bytes = Encoding.UTF8.GetBytes(line);
            if (bytes.Length == 0)
            {
                continue;
            }

            if (bytes.Length > MaxMessageBytes)
            {
                var errBytes = "{\"ok\":false,\"error\":\"reply_too_large\"}"u8.ToArray();
                BinaryPrimitives.WriteUInt32LittleEndian(lenBuf, (uint)errBytes.Length);
                await stdout.WriteAsync(lenBuf, ct).ConfigureAwait(false);
                await stdout.WriteAsync(errBytes, ct).ConfigureAwait(false);
                await stdout.FlushAsync(ct).ConfigureAwait(false);
                continue;
            }

            BinaryPrimitives.WriteUInt32LittleEndian(lenBuf, (uint)bytes.Length);
            await stdout.WriteAsync(lenBuf, ct).ConfigureAwait(false);
            await stdout.WriteAsync(bytes, ct).ConfigureAwait(false);
            await stdout.FlushAsync(ct).ConfigureAwait(false);
        }
    }

    private static async Task WriteNativeMessageAsync(Stream stdout, string json, CancellationToken ct)
    {
        var bytes = Encoding.UTF8.GetBytes(json);
        var lenBuf = new byte[4];
        BinaryPrimitives.WriteUInt32LittleEndian(lenBuf, (uint)bytes.Length);
        await stdout.WriteAsync(lenBuf, ct).ConfigureAwait(false);
        await stdout.WriteAsync(bytes, ct).ConfigureAwait(false);
        await stdout.FlushAsync(ct).ConfigureAwait(false);
    }

    private const uint TokenQuery = 0x0008;

    private const uint SeKernelObject = 1;
    private const uint OwnerSecurityInformation = 1;

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool GetNamedPipeServerProcessId(SafeHandle pipe, out uint serverProcessId);

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool GetNamedPipeServerSessionId(SafeHandle pipe, out uint serverSessionId);

    [DllImport("advapi32.dll", SetLastError = true)]
    private static extern uint GetSecurityInfo(
        SafeHandle handle,
        uint objectType,
        uint securityInformation,
        out IntPtr ppsidOwner,
        out IntPtr ppsidGroup,
        out IntPtr ppDacl,
        out IntPtr ppSacl,
        out IntPtr ppSecurityDescriptor);

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern IntPtr LocalFree(IntPtr hMem);

    [DllImport("advapi32.dll", SetLastError = true)]
    private static extern bool OpenProcessToken(IntPtr processHandle, uint desiredAccess, out SafeAccessTokenHandle tokenHandle);

    private static bool VerifyPipeServerIsTrustedService(NamedPipeClientStream pipe)
    {
        if (!OperatingSystem.IsWindows())
        {
            return true;
        }

        try
        {
            // Non-elevated browser users cannot open a hardened LocalSystem process handle
            // (OpenProcess returns ERROR_ACCESS_DENIED). Verify the pipe server directly:
            //   1. Session 0 (services session — never a user-space process)
            //   2. Pipe object owner SID == LocalSystem (S-1-5-18) or BUILTIN\Administrators (S-1-5-32-544)
            //   3. If process handle IS accessible (elevated/SYSTEM caller), also verify exact exe path.
            if (!GetNamedPipeServerSessionId(pipe.SafePipeHandle, out var sessionId) || sessionId != 0)
            {
                return false;
            }

            if (!IsPipeOwnedByLocalSystem(pipe.SafePipeHandle))
            {
                return false;
            }

            if (GetNamedPipeServerProcessId(pipe.SafePipeHandle, out var pid) && pid != 0)
            {
                try
                {
                    using var proc = Process.GetProcessById((int)pid);
                    var exePath = proc.MainModule?.FileName;
                    if (!string.IsNullOrWhiteSpace(exePath))
                    {
                        var expectedPath = Path.Combine(AppContext.BaseDirectory, "GuardPulse.Agent.Service.exe");
                        if (!string.Equals(Path.GetFullPath(exePath), Path.GetFullPath(expectedPath), StringComparison.OrdinalIgnoreCase))
                        {
                            return false;
                        }
                    }

                    if (!OpenProcessToken(proc.Handle, TokenQuery, out var tokenHandle))
                    {
                        return false;
                    }

                    using (tokenHandle)
                    using (var serverIdentity = new WindowsIdentity(tokenHandle.DangerousGetHandle()))
                    {
                        return serverIdentity.User?.IsWellKnown(WellKnownSidType.LocalSystemSid) == true;
                    }
                }
                catch (System.ComponentModel.Win32Exception)
                {
                    // Expected for non-elevated callers against hardened LocalSystem service;
                    // Session 0 + LocalSystem pipe owner already verified above.
                }
            }

            return true;
        }
        catch
        {
            return false;
        }
    }

    [SupportedOSPlatform("windows")]
    private static bool IsPipeOwnedByLocalSystem(SafeHandle pipeHandle)
    {
        var rc = GetSecurityInfo(
            pipeHandle,
            SeKernelObject,
            OwnerSecurityInformation,
            out var pOwnerSid,
            out _,
            out _,
            out _,
            out var pSecurityDescriptor);
        try
        {
            if (rc != 0 || pOwnerSid == IntPtr.Zero)
            {
                return false;
            }

            var ownerSid = new SecurityIdentifier(pOwnerSid);
            return ownerSid.IsWellKnown(WellKnownSidType.LocalSystemSid)
                || ownerSid.IsWellKnown(WellKnownSidType.BuiltinAdministratorsSid);
        }
        finally
        {
            if (pSecurityDescriptor != IntPtr.Zero)
            {
                LocalFree(pSecurityDescriptor);
            }
        }
    }

    private static async Task<bool> ReadExactAsync(Stream stream, byte[] buffer, CancellationToken ct)
    {
        var offset = 0;
        while (offset < buffer.Length)
        {
            var read = await stream.ReadAsync(buffer.AsMemory(offset, buffer.Length - offset), ct).ConfigureAwait(false);
            if (read == 0)
            {
                return false;
            }

            offset += read;
        }

        return true;
    }
}
