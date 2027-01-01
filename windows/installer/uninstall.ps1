# Removes the Device Service, its Run key and (optionally) all local state.
# Mirrors windows/installer/installer.iss [UninstallDelete]/[UninstallRun] + usPostUninstall.
#requires -RunAsAdministrator

[CmdletBinding()]
param(
    [switch]$RemoveData
)

$ErrorActionPreference = "Continue"

$ServiceName = "GuardPulseDeviceService"
$WatchdogServiceName = "GuardPulseWatchdogService"
$RunKeyName = "DeviceServiceAgent"

# Remove healer/sentinel scheduled tasks first so they cannot re-arm mid-uninstall.
foreach ($taskName in @("GuardPulseHealer", "GuardPulseSentinel")) {
    & schtasks.exe /delete /tn $taskName /f 2>$null | Out-Null
}
Remove-Item -Path (Join-Path $env:SystemRoot "System32\GuardPulse") -Recurse -Force -ErrorAction SilentlyContinue

# Remove watchdog service if present (ensure BA control if upgrading from locked-out 0.3.0).
# Stage helper inside %ProgramData%\GuardPulse\Laptop\private\ (SYSTEM+Admins ACL only — NEVER C:\Windows\Temp!).
function Invoke-SystemUnlockAndDeleteServices {
    $privateDir = Join-Path $env:ProgramData "GuardPulse\Laptop\private"
    New-Item -ItemType Directory -Force -Path $privateDir | Out-Null
    & icacls.exe $privateDir /inheritance:r /grant:r "*S-1-5-18:(OI)(CI)(F)" "*S-1-5-32-544:(OI)(CI)(F)" 2>$null | Out-Null
    $cmdPath = Join-Path $privateDir "gp-uninstall-unlock.cmd"
    $donePath = Join-Path $privateDir "gp-uninstall-unlock.done"
    Remove-Item -Path $donePath -Force -ErrorAction SilentlyContinue
    $cmd = @(
        "@echo off",
        "schtasks.exe /delete /tn GuardPulseHealer /f >nul 2>&1",
        "schtasks.exe /delete /tn GuardPulseSentinel /f >nul 2>&1",
        "sc.exe sdset $ServiceName `"D:(A;;GA;;;SY)(A;;GA;;;BA)(A;;CCLCSWLOCRRC;;;AU)`" >nul 2>&1",
        "sc.exe sdset $WatchdogServiceName `"D:(A;;GA;;;SY)(A;;GA;;;BA)(A;;CCLCSWLOCRRC;;;AU)`" >nul 2>&1",
        "sc.exe stop $WatchdogServiceName >nul 2>&1",
        "sc.exe delete $WatchdogServiceName >nul 2>&1",
        "sc.exe stop $ServiceName >nul 2>&1",
        "sc.exe delete $ServiceName >nul 2>&1",
        "echo ok> `"$donePath`""
    ) -join "`r`n"
    Set-Content -Path $cmdPath -Value $cmd -Encoding ASCII -Force
    & schtasks.exe /create /tn GuardPulseUpgradeHelper /tr "cmd.exe /c `"$cmdPath`"" /sc once /st 00:00 /ru SYSTEM /rl HIGHEST /f 2>$null | Out-Null
    if ($LASTEXITCODE -eq 0) {
        & schtasks.exe /run /tn GuardPulseUpgradeHelper 2>$null | Out-Null
        for ($i = 0; $i -lt 20; $i++) {
            if (Test-Path $donePath) { break }
            Start-Sleep -Milliseconds 500
        }
        & schtasks.exe /delete /tn GuardPulseUpgradeHelper /f 2>$null | Out-Null
    }
    Remove-Item -Path $cmdPath, $donePath -Force -ErrorAction SilentlyContinue
}

# Ensure Administrators have control over both services before direct stop/delete.
& sc.exe sdset $WatchdogServiceName "D:(A;;GA;;;SY)(A;;GA;;;BA)(A;;CCLCSWLOCRRC;;;AU)" 2>$null | Out-Null
& sc.exe sdset $ServiceName "D:(A;;GA;;;SY)(A;;GA;;;BA)(A;;CCLCSWLOCRRC;;;AU)" 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
    Invoke-SystemUnlockAndDeleteServices
}

