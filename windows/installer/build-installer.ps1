# GuardPulse Laptop â€” One-Click Installer Builder
# Publishes both exes as ReadyToRun, merges them, generates the ICO,
# and invokes ISCC.exe to produce GuardPulseLaptopSetup-<version>.exe
# Usage: .\build.ps1 [-Configuration Release]

param(
    [string]$Configuration = "Release",
    [switch]$UseNativeAot
)

$ErrorActionPreference = "Stop"

# Wire dotnet (not on system PATH)
$DotNet = "$env:LOCALAPPDATA\Microsoft\dotnet\dotnet.exe"
if (-not (Test-Path $DotNet)) { throw "dotnet not found at $DotNet" }

$Root = Split-Path (Split-Path $PSScriptRoot)
$WinDir = Join-Path $Root "windows"
$InstallerDir = Join-Path $WinDir "installer"
$PublishDir = Join-Path $InstallerDir "publish"
$OutputDir = Join-Path $InstallerDir "Output"
$Issc = "C:\Program Files (x86)\Inno Setup 6\ISCC.exe"

Write-Host "=== GuardPulse Laptop Installer Build ===" -ForegroundColor Cyan

# --- 0. Firebase config coherence guard ---
# The installer pre-fills from firebase-local.iss; the Android side reads
# firebase.local.properties. Both must hold the SAME project triple, and the
# URL must belong to the project — a mismatch (US key + SG URL) produced an
# agent that signed in fine and failed every cloud write silently.
Write-Host "[0/5] Validating Firebase config coherence..." -ForegroundColor Yellow
$FirebaseLocalIss = Join-Path $InstallerDir "firebase-local.iss"
$FirebaseProps = Join-Path $Root "firebase.local.properties"
if (-not (Test-Path $FirebaseLocalIss)) { throw "firebase-local.iss not found - the installer would ship a placeholder API key" }
$issKey = (Select-String -Path $FirebaseLocalIss -Pattern 'FirebaseApiKey\s+"([^"]+)"' | Select-Object -First 1).Matches.Groups[1].Value
if ([string]::IsNullOrWhiteSpace($issKey)) { throw "FirebaseApiKey not found in firebase-local.iss" }
if ($issKey -match 'REPLACE_WITH|__') { throw "firebase-local.iss still holds a placeholder API key" }
$propsKey = $null; $propsProject = $null; $propsUrl = $null
if (Test-Path $FirebaseProps) {
    foreach ($line in (Get-Content $FirebaseProps)) {
        if ($line -match '^\s*firebase\.apiKey\s*=\s*(.+?)\s*$') { $propsKey = $Matches[1] }
        if ($line -match '^\s*firebase\.projectId\s*=\s*(.+?)\s*$') { $propsProject = $Matches[1] }
        if ($line -match '^\s*firebase\.databaseUrl\s*=\s*(.+?)\s*$') { $propsUrl = $Matches[1] }
    }
}
# Per-platform keys are EXPECTED to diverge now: the installer carries the
# desktop key, the phone the Android-restricted key (see AGENTS.md key matrix).
# Only warn when they coincide with a placeholder; the cutover invariant (URL
# belongs to the project) is enforced below.
if ((Test-Path $FirebaseProps) -and $propsKey -and ($propsKey -ne $issKey)) {
    Write-Host "  note: installer and phone use different API keys (desktop vs android) - by design" -ForegroundColor DarkGray
}
# The .iss also hardcodes the wizard prefill for projectId/databaseUrl - read them back from installer.iss and check the URL contains the project.
$issProject = (Select-String -Path (Join-Path $InstallerDir "installer.iss") -Pattern "FirebasePage.Values\[1\] := '([^']+)'").Matches.Groups[1].Value
$issUrl = (Select-String -Path (Join-Path $InstallerDir "installer.iss") -Pattern "FirebasePage.Values\[2\] := '([^']+)'").Matches.Groups[1].Value
if ($issUrl -notlike "*$issProject*") { throw "installer.iss wizard prefill is incoherent: databaseUrl does not contain project '$issProject'" }
if ($propsUrl -and $propsProject -and ($propsUrl -notlike "*$propsProject*")) { throw "firebase.local.properties is incoherent: databaseUrl does not contain project '$propsProject'" }
Write-Host "  OK (project $issProject)" -ForegroundColor Green

