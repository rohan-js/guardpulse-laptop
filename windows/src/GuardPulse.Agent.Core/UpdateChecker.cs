namespace GuardPulse.Agent.Core;

using System;
using System.Diagnostics;
using System.IO;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

/// <summary>
/// Parsed HTTPS update manifest. Backwards-compatible with the v0.2.50 3-field
/// manifest (<c>version</c>, <c>sha256</c>, <c>url</c>) and supports an optional
/// detached base64 ECDSA P-256 <c>signature</c> over the installer bytes.
/// </summary>
public sealed record UpdateManifest(
    string Version,
    string Sha256,
    string Url,
    string? Signature = null);

public enum UpdateCheckStatus
{
    NotConfigured,
    InvalidManifest,
    UpToDate,
    DownloadFailed,
    HashMismatch,
    SignatureInvalid,
    LaunchFailed,
    Launched,
}

public sealed record UpdateCheckResult(UpdateCheckStatus Status, string? TargetVersion = null);

/// <summary>
/// Checks an optional HTTPS JSON update manifest, verifies the downloaded installer's
/// SHA-256 digest (and optional detached ECDSA P-256 signature when a pinned public key
/// is provided), and launches it silently only when all checks pass.
/// Also provides <see cref="RollbackMetadata"/> persistence so the Watchdog can execute
/// 60-second health-check rollbacks.
/// </summary>
public sealed class UpdateChecker
{
    public const string SilentInstallerArgs = "/VERYSILENT /SUPPRESSMSGBOXES /NORESTART";
    public const string RollbackFileName = "update-rollback.json";
    public const int DefaultHealthCheckWindowSeconds = 60;

    private const long MaxManifestBytes = 64 * 1024;
    private const long MaxInstallerBytes = 256L * 1024 * 1024;

    private static readonly HttpClient DefaultHttpClient = new() { Timeout = TimeSpan.FromSeconds(30) };

    private readonly HttpClient _httpClient;
    private readonly Func<string, string, bool> _launchInstaller;

    public UpdateChecker(HttpClient? httpClient = null, Func<string, string, bool>? launchInstaller = null)
    {
        _httpClient = httpClient ?? DefaultHttpClient;
        _launchInstaller = launchInstaller ?? DefaultLaunchInstaller;
    }

    public static UpdateManifest? ParseManifest(string? json)
    {
        if (string.IsNullOrWhiteSpace(json) || json.Length > MaxManifestBytes)
        {
            return null;
        }

        try
        {
            var raw = JsonSerializer.Deserialize(json, CoreWebJsonContext.Default.ManifestDto);
            if (raw is null)
            {
                return null;
            }

            var version = raw.Version?.Trim();
            var sha256 = raw.Sha256?.Trim().ToLowerInvariant();
            var url = raw.Url?.Trim();
            var signature = string.IsNullOrWhiteSpace(raw.Signature) ? null : raw.Signature.Trim();

            if (!TryParseVersion(version, out _)
                || !IsValidSha256Hex(sha256)
                || !Uri.TryCreate(url, UriKind.Absolute, out var uri)
                || !string.Equals(uri.Scheme, Uri.UriSchemeHttps, StringComparison.OrdinalIgnoreCase))
            {
                return null;
            }

            return new UpdateManifest(version!, sha256!, url!, signature);
        }
        catch (JsonException)
        {
            return null;
        }
    }

    public static bool IsNewerVersion(string? current, string? candidate)
    {
        if (!TryParseVersion(current, out var currentVer) || !TryParseVersion(candidate, out var candidateVer))
        {
            return false;
        }

        return candidateVer > currentVer;
    }

    public static bool VerifySha256(string filePath, string? expectedHex)
    {
        if (string.IsNullOrWhiteSpace(filePath) || !IsValidSha256Hex(expectedHex))
        {
            return false;
        }

        try
        {
            if (!File.Exists(filePath))
            {
                return false;
            }

            using var stream = new FileStream(
                filePath,
                FileMode.Open,
                FileAccess.Read,
                FileShare.ReadWrite | FileShare.Delete);
            if (stream.Length > MaxInstallerBytes)
            {
                return false;
            }

            var actual = SHA256.HashData(stream);
            var expected = Convert.FromHexString(expectedHex!.Trim());
            return CryptographicOperations.FixedTimeEquals(actual, expected);
        }
        catch
        {
            return false;
        }
    }