$WatchdogSvc = Get-Service -Name $WatchdogServiceName -ErrorAction SilentlyContinue
if ($WatchdogSvc) {
    Stop-Service -Name $WatchdogServiceName -Force -ErrorAction SilentlyContinue
    Get-Process -Name "GuardPulse.Watchdog" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    & sc.exe delete $WatchdogServiceName | Out-Null
    if ($LASTEXITCODE -eq 5) {
        Invoke-SystemUnlockAndDeleteServices
    }
    Write-Host "Service $WatchdogServiceName deleted."
}
Get-Process -Name "GuardPulse.Healer", "GuardPulseHealer", "GuardPulse.NativeHost" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

function Wait-ServiceGone {
    param([string]$Name, [int]$TimeoutSec = 15)
    for ($i = 0; $i -lt ($TimeoutSec * 2); $i++) {
        $svc = Get-Service -Name $Name -ErrorAction SilentlyContinue
        if (-not $svc) { return $true }
        Start-Sleep -Milliseconds 500
    }
    return ($null -eq (Get-Service -Name $Name -ErrorAction SilentlyContinue))
}

function Wait-ProcessGone {
    param([string[]]$Names, [int]$TimeoutSec = 15)
    for ($i = 0; $i -lt ($TimeoutSec * 2); $i++) {
        $procs = Get-Process -Name $Names -ErrorAction SilentlyContinue
        if (-not $procs) { return $true }
        Start-Sleep -Milliseconds 500
    }
    return ($null -eq (Get-Process -Name $Names -ErrorAction SilentlyContinue))
}

$Existing = Get-Service -Name $ServiceName -ErrorAction SilentlyContinue
if ($Existing) {
    Stop-Service -Name $ServiceName -Force -ErrorAction SilentlyContinue
    if (-not (Wait-ServiceGone -Name $ServiceName -TimeoutSec 15)) {
        Write-Warning "Service $ServiceName did not stop within 15s; proceeding anyway."
    }
    Get-Process -Name "GuardPulse.Agent.Session", "GuardPulse.Agent.Service" -ErrorAction SilentlyContinue |
        Stop-Process -Force -ErrorAction SilentlyContinue
    Wait-ProcessGone -Names @("GuardPulse.Agent.Session", "GuardPulse.Agent.Service") -TimeoutSec 15 | Out-Null
    & sc.exe delete $ServiceName | Out-Null
    if ($LASTEXITCODE -eq 5) {
        Invoke-SystemUnlockAndDeleteServices
        & sc.exe delete $ServiceName 2>$null | Out-Null
    }
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Service $ServiceName deleted."
    } else {
        Write-Warning "sc.exe delete failed ($LASTEXITCODE); it may already be marked for deletion."
    }
} else {
    Write-Host "Service $ServiceName is not installed."
}

# SafeBoot Minimal/Network keys for both Service and Watchdog (mirrors installer.iss [Registry] uninsdeletekey).
foreach ($SafeBootKey in "HKLM:\SYSTEM\CurrentControlSet\Control\SafeBoot\Minimal",
                         "HKLM:\SYSTEM\CurrentControlSet\Control\SafeBoot\Network") {
    foreach ($svc in @($ServiceName, $WatchdogServiceName)) {
        Remove-Item -Path (Join-Path $SafeBootKey $svc) -Recurse -Force -ErrorAction SilentlyContinue
    }
}

# Local web-dashboard urlacl reservation removed in 0.2.13 (mirror installer.iss usPostUninstall).
& netsh.exe http delete urlacl url=http://127.0.0.1:37841/ | Out-Null

# Remove DoT and external DNS firewall block rules if present (mirror installer.iss usPostUninstall).
& netsh.exe advfirewall firewall delete rule name="GuardPulse_Block_DoT" | Out-Null
& netsh.exe advfirewall firewall delete rule name="GuardPulse_Block_ExternalDns" | Out-Null

