# GuardPulse Laptop - Local Authenticode Code-Signing Setup
# Creates a self-signed code-signing certificate ("CN=GuardPulse Local Root"),
# installs it into LocalMachine\Root and LocalMachine\TrustedPublisher,
# optionally builds with -p:UiAccess=true, and signs the Windows binaries
# and Inno Setup installer.
#requires -RunAsAdministrator

[CmdletBinding()]
param(
    [switch]$BuildUiAccess,
    [string]$Configuration = "Release"
)

$ErrorActionPreference = "Stop"

$Root = Split-Path (Split-Path $PSScriptRoot)
$WinDir = Join-Path $Root "windows"
$InstallerDir = $PSScriptRoot
$PublishDir = Join-Path $InstallerDir "publish"
$OutputDir = Join-Path $InstallerDir "Output"
$Subject = "CN=GuardPulse Local Root"

function Get-OrCreateLocalSigningCert {
    $now = Get-Date
    $existing = Get-ChildItem -Path "Cert:\LocalMachine\My" |
        Where-Object {
            $_.Subject -eq $Subject -and
            $_.HasPrivateKey -and
            $_.NotAfter -gt $now -and
            ($_.EnhancedKeyUsageList | Where-Object { $_.ObjectId -eq "1.3.6.1.5.5.7.3.3" })
        } |
        Sort-Object NotAfter -Descending |
        Select-Object -First 1

    if ($existing) {
        Write-Host "Using existing certificate: $($existing.Thumbprint) ($($existing.Subject))"
        return $existing
    }

    Write-Host "Creating self-signed code-signing certificate ($Subject)..."
    $cert = New-SelfSignedCertificate `
        -Subject $Subject `
        -Type CodeSigningCert `
        -CertStoreLocation "Cert:\LocalMachine\My" `
        -KeyExportPolicy Exportable `
        -NotAfter $now.AddYears(5)
    Write-Host "Created certificate: $($cert.Thumbprint)"
    return $cert
}

function Ensure-CertInStore {
    param(
        [System.Security.Cryptography.X509Certificates.X509Certificate2]$Cert,
        [string]$StorePath
    )

    $already = Get-ChildItem -Path $StorePath -ErrorAction SilentlyContinue |
        Where-Object { $_.Thumbprint -eq $Cert.Thumbprint }
    if ($already) {
        Write-Host "Certificate already present in $StorePath"
        return
    }

    $tmpCer = Join-Path ([System.IO.Path]::GetTempPath()) ("guardpulse-local-root-" + [Guid]::NewGuid().ToString("N") + ".cer")
    try {
        Export-Certificate -Cert $Cert -FilePath $tmpCer -Type CERT | Out-Null
        Import-Certificate -FilePath $tmpCer -CertStoreLocation $StorePath | Out-Null
        Write-Host "Installed certificate into $StorePath"
    } finally {
        Remove-Item -Path $tmpCer -Force -ErrorAction SilentlyContinue
    }
}

function Invoke-UiAccessBuild {
    $dotNet = Join-Path $env:LOCALAPPDATA "Microsoft\dotnet\dotnet.exe"
    if (-not (Test-Path $dotNet)) {
        $cmd = Get-Command dotnet -ErrorAction SilentlyContinue
        if ($cmd) { $dotNet = $cmd.Source }
    }
    if (-not $dotNet -or -not (Test-Path $dotNet)) {
        throw "dotnet.exe not found at $env:LOCALAPPDATA\Microsoft\dotnet\dotnet.exe or on PATH"
    }

    $serviceOut = Join-Path $WinDir "publish\service"
    $sessionOut = Join-Path $WinDir "publish\session"

    Write-Host "Publishing GuardPulse.Agent.Service ($Configuration)..."
    & $dotNet publish (Join-Path $WinDir "src\GuardPulse.Agent.Service\GuardPulse.Agent.Service.csproj") `
        -c $Configuration -r win-x64 --self-contained `
        -p:PublishReadyToRun=true --nologo -v q -o $serviceOut
    if ($LASTEXITCODE -ne 0) { throw "Service publish failed ($LASTEXITCODE)" }

    Write-Host "Publishing GuardPulse.Agent.Session ($Configuration, UiAccess=true)..."
    & $dotNet publish (Join-Path $WinDir "src\GuardPulse.Agent.Session\GuardPulse.Agent.Session.csproj") `
        -c $Configuration -r win-x64 --self-contained `
        -p:PublishReadyToRun=true -p:UiAccess=true --nologo -v q -o $sessionOut
    if ($LASTEXITCODE -ne 0) { throw "Session publish failed ($LASTEXITCODE)" }

    Remove-Item -Path $PublishDir -Recurse -Force -ErrorAction SilentlyContinue
    New-Item -ItemType Directory -Force -Path $PublishDir | Out-Null
    Copy-Item -Path (Join-Path $serviceOut "*") -Destination $PublishDir -Recurse -Force
    Copy-Item -Path (Join-Path $sessionOut "*") -Destination $PublishDir -Recurse -Force

    # Copy content-blocklists into publish dir so installer ships content filtering.
    $blSrc = Join-Path $WinDir "content-blocklists"
    $blDst = Join-Path $PublishDir "content-blocklists"
    if (Test-Path $blSrc) {
        New-Item -ItemType Directory -Force -Path $blDst | Out-Null
        Copy-Item -Path "$blSrc\*" -Destination $blDst -Force
    }
}

function Sign-TargetFile {
    param(
        [string]$FilePath,
        [System.Security.Cryptography.X509Certificates.X509Certificate2]$Cert
    )

    if (-not (Test-Path $FilePath)) {
        return $false
    }
    $sig = Set-AuthenticodeSignature -FilePath $FilePath -Certificate $Cert -HashAlgorithm SHA256
    if ($sig.Status -ne "Valid") {
        throw "Signing failed for $FilePath (Status=$($sig.Status): $($sig.StatusMessage))"
    }
    Write-Host "Signed: $FilePath ($($sig.Status))"
    return $true
}

$cert = Get-OrCreateLocalSigningCert
Ensure-CertInStore -Cert $cert -StorePath "Cert:\LocalMachine\Root"
Ensure-CertInStore -Cert $cert -StorePath "Cert:\LocalMachine\TrustedPublisher"

if ($BuildUiAccess) {
    Invoke-UiAccessBuild
}

$targets = [System.Collections.Generic.List[string]]::new()
foreach ($candidate in @(
    (Join-Path $WinDir "publish\service\GuardPulse.Agent.Service.exe"),
    (Join-Path $WinDir "publish\session\GuardPulse.Agent.Session.exe"),
    (Join-Path $PublishDir "GuardPulse.Agent.Service.exe"),
    (Join-Path $PublishDir "GuardPulse.Agent.Session.exe")
)) {
    if (Test-Path $candidate) { $targets.Add($candidate) }
}

if (Test-Path $OutputDir) {
    Get-ChildItem -Path $OutputDir -Filter "DeviceServiceSetup-*.exe" -File | ForEach-Object {
        $targets.Add($_.FullName)
    }
}

$signedCount = 0
foreach ($target in ($targets | Select-Object -Unique)) {
    if (Sign-TargetFile -FilePath $target -Cert $cert) {
        $signedCount++
    }
}

if ($signedCount -eq 0) {
    Write-Warning "No binaries or installers found to sign. Build or pass -BuildUiAccess first."
} else {
    Write-Host "Done. Signed $signedCount file(s)."
}