    /// <summary>
    /// Verifies a detached base64-encoded ECDSA P-256 signature over the installer file
    /// using a pinned public key (PEM or base64 SubjectPublicKeyInfo DER).
    /// Supports both IEEE P1363 and RFC 3279 DER signature encodings.
    /// </summary>
    public static bool VerifySignature(string filePath, string? signatureBase64, string? pinnedPublicKeyPemOrSpki)
    {
        if (string.IsNullOrWhiteSpace(filePath)
            || string.IsNullOrWhiteSpace(signatureBase64)
            || string.IsNullOrWhiteSpace(pinnedPublicKeyPemOrSpki))
        {
            return false;
        }

        try
        {
            if (!File.Exists(filePath))
            {
                return false;
            }

            using var stream = new FileStream(
                filePath,
                FileMode.Open,
                FileAccess.Read,
                FileShare.ReadWrite | FileShare.Delete);
            if (stream.Length > MaxInstallerBytes)
            {
                return false;
            }

            var digest = SHA256.HashData(stream);
            var sigBytes = Convert.FromBase64String(signatureBase64.Trim());

            using var ecdsa = ECDsa.Create();
            var keyText = pinnedPublicKeyPemOrSpki.Trim();
            if (keyText.StartsWith("-----BEGIN", StringComparison.Ordinal))
            {
                ecdsa.ImportFromPem(keyText);
            }
            else
            {
                ecdsa.ImportSubjectPublicKeyInfo(Convert.FromBase64String(keyText), out _);
            }

            if (ecdsa.VerifyHash(digest, sigBytes, DSASignatureFormat.IeeeP1363FixedFieldConcatenation))
            {
                return true;
            }

            return ecdsa.VerifyHash(digest, sigBytes, DSASignatureFormat.Rfc3279DerSequence);
        }
        catch
        {
            return false;
        }
    }

    /// <summary>Persists rollback metadata so the Watchdog can revert if the new version fails health check.</summary>
    public static void WriteRollbackMetadata(string stateDirectory, RollbackMetadata metadata)
    {
        ArgumentNullException.ThrowIfNull(metadata);
        Directory.CreateDirectory(stateDirectory);
        var path = Path.Combine(stateDirectory, RollbackFileName);
        var json = JsonSerializer.Serialize(metadata, CoreWebJsonContext.Default.RollbackMetadata);
        AtomicFile.WriteAllText(path, json);
    }

    /// <summary>Reads pending rollback metadata, or returns <see langword="null"/> if absent/invalid.</summary>
    public static RollbackMetadata? ReadRollbackMetadata(string stateDirectory)
    {
        try
        {
            var path = Path.Combine(stateDirectory, RollbackFileName);
            if (!File.Exists(path))
            {
                return null;
            }

            return JsonSerializer.Deserialize(File.ReadAllText(path), CoreWebJsonContext.Default.RollbackMetadata);
        }
        catch (Exception ex) when (ex is JsonException or IOException or UnauthorizedAccessException)
        {
            return null;
        }
    }

    /// <summary>Clears rollback metadata once the updated build passes its health check.</summary>
    public static void ClearRollbackMetadata(string stateDirectory)
    {
        TryDeleteFile(Path.Combine(stateDirectory, RollbackFileName));
    }

