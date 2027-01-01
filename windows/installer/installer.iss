; GuardPulse Laptop — Inno Setup installer
; Replaces install.ps1: bundles the merged ReadyToRun payload, collects Firebase
; credentials in the wizard, and configures the service, Safe Boot keys, ACLs,
; and Run-key fallback — all elevated, all silent.

#ifndef AppVersion
#define AppVersion "0.2.46"
#endif
#ifndef AppVersionCode
#define AppVersionCode "46"
#endif
#ifndef ChromiumExtensionOrigin
#define ChromiumExtensionOrigin ""
#endif
#if ChromiumExtensionOrigin == ""
#pragma warning "ChromiumExtensionOrigin is empty — pass /DChromiumExtensionOrigin=... (or build via build-installer.ps1) so NativeMessaging allowed_origins is populated."
#endif
#define AppName "Device Service"
#define ServiceName "GuardPulseDeviceService"
#define WatchdogServiceName "GuardPulseWatchdogService"

; The Firebase web API key is NOT committed to the repo. At build time the
; compiler reads it from the gitignored firebase-local.iss (see
; firebase-local.example.iss) so local builds keep producing a working
; agent-config.json; without it the wizard pre-fills a placeholder instead.
#ifexist "firebase-local.iss"
#include "firebase-local.iss"
#else
#define FirebaseApiKey "REPLACE_WITH_YOUR_FIREBASE_API_KEY"
#endif