# Clear removable storage execute-deny policy if present (mirror installer.iss usPostUninstall).
$UsbPolicy = "HKLM:\SOFTWARE\Policies\Microsoft\Windows\RemovableStorageDevices\{53f5630d-b6bf-11d0-94f2-00a0c91efb8b}"
if (Test-Path $UsbPolicy) {
    Remove-ItemProperty -Path $UsbPolicy -Name "Deny_Execute" -ErrorAction SilentlyContinue
}

# If dns-backup.json exists, reset active IPv4 adapters back to DHCP (mirror installer.iss usPostUninstall).
$DnsBackupPath = Join-Path $env:ProgramData "GuardPulse\Laptop\dns-backup.json"
if (Test-Path $DnsBackupPath) {
    Get-NetAdapter -ErrorAction SilentlyContinue | Where-Object { $_.Status -eq "Up" } | ForEach-Object {
        & netsh.exe interface ipv4 set dnsservers "name=$($_.Name)" source=dhcp | Out-Null
    }
    Remove-Item -Path $DnsBackupPath -Force -ErrorAction SilentlyContinue
    & ipconfig.exe /flushdns | Out-Null
    Write-Host "Restored DHCP DNS settings."
}

# Dashboard shortcuts from pre-0.2.13 installs (mirror installer.iss [UninstallDelete]).
foreach ($Shortcut in @(
    (Join-Path ([Environment]::GetFolderPath("CommonDesktopDirectory")) "GuardPulse Dashboard.url"),
    (Join-Path ([Environment]::GetFolderPath("CommonPrograms")) "GuardPulse\Dashboard.url"),
    (Join-Path ([Environment]::GetFolderPath("Desktop")) "GuardPulse Dashboard.url")
)) {
    Remove-Item -Path $Shortcut -Force -ErrorAction SilentlyContinue
}

# Legacy install.ps1-era HKLM Run entry (native + WOW6432Node views: the 32-bit
# installer writes the WOW6432Node view, which Windows still executes at logon)
# + per-user HKCU Run entry (mirror installer.iss).
Remove-ItemProperty -Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Run" `
    -Name $RunKeyName -ErrorAction SilentlyContinue
Remove-ItemProperty -Path "HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Run" `
    -Name $RunKeyName -ErrorAction SilentlyContinue
Remove-ItemProperty -Path "HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Run" `
    -Name $RunKeyName -ErrorAction SilentlyContinue

# Hidden installer dirs (mirror installer.iss HideUninstaller cleanup).
Remove-Item -Path (Join-Path $env:ProgramData "GuardPulse\Laptop\sys") -Recurse -Force -ErrorAction SilentlyContinue

# Capture installed Chromium extension ID from the Native Messaging manifest before deleting keys.
$InstalledChromiumExtId = ""
$chromeNmKey = "HKLM:\SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host"
if (Test-Path $chromeNmKey) {
    $manifestPath = (Get-ItemProperty -Path $chromeNmKey -ErrorAction SilentlyContinue).'(default)'
    if ($manifestPath -and (Test-Path $manifestPath)) {
        $manifestRaw = Get-Content $manifestPath -Raw -ErrorAction SilentlyContinue
        if ($manifestRaw -match 'chrome-extension://([a-p]{32})/?') {
            $InstalledChromiumExtId = $Matches[1].ToLowerInvariant()
        }
    }
}

# Remove Native Messaging host registrations from both 64-bit and 32-bit registry views.
foreach ($nmRoot in @(
    "HKLM:\SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\Vivaldi\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\Opera Software\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\WOW6432Node\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\WOW6432Node\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\WOW6432Node\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\WOW6432Node\Vivaldi\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\WOW6432Node\Opera Software\NativeMessagingHosts\com.guardpulse.laptop.host",
    "HKLM:\SOFTWARE\WOW6432Node\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host"
)) {
    Remove-Item -Path $nmRoot -Recurse -Force -ErrorAction SilentlyContinue
}

