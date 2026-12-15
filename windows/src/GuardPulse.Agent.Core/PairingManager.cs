namespace GuardPulse.Agent.Core;

using System.Security.Cryptography;
using GuardPulse.Protocol;

/// <summary>Current pairing credentials (deviceId is stable; secret/code rotate).</summary>
public sealed record PairingCredentials(string DeviceId, string Secret, string ManualCode, long CreatedAtMs);

/// <summary>
/// Device pairing credentials persisted via ISecretStore (pairing.deviceId /
/// pairing.secret / pairing.code / pairing.createdAt). Ported from the TV
/// PairingManager: the 32-byte base64url secret and the 6-digit manual code are
/// reused only while younger than the 10-minute pairing TTL, then rotated.
/// </summary>
public sealed class PairingManager
{
    private const string DeviceIdKey = "pairing.deviceId";
    private const string SecretKey = "pairing.secret";
    private const string CodeKey = "pairing.code";
    private const string CreatedAtKey = "pairing.createdAt";
    // One-deep grace: when credentials rotate, the outgoing generation stays valid
    // for another full TTL. The setup window re-renders every 2s, so a QR scanned
    // one minute before a rotation boundary would otherwise validate FALSE one
    // minute after it — a permanent-looking "pairing rejected" loop from the user's
    // side. Only ONE old generation is kept (two at most are ever live).
    private const string PrevSecretKey = "pairing.prevSecret";
    private const string PrevCodeKey = "pairing.prevCode";
    private const string PrevCreatedAtKey = "pairing.prevCreatedAt";

    private readonly ISecretStore _secrets;
    private readonly TimeProvider _time;
    private readonly object _gate = new();

    public PairingManager(ISecretStore secrets, TimeProvider? time = null)
    {
        _secrets = secrets ?? throw new ArgumentNullException(nameof(secrets));
        _time = time ?? TimeProvider.System;
    }

    public PairingCredentials Current
    {
        get
        {
            lock (_gate)
            {
                var deviceId = _secrets.Get(DeviceIdKey);
                if (string.IsNullOrWhiteSpace(deviceId))
                {
                    deviceId = Guid.NewGuid().ToString("N");
                    _secrets.Set(DeviceIdKey, deviceId);
                }

                var secret = _secrets.Get(SecretKey);
                var code = _secrets.Get(CodeKey);
                var createdAt = ParseLong(_secrets.Get(CreatedAtKey));
                var now = _time.GetUtcNow().ToUnixTimeMilliseconds();
                if (string.IsNullOrWhiteSpace(secret)
                    || string.IsNullOrWhiteSpace(code)
                    || createdAt == null
                    || now - createdAt.Value >= PolicyConstants.PAIRING_TTL_MS)
                {
                    var rotated = RotateLocked();
                    return new PairingCredentials(deviceId, rotated.Secret, rotated.Code, rotated.CreatedAt);
                }

                return new PairingCredentials(deviceId, secret, code, createdAt.Value);
            }
        }
    }

    /// <summary>Returns the current credentials, creating (and persisting) them on first use.</summary>
    public (string DeviceId, string Secret, string ManualCode) GetOrCreate()
    {
        var current = Current;
        return (current.DeviceId, current.Secret, current.ManualCode);
    }

    /// <summary>
    /// True when the presented secret OR manual code matches the current OR the
    /// immediately-previous generation AND the pair request was created within the
    /// pairing TTL (10 minutes). Mirrors TV isValid, plus the rotation-boundary
    /// grace described on the prev* keys.
    /// Read-only against the store for VALIDATION: GetOrCreate's Current getter
    /// auto-rotates stale credentials — fine while showing the QR, but a Validate
    /// call must never rotate, or it would wipe the one-deep grace it is about to
    /// consult and reject QRs scanned just before a rotation boundary.
    /// </summary>
    public bool Validate(string? secret, string? code, long createdAtMs, long nowMs)
    {
        if (createdAtMs <= 0 || nowMs - createdAtMs > PolicyConstants.PAIRING_TTL_MS)
        {
            return false;
        }

        // Non-rotating read of the current generation.
        string? curSecret;
        string? curCode;
        lock (_gate)
        {
            curSecret = _secrets.Get(SecretKey);
            curCode = _secrets.Get(CodeKey);
        }

        var currentMatch =
            (!string.IsNullOrWhiteSpace(secret) && !string.IsNullOrWhiteSpace(curSecret) && secret == curSecret)
            || (!string.IsNullOrWhiteSpace(code) && !string.IsNullOrWhiteSpace(curCode) && code == curCode);
        if (currentMatch)
        {
            return true;
        }

        // Rotation-boundary grace: the request may carry the generation that was
        // current when the user scanned the QR a minute before a rotation.
        // The grace window is 2x TTL: the previous generation was the CURRENT one
        // for a full TTL (10 min), and a request created any time in that window can
        // reach the agent up to another TTL later, so prev stays acceptable until
        // prevCreatedAt + 20 min. A 1x-TTL window here would expire the instant the
        // generation becomes prev (rotation happens exactly at prevCreatedAt + TTL)
        // — a zero-width grace that caused permanent-looking "pairing expired" loops.
        string? prevSecret;
        string? prevCode;
        long? prevCreatedAt;
        lock (_gate)
        {
            prevSecret = _secrets.Get(PrevSecretKey);
            prevCode = _secrets.Get(PrevCodeKey);
            prevCreatedAt = ParseLong(_secrets.Get(PrevCreatedAtKey));
        }

        if (prevCreatedAt is null || nowMs - prevCreatedAt.Value > 2 * PolicyConstants.PAIRING_TTL_MS)
        {
            return false;
        }

        return (!string.IsNullOrWhiteSpace(secret) && secret == prevSecret)
            || (!string.IsNullOrWhiteSpace(code) && code == prevCode);
    }

    /// <summary>Generates and persists a fresh secret + manual code (deviceId unchanged).</summary>
    public void Rotate()
    {
        lock (_gate)
        {
            RotateLocked();
        }
    }

    private (string Secret, string Code, long CreatedAt) RotateLocked()
    {
        // Preserve the outgoing generation as the one-deep grace BEFORE overwriting.
        var updates = new Dictionary<string, string?>();
        var oldSecret = _secrets.Get(SecretKey);
        var oldCode = _secrets.Get(CodeKey);
        var oldCreatedAt = _secrets.Get(CreatedAtKey);
        if (!string.IsNullOrWhiteSpace(oldSecret) && !string.IsNullOrWhiteSpace(oldCode))
        {
            updates[PrevSecretKey] = oldSecret;
            updates[PrevCodeKey] = oldCode;
            updates[PrevCreatedAtKey] = oldCreatedAt ?? "0";
        }

        var secretBytes = RandomNumberGenerator.GetBytes(32);
        var secret = ToBase64Url(secretBytes);
        var code = RandomNumberGenerator.GetInt32(100_000, 1_000_000).ToString(System.Globalization.CultureInfo.InvariantCulture);
        var createdAt = _time.GetUtcNow().ToUnixTimeMilliseconds();

        updates[SecretKey] = secret;
        updates[CodeKey] = code;
        updates[CreatedAtKey] = createdAt.ToString(System.Globalization.CultureInfo.InvariantCulture);
        _secrets.SetMany(updates);
        return (secret, code, createdAt);
    }

    private static string ToBase64Url(byte[] bytes)
    {
        return Convert.ToBase64String(bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_');
    }

    private static long? ParseLong(string? value)
    {
        return long.TryParse(value, System.Globalization.CultureInfo.InvariantCulture, out var parsed) ? parsed : null;
    }
}