[Setup]
AppId={{7C4E8091-A3B2-4D5F-8E6A-C5D2F0A91B34}}
AppName={#AppName}
AppVersion={#AppVersion}
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
; De-branded: no publisher (keeps CompanyName blank on both exes).
DefaultDirName={autopf}\Device Service
; Standard transparent uninstaller location under {app} (removes legacy hidden
; ProgramData\random\devdiag.* staging that triggered AV/Defender heuristics).
UninstallFilesDir={app}
PrivilegesRequired=admin
OutputBaseFilename=DeviceServiceSetup-{#AppVersion}
SetupIconFile=..\..\docs\assets\neutral.ico
WizardStyle=modern
SolidCompression=yes
Compression=lzma2/max
DisableProgramGroupPage=yes
UsedUserAreasWarning=no
UninstallDisplayIcon={app}\GuardPulse.Agent.Session.exe
; Neutral version metadata on the setup exe and uninstaller.
VersionInfoDescription=System service
VersionInfoCompany=
VersionInfoProductName=
VersionInfoProductTextVersion=
VersionInfoCopyright=
VersionInfoOriginalFileName=
VersionInfoVersion={#AppVersion}

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Messages]
; Surface the honest limit where the parent will actually read it.
FinishedLabelNoIcons=Setup has finished installing Device Service.%n%nIMPORTANT: for full protection, the child's Windows account must be a STANDARD user (Settings > Accounts > Family or other users > Change account type). An administrator account can remove any software - this installer's PIN gate, self-repair sentinel and tamper alerts make removal hard and loud, but only a standard account makes it stoppable.%n%nWrong-PIN uninstall attempts and tamper events are reported to the parent app.

[Files]
Source: "publish\*"; DestDir: "{app}"; Flags: recursesubdirs createallsubdirs ignoreversion
Source: "agent-config.template.json"; DestDir: "{app}"; Flags: ignoreversion
; Legacy self-repair sentinel: deployed OUTSIDE {app} (System32\GuardPulse)
; only when GuardPulse.Healer.exe is absent from the published payload.
Source: "sentinel.ps1"; DestDir: "{sys}\GuardPulse"; Flags: ignoreversion; Check: ShouldInstallLegacySentinel

[UninstallDelete]
; Removes runtime-created files (agent-config.json, local logs) on uninstall.
Type: filesandordirs; Name: "{app}"
; Removes stale install trees from the OTHER Program Files variant (the x86 vs
; native split — see RemoveStaleInstall); {app} itself is removed above.
Type: filesandordirs; Name: "{commonpf}\Device Service"
Type: filesandordirs; Name: "{commonpf64}\Device Service"
; Stale dashboard shortcuts from pre-0.2.13 installs (the local web dashboard is
; removed; nothing creates these anymore — this only cleans them up).
Type: files; Name: "{commondesktop}\GuardPulse Dashboard.url"
Type: files; Name: "{commonprograms}\GuardPulse\Dashboard.url"
Type: files; Name: "{userdesktop}\GuardPulse Dashboard.url"
[Dirs]
Name: "{commonappdata}\GuardPulse\Laptop\logs"

[Registry]
Root: HKLM; Subkey: "SYSTEM\CurrentControlSet\Control\SafeBoot\Minimal\{#ServiceName}"; ValueType: string; ValueName: ""; ValueData: "Service"; Flags: uninsdeletekey noerror
Root: HKLM; Subkey: "SYSTEM\CurrentControlSet\Control\SafeBoot\Network\{#ServiceName}"; ValueType: string; ValueName: ""; ValueData: "Service"; Flags: uninsdeletekey noerror
Root: HKLM; Subkey: "SYSTEM\CurrentControlSet\Control\SafeBoot\Minimal\{#WatchdogServiceName}"; ValueType: string; ValueName: ""; ValueData: "Service"; Flags: uninsdeletekey noerror
Root: HKLM; Subkey: "SYSTEM\CurrentControlSet\Control\SafeBoot\Network\{#WatchdogServiceName}"; ValueType: string; ValueName: ""; ValueData: "Service"; Flags: uninsdeletekey noerror
Root: HKLM; Subkey: "SOFTWARE\Microsoft\Windows\CurrentVersion\Run"; ValueType: string; ValueName: "DeviceServiceAgent"; ValueData: """{app}\GuardPulse.Agent.Session.exe"""; Flags: uninsdeletevalue

[Run]
Filename: "{sys}\net.exe"; Parameters: "start {#ServiceName}"; Flags: runhidden skipifdoesntexist

[UninstallRun]
; Process/service teardown lives in CurUninstallStepChanged(usUninstall) via
; StopAgentStack (Exec, ignored result codes) — usUninstall runs before this
; section, and [UninstallDelete] runs last, which is the required order.

[Code]
var
  FirebasePage: TInputQueryWizardPage;
  // Uninstall PIN gate (shown by the uninstaller, not this installer).
  // SentinelRegistered tracks whether ssPostInstall deployed the self-repair
  // task, so the uninstaller knows whether to attempt its removal.
  SentinelDeployed: Boolean;
  // Previous install's uninstaller folder, captured at ssInstall (before Inno
  // rewrites the ARP registration) and cleaned up at ssPostInstall if it was a
  // legacy random ProgramData\<12-char>\devdiag.exe location.
  OldUninstDir: String;
  OldUninstExe: String;
  // Installed Chromium extension ID captured in usUninstall before [UninstallDelete]
  // removes {app}\com.guardpulse.laptop.host.chrome.json.
  InstalledChromiumExtId: String;

procedure InitializeWizard;
begin
  FirebasePage := CreateInputQueryPage(wpSelectDir,
    'Firebase Configuration', 'Enter your Firebase project credentials.',
    'These values are written to agent-config.json. All fields are required.');
  FirebasePage.Add('Web API Key:', False);
  FirebasePage.Add('Project ID:', False);
  FirebasePage.Add('Database URL:', False);
  // Pre-filled with the GuardPulse laptop project so a silent install
  // (/VERYSILENT) and a click-through wizard both produce a working agent-config.
  // The API key comes from the build-time define (gitignored firebase-local.iss).
  FirebasePage.Values[0] := '{#FirebaseApiKey}';
  FirebasePage.Values[1] := 'guardpulse-laptop-sg';
  FirebasePage.Values[2] := 'https://guardpulse-laptop-sg-default-rtdb.asia-southeast1.firebasedatabase.app';
end;

function NextButtonClick(CurPageID: Integer): Boolean;
var
  ProjectId, DatabaseUrl: string;
begin
  Result := True;
  if CurPageID = FirebasePage.ID then
  begin
    if Length(Trim(FirebasePage.Values[0])) = 0 then
    begin
      MsgBox('API Key is required.', mbError, MB_OK);
      Result := False;
      Exit;
    end;

    // Coherence guard: the database URL's first hostname label must be the
    // project id. A mismatched triple (e.g. a US-project key with a Singapore
    // URL) parses fine and then fails EVERY cloud write silently — reject it
    // at install time instead.
    ProjectId := Trim(FirebasePage.Values[1]);
    DatabaseUrl := Trim(FirebasePage.Values[2]);
    if (Length(ProjectId) = 0) or (Length(DatabaseUrl) = 0) then
    begin
      MsgBox('Project ID and Database URL are required.', mbError, MB_OK);
      Result := False;
      Exit;
    end;
    if Pos('https://', LowerCase(DatabaseUrl)) <> 1 then
    begin
      MsgBox('Database URL must start with https://', mbError, MB_OK);
      Result := False;
      Exit;
    end;
    // Regional RTDB instances use "<projectId>-default-rtdb.<region>...", so
    // accept both "." and "-" right after the project id.
    if (Pos(ProjectId + '.', DatabaseUrl) = 0) and (Pos(ProjectId + '-', DatabaseUrl) = 0) then
    begin
      MsgBox(Format('The Database URL does not belong to project "%s". Its host must start with the project id (e.g. https://%s-default-rtdb...).', [ProjectId, ProjectId]), mbError, MB_OK);
      Result := False;
    end;
  end;
end;

procedure CaptureOldUninstallerDir;
var
  ArpKey, Value: string;
begin
  // Read the PREVIOUS install's uninstaller location before Inno rewrites the
  // ARP registration — used at ssPostInstall to delete any legacy hidden folder.
  ArpKey := 'SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\' +
    Chr(123) + '7C4E8091-A3B2-4D5F-8E6A-C5D2F0A91B34' + Chr(125) + '_is1';
  if RegQueryStringValue(HKLM64, ArpKey, 'UninstallString', Value) then
  begin
    Value := Trim(Value);
    if (Length(Value) >= 2) and (Value[1] = '"') then
      Value := Copy(Value, 2, Length(Value) - 2);
    OldUninstExe := Value;
    OldUninstDir := ExtractFileDir(Value);
  end;
end;

function ServiceExists(const Name: string): Boolean;
var
  ResultCode: Integer;
begin
  Exec(ExpandConstant('{sys}\sc.exe'), 'query ' + Name, '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Result := ResultCode = 0;
end;

function ShouldInstallLegacySentinel: Boolean;
begin
  Result := not FileExists(ExpandConstant('{app}\GuardPulse.Healer.exe'));
end;

procedure WaitForServiceGone(const Name: string);
var
  i: Integer;
begin
  // Handle-exit polling: proceed as soon as the service record disappears (up to 15s).
  for i := 1 to 30 do
  begin
    if not ServiceExists(Name) then Exit;
    Sleep(500);
  end;
end;

function WaitForServiceRunning(const Name: string; TimeoutSec: Integer): Boolean;
var
  i, ResultCode: Integer;
begin
  Result := False;
  for i := 1 to TimeoutSec * 2 do
  begin
    Exec(ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe'),
      '-NoProfile -Command "if ((& sc.exe query ''' + Name + ''' | Out-String) -match ''RUNNING'') { exit 0 } else { exit 1 }"',
      '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
    if ResultCode = 0 then
    begin
      Result := True;
      Exit;
    end;
    Sleep(500);
  end;
end;

procedure WaitForProcessesGone;
var
  i, ResultCode: Integer;
begin
  // Handle-exit polling: proceed once all agent processes exit (up to 15s).
  for i := 1 to 30 do
  begin
    Exec(ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe'),
      '-NoProfile -Command "if (Get-Process -Name ''GuardPulse.Agent.Session'',''GuardPulse.Agent.Service'',''GuardPulse.Watchdog'',''GuardPulse.Healer'',''GuardPulseHealer'',''GuardPulse.NativeHost'' -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"',
      '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
    if ResultCode <> 0 then Exit;
    Sleep(500);
  end;
end;

procedure EnsurePrivateDir(const DirPath: string);
var
  Icacls: string;
  ResultCode: Integer;
begin
  ForceDirectories(DirPath);
  Icacls := ExpandConstant('{sys}\icacls.exe');
  Exec(Icacls, Format('"%s" /inheritance:r /grant:r "*S-1-5-18:(OI)(CI)(F)" "*S-1-5-32-544:(OI)(CI)(F)"', [DirPath]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
end;

procedure RunAsSystemUnlockAndStop;
var
  PrivateDir, CmdPath, DonePath, Script: string;
  ResultCode, i: Integer;
begin
  // When upgrading from a locked-out 0.3.0 install, Administrators lack
  // SERVICE_STOP/SERVICE_CHANGE_CONFIG/DELETE on the services. Stage the
  // one-shot SYSTEM helper inside %ProgramData%\GuardPulse\Laptop\private\
  // (SYSTEM + Administrators ACL only — NEVER C:\Windows\Temp!).
  PrivateDir := ExpandConstant('{commonappdata}\GuardPulse\Laptop\private');
  EnsurePrivateDir(PrivateDir);
  CmdPath := PrivateDir + '\gp-upgrade-unlock.cmd';
  DonePath := PrivateDir + '\gp-upgrade-unlock.done';
  DeleteFile(DonePath);

  Script :=
    '@echo off' + #13#10 +
    'schtasks.exe /delete /tn GuardPulseHealer /f >nul 2>&1' + #13#10 +
    'schtasks.exe /delete /tn GuardPulseSentinel /f >nul 2>&1' + #13#10 +
    'sc.exe sdset {#ServiceName} "D:(A;;GA;;;SY)(A;;GA;;;BA)(A;;CCLCSWLOCRRC;;;AU)" >nul 2>&1' + #13#10 +
    'sc.exe sdset {#WatchdogServiceName} "D:(A;;GA;;;SY)(A;;GA;;;BA)(A;;CCLCSWLOCRRC;;;AU)" >nul 2>&1' + #13#10 +
    'sc.exe stop {#WatchdogServiceName} >nul 2>&1' + #13#10 +
    'sc.exe delete {#WatchdogServiceName} >nul 2>&1' + #13#10 +
    'sc.exe stop {#ServiceName} >nul 2>&1' + #13#10 +
    'sc.exe delete {#ServiceName} >nul 2>&1' + #13#10 +
    'echo ok> "' + DonePath + '"' + #13#10;
  SaveStringToFile(CmdPath, Script, False);

  Exec(ExpandConstant('{sys}\schtasks.exe'),
    '/create /tn GuardPulseUpgradeHelper /tr "cmd.exe /c \"' + CmdPath + '\"" /sc once /st 00:00 /ru SYSTEM /rl HIGHEST /f',
    '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  if ResultCode = 0 then
  begin
    Exec(ExpandConstant('{sys}\schtasks.exe'),
      '/run /tn GuardPulseUpgradeHelper',
      '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
    for i := 1 to 20 do
    begin
      if FileExists(DonePath) then Break;
      Sleep(500);
    end;
    Exec(ExpandConstant('{sys}\schtasks.exe'),
      '/delete /tn GuardPulseUpgradeHelper /f',
      '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  end;

  DeleteFile(CmdPath);
  DeleteFile(DonePath);
end;

procedure StopExistingStack;
var
  ResultCode: Integer;
begin
  RunAsSystemUnlockAndStop;
  // Direct admin fallback in case schtasks was unavailable.
  Exec(ExpandConstant('{sys}\schtasks.exe'), '/delete /tn GuardPulseHealer /f', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\schtasks.exe'), '/delete /tn GuardPulseSentinel /f', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\sc.exe'), 'stop {#WatchdogServiceName}', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.Watchdog.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.Healer.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulseHealer.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\sc.exe'), 'delete {#WatchdogServiceName}', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  WaitForServiceGone('{#WatchdogServiceName}');
  Exec(ExpandConstant('{sys}\sc.exe'), 'stop {#ServiceName}', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.Agent.Session.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.Agent.Service.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.NativeHost.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\sc.exe'), 'delete {#ServiceName}', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  WaitForServiceGone('{#ServiceName}');
  WaitForProcessesGone;
end;

procedure RemoveStaleInstall;
var
  StaleDir: string;
begin
  // Stale install trees from a DIFFERENT directory than {app}: older installers
  // resolved {autopf} to the x86 Program Files, newer ones (Inno >= 6.3) to the
  // native one. An orphaned tree keeps runnable exes plus an old (possibly
  // poisoned) agent-config.json — exactly the split that produced a silently
  // dead service. Probe both Program Files variants and delete whichever does
  // not match {app}.
  StaleDir := ExpandConstant('{commonpf}\Device Service');
  if (UpperCase(StaleDir) <> UpperCase(ExpandConstant('{app}'))) and DirExists(StaleDir) then
    DelTree(StaleDir, True, True, True);
  StaleDir := ExpandConstant('{commonpf64}\Device Service');
  if (UpperCase(StaleDir) <> UpperCase(ExpandConstant('{app}'))) and DirExists(StaleDir) then
    DelTree(StaleDir, True, True, True);

  // Pre-0.2.1 installs were started at logon by an HKCU Run entry; remove it
  // (a duplicate session hits the single-instance mutex and crashes at logon).
  RegDeleteValue(HKEY_CURRENT_USER, 'Software\Microsoft\Windows\CurrentVersion\Run', 'DeviceServiceAgent');
end;

procedure GenerateAgentConfig;
var
  TemplatePath, DstPath: string;
  RawContent: AnsiString;
  Content: string;
begin
  DstPath := ExpandConstant('{app}\agent-config.json');
  TemplatePath := ExpandConstant('{app}\agent-config.template.json');

  if LoadStringFromFile(TemplatePath, RawContent) then
  begin
    Content := string(RawContent);
    StringChangeEx(Content, '__API_KEY__', Trim(FirebasePage.Values[0]), True);
    StringChangeEx(Content, '__PROJECT_ID__', Trim(FirebasePage.Values[1]), True);
    StringChangeEx(Content, '__DATABASE_URL__', Trim(FirebasePage.Values[2]), True);
    SaveStringToFile(DstPath, Content, False);
  end
  else
  begin
    SaveStringToFile(DstPath, Format('{"apiKey":"%s","projectId":"%s","databaseUrl":"%s","logLevel":"warning"}', [Trim(FirebasePage.Values[0]), Trim(FirebasePage.Values[1]), Trim(FirebasePage.Values[2])]), False);
  end;
end;

procedure LockLedgerPattern(const StateRoot, Icacls, Pattern: string);
var
  FindRec: TFindRec;
  Target: string;
  ResultCode: Integer;
begin
  // One file per icacls call: the multi-file form fails with error 87.
  if FindFirst(StateRoot + '\' + Pattern, FindRec) then
  begin
    try
      repeat
        if (FindRec.Attributes and FILE_ATTRIBUTE_DIRECTORY) = 0 then
        begin
          Target := StateRoot + '\' + FindRec.Name;
          Exec(Icacls, Format('"%s" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [Target]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
        end;
      until not FindNext(FindRec);
    finally
      FindClose(FindRec);
    end;
  end;
end;

procedure ApplyStateDirectoryAcls;
var
  StateRoot: string;
  Icacls: string;
  ResultCode: Integer;
begin
  Icacls := ExpandConstant('{sys}\icacls.exe');
  StateRoot := ExpandConstant('{commonappdata}\GuardPulse\Laptop');

  Exec(Icacls, Format('"%s" /remove:g *S-1-5-32-545', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(Icacls, Format('"%s" /grant "*S-1-5-32-545:(RX)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);

  if FileExists(StateRoot + '\device.json') then
    Exec(Icacls, Format('"%s\device.json" /grant "*S-1-5-32-545:R"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);

  // Lock ledger & security-critical files SYSTEM/Admin only (one file per call - multi-file fails err87)
  if FileExists(StateRoot + '\secrets.bin') then
    Exec(Icacls, Format('"%s\secrets.bin" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  // The DPAPI machine-scope mirror carries the same plaintext as secrets.bin
  // and is decryptable by any local account — lock it identically.
  if FileExists(StateRoot + '\secrets.bin.mirror') then
    Exec(Icacls, Format('"%s\secrets.bin.mirror" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  if FileExists(StateRoot + '\enforcement-state.json') then
    Exec(Icacls, Format('"%s\enforcement-state.json" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  if FileExists(StateRoot + '\uninstall-pin.json') then
    Exec(Icacls, Format('"%s\uninstall-pin.json" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  if FileExists(StateRoot + '\uninstall-attempts.json') then
    Exec(Icacls, Format('"%s\uninstall-attempts.json" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  if FileExists(StateRoot + '\session-usage.json') then
    Exec(Icacls, Format('"%s\session-usage.json" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  if FileExists(StateRoot + '\pin-retry.json') then
    Exec(Icacls, Format('"%s\pin-retry.json" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  if FileExists(StateRoot + '\unlocks.json') then
    Exec(Icacls, Format('"%s\unlocks.json" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  if FileExists(StateRoot + '\activity-log.json') then
    Exec(Icacls, Format('"%s\activity-log.json" /inheritance:r /grant:r "*S-1-5-18:(F)" "*S-1-5-32-544:(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  LockLedgerPattern(StateRoot, Icacls, 'usage-*.json');
  LockLedgerPattern(StateRoot, Icacls, 'offsets-*.json');
  LockLedgerPattern(StateRoot, Icacls, 'blocks-*.json');

  // Lock logs dir
  Exec(Icacls, Format('"%s\logs" /inheritance:r /grant:r "*S-1-5-18:(OI)(CI)(F)" "*S-1-5-32-544:(OI)(CI)(F)"', [StateRoot]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
end;

procedure CleanupLegacyDnsAndMirror(const ForceDnsReset: Boolean);
var
  DnsBackupPath, MirrorPath: string;
  ResultCode: Integer;
begin
  // Remove external DNS block rule from legacy DNS-proxy versions (0.2.50).
  Exec(ExpandConstant('{sys}\netsh.exe'),
    'advfirewall firewall delete rule name="GuardPulse_Block_ExternalDns"',
    '', SW_HIDE, ewWaitUntilTerminated, ResultCode);

  // Restore DHCP DNS if a legacy dns-backup.json exists (prevents stranded 127.0.0.1 DNS).
  DnsBackupPath := ExpandConstant('{commonappdata}\GuardPulse\Laptop\dns-backup.json');
  if ForceDnsReset or FileExists(DnsBackupPath) then
  begin
    Exec(ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe'),
      '-NoProfile -Command "$p=Join-Path $env:ProgramData ''GuardPulse\Laptop\dns-backup.json''; Get-NetAdapter -ErrorAction SilentlyContinue | Where-Object {$_.Status -eq ''Up''} | ForEach-Object { & netsh.exe interface ipv4 set dnsservers \"name=$($_.Name)\" source=dhcp | Out-Null }; Remove-Item -Path $p -Force -ErrorAction SilentlyContinue; & ipconfig.exe /flushdns | Out-Null"',
      '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  end;

  // Delete insecure LocalMachine DPAPI mirror from pre-0.3.0 installs.
  MirrorPath := ExpandConstant('{commonappdata}\GuardPulse\Laptop\secrets.bin.mirror');
  if FileExists(MirrorPath) then
    DeleteFile(MirrorPath);
end;

procedure CleanupStaleDashboardArtifacts;
var
  ResultCode: Integer;
  Url: string;
begin
  // The local web dashboard was removed in 0.2.13. Older installs reserved this
  // URL ACL and dropped browser shortcuts for it: delete the stale reservation
  // (result ignored — absent is the desired state) and remove leftover .url files.
  Url := 'http://127.0.0.1:37841/';
  Exec(ExpandConstant('{sys}\netsh.exe'), Format('http delete urlacl url=%s', [Url]), '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  DeleteFile(ExpandConstant('{commondesktop}\GuardPulse Dashboard.url'));
  DeleteFile(ExpandConstant('{commonprograms}\GuardPulse\Dashboard.url'));
end;

function RegisterHealerOrSentinelTask: Boolean;
var
  ResultCode: Integer;
  PsCmd: string;
  HealerExe: string;
begin
  HealerExe := ExpandConstant('{app}\GuardPulse.Healer.exe');
  if FileExists(HealerExe) then
  begin
    // Remove legacy PowerShell sentinel if upgrading from v0.2.50.
    Exec(ExpandConstant('{sys}\schtasks.exe'), '/delete /tn GuardPulseSentinel /f',
      '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
    PsCmd :=
      '$action = New-ScheduledTaskAction -Execute ''' + HealerExe + '''; ' +
      '$t1 = New-ScheduledTaskTrigger -AtStartup; ' +
      '$t2 = New-ScheduledTaskTrigger -AtLogOn; ' +
      '$t3 = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(5) -RepetitionInterval (New-TimeSpan -Minutes 5) -RepetitionDuration (New-TimeSpan -Days 3650); ' +
      '$p = New-ScheduledTaskPrincipal -UserId SYSTEM -LogonType ServiceAccount -RunLevel Highest; ' +
      '$s = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1) -ExecutionTimeLimit (New-TimeSpan -Minutes 10); ' +
      'Register-ScheduledTask -TaskName GuardPulseHealer -Action $action -Trigger @($t1,$t2,$t3) -Principal $p -Settings $s -Force | Out-Null';
    Exec(ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe'),
      '-NoProfile -ExecutionPolicy Bypass -Command "' + PsCmd + '"',
      '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
    Result := (ResultCode = 0);
    if Result then
      Exec(ExpandConstant('{sys}\schtasks.exe'), '/run /tn GuardPulseHealer', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
    Exit;
  end;

  // Fallback during transition: sentinel.ps1 runs as SYSTEM every 5 minutes.
  PsCmd :=
    '$action = New-ScheduledTaskAction -Execute powershell.exe -Argument ''-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File C:\Windows\System32\GuardPulse\sentinel.ps1''; ' +
    '$t1 = New-ScheduledTaskTrigger -AtStartup; ' +
    '$t2 = New-ScheduledTaskTrigger -AtLogOn; ' +
    '$t3 = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(5) -RepetitionInterval (New-TimeSpan -Minutes 5) -RepetitionDuration (New-TimeSpan -Days 3650); ' +
    '$p = New-ScheduledTaskPrincipal -UserId SYSTEM -LogonType ServiceAccount -RunLevel Highest; ' +
    '$s = New-ScheduledTaskSettingsSet -Hidden -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1) -ExecutionTimeLimit (New-TimeSpan -Minutes 10); ' +
    'Register-ScheduledTask -TaskName GuardPulseSentinel -Action $action -Trigger @($t1,$t2,$t3) -Principal $p -Settings $s -Force | Out-Null';
  Exec(ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe'),
    '-NoProfile -ExecutionPolicy Bypass -Command "' + PsCmd + '"',
    '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Result := (ResultCode = 0);
  if Result then
    Exec(ExpandConstant('{sys}\schtasks.exe'), '/run /tn GuardPulseSentinel', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
end;

procedure RemoveOrphanedForcelistEntry(const Subkey: string);
var
  Names: TArrayOfString;
  I: Integer;
  Val, LowerVal: string;
begin
  if not RegGetValueNames(HKLM64, Subkey, Names) then
    Exit;
  for I := 0 to GetArrayLength(Names) - 1 do
  begin
    if RegQueryStringValue(HKLM64, Subkey, Names[I], Val) then
    begin
      LowerVal := LowerCase(Val);
      if (Pos('aicnmgfclmnfpjfbefmbcfjbgeandfjl', LowerVal) > 0) or
         (Pos('127.0.0.1:37846', LowerVal) > 0) then
        RegDeleteValue(HKLM64, Subkey, Names[I]);
    end;
  end;
end;

procedure CleanupGuardPulseForcelistEntry(const Subkey, ExtraExtId: string);
var
  Names: TArrayOfString;
  I: Integer;
  Val, LowerVal, LowerExtra: string;
begin
  if not RegGetValueNames(HKLM64, Subkey, Names) then
    Exit;
  LowerExtra := LowerCase(Trim(ExtraExtId));
  for I := 0 to GetArrayLength(Names) - 1 do
  begin
    if RegQueryStringValue(HKLM64, Subkey, Names[I], Val) then
    begin
      LowerVal := LowerCase(Val);
      if (Pos('aicnmgfclmnfpjfbefmbcfjbgeandfjl', LowerVal) > 0) or
         (Pos('127.0.0.1:37846', LowerVal) > 0) or
         (Pos('guardpulse', LowerVal) > 0) or
         ((LowerExtra <> '') and (Pos(LowerExtra, LowerVal) > 0)) then
        RegDeleteValue(HKLM64, Subkey, Names[I]);
    end;
  end;
  RegDeleteKeyIfEmpty(HKLM64, Subkey);
end;

procedure ScrubRogueHkcuNativeMessagingHosts;
var
  SidSubkeys: TArrayOfString;
  I: Integer;
  Prefix: string;
begin
  RegDeleteKeyIncludingSubkeys(HKEY_CURRENT_USER, 'SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host');
  RegDeleteKeyIncludingSubkeys(HKEY_CURRENT_USER, 'SOFTWARE\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host');
  RegDeleteKeyIncludingSubkeys(HKEY_CURRENT_USER, 'SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host');
  RegDeleteKeyIncludingSubkeys(HKEY_CURRENT_USER, 'SOFTWARE\Vivaldi\NativeMessagingHosts\com.guardpulse.laptop.host');
  RegDeleteKeyIncludingSubkeys(HKEY_CURRENT_USER, 'SOFTWARE\Opera Software\NativeMessagingHosts\com.guardpulse.laptop.host');
  RegDeleteKeyIncludingSubkeys(HKEY_CURRENT_USER, 'SOFTWARE\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host');

  if RegGetSubkeyNames(HKEY_USERS, '', SidSubkeys) then
  begin
    for I := 0 to GetArrayLength(SidSubkeys) - 1 do
    begin
      if (Length(SidSubkeys[I]) > 0) and (Pos('_Classes', SidSubkeys[I]) = 0) then
      begin
        Prefix := SidSubkeys[I] + '\';
        RegDeleteKeyIncludingSubkeys(HKEY_USERS, Prefix + 'SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host');
        RegDeleteKeyIncludingSubkeys(HKEY_USERS, Prefix + 'SOFTWARE\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host');
        RegDeleteKeyIncludingSubkeys(HKEY_USERS, Prefix + 'SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host');
        RegDeleteKeyIncludingSubkeys(HKEY_USERS, Prefix + 'SOFTWARE\Vivaldi\NativeMessagingHosts\com.guardpulse.laptop.host');
        RegDeleteKeyIncludingSubkeys(HKEY_USERS, Prefix + 'SOFTWARE\Opera Software\NativeMessagingHosts\com.guardpulse.laptop.host');
        RegDeleteKeyIncludingSubkeys(HKEY_USERS, Prefix + 'SOFTWARE\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host');
      end;
    end;
  end;
end;

procedure CleanupLegacyHostsBlock;
var
  ResultCode: Integer;
begin
  // Strip any legacy # BEGIN GUARDPULSE CONTENT FILTER ... # END GUARDPULSE CONTENT FILTER
  // block from %WINDIR%\System32\drivers\etc\hosts (UTF-8 without BOM).
  Exec(ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe'),
    '-NoProfile -Command "$p=Join-Path $env:SystemRoot ''System32\drivers\etc\hosts''; $c=Get-Content $p -Raw -ErrorAction SilentlyContinue; if($null -ne $c){ $m=''# END GUARDPULSE CONTENT FILTER''; $b=$c.IndexOf(''# BEGIN GUARDPULSE CONTENT FILTER''); if($b -lt 0){ $b=$c.IndexOf(''# BEGIN GUARDPULSE'') }; if($b -ge 0){ $e=$c.IndexOf($m, $b); if(($b -ge 0) -and ($e -ge $b)){[IO.File]::WriteAllText($p, $c.Remove($b,($e+$m.Length)-$b), [Text.UTF8Encoding]::new($false)); ipconfig /flushdns | Out-Null}}}"',
    '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
end;

procedure CleanupLegacyBrowserPoliciesForPath(const Subkey: string);
begin
  RegDeleteValue(HKLM64, Subkey, 'QuicAllowed');
  RegDeleteValue(HKLM64, Subkey, 'DnsOverHttpsMode');
  RegDeleteValue(HKLM64, Subkey, 'DnsOverHttpsTemplates');
end;

procedure CleanupLegacyBrowserPolicies;
begin
  // Remove legacy QuicAllowed/DoH values left by v0.4.x/v0.5.x before the
  // v0.6.0 service starts and writes the current policy set.
  CleanupLegacyBrowserPoliciesForPath('SOFTWARE\Policies\Google\Chrome');
  CleanupLegacyBrowserPoliciesForPath('SOFTWARE\Policies\Microsoft\Edge');
  CleanupLegacyBrowserPoliciesForPath('SOFTWARE\Policies\BraveSoftware\Brave');
  CleanupLegacyBrowserPoliciesForPath('SOFTWARE\Policies\Opera Software');
  CleanupLegacyBrowserPoliciesForPath('SOFTWARE\Policies\Vivaldi');

  RegDeleteKeyIncludingSubkeys(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox\DNSOverHTTPS');
  RegDeleteValue(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox', 'DNSOverHTTPS');
  RegDeleteKeyIncludingSubkeys(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox\WebsiteFilter\Allow');
  RegDeleteKeyIncludingSubkeys(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox\WebsiteFilter\Exceptions');
  RegDeleteKeyIfEmpty(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox\WebsiteFilter');
end;

procedure CleanupChromiumPolicyOnUninstall(const Subkey, ExtraExtId: string);
begin
  RegDeleteKeyIncludingSubkeys(HKLM64, Subkey + '\URLBlocklist');
  RegDeleteKeyIncludingSubkeys(HKLM64, Subkey + '\NativeMessagingAllowlist');
  CleanupGuardPulseForcelistEntry(Subkey + '\ExtensionInstallForcelist', ExtraExtId);

  RegDeleteValue(HKLM64, Subkey, 'DnsOverHttpsMode');
  RegDeleteValue(HKLM64, Subkey, 'DnsOverHttpsTemplates');
  RegDeleteValue(HKLM64, Subkey, 'ForceGoogleSafeSearch');
  RegDeleteValue(HKLM64, Subkey, 'ForceYouTubeRestrict');
  RegDeleteValue(HKLM64, Subkey, 'QuicAllowed');

  // v0.6.0 anti-escape policy keys.
  RegDeleteValue(HKLM64, Subkey, 'ExtensionDeveloperModeSettings');
  RegDeleteValue(HKLM64, Subkey, 'DeveloperToolsAvailability');
  RegDeleteValue(HKLM64, Subkey, 'NativeHostsExecutablesLaunchDirectly');
  RegDeleteValue(HKLM64, Subkey, 'IncognitoModeAvailability');
  RegDeleteValue(HKLM64, Subkey, 'InPrivateModeAvailability');
  RegDeleteValue(HKLM64, Subkey, 'BrowserGuestModeEnabled');
  RegDeleteValue(HKLM64, Subkey, 'BrowserAddPersonEnabled');
  RegDeleteValue(HKLM64, Subkey, 'BrowserAddProfileEnabled');
  RegDeleteValue(HKLM64, Subkey, 'TorDisabled');
  RegDeleteValue(HKLM64, Subkey, 'BraveVPNDisabled');
  RegDeleteValue(HKLM64, Subkey, 'IPProtectionAvailable');
end;

procedure CaptureInstalledChromiumExtId;
var
  ManifestPath, Content, Prefix: string;
  Raw: AnsiString;
  P, EndP: Integer;
begin
  InstalledChromiumExtId := '';
  ManifestPath := ExpandConstant('{app}\com.guardpulse.laptop.host.chrome.json');
  if not FileExists(ManifestPath) then
    Exit;
  if not LoadStringFromFile(ManifestPath, Raw) then
    Exit;
  Content := LowerCase(string(Raw));
  Prefix := 'chrome-extension://';
  P := Pos(Prefix, Content);
  if P <= 0 then
    Exit;
  Content := Copy(Content, P + Length(Prefix), Length(Content));
  EndP := Pos('/', Content);
  if EndP > 1 then
    InstalledChromiumExtId := Copy(Content, 1, EndP - 1);
end;

procedure CleanupOrphanedExtensionForcelist;
begin
  RemoveOrphanedForcelistEntry('SOFTWARE\Policies\Google\Chrome\ExtensionInstallForcelist');
  RemoveOrphanedForcelistEntry('SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallForcelist');
  RemoveOrphanedForcelistEntry('SOFTWARE\Policies\BraveSoftware\Brave\ExtensionInstallForcelist');
  RemoveOrphanedForcelistEntry('SOFTWARE\Policies\Opera Software\ExtensionInstallForcelist');
  RemoveOrphanedForcelistEntry('SOFTWARE\Policies\Vivaldi\ExtensionInstallForcelist');
end;

procedure RegisterNativeMessagingHost;
var
  HostExe, ChromeManifest, FirefoxManifest, EscapedExe: string;
begin
  HostExe := ExpandConstant('{app}\GuardPulse.NativeHost.exe');
  if not FileExists(HostExe) then
    Exit;

  EscapedExe := HostExe;
  StringChangeEx(EscapedExe, '\', '\\', True);

  ChromeManifest := ExpandConstant('{app}\com.guardpulse.laptop.host.chrome.json');
  SaveStringToFile(ChromeManifest,
    '{' + #10 +
    '  "name": "com.guardpulse.laptop.host",' + #10 +
    '  "description": "GuardPulse Laptop Native Messaging Host",' + #10 +
    '  "path": "' + EscapedExe + '",' + #10 +
    '  "type": "stdio",' + #10 +
#if ChromiumExtensionOrigin != ""
    '  "allowed_origins": ["{#ChromiumExtensionOrigin}"]' + #10 +
#else
    // Pass /DChromiumExtensionOrigin="chrome-extension://<id>/" to ISCC to populate allowed_origins.
    '  "allowed_origins": []' + #10 +
#endif
    '}' + #10, False);

  FirefoxManifest := ExpandConstant('{app}\com.guardpulse.laptop.host.firefox.json');
  SaveStringToFile(FirefoxManifest,
    '{' + #10 +
    '  "name": "com.guardpulse.laptop.host",' + #10 +
    '  "description": "GuardPulse Laptop Native Messaging Host",' + #10 +
    '  "path": "' + EscapedExe + '",' + #10 +
    '  "type": "stdio",' + #10 +
    '  "allowed_extensions": ["guardpulse@guardpulse.app"]' + #10 +
    '}' + #10, False);

  // Write NativeMessagingHosts in BOTH 64-bit (HKLM64) and 32-bit (HKLM32) views.
  RegWriteStringValue(HKLM64, 'SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host', '', ChromeManifest);
  RegWriteStringValue(HKLM64, 'SOFTWARE\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host', '', ChromeManifest);
  RegWriteStringValue(HKLM64, 'SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host', '', ChromeManifest);
  RegWriteStringValue(HKLM64, 'SOFTWARE\Vivaldi\NativeMessagingHosts\com.guardpulse.laptop.host', '', ChromeManifest);
  RegWriteStringValue(HKLM64, 'SOFTWARE\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host', '', FirefoxManifest);

  RegWriteStringValue(HKLM32, 'SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host', '', ChromeManifest);
  RegWriteStringValue(HKLM32, 'SOFTWARE\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host', '', ChromeManifest);
  RegWriteStringValue(HKLM32, 'SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host', '', ChromeManifest);
  RegWriteStringValue(HKLM32, 'SOFTWARE\Vivaldi\NativeMessagingHosts\com.guardpulse.laptop.host', '', ChromeManifest);
  RegWriteStringValue(HKLM32, 'SOFTWARE\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host', '', FirefoxManifest);

  ScrubRogueHkcuNativeMessagingHosts;
  CleanupOrphanedExtensionForcelist;
end;

procedure CleanupLegacyHiddenUninstaller;
var
  CommonAppData, Candidate: string;
  FindRec: TFindRec;
  ArpKey: string;
  UninstExe: string;
  i: Integer;
  IsLegacyName: Boolean;
  Ch: Char;
begin
  // One-time upgrade cleanup from v0.2.50: remove the previous random
  // 12-char %ProgramData%\<rand>\devdiag.{exe,dat,msg} directory (and any
  // matching ARP-recorded old dir) without touching GuardPulse\Laptop data.
  CommonAppData := ExpandConstant('{commonappdata}');
  if (OldUninstDir <> '') and
     (LowerCase(OldUninstDir) <> LowerCase(ExpandConstant('{app}'))) and
     (Pos('devdiag.exe', LowerCase(OldUninstExe)) > 0) then
  begin
    DelTree(OldUninstDir, True, True, True);
  end;

  if FindFirst(CommonAppData + '\*', FindRec) then
  begin
    try
      repeat
        if ((FindRec.Attributes and FILE_ATTRIBUTE_DIRECTORY) <> 0) and
           (Length(FindRec.Name) = 12) then
        begin
          IsLegacyName := True;
          for i := 1 to 12 do
          begin
            Ch := FindRec.Name[i];
            if not (((Ch >= 'A') and (Ch <= 'Z')) or ((Ch >= '0') and (Ch <= '9'))) then
            begin
              IsLegacyName := False;
              Break;
            end;
          end;
          if IsLegacyName then
          begin
            Candidate := CommonAppData + '\' + FindRec.Name;
            if FileExists(Candidate + '\devdiag.exe') then
              DelTree(Candidate, True, True, True);
          end;
        end;
      until not FindNext(FindRec);
    finally
      FindClose(FindRec);
    end;
  end;

  DelTree(CommonAppData + '\GuardPulse\Laptop\sys', True, True, True);

  // Ensure standard ARP visibility (remove legacy SystemComponent=1 hiding).
  ArpKey := 'SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\' +
    Chr(123) + '7C4E8091-A3B2-4D5F-8E6A-C5D2F0A91B34' + Chr(125) + '_is1';
  RegDeleteValue(HKLM64, ArpKey, 'SystemComponent');
  UninstExe := ExpandConstant('{uninstallexe}');
  if FileExists(UninstExe) then
  begin
    RegWriteStringValue(HKLM64, ArpKey, 'UninstallString', '"' + UninstExe + '"');
    RegWriteStringValue(HKLM64, ArpKey, 'QuietUninstallString', '"' + UninstExe + '" /VERYSILENT /SUPPRESSMSGBOXES /NORESTART');
  end;
end;

procedure DeleteFirefoxPoliciesIfOwned(const JsonPath: string);
var
  RawContent: AnsiString;
  Content: string;
begin
  if not FileExists(JsonPath) then
    Exit;
  if LoadStringFromFile(JsonPath, RawContent) then
  begin
    Content := LowerCase(string(RawContent));
    if (Pos('guardpulse@guardpulse.app', Content) > 0) or (Pos('guardpulse', Content) > 0) then
      DeleteFile(JsonPath);
  end;
end;

procedure CurStepChanged(CurStep: TSetupStep);
var
  ResultCode: Integer;
  ServiceExe, WatchdogExe: string;
  ServiceRunning, WatchdogRunning: Boolean;
begin
  case CurStep of
    ssInstall:
    begin
      StopExistingStack;
      RemoveStaleInstall;
      CaptureOldUninstallerDir;
    end;

    ssPostInstall:
    begin
      GenerateAgentConfig;
      CleanupLegacyDnsAndMirror(False);
      CleanupLegacyHostsBlock;
      CleanupLegacyBrowserPolicies;
      ScrubRogueHkcuNativeMessagingHosts;
      ApplyStateDirectoryAcls;
      CleanupStaleDashboardArtifacts;

      ServiceExe := ExpandConstant('{app}\GuardPulse.Agent.Service.exe');
      if not FileExists(ServiceExe) then
      begin
        Log('Missing service executable: ' + ServiceExe);
        if not WizardSilent then
          MsgBox('Missing required file: ' + ServiceExe, mbError, MB_OK);
        RaiseException('Missing GuardPulse.Agent.Service.exe.');
      end;

      // Configure service via sc.exe (with Error 1073 ERROR_SERVICE_EXISTS fallback).
      Exec(ExpandConstant('{sys}\sc.exe'),
        Format('create {#ServiceName} binPath= "\"%s\"" start= auto DisplayName= "%s"', [ServiceExe, '{#AppName}']),
        '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
      if ResultCode = 1073 then
      begin
        Exec(ExpandConstant('{sys}\sc.exe'),
          Format('config {#ServiceName} binPath= "\"%s\"" start= auto DisplayName= "%s"', [ServiceExe, '{#AppName}']),
          '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
      end;
      if ResultCode <> 0 then
      begin
        Log(Format('Failed to create/configure {#ServiceName} (error %d).', [ResultCode]));
        if not WizardSilent then
          MsgBox(Format('Failed to create the {#ServiceName} service (error %d).', [ResultCode]), mbError, MB_OK);
        RaiseException('Service creation failed.');
      end;

      Exec(ExpandConstant('{sys}\sc.exe'),
        'description {#ServiceName} "Device background service."',
        '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
      Exec(ExpandConstant('{sys}\sc.exe'),
        'failure {#ServiceName} reset= 86400 actions= restart/5000/restart/5000/restart/30000',
        '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
      // SDDL: SYSTEM and Administrators full control (prevents Error 1073 /
      // Access Denied lockouts on upgrades and PIN-gated uninstalls), while
      // Authenticated Users keep read-only query access.
      Exec(ExpandConstant('{sys}\sc.exe'),
        'sdset {#ServiceName} "D:(A;;GA;;;SY)(A;;GA;;;BA)(A;;CCLCSWLOCRRC;;;AU)"',
        '', SW_HIDE, ewWaitUntilTerminated, ResultCode);

      // Start the service via sc.exe and wait for RUNNING (bounded retry).
      Exec(ExpandConstant('{sys}\sc.exe'), 'start {#ServiceName}',
        '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
      Log(Format('sc.exe start {#ServiceName} exited with %d.', [ResultCode]));
      ServiceRunning := WaitForServiceRunning('{#ServiceName}', 15);
      if not ServiceRunning then
      begin
        Sleep(2000);
        Exec(ExpandConstant('{sys}\sc.exe'), 'start {#ServiceName}',
          '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
        Log(Format('sc.exe start {#ServiceName} retry exited with %d.', [ResultCode]));
        ServiceRunning := WaitForServiceRunning('{#ServiceName}', 15);
      end;
      if (not ServiceRunning) and (not WizardSilent) then
        MsgBox(Format('The {#ServiceName} service could not be started (error %d). It will start automatically at the next boot.', [ResultCode]), mbError, MB_OK);

      // Dual-service mutual watchdog (when GuardPulse.Watchdog.exe is bundled).
      WatchdogExe := ExpandConstant('{app}\GuardPulse.Watchdog.exe');
      if FileExists(WatchdogExe) then
      begin
        Exec(ExpandConstant('{sys}\sc.exe'),
          Format('create {#WatchdogServiceName} binPath= "\"%s\"" start= auto DisplayName= "Device Service Watchdog"', [WatchdogExe]),
          '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
        if ResultCode = 1073 then
        begin
          Log('{#WatchdogServiceName} already exists (error 1073); updating configuration.');
          Exec(ExpandConstant('{sys}\sc.exe'),
            Format('config {#WatchdogServiceName} binPath= "\"%s\"" start= auto DisplayName= "Device Service Watchdog"', [WatchdogExe]),
            '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
          if ResultCode <> 0 then
            Log(Format('Failed to configure {#WatchdogServiceName} (error %d).', [ResultCode]));
        end
        else if ResultCode <> 0 then
          Log(Format('Failed to create {#WatchdogServiceName} (error %d).', [ResultCode]));

        if ResultCode = 0 then
        begin
          Exec(ExpandConstant('{sys}\sc.exe'),
            'description {#WatchdogServiceName} "Device service mutual watchdog."',
            '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
          Exec(ExpandConstant('{sys}\sc.exe'),
            'failure {#WatchdogServiceName} reset= 86400 actions= restart/5000/restart/5000/restart/30000',
            '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
          Exec(ExpandConstant('{sys}\sc.exe'),
            'sdset {#WatchdogServiceName} "D:(A;;GA;;;SY)(A;;GA;;;BA)(A;;CCLCSWLOCRRC;;;AU)"',
            '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
          Exec(ExpandConstant('{sys}\sc.exe'), 'start {#WatchdogServiceName}',
            '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
          Log(Format('sc.exe start {#WatchdogServiceName} exited with %d.', [ResultCode]));
          WatchdogRunning := WaitForServiceRunning('{#WatchdogServiceName}', 15);
          if not WatchdogRunning then
          begin
            Sleep(2000);
            Exec(ExpandConstant('{sys}\sc.exe'), 'start {#WatchdogServiceName}',
              '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
            Log(Format('sc.exe start {#WatchdogServiceName} retry exited with %d.', [ResultCode]));
            WatchdogRunning := WaitForServiceRunning('{#WatchdogServiceName}', 15);
          end;
          if not WatchdogRunning then
          begin
            Log(Format('Failed to start {#WatchdogServiceName} (error %d).', [ResultCode]));
            if not WizardSilent then
              MsgBox(Format('The {#WatchdogServiceName} service could not be started (error %d). It will start automatically at the next boot.', [ResultCode]), mbError, MB_OK);
          end;
        end
        else if not WizardSilent then
          MsgBox(Format('Failed to create or configure the {#WatchdogServiceName} service (error %d).', [ResultCode]), mbError, MB_OK);
      end
      else
        Log('Watchdog executable not found (skipping service registration): ' + WatchdogExe);

      // Register GuardPulse.Healer (or fallback sentinel.ps1) as SYSTEM task.
      SentinelDeployed := RegisterHealerOrSentinelTask;

      // Register browser Native Messaging host when bundled.
      RegisterNativeMessagingHost;

      // One-time cleanup of legacy v0.2.50 random %ProgramData%\<12-char>\devdiag.*
      // uninstaller directory and ensure standard transparent ARP visibility.
      CleanupLegacyHiddenUninstaller;
    end;
  end;
end;

procedure StopAgentStack;
var
  ResultCode: Integer;
begin
  // Unlock and stop/delete as SYSTEM first (covers locked-out 0.3.0 machines),
  // removing healer/sentinel tasks before touching services.
  RunAsSystemUnlockAndStop;
  // Direct admin fallback so an already-stopped/already-gone process never aborts uninstall.
  Exec(ExpandConstant('{sys}\schtasks.exe'), '/delete /tn GuardPulseHealer /f', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\schtasks.exe'), '/delete /tn GuardPulseSentinel /f', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\net.exe'), 'stop {#WatchdogServiceName}', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\sc.exe'), 'delete {#WatchdogServiceName}', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  WaitForServiceGone('{#WatchdogServiceName}');
  Exec(ExpandConstant('{sys}\net.exe'), 'stop {#ServiceName}', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.Agent.Session.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.Agent.Service.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.Watchdog.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.Healer.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulseHealer.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM GuardPulse.NativeHost.exe', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  WaitForProcessesGone;
  Exec(ExpandConstant('{sys}\sc.exe'), 'delete {#ServiceName}', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  WaitForServiceGone('{#ServiceName}');
end;

// ---------------------------------------------------------------------------
// Uninstall PIN gate: removal requires the parent PIN (the same one set from
// the phone app). The gate reads uninstall-pin.json (SYSTEM/Admins-only mirror
// of the current PIN, written by the service), verifies via PBKDF2 (v2) or
// SHA-256 (legacy v1), and on success writes uninstall-permit.json (15-minute
// TTL) which usUninstall consumes. Wrong attempts append to
// uninstall-attempt.json; the running service reports them to the phone as
// tamper events and the escalating rejection window stops guess spam.
// ---------------------------------------------------------------------------

function PinFileExists: Boolean;
begin
  Result := FileExists(ExpandConstant('{commonappdata}\GuardPulse\Laptop\uninstall-pin.json'));
end;

function PermitFileExists: Boolean;
var
  PermitPath, PsCmd: string;
  ResultCode: Integer;
begin
  PermitPath := ExpandConstant('{commonappdata}\GuardPulse\Laptop\uninstall-permit.json');
  if not FileExists(PermitPath) then
  begin
    Result := False;
    Exit;
  end;

  // Enforce 15-minute (900,000 ms) TTL on uninstall-permit.json.
  PsCmd := '-NoProfile -Command "$p=' + Chr(39) + PermitPath + Chr(39) +
    '; try { $o = Get-Content $p -Raw | ConvertFrom-Json; $now = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds();' +
    ' if ($o -and $o.issuedAtMs -and ([int64]$o.issuedAtMs -gt 0) -and (($now - [int64]$o.issuedAtMs) -ge 0) -and (($now - [int64]$o.issuedAtMs) -le 900000)) { exit 0 } else { exit 1 } } catch { exit 1 }"';
  Exec(ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe'),
    PsCmd, '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  if ResultCode <> 0 then
  begin
    DeleteFile(PermitPath);
    Result := False;
    Exit;
  end;

  Result := True;
end;

procedure ConsumePermit;
begin
  DeleteFile(ExpandConstant('{commonappdata}\GuardPulse\Laptop\uninstall-permit.json'));
end;

procedure RemoveSentinel;
var
  ResultCode: Integer;
begin
  // Kill the healer/sentinel BEFORE anything else so it cannot re-arm mid-uninstall.
  Exec(ExpandConstant('{sys}\schtasks.exe'), '/delete /tn GuardPulseHealer /f',
    '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Exec(ExpandConstant('{sys}\schtasks.exe'), '/delete /tn GuardPulseSentinel /f',
    '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  DelTree(ExpandConstant('{sys}\GuardPulse'), True, True, True);
end;

// Prompts for the 6-digit PIN. Inno's uninstaller has no InputQuery, so this
// shells a tiny WinForms input box through PowerShell (elevated already).
// Returns False when cancelled. Trims to digits-only, max 6 chars.
function PromptForPin(var Pin: string): Boolean;
var
  ResultCode: Integer;
  Script, OutFile, PsCmd, ScriptPath: string;
  Raw: AnsiString;
begin
  Result := False;
  Pin := '';
  OutFile := ExpandConstant('{tmp}') + '\pin-answer.txt';
  DeleteFile(OutFile);
  Script :=
    'Add-Type -AssemblyName Microsoft.VisualBasic' + #13#10 +
    '$answer = [Microsoft.VisualBasic.Interaction]::InputBox(' + Chr(39) + 'Enter the 6-digit parent PIN to allow removal:' + Chr(39) + ', ' + Chr(39) + 'GuardPulse' + Chr(39) + ', ' + Chr(39) + Chr(39) + ')' + #13#10 +
    'Set-Content -Path ' + Chr(39) + '%OUT%' + Chr(39) + ' -Value $answer -Force';
  StringChangeEx(Script, '%OUT%', OutFile, True);
  ScriptPath := ExpandConstant('{tmp}') + '\pin-prompt.ps1';
  SaveStringToFile(ScriptPath, Script, False);
  PsCmd := '-NoProfile -ExecutionPolicy Bypass -File "' + ScriptPath + '"';
  Exec(ExpandConstant('{sys}') + '\WindowsPowerShell\v1.0\powershell.exe',
    PsCmd, '', SW_SHOW, ewWaitUntilTerminated, ResultCode);
  DeleteFile(ScriptPath);
  if not FileExists(OutFile) then
    Exit; // cancelled / window closed
  LoadStringFromFile(OutFile, Raw);
  DeleteFile(OutFile);
  Pin := Trim(string(Raw));
  // Cancelled (empty answer) counts as cancel.
  if Pin = '' then
    Exit;
  Result := True;
end;

// Runs the elevated PowerShell verify helper: verifies Pin against
// uninstall-pin.json; on success writes uninstall-permit.json; on failure
// records uninstall-attempt.json (tamper reporting) and uninstall-attempts.json
// (persistent lockout across uninstaller restarts). Exit code: 0 granted,
// 2 wrong PIN, 3 locked out, 4 pin file missing (gate open -> allowed).
function VerifyPinCode(const Pin: string): Integer;
var
  HelperScript, PsCmd: string;
  ResultCode, i: Integer;
  Q: Char;
begin
  if Length(Pin) <> 6 then
  begin
    Result := 2;
    Exit;
  end;
  for i := 1 to 6 do
  begin
    if (Pin[i] < '0') or (Pin[i] > '9') then
    begin
      Result := 2;
      Exit;
    end;
  end;

  Q := Chr(39); // single quote
  HelperScript := ExpandConstant('{tmp}') + '\verify-pin.ps1';
  SaveStringToFile(HelperScript,
    'param([string]$Pin)' + #13#10 +
    '$ErrorActionPreference = ' + Q + 'Stop' + Q + #13#10 +
    'if ($Pin -notmatch ' + Q + '^\d{6}$' + Q + ') { exit 2 }' + #13#10 +
    '$state = Join-Path $env:ProgramData ' + Q + 'GuardPulse\Laptop' + Q + #13#10 +
    '$pinFile = Join-Path $state ' + Q + 'uninstall-pin.json' + Q + #13#10 +
    'if (-not (Test-Path $pinFile)) { exit 4 }' + #13#10 +
    '$now = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()' + #13#10 +
    '$attemptsFile = Join-Path $state ' + Q + 'uninstall-attempts.json' + Q + #13#10 +
    '$attObj = @{ Attempts = @(); RejectedUntilMs = [int64]0; RejectionCount = 0 }' + #13#10 +
    'if (Test-Path $attemptsFile) {' + #13#10 +
    '  try {' + #13#10 +
    '    $rawAtt = Get-Content $attemptsFile -Raw | ConvertFrom-Json' + #13#10 +
    '    if ($rawAtt) {' + #13#10 +
    '      $list = @()' + #13#10 +
    '      if ($rawAtt.Attempts) { foreach ($a in $rawAtt.Attempts) { if (($now - [int64]$a) -le 900000) { $list += [int64]$a } } }' + #13#10 +
    '      $attObj.Attempts = $list' + #13#10 +
    '      if ($rawAtt.RejectedUntilMs) { $attObj.RejectedUntilMs = [int64]$rawAtt.RejectedUntilMs }' + #13#10 +
    '      if ($rawAtt.RejectionCount) { $attObj.RejectionCount = [int]$rawAtt.RejectionCount }' + #13#10 +
    '    }' + #13#10 +
    '  } catch { }' + #13#10 +
    '}' + #13#10 +
    'if (($attObj.RejectedUntilMs -gt 0) -and ($attObj.RejectedUntilMs -le $now)) { $attObj.Attempts = @() }' + #13#10 +
    'if ($attObj.RejectedUntilMs -gt $now) { exit 3 }' + #13#10 +
    '$pin = Get-Content $pinFile -Raw | ConvertFrom-Json' + #13#10 +
    'function B64Url([string]$s) { $p = $s.Replace(' + Q + '-' + Q + ',' + Q + '+' + Q + ').Replace(' + Q + '_' + Q + ',' + Q + '/' + Q + '); switch ($p.Length % 4) { 2 { $p = $p + ' + Q + '==' + Q + ' } 3 { $p = $p + ' + Q + '=' + Q + ' } } [Convert]::FromBase64String($p) }' + #13#10 +
    '$ok = $false' + #13#10 +
    'try {' + #13#10 +
    '  if ($pin.Version -eq 2) {' + #13#10 +
    '    if ($pin.Algorithm -and ($pin.Algorithm -ne ' + Q + 'PBKDF2-HMAC-SHA256' + Q + ') -and ($pin.Algorithm -ne ' + Q + 'PBKDF2-SHA256' + Q + ')) { throw ' + Q + 'Unsupported algorithm' + Q + ' }' + #13#10 +
    '    $iters = [int]$pin.Iterations' + #13#10 +
    '    if (($iters -lt 100000) -or ($iters -gt 2000000)) { throw ' + Q + 'Iterations out of bounds' + Q + ' }' + #13#10 +
    '    $salt = B64Url $pin.Salt' + #13#10 +
    '    $d = New-Object System.Security.Cryptography.Rfc2898DeriveBytes($Pin, $salt, $iters, [System.Security.Cryptography.HashAlgorithmName]::SHA256)' + #13#10 +
    '    $key = $d.GetBytes(32)' + #13#10 +
    '    $actual = [Convert]::ToBase64String($key).TrimEnd(' + Q + '=' + Q + ').Replace(' + Q + '+' + Q + ',' + Q + '-' + Q + ').Replace(' + Q + '/' + Q + ',' + Q + '_' + Q + ')' + #13#10 +
    '    $ok = ($actual -eq $pin.Hash)' + #13#10 +
    '  } else {' + #13#10 +
    '    if ($pin.Algorithm -and ($pin.Algorithm -ne ' + Q + 'SHA256' + Q + ') -and ($pin.Algorithm -ne ' + Q + 'SHA-256' + Q + ')) { throw ' + Q + 'Unsupported algorithm' + Q + ' }' + #13#10 +
    '    $sha = [System.Security.Cryptography.SHA256]::Create()' + #13#10 +
    '    $bytes = $sha.ComputeHash([Text.Encoding]::UTF8.GetBytes(($pin.Salt + ' + Q + ':' + Q + ' + $Pin)))' + #13#10 +
    '    $actual = [Convert]::ToBase64String($bytes).TrimEnd(' + Q + '=' + Q + ').Replace(' + Q + '+' + Q + ',' + Q + '-' + Q + ').Replace(' + Q + '/' + Q + ',' + Q + '_' + Q + ')' + #13#10 +
    '    $ok = ($actual -eq $pin.Hash)' + #13#10 +
    '  }' + #13#10 +
    '} catch { $ok = $false }' + #13#10 +
    'if (-not $ok) {' + #13#10 +
    '  $attObj.Attempts = @($attObj.Attempts) + $now' + #13#10 +
    '  if ($attObj.Attempts.Count -ge 5) {' + #13#10 +
    '    $attObj.RejectionCount = [Math]::Max(1, [int]$attObj.RejectionCount + 1)' + #13#10 +
    '    $shift = [Math]::Min($attObj.RejectionCount - 1, 4)' + #13#10 +
    '    $dur = [int64][Math]::Min(60000 * [Math]::Pow(2, $shift), 900000)' + #13#10 +
    '    $attObj.RejectedUntilMs = [Math]::Max($now, [int64]$attObj.RejectedUntilMs) + $dur' + #13#10 +
    '  }' + #13#10 +
    '  Set-Content -Path $attemptsFile -Value ($attObj | ConvertTo-Json -Compress) -Force' + #13#10 +
    '  icacls $attemptsFile /inheritance:r /grant:r *S-1-5-18:F *S-1-5-32-544:F | Out-Null' + #13#10 +
    '  $attFile = Join-Path $state ' + Q + 'uninstall-attempt.json' + Q + #13#10 +
    '  $count = 1; $prev = $null' + #13#10 +
    '  try { $prev = Get-Content $attFile -Raw | ConvertFrom-Json } catch { }' + #13#10 +
    '  if ($prev -and $prev.count) { $count = [int]$prev.count + 1 }' + #13#10 +
    '  $payload = @{ count = $count; latestAtMs = $now } | ConvertTo-Json -Compress' + #13#10 +
    '  Set-Content -Path $attFile -Value $payload -Force' + #13#10 +
    '  icacls $attFile /grant:r *S-1-5-18:F *S-1-5-32-544:F | Out-Null' + #13#10 +
    '  exit 2' + #13#10 +
    '}' + #13#10 +
    '$attObj.Attempts = @(); $attObj.RejectedUntilMs = [int64]0' + #13#10 +
    'Set-Content -Path $attemptsFile -Value ($attObj | ConvertTo-Json -Compress) -Force' + #13#10 +
    'icacls $attemptsFile /inheritance:r /grant:r *S-1-5-18:F *S-1-5-32-544:F | Out-Null' + #13#10 +
    '$permitPath = Join-Path $state ' + Q + 'uninstall-permit.json' + Q + #13#10 +
    '$permit = @{ issuedAtMs = $now; nonce = [Guid]::NewGuid().ToString(' + Q + 'N' + Q + ') } | ConvertTo-Json -Compress' + #13#10 +
    'Set-Content -Path $permitPath -Value $permit -Force' + #13#10 +
    'icacls $permitPath /inheritance:r /grant:r *S-1-5-18:F *S-1-5-32-544:F | Out-Null' + #13#10 +
    'exit 0', False);
  PsCmd := '-NoProfile -ExecutionPolicy Bypass -File "' + HelperScript + '" -Pin "' + Pin + '"';
  Exec(ExpandConstant('{sys}') + '\WindowsPowerShell\v1.0\powershell.exe',
    PsCmd, '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  DeleteFile(HelperScript);
  Result := ResultCode;
end;

function TryVerifyPin(const Pin: string): Boolean;
begin
  Result := (VerifyPinCode(Pin) = 0);
end;

function InitializeUninstall(): Boolean;
var
  Pin: string;
  Attempts: Integer;
begin
  Result := True;

  // Gate open (never-paired device / parent cleared the PIN): uninstall freely.
  if not PinFileExists then
    Exit;

  // A pre-staged permit (or a retry after a failed teardown) passes through.
  if PermitFileExists then
  begin
    RemoveSentinel;
    ConsumePermit;
    Exit;
  end;

  if UninstallSilent then
  begin
    MsgBox('Removal requires the parent PIN. Run this uninstaller normally (not silently) and enter the parent PIN.', mbError, MB_OK);
    Result := False;
    Exit;
  end;

  Attempts := 0;
  while True do
  begin
    if not PromptForPin(Pin) then
    begin
      Result := False;
      Exit;
    end;

    case VerifyPinCode(Pin) of
      0: Break;
      3: begin
        MsgBox('Too many wrong PIN attempts. Uninstall is temporarily locked. Try again later.', mbError, MB_OK);
        Result := False;
        Exit;
      end;
    end;

    // Gate might have opened meanwhile (parent cleared the PIN).
    if not PinFileExists then
      Exit;

    Attempts := Attempts + 1;
    if Attempts >= 5 then
    begin
      MsgBox('Too many wrong PIN attempts. Uninstall cancelled. This attempt was reported to the parent''s phone.', mbError, MB_OK);
      Result := False;
      Exit;
    end;

    MsgBox('Wrong PIN. Try again (' + IntToStr(5 - Attempts) + ' attempts left).', mbError, MB_OK);
  end;

  // Verified: dismantle the sentinel first, then consume the permit the helper
  // wrote (usUninstall proceeds without further checks).
  RemoveSentinel;
  ConsumePermit;
end;

procedure CurUninstallStepChanged(CurUninstallStep: TUninstallStep);

var
  ResultCode: Integer;
  I: Integer;
  SidSubkeys: TArrayOfString;
  HadDnsBackup: Boolean;
begin
  case CurUninstallStep of
    usUninstall:
    begin
      CaptureInstalledChromiumExtId;
      StopAgentStack;
      HadDnsBackup := FileExists(ExpandConstant('{commonappdata}\GuardPulse\Laptop\dns-backup.json'));

      // Optional data wipe: secrets, usage ledger, activity log and pairing state
      // under %ProgramData% are otherwise left behind after uninstall.
      // Interactive only: a silent uninstall (/VERYSILENT) must NEVER auto-wipe
      // pairing data, and when prompted the default is No (MB_DEFBUTTON2).
      if (not UninstallSilent) and
         (MsgBox('Remove all device data (secrets, usage history, activity log, pairing state)?', mbConfirmation, MB_YESNO + MB_DEFBUTTON2) = IDYES) then
        DelTree(ExpandConstant('{commonappdata}\GuardPulse\Laptop'), True, True, True);
    end;
    usPostUninstall:
    begin
      RegDeleteKeyIncludingSubkeys(HKEY_LOCAL_MACHINE,
        'SYSTEM\CurrentControlSet\Control\SafeBoot\Minimal\{#ServiceName}');
      RegDeleteKeyIncludingSubkeys(HKEY_LOCAL_MACHINE,
        'SYSTEM\CurrentControlSet\Control\SafeBoot\Network\{#ServiceName}');
      RegDeleteKeyIncludingSubkeys(HKEY_LOCAL_MACHINE,
        'SYSTEM\CurrentControlSet\Control\SafeBoot\Minimal\{#WatchdogServiceName}');
      RegDeleteKeyIncludingSubkeys(HKEY_LOCAL_MACHINE,
        'SYSTEM\CurrentControlSet\Control\SafeBoot\Network\{#WatchdogServiceName}');

      // Legacy install.ps1-era entries that the installer never wrote.
      RegDeleteValue(HKEY_CURRENT_USER,
        'Software\Microsoft\Windows\CurrentVersion\Run', 'DeviceServiceAgent');
      // The 32-bit Inno uninstaller sees the WOW6432Node view of HKLM, so its own
      // [Registry] uninsdeletevalue only cleans that view. The legacy install.ps1
      // value lives in the native 64-bit view — delete it with the native reg.exe
      // (from {sysnative} which points to the 64-bit System32 when called from a
      // 32-bit process). The WOW6432Node view is cleaned by this uninstaller's
      // own uninsdeletevalue flag; a 64-bit-innocent belt-and-braces delete of
      // the native view covers installs made by the old install.ps1.
      Exec(ExpandConstant('{sysnative}\reg.exe'),
        'delete "HKLM\Software\Microsoft\Windows\CurrentVersion\Run" /v DeviceServiceAgent /f',
        '', SW_HIDE, ewWaitUntilTerminated, ResultCode);

      // Dashboard URL ACL reservation; result ignored (already gone is fine).
      Exec(ExpandConstant('{sys}\netsh.exe'),
        'http delete urlacl url=http://127.0.0.1:37841/',
        '', SW_HIDE, ewWaitUntilTerminated, ResultCode);

      // Remove Native Messaging host registrations from BOTH 64-bit and 32-bit registry views
      // plus any rogue per-user HKCU/HKU registrations.
      RegDeleteKeyIncludingSubkeys(HKLM64,
        'SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM64,
        'SOFTWARE\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM64,
        'SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM64,
        'SOFTWARE\Vivaldi\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM64,
        'SOFTWARE\Opera Software\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM64,
        'SOFTWARE\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM32,
        'SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM32,
        'SOFTWARE\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM32,
        'SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM32,
        'SOFTWARE\Vivaldi\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM32,
        'SOFTWARE\Opera Software\NativeMessagingHosts\com.guardpulse.laptop.host');
      RegDeleteKeyIncludingSubkeys(HKLM32,
        'SOFTWARE\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host');
      ScrubRogueHkcuNativeMessagingHosts;

      // Remove DoT and external DNS firewall block rules if present; result ignored.
      Exec(ExpandConstant('{sys}\netsh.exe'),
        'advfirewall firewall delete rule name="GuardPulse_Block_DoT"',
        '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
      CleanupLegacyDnsAndMirror(HadDnsBackup);

      // Clear removable storage execute-deny policy if present.
      RegDeleteValue(HKLM64,
        'SOFTWARE\Policies\Microsoft\Windows\RemovableStorageDevices\{53f5630d-b6bf-11d0-94f2-00a0c91efb8b}',
        'Deny_Execute');

      // Leftover hidden-uninstaller folder (its exe is pending self-delete;
      // DelTree silently skips anything still locked).
      DelTree(ExpandConstant('{commonappdata}\GuardPulse\Laptop\sys'), True, True, True);

      // Browser policy keys the agent writes while running (URLBlocklist, legacy DoH/QUIC,
      // SafeSearch, YouTube Restricted, v0.6.0 anti-escape keys, NativeMessagingAllowlist,
      // GuardPulse/legacy ExtensionInstallForcelist entries, and Firefox WebsiteFilter
      // Allow+Exceptions, DNSOverHTTPS, anti-escape values + owned policies.json).
      // Only owned values/subkeys are removed.
      CleanupChromiumPolicyOnUninstall('SOFTWARE\Policies\Google\Chrome', InstalledChromiumExtId);
      CleanupChromiumPolicyOnUninstall('SOFTWARE\Policies\Microsoft\Edge', InstalledChromiumExtId);
      CleanupChromiumPolicyOnUninstall('SOFTWARE\Policies\BraveSoftware\Brave', InstalledChromiumExtId);
      CleanupChromiumPolicyOnUninstall('SOFTWARE\Policies\Opera Software', InstalledChromiumExtId);
      CleanupChromiumPolicyOnUninstall('SOFTWARE\Policies\Vivaldi', InstalledChromiumExtId);

      RegDeleteKeyIncludingSubkeys(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox\WebsiteFilter\Allow');
      RegDeleteKeyIncludingSubkeys(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox\WebsiteFilter\Exceptions');
      RegDeleteKeyIncludingSubkeys(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox\WebsiteFilter');
      RegDeleteKeyIncludingSubkeys(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox\DNSOverHTTPS');
      RegDeleteValue(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox', 'DNSOverHTTPS');
      RegDeleteValue(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox', 'DisableSafeMode');
      RegDeleteValue(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox', 'BlockAboutConfig');
      RegDeleteValue(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox', 'BlockAboutProfiles');
      RegDeleteValue(HKLM64, 'SOFTWARE\Policies\Mozilla\Firefox', 'IPProtectionAvailable');
      DeleteFirefoxPoliciesIfOwned(ExpandConstant('{commonpf64}\Mozilla Firefox\distribution\policies.json'));
      DeleteFirefoxPoliciesIfOwned(ExpandConstant('{commonpf}\Mozilla Firefox\distribution\policies.json'));

      // Clean up per-user DisableTaskMgr policy value written when
      // disableTaskManager is enabled, iterating loaded HKU SID subkeys safely.
      if RegGetSubkeyNames(HKEY_USERS, '', SidSubkeys) then
      begin
        for I := 0 to GetArrayLength(SidSubkeys) - 1 do
        begin
          if (Length(SidSubkeys[I]) > 0) and (Pos('_Classes', SidSubkeys[I]) = 0) then
            RegDeleteValue(HKEY_USERS,
              SidSubkeys[I] + '\Software\Microsoft\Windows\CurrentVersion\Policies\System',
              'DisableTaskMgr');
        end;
      end;

      // Hosts-file GuardPulse content-filter block: strip the marked section so
      // blocked sites resolve again (UTF-8 without BOM, matching uninstall.ps1).
      CleanupLegacyHostsBlock;
    end;
  end;
end;
