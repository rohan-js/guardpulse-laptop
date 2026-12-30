// Browser Native Messaging stdio-to-pipe bridge for GuardPulse.
// Protocol (Chrome / Edge / Firefox Native Messaging):
//   stdin/stdout carry UTF-8 JSON frames prefixed by a 4-byte little-endian uint32 length.
// Forwards browser telemetry/rule frames to/from \\.\pipe\guardpulse-laptop-nativehost
// as newline-delimited JSON.

using System.Buffers.Binary;
using System.Diagnostics;
using System.IO.Pipes;
using System.Runtime.InteropServices;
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

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool GetNamedPipeServerProcessId(SafeHandle pipe, out uint serverProcessId);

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
            if (!GetNamedPipeServerProcessId(pipe.SafePipeHandle, out var pid) || pid == 0)
            {
                return false;
            }

            using var proc = Process.GetProcessById((int)pid);
            var exePath = proc.MainModule?.FileName;
            var expectedPath = Path.Combine(AppContext.BaseDirectory, "GuardPulse.Agent.Service.exe");
            if (string.IsNullOrWhiteSpace(exePath)
                || !string.Equals(Path.GetFullPath(exePath), Path.GetFullPath(expectedPath), StringComparison.OrdinalIgnoreCase))
            {
                return false;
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
        catch
        {
            return false;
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