# Version single-source: gradle.properties (guardpulse.versionName/versionCode) wins.
$VersionName = $null
$VersionCode = $null
foreach ($line in (Get-Content (Join-Path $Root "gradle.properties"))) {
    if ($line -match '^\s*guardpulse\.versionName\s*=\s*(.+?)\s*$') { $VersionName = $Matches[1] }
    if ($line -match '^\s*guardpulse\.versionCode\s*=\s*(.+?)\s*$') { $VersionCode = $Matches[1] }
}
if ([string]::IsNullOrWhiteSpace($VersionName)) { throw "guardpulse.versionName not found in gradle.properties" }
if ([string]::IsNullOrWhiteSpace($VersionCode)) { throw "guardpulse.versionCode not found in gradle.properties" }

# --- 1. Publish projects (clean: dotnet publish accumulates, so a
#        removed feature would keep shipping from stale intermediates) ---
Write-Host "`n[1/5] Publishing GuardPulse.Agent.Service ($VersionName)..." -ForegroundColor Yellow
Remove-Item -Path (Join-Path $WinDir "publish\service") -Recurse -Force -ErrorAction SilentlyContinue
$aotArgs = @()
if ($UseNativeAot) {
    $aotArgs += "-p:PublishAot=true"
    Write-Host "  (NativeAOT enabled for supported console/service projects)" -ForegroundColor DarkGray
} else {
    $aotArgs += "-p:PublishReadyToRun=true"
}
& $DotNet publish (Join-Path $WinDir "src\GuardPulse.Agent.Service\GuardPulse.Agent.Service.csproj") `
    -c $Configuration -r win-x64 --self-contained `
    @aotArgs -p:Version=$VersionName --nologo -v q `
    -o (Join-Path $WinDir "publish\service")
if ($LASTEXITCODE -ne 0) { throw "Service publish failed ($LASTEXITCODE)" }
Write-Host "  OK" -ForegroundColor Green

Write-Host "[2/5] Publishing GuardPulse.Agent.Session ($VersionName, net10.0-windows)..." -ForegroundColor Yellow
Remove-Item -Path (Join-Path $WinDir "publish\session") -Recurse -Force -ErrorAction SilentlyContinue
& $DotNet publish (Join-Path $WinDir "src\GuardPulse.Agent.Session\GuardPulse.Agent.Session.csproj") `
    -c $Configuration -r win-x64 --self-contained `
    -p:PublishReadyToRun=true -p:Version=$VersionName --nologo -v q `
    -o (Join-Path $WinDir "publish\session")
if ($LASTEXITCODE -ne 0) { throw "Session publish failed ($LASTEXITCODE)" }
Write-Host "  OK" -ForegroundColor Green

