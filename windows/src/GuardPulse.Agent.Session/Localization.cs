using System.Globalization;

namespace GuardPulse.Agent.Session;

/// <summary>
/// Centralized UI string lookup and localized browser close-tab button names.
/// </summary>
internal static class Localization
{
    private static readonly Dictionary<string, IReadOnlyDictionary<string, string>> Resources =
        new(StringComparer.OrdinalIgnoreCase)
        {
            ["en"] = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                ["lock.title"] = "Access Locked",
                ["lock.focusActive"] = "Strict Focus Lock active",
                ["lock.focusRemaining"] = "Focus lock remaining: {0}",
                ["lock.focusEmergencyOverride"] = "Emergency Override (60s cooldown)",
                ["lock.focusCooldown"] = "Cooldown: {0}s",
                ["lock.focusChallengePrompt"] = "Type this phrase to override:",
                ["lock.focusChallengeSubmit"] = "Submit Override",
                ["lock.focusChallengeMismatch"] = "Phrase does not match. Try again.",
                ["lock.focusOverrideSent"] = "Override submitted. Waiting for service...",
                ["lock.recoveryToggle"] = "Use Offline Recovery Code",
                ["lock.recoveryPlaceholder"] = "10-character recovery code",
                ["lock.recoverySubmit"] = "Verify Code",
                ["lock.recoverySent"] = "Recovery code submitted...",
                ["setup.recoveryTitle"] = "OFFLINE RECOVERY CODES (ONE-TIME)",
                ["toast.snapshotTitle"] = "GuardPulse Screen Check",
                ["toast.snapshotBody"] = "Parent requested a screen check",
            },
            ["fr"] = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                ["lock.title"] = "Accès verrouillé",
                ["lock.focusActive"] = "Mode concentration strict actif",
                ["lock.focusRemaining"] = "Temps restant : {0}",
                ["lock.focusEmergencyOverride"] = "Dérogation d'urgence (60 s)",
                ["lock.focusCooldown"] = "Attente : {0} s",
                ["lock.focusChallengePrompt"] = "Saisissez cette phrase :",
                ["lock.focusChallengeSubmit"] = "Valider",
                ["lock.focusChallengeMismatch"] = "La phrase ne correspond pas.",
                ["lock.focusOverrideSent"] = "Demande envoyée...",
                ["lock.recoveryToggle"] = "Utiliser un code de récupération",
                ["lock.recoveryPlaceholder"] = "Code à 10 caractères",
                ["lock.recoverySubmit"] = "Vérifier",
                ["lock.recoverySent"] = "Code envoyé...",
                ["setup.recoveryTitle"] = "CODES DE RÉCUPÉRATION HORS LIGNE",
                ["toast.snapshotTitle"] = "Vérification d'écran GuardPulse",
                ["toast.snapshotBody"] = "Le parent a demandé une capture d'écran",
            },
            ["es"] = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                ["lock.title"] = "Acceso bloqueado",
                ["lock.focusActive"] = "Modo de enfoque estricto activo",
                ["lock.focusRemaining"] = "Tiempo restante: {0}",
                ["lock.focusEmergencyOverride"] = "Anulación de emergencia (60 s)",
                ["lock.focusCooldown"] = "Espera: {0} s",
                ["lock.focusChallengePrompt"] = "Escribe esta frase:",
                ["lock.focusChallengeSubmit"] = "Enviar",
                ["lock.focusChallengeMismatch"] = "La frase no coincide.",
                ["lock.focusOverrideSent"] = "Solicitud enviada...",
                ["lock.recoveryToggle"] = "Usar código de recuperación",
                ["lock.recoveryPlaceholder"] = "Código de 10 caracteres",
                ["lock.recoverySubmit"] = "Verificar",
                ["lock.recoverySent"] = "Código enviado...",
                ["setup.recoveryTitle"] = "CÓDIGOS DE RECUPERACIÓN SIN CONEXIÓN",
                ["toast.snapshotTitle"] = "Control de pantalla GuardPulse",
                ["toast.snapshotBody"] = "El padre solicitó una revisión de pantalla",
            },
            ["de"] = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                ["lock.title"] = "Zugriff gesperrt",
                ["lock.focusActive"] = "Strikter Fokusmodus aktiv",
                ["lock.focusRemaining"] = "Verbleibend: {0}",
                ["lock.focusEmergencyOverride"] = "Notfall-Aufhebung (60 s)",
                ["lock.focusCooldown"] = "Wartezeit: {0} s",
                ["lock.focusChallengePrompt"] = "Geben Sie diesen Satz ein:",
                ["lock.focusChallengeSubmit"] = "Bestätigen",
                ["lock.focusChallengeMismatch"] = "Satz stimmt nicht überein.",
                ["lock.focusOverrideSent"] = "Gesendet...",
                ["lock.recoveryToggle"] = "Offline-Wiederherstellungscode nutzen",
                ["lock.recoveryPlaceholder"] = "10-stelliger Code",
                ["lock.recoverySubmit"] = "Prüfen",
                ["lock.recoverySent"] = "Code gesendet...",
                ["setup.recoveryTitle"] = "OFFLINE-WIEDERHERSTELLUNGSCODES",
                ["toast.snapshotTitle"] = "GuardPulse Bildschirmprüfung",
                ["toast.snapshotBody"] = "Elternteil hat eine Bildschirmprüfung angefordert",
            },
            ["pt"] = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                ["lock.title"] = "Acesso bloqueado",
                ["lock.focusActive"] = "Modo de foco estrito ativo",
                ["lock.focusRemaining"] = "Tempo restante: {0}",
                ["lock.focusEmergencyOverride"] = "Substituição de emergência (60 s)",
                ["lock.focusCooldown"] = "Aguarde: {0} s",
                ["lock.focusChallengePrompt"] = "Digite esta frase:",
                ["lock.focusChallengeSubmit"] = "Enviar",
                ["lock.focusChallengeMismatch"] = "A frase não confere.",
                ["lock.focusOverrideSent"] = "Solicitação enviada...",
                ["lock.recoveryToggle"] = "Usar código de recuperação offline",
                ["lock.recoveryPlaceholder"] = "Código de 10 caracteres",
                ["lock.recoverySubmit"] = "Verificar",
                ["lock.recoverySent"] = "Código enviado...",
                ["setup.recoveryTitle"] = "CÓDIGOS DE RECUPERAÇÃO OFFLINE",
                ["toast.snapshotTitle"] = "Verificação de tela GuardPulse",
                ["toast.snapshotBody"] = "O responsável solicitou uma verificação de tela",
            },
        };

    /// <summary>
    /// Multi-language UI Automation accessible names for browser per-tab close buttons.
    /// </summary>
    public static readonly string[] CloseTabButtonNames =
    {
        "Close tab",
        "Close",
        "Fermer l'onglet",
        "Cerrar pestaña",
        "Tab schließen",
        "Fechar guia",
        "Fechar separador",
        "Chiudi scheda",
        "Tabblad sluiten",
        "Zamknij kartę",
        "Закрыть вкладку",
        "タブを閉じる",
        "关闭标签页",
        "탭 닫기",
    };

    public static string Get(string key, string fallback)
    {
        var lang = CultureInfo.CurrentUICulture.TwoLetterISOLanguageName;
        if (!string.IsNullOrEmpty(lang)
            && Resources.TryGetValue(lang, out var langDict)
            && langDict.TryGetValue(key, out var localized))
        {
            return localized;
        }

        if (Resources.TryGetValue("en", out var enDict)
            && enDict.TryGetValue(key, out var enValue))
        {
            return enValue;
        }

        return fallback;
    }
}
