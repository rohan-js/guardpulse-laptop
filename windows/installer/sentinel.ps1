# GuardPulse sentinel — self-repair for the protection stack.
# Runs as SYSTEM via the GuardPulseSentinel scheduled task (boot + logon + every 5 min).
# Checks service registration/start state, Run key, SafeBoot keys, browser policy keys,
# and the hosts block; repairs what it can and records every intervention to
# sentinel-events.jsonl (the service reads it and pushes tamper events to the phone).
# App binaries cannot be resurrected if deleted — that is recorded (binariesMissing)
# so the parent's phone shows the red alert.
#requires -RunAsAdministrator

param(
    # -Register: (re)create the GuardPulseSentinel scheduled task and exit.
    # Used by the service's mutual watchdog when the task was deleted.
    [switch]$Register
)

$ErrorActionPreference = "Continue"

$SentinelDir = "C:\Windows\System32\GuardPulse"
$TaskName = "GuardPulseSentinel"

if ($Register) {
    $action = New-ScheduledTaskAction -Execute "powershell.exe" `
        -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$SentinelDir\sentinel.ps1`""
    $t1 = New-ScheduledTaskTrigger -AtStartup
    $t2 = New-ScheduledTaskTrigger -AtLogOn
    $t3 = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(5) `
        -RepetitionInterval (New-TimeSpan -Minutes 5) -RepetitionDuration (New-TimeSpan -Days 3650)
    $principal = New-ScheduledTaskPrincipal -UserId "SYSTEM" -LogonType ServiceAccount -RunLevel Highest
    $settings = New-ScheduledTaskSettingsSet -Hidden -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
        -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1) -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
    Register-ScheduledTask -TaskName $TaskName -Action $action `
        -Trigger @($t1, $t2, $t3) -Principal $principal -Settings $settings -Force | Out-Null
    exit 0
}

$ServiceName = "GuardPulseDeviceService"
$AppDir = "C:\Program Files\Device Service"
$StateDir = Join-Path $env:ProgramData "GuardPulse\Laptop"
$EventsFile = Join-Path $StateDir "sentinel-events.jsonl"
$SentinelDir = "C:\Windows\System32\GuardPulse"
$TaskName = "GuardPulseSentinel"

function Write-Event {
    param([string]$Type, [string]$Message)
    $entry = @{
        type        = $Type
        message     = $Message
        timestampMs = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
    } | ConvertTo-Json -Compress
    try {
        Add-Content -Path $EventsFile -Value $entry -Encoding UTF8 -ErrorAction SilentlyContinue
    } catch { }
}