# Optional Phase 1 & 2 companion binaries (published automatically when present).
$optionalProjects = @(
    @{ Name = "GuardPulse.Watchdog"; Out = "watchdog"; Exe = "GuardPulse.Watchdog.exe" },
    @{ Name = "GuardPulse.Healer"; Out = "healer"; Exe = "GuardPulse.Healer.exe" },
    @{ Name = "GuardPulse.NativeHost"; Out = "nativehost"; Exe = "GuardPulse.NativeHost.exe" }
)
$publishedOptional = @()
foreach ($proj in $optionalProjects) {
    $csproj = Join-Path $WinDir "src\$($proj.Name)\$($proj.Name).csproj"
    if (Test-Path $csproj) {
        Write-Host "  Publishing optional $($proj.Name) ($VersionName)..." -ForegroundColor Yellow
        $outDir = Join-Path $WinDir "publish\$($proj.Out)"
        Remove-Item -Path $outDir -Recurse -Force -ErrorAction SilentlyContinue
        & $DotNet publish $csproj `
            -c $Configuration -r win-x64 --self-contained `
            @aotArgs -p:Version=$VersionName --nologo -v q `
            -o $outDir
        if ($LASTEXITCODE -ne 0) { throw "$($proj.Name) publish failed ($LASTEXITCODE)" }
        $publishedOptional += @{ OutDir = $outDir; Name = $proj.Name; Exe = $proj.Exe }
        Write-Host "  OK" -ForegroundColor Green
    } else {
        Write-Host "  skip: $($proj.Name) (not yet present)" -ForegroundColor DarkGray
    }
}

# --- 2. Merge into installer/publish ---
Write-Host "[3/5] Merging publish payloads..." -ForegroundColor Yellow

if (-not (Test-Path (Join-Path $WinDir "publish\service\GuardPulse.Agent.Service.exe"))) {
    throw "Service exe not found in publish/service"
}
if (-not (Test-Path (Join-Path $WinDir "publish\session\GuardPulse.Agent.Session.exe"))) {
    throw "Session exe not found in publish/session"
}

Remove-Item -Path $PublishDir -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path $PublishDir | Out-Null
# Copy service and optional companions FIRST, then session LAST so WPF
# Microsoft.WindowsDesktop.App DLLs (WindowsBase.dll, System.Drawing.dll,
# Microsoft.VisualBasic.dll, System.Diagnostics.EventLog*.dll) overwrite the
# Microsoft.NETCore.App stubs and never the reverse.
Copy-Item -Path (Join-Path $WinDir "publish\service\*") -Destination $PublishDir -Recurse -Force
foreach ($opt in $publishedOptional) {
    if (Test-Path (Join-Path $opt.OutDir $opt.Exe)) {
        Copy-Item -Path (Join-Path $opt.OutDir "*") -Destination $PublishDir -Recurse -Force
    }
}
Copy-Item -Path (Join-Path $WinDir "publish\session\*") -Destination $PublishDir -Recurse -Force

# Post-merge assertion: full WPF WindowsBase.dll is >1 MB; stub is much smaller.
$windowsBasePath = Join-Path $PublishDir "WindowsBase.dll"
if (-not (Test-Path $windowsBasePath)) {
    throw "Post-merge check failed: $windowsBasePath is missing (session WPF payload was not merged properly)."
}
$windowsBaseLen = (Get-Item $windowsBasePath).Length
if ($windowsBaseLen -lt 1000000) {
    throw "Post-merge check failed: $windowsBasePath is only $windowsBaseLen bytes (< 1 MB) — Microsoft.NETCore.App stub overwrote the WPF DLL!"
}
# PDBs ship source paths on disk for no benefit in a de-branded installer.
Get-ChildItem $PublishDir -Filter "*.pdb" -Recurse | Remove-Item -Force

# Copy content-blocklists
$BlSrc = Join-Path $WinDir "content-blocklists"
$BlDst = Join-Path $PublishDir "content-blocklists"
if (Test-Path $BlSrc) {
    New-Item -ItemType Directory -Force -Path $BlDst | Out-Null
    Copy-Item -Path "$BlSrc\*" -Destination $BlDst -Force
}
else {
    throw "content-blocklists not found at $BlSrc - the installer would ship without content filtering"
}

# Bundle MV3 browser extensions (Chromium + Firefox) into {app}\extension\
$ExtSrcChromium = Join-Path $Root "extension\dist\chromium"
$ExtSrcFirefox = Join-Path $Root "extension\dist\firefox"
$ExtDstRoot = Join-Path $PublishDir "extension"
if (Test-Path $ExtSrcChromium) {
    New-Item -ItemType Directory -Force -Path (Join-Path $ExtDstRoot "chromium") | Out-Null
    Copy-Item -Path "$ExtSrcChromium\*" -Destination (Join-Path $ExtDstRoot "chromium") -Recurse -Force
}
if (Test-Path $ExtSrcFirefox) {
    New-Item -ItemType Directory -Force -Path (Join-Path $ExtDstRoot "firefox") | Out-Null
    Copy-Item -Path "$ExtSrcFirefox\*" -Destination (Join-Path $ExtDstRoot "firefox") -Recurse -Force
}

# Derive pinned Chromium extension origin automatically from manifest "key" when present
$ChromiumExtensionOrigin = ""
$ChromiumManifestPath = Join-Path $ExtSrcChromium "manifest.json"
if (Test-Path $ChromiumManifestPath) {
    try {
        $manifestJson = Get-Content $ChromiumManifestPath -Raw | ConvertFrom-Json
        if ($manifestJson.key) {
            $keyBytes = [Convert]::FromBase64String([string]$manifestJson.key)
            $sha = [System.Security.Cryptography.SHA256]::Create()
            $hash = $sha.ComputeHash($keyBytes)
            $extIdChars = New-Object char[] 32
            for ($i = 0; $i -lt 16; $i++) {
                $b = $hash[$i]
                $extIdChars[$i * 2] = [char]([int][char]'a' + (($b -shr 4) -band 0x0F))
                $extIdChars[$i * 2 + 1] = [char]([int][char]'a' + ($b -band 0x0F))
            }
            $extId = -join $extIdChars
            $ChromiumExtensionOrigin = "chrome-extension://$extId/"
            Write-Host "  Chromium extension origin: $ChromiumExtensionOrigin" -ForegroundColor DarkGray
        }
    } catch {
        Write-Host "  note: could not derive Chromium extension origin from manifest key: $_" -ForegroundColor DarkGray
    }
}

Write-Host "  OK ($((Get-ChildItem $PublishDir -File).Count) files)" -ForegroundColor Green

# --- 3. Verify setup icon (matches SetupIconFile=..\..\docs\assets\neutral.ico in installer.iss) ---
Write-Host "[4/5] Checking setup icon..." -ForegroundColor Yellow
$SetupIcon = Join-Path $Root "docs\assets\neutral.ico"
if (-not (Test-Path $SetupIcon)) { throw "Setup icon not found at $SetupIcon" }
Write-Host "  OK ($SetupIcon)" -ForegroundColor Green

# --- 4. Invoke ISCC ---
Write-Host "[5/5] Building installer with Inno Setup..." -ForegroundColor Yellow
$IssFile = Join-Path $InstallerDir "installer.iss"
if (-not (Test-Path $Issc)) { throw "ISCC.exe not found at $Issc" }

$isscArgs = @(
    "/O$OutputDir",
    "/DAppVersion=$VersionName",
    "/DAppVersionCode=$VersionCode"
)
if (-not [string]::IsNullOrWhiteSpace($ChromiumExtensionOrigin)) {
    $isscArgs += "/DChromiumExtensionOrigin=$ChromiumExtensionOrigin"
}
$isscArgs += $IssFile
& $Issc @isscArgs
if ($LASTEXITCODE -ne 0) { throw "ISCC failed ($LASTEXITCODE)" }

$ExePath = Join-Path $OutputDir "DeviceServiceSetup-$VersionName.exe"
if (Test-Path $ExePath) {
    Write-Host ""
    Write-Host "=== BUILD COMPLETE ===" -ForegroundColor Green
    Write-Host "  Output: $ExePath ($([math]::Round((Get-Item $ExePath).Length / 1MB, 1)) MB)" -ForegroundColor Cyan
} else {
    # Check for versioned name
    $found = Get-ChildItem $OutputDir -Filter "*.exe" | Sort-Object LastWriteTime -Descending | Select-Object -First 1
    if ($found) {
        Write-Host ""
        Write-Host "=== BUILD COMPLETE ===" -ForegroundColor Green
        Write-Host "  Output: $($found.FullName) ($([math]::Round($found.Length / 1MB, 1)) MB)" -ForegroundColor Cyan
    } else {
        throw "No output exe found in $OutputDir"
    }
}