    public async Task<UpdateCheckResult> CheckAndApplyAsync(
        string? manifestUrl,
        string currentVersion,
        CancellationToken cancellationToken = default,
        string? pinnedPublicKeyPemOrSpki = null)
    {
        if (string.IsNullOrWhiteSpace(manifestUrl)
            || !Uri.TryCreate(manifestUrl.Trim(), UriKind.Absolute, out var manifestUri)
            || !string.Equals(manifestUri.Scheme, Uri.UriSchemeHttps, StringComparison.OrdinalIgnoreCase))
        {
            return new UpdateCheckResult(UpdateCheckStatus.NotConfigured);
        }

        string manifestJson;
        try
        {
            using var response = await _httpClient.GetAsync(manifestUri, cancellationToken).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                return new UpdateCheckResult(UpdateCheckStatus.DownloadFailed);
            }

            manifestJson = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        }
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException or IOException)
        {
            return new UpdateCheckResult(UpdateCheckStatus.DownloadFailed);
        }

        var manifest = ParseManifest(manifestJson);
        if (manifest is null)
        {
            return new UpdateCheckResult(UpdateCheckStatus.InvalidManifest);
        }

        if (!IsNewerVersion(currentVersion, manifest.Version))
        {
            return new UpdateCheckResult(UpdateCheckStatus.UpToDate, manifest.Version);
        }

        var tempPath = Path.Combine(
            Path.GetTempPath(),
            $"GuardPulseSetup-{manifest.Version}-{Guid.NewGuid():N}.exe");
        var launched = false;

        try
        {
            using var installerResponse = await _httpClient
                .GetAsync(manifest.Url, HttpCompletionOption.ResponseHeadersRead, cancellationToken)
                .ConfigureAwait(false);
            if (!installerResponse.IsSuccessStatusCode)
            {
                return new UpdateCheckResult(UpdateCheckStatus.DownloadFailed, manifest.Version);
            }

            if (installerResponse.Content.Headers.ContentLength is > MaxInstallerBytes)
            {
                return new UpdateCheckResult(UpdateCheckStatus.DownloadFailed, manifest.Version);
            }

            await using (var targetStream = new FileStream(tempPath, FileMode.CreateNew, FileAccess.Write, FileShare.None))
            {
                await installerResponse.Content.CopyToAsync(targetStream, cancellationToken).ConfigureAwait(false);
            }

            if (!VerifySha256(tempPath, manifest.Sha256))
            {
                return new UpdateCheckResult(UpdateCheckStatus.HashMismatch, manifest.Version);
            }

            if (!string.IsNullOrWhiteSpace(pinnedPublicKeyPemOrSpki)
                && !VerifySignature(tempPath, manifest.Signature, pinnedPublicKeyPemOrSpki))
            {
                return new UpdateCheckResult(UpdateCheckStatus.SignatureInvalid, manifest.Version);
            }

            launched = _launchInstaller(tempPath, SilentInstallerArgs);
            return launched
                ? new UpdateCheckResult(UpdateCheckStatus.Launched, manifest.Version)
                : new UpdateCheckResult(UpdateCheckStatus.LaunchFailed, manifest.Version);
        }
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException or IOException or UnauthorizedAccessException)
        {
            return new UpdateCheckResult(UpdateCheckStatus.DownloadFailed, manifest.Version);
        }
        finally
        {
            if (!launched)
            {
                TryDeleteFile(tempPath);
            }
        }
    }

    private static bool DefaultLaunchInstaller(string filePath, string arguments)
    {
        try
        {
            var startInfo = new ProcessStartInfo
            {
                FileName = filePath,
                Arguments = arguments,
                UseShellExecute = false,
                CreateNoWindow = true,
            };
            return Process.Start(startInfo) is not null;
        }
        catch
        {
            return false;
        }
    }

    private static bool TryParseVersion(string? raw, out Version parsed)
    {
        parsed = new Version(0, 0, 0, 0);
        if (string.IsNullOrWhiteSpace(raw))
        {
            return false;
        }

        var trimmed = raw.Trim().TrimStart('v', 'V');
        var suffixIndex = trimmed.IndexOfAny(new[] { '-', '+' });
        if (suffixIndex >= 0)
        {
            trimmed = trimmed[..suffixIndex];
        }

        if (!Version.TryParse(trimmed, out var v))
        {
            return false;
        }

        parsed = new Version(
            v.Major,
            v.Minor,
            Math.Max(0, v.Build),
            Math.Max(0, v.Revision));
        return true;
    }

    private static bool IsValidSha256Hex(string? hex)
    {
        if (string.IsNullOrWhiteSpace(hex))
        {
            return false;
        }

        var trimmed = hex.Trim();
        if (trimmed.Length != 64)
        {
            return false;
        }

        foreach (var ch in trimmed)
        {
            var isHex = ch is (>= '0' and <= '9') or (>= 'a' and <= 'f') or (>= 'A' and <= 'F');
            if (!isHex)
            {
                return false;
            }
        }

        return true;
    }

    private static void TryDeleteFile(string path)
    {
        try
        {
            if (File.Exists(path))
            {
                File.Delete(path);
            }
        }
        catch
        {
            // Best-effort cleanup.
        }
    }

    /// <summary>Metadata persisted across an update so the Watchdog can roll back on health-check failure.</summary>
    public sealed class RollbackMetadata
    {
        public string PreviousVersion { get; set; } = string.Empty;
        public string TargetVersion { get; set; } = string.Empty;
        public string PreviousBinaryDir { get; set; } = string.Empty;
        public string? PreviousInstallerPath { get; set; }
        public long InitiatedAtMs { get; set; }
        public long HealthCheckDeadlineMs { get; set; }
        public bool HealthCheckPassed { get; set; }
    }

    internal sealed class ManifestDto
    {
        public string? Version { get; set; }
        public string? Sha256 { get; set; }
        public string? Url { get; set; }
        public string? Signature { get; set; }
    }
}