# Record: service registered?
$svc = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
if (-not $svc) {
    if (Test-Path (Join-Path $AppDir "GuardPulse.Agent.Service.exe")) {
        & sc.exe create $ServiceName binPath= "`"$AppDir\GuardPulse.Agent.Service.exe`"" start= auto DisplayName= "Device Service" | Out-Null
        & sc.exe description $ServiceName "Device background service." | Out-Null
        & sc.exe failure $ServiceName reset= 86400 actions= restart/5000/restart/5000/restart/30000 | Out-Null
        & sc.exe sdset $ServiceName "D:(A;;GA;;;SY)(A;;GA;;;BA)" | Out-Null
        Write-Event "sentinelRepaired" "The GuardPulse service had been deleted; the sentinel re-created it."
    } else {
        Write-Event "binariesMissing" "GuardPulse service is gone AND its program files are missing — protection was removed."
    }
} else {
    # Disabled or not auto?
    $startTypeMatch = & sc.exe qc $ServiceName | Select-String "START_TYPE"
    $startType = if ($startTypeMatch) { $startTypeMatch.ToString() } else { "" }
    if ($startType -match "DISABLED") {
        & sc.exe config $ServiceName start= auto | Out-Null
        Write-Event "serviceWasDisabled" "The GuardPulse service had been disabled; the sentinel re-enabled it."
    }
    if ($svc.Status -ne "Running") {
        & sc.exe start $ServiceName | Out-Null
        Write-Event "sentinelRepaired" "The GuardPulse service was stopped; the sentinel restarted it."
    }
}

# Fail-safe: if service is missing/stopped and cannot be restarted (e.g. binariesMissing)
# while dns-backup.json exists, restore DHCP DNS and remove external DNS block so the
# laptop is never left without internet.
$dnsBackupPath = Join-Path $StateDir "dns-backup.json"
if (Test-Path $dnsBackupPath) {
    $svcAfter = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
    if ($svcAfter -and $svcAfter.Status -eq "StartPending") {
        Start-Sleep -Seconds 2
        $svcAfter = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
    }
    if ((-not $svcAfter) -or ($svcAfter.Status -ne "Running")) {
        Get-NetAdapter -ErrorAction SilentlyContinue | Where-Object { $_.Status -eq "Up" } | ForEach-Object {
            & netsh.exe interface ipv4 set dnsservers "name=$($_.Name)" source=dhcp | Out-Null
        }
        & netsh.exe advfirewall firewall delete rule name="GuardPulse_Block_ExternalDns" | Out-Null
        Remove-Item -Path $dnsBackupPath -Force -ErrorAction SilentlyContinue
        & ipconfig.exe /flushdns | Out-Null
        Write-Event "sentinelRepaired" "Restored DHCP DNS and removed external DNS firewall block because service is unavailable."
    }
}

# Run key (logon fallback for the session agent)
$runKey = "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Run"
if ((Test-Path (Join-Path $AppDir "GuardPulse.Agent.Session.exe")) -and
    -not (Get-ItemProperty -Path $runKey -Name "DeviceServiceAgent" -ErrorAction SilentlyContinue)) {
    New-ItemProperty -Path $runKey -Name "DeviceServiceAgent" `
        -Value "`"$AppDir\GuardPulse.Agent.Session.exe`"" -PropertyType String -Force | Out-Null
    Write-Event "sentinelRepaired" "The logon start entry had been removed; the sentinel restored it."
}

# SafeBoot keys (protection survives Safe Mode)
foreach ($hive in @("HKLM:\SYSTEM\CurrentControlSet\Control\SafeBoot\Minimal",
                    "HKLM:\SYSTEM\CurrentControlSet\Control\SafeBoot\Network")) {
    $k = Join-Path $hive $ServiceName
    if (-not (Test-Path $k) -and (Test-Path (Join-Path $AppDir "GuardPulse.Agent.Service.exe"))) {
        New-Item -Path $k -Force | Out-Null
        Set-ItemProperty -Path $k -Name "(default)" -Value "Service"
        Write-Event "sentinelRepaired" "The Safe Mode start entry had been removed; the sentinel restored it."
    }
}

# Browser policy keys (site blocking) + hosts marker — only while the app exists to own them
if (Test-Path (Join-Path $AppDir "GuardPulse.Agent.Service.exe")) {
    $blockActive = $false
    $siteBlockActive = $false
    $cachePath = Join-Path $StateDir "policy-cache.json"
    if (Test-Path $cachePath) {
        try {
            $cache = Get-Content $cachePath -Raw | ConvertFrom-Json
            # Any active blocking state means the browser policies should exist.
            $blockActive = ($cache.blockedApps.Count -gt 0) -or ($cache.dailyBlockedApps.Count -gt 0) -or
                           ($cache.sessionBlockedApps.Count -gt 0) -or ($cache.allowlistEnabled) -or ($cache.deviceLocked)
            $siteBlockActive = ($cache.contentFilterEnabled) -or ($cache.customSitesCount -gt 0)
        } catch { }
    }

    if ($blockActive -or $siteBlockActive) {
        foreach ($b in @("HKLM:\SOFTWARE\Policies\Google\Chrome",
                         "HKLM:\SOFTWARE\Policies\Microsoft\Edge",
                         "HKLM:\SOFTWARE\Policies\BraveSoftware\Brave")) {
            if (-not (Test-Path (Join-Path $b "URLBlocklist"))) {
                # The service rewrites the full blocklist on its next control apply;
                # the sentinel only notes the tamper so the parent knows.
                Write-Event "browserPolicyRemoved" "The browser site-block policy had been deleted while blocking was active; protection will re-apply it."
                break
            }
        }
    }

    if ($siteBlockActive) {
        $hostsPath = "C:\Windows\System32\drivers\etc\hosts"
        $hostsRaw = Get-Content $hostsPath -Raw -ErrorAction SilentlyContinue
        if (-not $hostsRaw -or $hostsRaw.IndexOf("# BEGIN GUARDPULSE") -lt 0) {
            Write-Event "hostsFilterRemoved" "The hosts site-block section had been removed while content filtering was active; protection will re-apply it."
        }
    }
}

# Sentinel task self-recreate (if someone deleted the task but left this script)
$task = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
if (-not $task) {
    try {
        $action = New-ScheduledTaskAction -Execute "powershell.exe" `
            -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$SentinelDir\sentinel.ps1`""
        $triggerBoot = New-ScheduledTaskTrigger -AtStartup
        $triggerLogon = New-ScheduledTaskTrigger -AtLogOn
        $triggerRepeat = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(5) `
            -RepetitionInterval (New-TimeSpan -Minutes 5) -RepetitionDuration (New-TimeSpan -Days 3650)
        $principal = New-ScheduledTaskPrincipal -UserId "SYSTEM" -LogonType ServiceAccount -RunLevel Highest
        $settings = New-ScheduledTaskSettingsSet -Hidden -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
            -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1) -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
        Register-ScheduledTask -TaskName $TaskName -Action $action `
            -Trigger @($triggerBoot, $triggerLogon, $triggerRepeat) `
            -Principal $principal -Settings $settings -Force | Out-Null
        Write-Event "sentinelRepaired" "The sentinel task itself had been deleted; it re-registered itself."
    } catch {
        Write-Event "sentinelRepaired" ("Sentinel self-recreate failed: " + $_.Exception.Message)
    }
}