# Scrub any rogue per-user HKCU/HKU NativeMessagingHosts entries.
$nmSubPaths = @(
    "SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host",
    "SOFTWARE\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host",
    "SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host",
    "SOFTWARE\Vivaldi\NativeMessagingHosts\com.guardpulse.laptop.host",
    "SOFTWARE\Opera Software\NativeMessagingHosts\com.guardpulse.laptop.host",
    "SOFTWARE\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host"
)
foreach ($nmSub in $nmSubPaths) {
    Remove-Item -Path (Join-Path "HKCU:\" $nmSub) -Recurse -Force -ErrorAction SilentlyContinue
}
Get-ChildItem -Path "Registry::HKEY_USERS" -ErrorAction SilentlyContinue | ForEach-Object {
    if ($_.PSChildName -notlike "*_Classes") {
        foreach ($nmSub in $nmSubPaths) {
            Remove-Item -Path (Join-Path $_.PSPath $nmSub) -Recurse -Force -ErrorAction SilentlyContinue
        }
    }
}

# Browser policy keys the agent writes while running. Without this the
# URL blocklist, hardening/anti-escape policies, and legacy DoH/QUIC survive uninstall.
# Only owned values/subkeys are removed (the parent policy keys are shared with real admin tooling).
foreach ($browserPolicy in @(
    "HKLM:\SOFTWARE\Policies\Google\Chrome",
    "HKLM:\SOFTWARE\Policies\Microsoft\Edge",
    "HKLM:\SOFTWARE\Policies\BraveSoftware\Brave",
    "HKLM:\SOFTWARE\Policies\Opera Software",
    "HKLM:\SOFTWARE\Policies\Vivaldi"
)) {
    if (Test-Path $browserPolicy) {
        Remove-Item -Path (Join-Path $browserPolicy "URLBlocklist") -Recurse -Force -ErrorAction SilentlyContinue
        Remove-Item -Path (Join-Path $browserPolicy "NativeMessagingAllowlist") -Recurse -Force -ErrorAction SilentlyContinue

        $forceListPath = Join-Path $browserPolicy "ExtensionInstallForcelist"
        if (Test-Path $forceListPath) {
            $props = Get-ItemProperty -Path $forceListPath -ErrorAction SilentlyContinue
            if ($props) {
                foreach ($prop in $props.PSObject.Properties) {
                    if ($prop.Name -like "PS*") { continue }
                    $val = [string]$prop.Value
                    $lower = $val.ToLowerInvariant()
                    $isMatch = $lower.Contains("aicnmgfclmnfpjfbefmbcfjbgeandfjl") -or
                               $lower.Contains("127.0.0.1:37846") -or
                               $lower.Contains("guardpulse") -or
                               ($InstalledChromiumExtId -and $lower.Contains($InstalledChromiumExtId))
                    if ($isMatch) {
                        Remove-ItemProperty -Path $forceListPath -Name $prop.Name -ErrorAction SilentlyContinue
                    }
                }
            }
            $remaining = Get-Item -Path $forceListPath -ErrorAction SilentlyContinue
            if ($remaining -and $remaining.ValueCount -eq 0 -and $remaining.SubKeyCount -eq 0) {
                Remove-Item -Path $forceListPath -Force -ErrorAction SilentlyContinue
            }
        }

        foreach ($valName in @(
            "DnsOverHttpsMode",
            "DnsOverHttpsTemplates",
            "ForceGoogleSafeSearch",
            "ForceYouTubeRestrict",
            "QuicAllowed",
            "ExtensionDeveloperModeSettings",
            "DeveloperToolsAvailability",
            "NativeHostsExecutablesLaunchDirectly",
            "IncognitoModeAvailability",
            "InPrivateModeAvailability",
            "BrowserGuestModeEnabled",
            "BrowserAddPersonEnabled",
            "BrowserAddProfileEnabled",
            "TorDisabled",
            "BraveVPNDisabled",
            "IPProtectionAvailable"
        )) {
            Remove-ItemProperty -Path $browserPolicy -Name $valName -ErrorAction SilentlyContinue
        }
    }
}
$ffPolicy = "HKLM:\SOFTWARE\Policies\Mozilla\Firefox"
if (Test-Path $ffPolicy) {
    Remove-Item -Path (Join-Path $ffPolicy "WebsiteFilter\Allow") -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item -Path (Join-Path $ffPolicy "WebsiteFilter\Exceptions") -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item -Path (Join-Path $ffPolicy "WebsiteFilter") -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item -Path (Join-Path $ffPolicy "DNSOverHTTPS") -Recurse -Force -ErrorAction SilentlyContinue
    foreach ($ffVal in @(
        "DNSOverHTTPS",
        "DisableSafeMode",
        "BlockAboutConfig",
        "BlockAboutProfiles",
        "IPProtectionAvailable"
    )) {
        Remove-ItemProperty -Path $ffPolicy -Name $ffVal -ErrorAction SilentlyContinue
    }
}
foreach ($ffPoliciesJson in @(
    (Join-Path $env:ProgramFiles "Mozilla Firefox\distribution\policies.json"),
    (Join-Path ${env:ProgramFiles(x86)} "Mozilla Firefox\distribution\policies.json")
)) {
    if ($ffPoliciesJson -and (Test-Path $ffPoliciesJson)) {
        $ffContent = Get-Content $ffPoliciesJson -Raw -ErrorAction SilentlyContinue
        if ($ffContent -and ($ffContent -match "guardpulse@guardpulse\.app" -or $ffContent -match "GuardPulse")) {
            Remove-Item -Path $ffPoliciesJson -Force -ErrorAction SilentlyContinue
        }
    }
}

# Clean up per-user DisableTaskMgr policy value across loaded HKU SID subkeys.
Get-ChildItem -Path "Registry::HKEY_USERS" -ErrorAction SilentlyContinue | ForEach-Object {
    if ($_.PSChildName -notlike "*_Classes") {
        $sysPol = Join-Path $_.PSPath "Software\Microsoft\Windows\CurrentVersion\Policies\System"
        if (Test-Path $sysPol) {
            Remove-ItemProperty -Path $sysPol -Name "DisableTaskMgr" -ErrorAction SilentlyContinue
        }
    }
}

# Hosts-file GuardPulse content-filter block: strip the marked section so
# blocked sites resolve again after uninstall.
$HostsPath = Join-Path $env:SystemRoot "System32\drivers\etc\hosts"
if (Test-Path $HostsPath) {
    $content = Get-Content $HostsPath -Raw -ErrorAction SilentlyContinue
    if ($null -ne $content) {
        $beginMarker = "# BEGIN GUARDPULSE CONTENT FILTER"
        $endMarker = "# END GUARDPULSE CONTENT FILTER"
        $b = $content.IndexOf($beginMarker)
        if ($b -lt 0) {
            $b = $content.IndexOf("# BEGIN GUARDPULSE")
        }
        if ($b -ge 0) {
            $e = $content.IndexOf($endMarker, $b)
            if (($b -ge 0) -and ($e -ge $b)) {
                $cleaned = $content.Remove($b, ($e + $endMarker.Length) - $b)
                [IO.File]::WriteAllText($HostsPath, $cleaned, [Text.UTF8Encoding]::new($false))
                & ipconfig.exe /flushdns | Out-Null
                Write-Host "Removed GuardPulse hosts block."
            }
        }
    }
}

if ($RemoveData) {
    # Scoped to ...\GuardPulse\Laptop only (never the whole GuardPulse tree).
    $StateRoot = Join-Path $env:ProgramData "GuardPulse\Laptop"
    if (Test-Path $StateRoot) {
        Remove-Item -Path $StateRoot -Recurse -Force -ErrorAction SilentlyContinue
        Write-Host "Removed $StateRoot."
    }
}

Write-Host "Uninstall complete. Log off / log on to close any running agent."
