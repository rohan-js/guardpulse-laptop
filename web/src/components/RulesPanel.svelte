<script lang="ts">
  import { gp } from '../lib/store.svelte';
  import {
    WEEK_DAYS,
    canonicalDomainKey,
    fmtAge,
    fmtRemaining,
    hhmmToMinute,
    localDayKey,
    minuteToHHMM,
    packageKeyEncode,
    validateDomainOrPath,
    type SiteRule,
    type SyncKind,
    type WeekDay,
  } from '../lib/protocol';
  import {
    addCoOwner,
    removeCoOwner,
    sendCommand,
    setPin,
    writeControl,
  } from '../lib/writer';
  import { isValidSixDigitPin } from '../lib/pin';
  import Icon from './Icon.svelte';
  import BrowserProtectionBadges from './BrowserProtectionBadges.svelte';

  let safeDurMs = $state(3_600_000);
  let safeCustomMin = $state('');
  let budgetInput = $state('');
  let pinInput = $state('');
  let schedEnabled = $state(false);
  let schedStart = $state('07:00');
  let schedEnd = $state('21:00');
  let wwDay = $state<WeekDay>('mon');
  let wwStart = $state('08:00');
  let wwEnd = $state('20:00');

  let amModeId = $state('');
  let amDays = $state<Record<WeekDay, boolean>>({
    mon: false, tue: false, wed: false, thu: false, fri: false, sat: false, sun: false,
  });
  let amStart = $state('15:00');
  let amEnd = $state('18:00');

  let srDomain = $state('');
  let srLimit = $state('');
  let srStart = $state('');
  let srEnd = $state('');
  let srBlocked = $state(false);
  let srExactHost = $state(false);

  let pomodoroDraft = $state('0');
  let newDomain = $state('');
  let coOwnerUid = $state('');

  // Hydrate inputs only when switching devices or when field has not been edited locally
  let hydratedForDevice = $state<string | null>(null);
  let dirtyBudget = $state(false);
  let dirtySched = $state(false);
  let dirtyPomodoro = $state(false);

  $effect(() => {
    const devId = gp.activeDeviceId;
    const s = gp.snapshot;
    if (devId !== hydratedForDevice) {
      hydratedForDevice = devId;
      dirtyBudget = false;
      dirtySched = false;
      dirtyPomodoro = false;
    }
    if (!s) return;
    if (!dirtyBudget) budgetInput = s.budget ? String(s.budget.dailyLimitMinutes) : '';
    if (!dirtySched && s.schedule) {
      schedEnabled = s.schedule.enabled;
      schedStart = minuteToHHMM(s.schedule.startMinute);
      schedEnd = minuteToHHMM(s.schedule.endMinute);
    }
    if (!dirtyPomodoro) pomodoroDraft = String(s.guardFlags?.pomodoroMinutes ?? 0);
  });

  let disabled = $derived(!!gp.busyAction || gp.pendingStatus === 'waiting');
  let snap = $derived(gp.snapshot);
  let devBonus = $derived(
    snap?.bonus?.dayKey === localDayKey(gp.serverNow) ? snap.bonus.deviceBonusMinutes || 0 : 0
  );
  let safeActive = $derived(Boolean(snap?.safeMode?.enabled && snap.safeMode.until > gp.serverNow));
  let sfActive = $derived(Boolean(snap?.strictFocus?.enabled && snap.strictFocus.until > gp.serverNow));
  let knownSites = $derived(
    [...new Set([...(gp.customSites || []), ...(gp.customDomains || [])])].sort((a, b) =>
      a.localeCompare(b)
    )
  );
  let siteRulesList = $derived(
    Object.values(snap?.siteRules || {}).sort((a, b) => a.domain.localeCompare(b.domain))
  );

  async function savePatch(
    patch: Record<string, unknown>,
    kind: SyncKind,
    target = '',
    extraPaths?: Record<string, unknown>
  ): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy(kind, async () => {
      const res = await writeControl(id, uid, patch, kind, target || kind, extraPaths);
      if (res.ok) {
        gp.noteWritten(res.revisionId);
        gp.toast('Sent to laptop — waiting for confirmation…', 'ok');
      } else {
        gp.toast(res.error || 'Write failed.', 'err');
      }
    });
  }

  async function pauseSafe(): Promise<void> {
    const custom = parseInt(safeCustomMin, 10);
    const dur =
      !Number.isNaN(custom) && custom > 0 ? Math.min(1440, custom) * 60_000 : safeDurMs;
    const yes = await gp.askConfirm(
      'Pause device?',
      `All app locks will be paused for ${Math.round(dur / 60_000)} minutes.`,
      'Pause'
    );
    if (!yes) return;
    const uid = gp.user?.uid;
    if (!uid) return;
    await savePatch(
      {
        safeMode: {
          enabled: true,
          until: gp.serverNow + dur,
          startedAt: { '.sv': 'timestamp' },
          startedBy: uid,
        },
      },
      'safeMode'
    );
  }

  async function resumeSafe(): Promise<void> {
    await savePatch(
      { safeMode: { enabled: false, until: 0, startedAt: null, startedBy: null } },
      'safeMode'
    );
  }

  async function saveBudget(): Promise<void> {
    const v = budgetInput.trim();
    if (v !== '' && Number.isNaN(parseInt(v, 10))) {
      gp.toast('Enter minutes between 1 and 1440.', 'err');
      return;
    }
    const lim = v === '' ? null : Math.max(1, Math.min(1440, parseInt(v, 10)));
    dirtyBudget = false;
    await savePatch({ budget: lim == null ? null : { dailyLimitMinutes: lim } }, 'budget');
  }

  async function grantDeviceBonus(mins: number): Promise<void> {
    const today = localDayKey(gp.serverNow);
    const cur = snap?.bonus?.dayKey === today ? snap.bonus : null;
    const nextBonus: Record<string, unknown> = {
      deviceBonusMinutes: Math.min(1440, (cur?.deviceBonusMinutes ?? 0) + mins),
      dayKey: today,
    };
    if (cur?.appBonusMinutes) {
      const encoded: Record<string, number> = {};
      for (const [pkg, val] of Object.entries(cur.appBonusMinutes)) {
        encoded[packageKeyEncode(pkg)] = val;
      }
      nextBonus.appBonusMinutes = encoded;
    }
    await savePatch({ bonus: nextBonus }, 'bonus', 'budget');
  }

  async function handleToggleAllowlist(): Promise<void> {
    const next = !(snap?.allowlist?.enabled ?? false);
    const yes = await gp.askConfirm(
      `${next ? 'Enable' : 'Disable'} allowlist mode?`,
      next
        ? 'Every app without an explicit allow rule will be BLOCKED.'
        : 'Apps without rules return to normal allowed state.',
      next ? 'Enable' : 'Disable',
      next
    );
    if (!yes) return;
    await savePatch({ allowlist: { enabled: next } }, 'allowlist');
  }

  async function handleSavePin(): Promise<void> {
    const clean = pinInput.trim();
    if (!isValidSixDigitPin(clean)) {
      gp.toast('PIN must be exactly 6 digits.', 'err');
      return;
    }
    const yes = await gp.askConfirm(
      snap?.pin ? 'Change PIN?' : 'Set PIN?',
      'Uses PBKDF2-HMAC-SHA256 (600,000 iterations) to protect the device unlock PIN.',
      snap?.pin ? 'Change' : 'Set'
    );
    if (!yes) return;
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('setPin', async () => {
      const res = await setPin(id, uid, clean);
      if (res.ok) {
        pinInput = '';
        gp.noteWritten(res.revisionId);
        gp.toast('PIN updated (600k PBKDF2).', 'ok');
      } else {
        gp.toast(res.error || 'PIN update failed.', 'err');
      }
    });
  }

  async function saveSchedule(): Promise<void> {
    const startMinute = hhmmToMinute(schedStart);
    const endMinute = hhmmToMinute(schedEnd);
    if (startMinute == null || endMinute == null) {
      gp.toast('Enter valid HH:MM times.', 'err');
      return;
    }
    const next: Record<string, unknown> = { enabled: schedEnabled, startMinute, endMinute };
    if (snap?.schedule?.weeklyWindows) next.weeklyWindows = snap.schedule.weeklyWindows;
    dirtySched = false;
    await savePatch({ schedule: next }, 'schedule');
  }

  async function addWeeklyWindow(): Promise<void> {
    const startMinute = hhmmToMinute(wwStart);
    const endMinute = hhmmToMinute(wwEnd);
    if (startMinute == null || endMinute == null) {
      gp.toast('Enter valid HH:MM times.', 'err');
      return;
    }
    const cur = snap?.schedule ?? { enabled: true, startMinute: 420, endMinute: 1260, weeklyWindows: null };
    const ww = JSON.parse(JSON.stringify(cur.weeklyWindows || {})) as Record<string, Array<{ startMinute: number; endMinute: number }>>;
    ww[wwDay] = [...(ww[wwDay] || []), { startMinute, endMinute }];
    await savePatch(
      { schedule: { enabled: cur.enabled, startMinute: cur.startMinute, endMinute: cur.endMinute, weeklyWindows: ww } },
      'schedule'
    );
  }

  async function removeWeeklyWindow(day: WeekDay, idx: number): Promise<void> {
    const cur = snap?.schedule;
    if (!cur?.weeklyWindows?.[day]) return;
    const ww = JSON.parse(JSON.stringify(cur.weeklyWindows)) as Record<string, Array<{ startMinute: number; endMinute: number }>>;
    ww[day] = ww[day].filter((_, i) => i !== idx);
    if (!ww[day].length) delete ww[day];
    await savePatch(
      {
        schedule: {
          enabled: cur.enabled,
          startMinute: cur.startMinute,
          endMinute: cur.endMinute,
          weeklyWindows: Object.keys(ww).length ? ww : null,
        },
      },
      'schedule'
    );
  }

  async function addAutoMode(): Promise<void> {
    const modeId = amModeId || gp.modesInfo.modes[0]?.modeId || '';
    const days = WEEK_DAYS.filter((d) => amDays[d]);
    const startMinute = hhmmToMinute(amStart);
    const endMinute = hhmmToMinute(amEnd);
    if (!modeId || days.length === 0 || startMinute == null || endMinute == null) {
      gp.toast('Select a mode, at least one day, and valid times.', 'err');
      return;
    }
    const next = [...(snap?.autoModes || []), { modeId, days, startMinute, endMinute }];
    await savePatch({ autoModes: next }, 'autoModes');
  }

  async function removeAutoMode(idx: number): Promise<void> {
    const next = (snap?.autoModes || []).filter((_, i) => i !== idx);
    await savePatch({ autoModes: next.length ? next : null }, 'autoModes');
  }

  async function saveSiteRule(): Promise<void> {
    const domain = validateDomainOrPath(srDomain);
    if (!domain) {
      gp.toast('Enter a valid domain (e.g. youtube.com).', 'err');
      return;
    }
    const payload: Record<string, unknown> = {
      domain,
      blocked: srBlocked,
      exactHost: srExactHost,
    };
    const lim = parseInt(srLimit, 10);
    if (!Number.isNaN(lim) && lim >= 1 && lim <= 1440) payload.dailyLimitMinutes = lim;
    const st = hhmmToMinute(srStart);
    const en = hhmmToMinute(srEnd);
    if (st != null && en != null) {
      payload.startMinute = st;
      payload.endMinute = en;
    }
    await savePatch({ siteRules: { [packageKeyEncode(domain)]: payload } }, 'siteRules', domain);
    srDomain = '';
    srLimit = '';
    srExactHost = false;
  }

  async function toggleSiteRuleExactHost(rule: SiteRule, exactHost: boolean): Promise<void> {
    const payload: Record<string, unknown> = {
      domain: rule.domain,
      blocked: rule.blocked,
      exactHost,
    };
    if (rule.dailyLimitMinutes != null) payload.dailyLimitMinutes = rule.dailyLimitMinutes;
    if (rule.startMinute != null && rule.endMinute != null) {
      payload.startMinute = rule.startMinute;
      payload.endMinute = rule.endMinute;
    }
    await savePatch({ siteRules: { [packageKeyEncode(rule.domain)]: payload } }, 'siteRules', rule.domain);
  }

  async function removeSiteRule(domain: string): Promise<void> {
    await savePatch({ siteRules: { [packageKeyEncode(domain)]: null } }, 'siteRules', domain);
  }

  async function toggleGuardFlag(
    flag:
      | 'safeSearch'
      | 'blockPortableApps'
      | 'blockUsbExecution'
      | 'strictBrowserGuard'
      | 'websiteAllowlistOnly'
      | 'blockOtherExtensions'
      | 'blockUnsupportedBrowsers',
    checked: boolean
  ): Promise<void> {
    const cur = snap?.guardFlags ?? {
      safeSearch: false,
      blockPortableApps: false,
      blockUsbExecution: false,
      strictBrowserGuard: false,
      websiteAllowlistOnly: false,
      blockOtherExtensions: false,
      blockUnsupportedBrowsers: false,
      pomodoroMinutes: 0,
    };
    await savePatch({ guardFlags: { ...cur, [flag]: checked } }, 'guardFlags');
  }

  async function savePomodoro(): Promise<void> {
    const mins = Math.max(0, Math.min(240, parseInt(pomodoroDraft, 10) || 0));
    const cur = snap?.guardFlags ?? {
      safeSearch: false,
      blockPortableApps: false,
      blockUsbExecution: false,
      strictBrowserGuard: false,
      websiteAllowlistOnly: false,
      blockOtherExtensions: false,
      blockUnsupportedBrowsers: false,
      pomodoroMinutes: 0,
    };
    dirtyPomodoro = false;
    await savePatch({ guardFlags: { ...cur, pomodoroMinutes: mins } }, 'guardFlags');
  }

  async function toggleContentFilter(
    cat: 'social' | 'gambling' | 'adult' | 'gaming',
    checked: boolean
  ): Promise<void> {
    const cur = snap?.contentFilter ?? { social: false, gambling: false, adult: false, gaming: false };
    await savePatch({ contentFilter: { ...cur, [cat]: checked } }, 'contentFilter');
  }

  function dedupeDomainsPreservePathCase(items: string[]): string[] {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const raw of items) {
      const trimmed = raw.trim();
      if (!trimmed) continue;
      const normalized = validateDomainOrPath(trimmed) ?? trimmed;
      const key = canonicalDomainKey(normalized);
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(normalized);
    }
    return out;
  }

  async function updateCustomSites(nextBlocked: string[], nextRegistry: string[]): Promise<void> {
    const registry = dedupeDomainsPreservePathCase(nextRegistry);
    const blocked = dedupeDomainsPreservePathCase(nextBlocked);
    if (registry.length > 100) {
      gp.toast('Maximum 100 custom sites.', 'err');
      return;
    }
    await savePatch(
      { customBlockedDomains: blocked.length ? blocked : null },
      'customBlockedDomains',
      'customBlockedDomains',
      { customSites: registry.length ? registry : null }
    );
  }

  async function addCustomDomain(): Promise<void> {
    const d = validateDomainOrPath(newDomain);
    if (!d) {
      gp.toast('Enter a valid domain or path (e.g. youtube.com/shorts).', 'err');
      return;
    }
    const key = canonicalDomainKey(d);
    if (knownSites.some((x) => canonicalDomainKey(x) === key)) {
      gp.toast('Already on the list.', 'err');
      return;
    }
    newDomain = '';
    await updateCustomSites([...(gp.customDomains || []), d], [...(gp.customSites || []), d]);
  }

  async function handleAddCoOwner(): Promise<void> {
    const id = gp.activeDeviceId;
    if (!id || !coOwnerUid.trim()) return;
    await gp.runBusy('addCoOwner', async () => {
      await addCoOwner(id, coOwnerUid);
      coOwnerUid = '';
      gp.toast('Co-parent added.', 'ok');
    });
  }

  async function handleRemoveCoOwner(uid: string): Promise<void> {
    const id = gp.activeDeviceId;
    if (!id) return;
    const yes = await gp.askConfirm(
      'Remove co-parent?',
      `UID ${uid} will lose access to this device.`,
      'Remove',
      true
    );
    if (!yes) return;
    await gp.runBusy('removeCoOwner', async () => {
      await removeCoOwner(id, uid);
      gp.toast('Co-parent removed.', 'ok');
    });
  }

  async function runCmd(cmd: 'fetchLogs' | 'checkUpdate' | 'openSetup', label: string): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy(cmd, async () => {
      await sendCommand(id, uid, cmd);
      gp.toast(`${label} sent.`, 'ok');
    });
  }
</script>

<div class="rules-grid">
  <!-- Safe Mode -->
  <div class="card">
    <div class="card-head"><h2><Icon name="pause" size={16} /> Safe Mode (Pause)</h2></div>
    <div class="card-body">
      {#if safeActive && snap}
        <p class="ok-text small" style="margin: 0 0 10px;">
          All locks paused until <b>{new Date(snap.safeMode.until).toLocaleTimeString()}</b>
          ({fmtRemaining(snap.safeMode.until, gp.serverNow)}).
        </p>
        <button class="danger" onclick={resumeSafe} disabled={disabled}>Resume now</button>
      {:else}
        <div class="row">
          <select bind:value={safeDurMs}>
            <option value={900000}>15 minutes</option>
            <option value={1800000}>30 minutes</option>
            <option value={3600000}>1 hour</option>
            <option value={7200000}>2 hours</option>
          </select>
          <input type="number" min="1" max="1440" placeholder="Custom min" bind:value={safeCustomMin} style="width: 112px;" />
          <button class="primary" onclick={pauseSafe} disabled={disabled}>Pause</button>
        </div>
      {/if}
    </div>
  </div>

  <!-- Daily Budget -->
  <div class="card">
    <div class="card-head"><h2><Icon name="clock" size={16} /> Daily Screen Budget</h2></div>
    <div class="card-body">
      <div class="row">
        <input type="number" min="1" max="1440" bind:value={budgetInput} oninput={() => (dirtyBudget = true)} placeholder="min/day" style="width: 100px;" />
        <button class="primary" onclick={saveBudget} disabled={disabled}>Save</button>
        <button class="ghost" onclick={() => savePatch({ budget: null }, 'budget')} disabled={disabled}>Clear</button>
        <button class="mini ghost" onclick={() => grantDeviceBonus(15)} disabled={disabled}>+15m</button>
        <button class="mini ghost" onclick={() => grantDeviceBonus(30)} disabled={disabled}>+30m</button>
      </div>
      {#if snap?.budget || devBonus > 0}
        <div class="row" style="margin-top: 8px;">
          {#if snap?.budget}
            <span class="muted small">Current: {snap.budget.dailyLimitMinutes} min/day</span>
          {/if}
          {#if devBonus > 0}
            <span class="chip">+{devBonus}m bonus today</span>
          {/if}
        </div>
      {/if}
    </div>
  </div>

  <!-- System Guard Toggles -->
  <div class="card">
    <div class="card-head"><h2><Icon name="shield" size={16} /> System Controls</h2></div>
    <div class="card-body compact">
      <div class="status-row">
        <span class="label">Allowlist Mode</span>
        <label class="switch">
          <input type="checkbox" checked={!!snap?.allowlist?.enabled} onchange={handleToggleAllowlist} disabled={disabled} />
          <span class="track"><span class="knob"></span></span>
        </label>
      </div>
      <div class="status-row">
        <span class="label">Exempt Admin Accounts</span>
        <label class="switch">
          <input
            type="checkbox"
            checked={!!snap?.exemptAdmins?.enabled}
            onchange={(e) => savePatch({ exemptAdmins: { enabled: (e.currentTarget as HTMLInputElement).checked } }, 'exemptAdmins')}
            disabled={disabled}
          />
          <span class="track"><span class="knob"></span></span>
        </label>
      </div>
      <div class="status-row">
        <span class="label">Disable Task Manager</span>
        <label class="switch">
          <input
            type="checkbox"
            checked={!!snap?.disableTaskManager?.enabled}
            onchange={(e) => savePatch({ disableTaskManager: { enabled: (e.currentTarget as HTMLInputElement).checked } }, 'disableTaskManager')}
            disabled={disabled}
          />
          <span class="track"><span class="knob"></span></span>
        </label>
      </div>
    </div>
  </div>

  <!-- PIN (600k PBKDF2) -->
  <div class="card">
    <div class="card-head"><h2><Icon name="check" size={16} /> Device Unlock PIN</h2></div>
    <div class="card-body">
      <div class="row">
        <input
          type="password"
          maxlength="6"
          inputmode="numeric"
          placeholder="New 6-digit PIN"
          class="mono"
          style="width: 160px; letter-spacing: 0.18em;"
          bind:value={pinInput}
        />
        <button class="primary" onclick={handleSavePin} disabled={disabled}>
          {snap?.pin ? 'Change PIN' : 'Set PIN'}
        </button>
      </div>
      <p class="faint small" style="margin: 8px 0 0;">
        Hashed locally in the browser using PBKDF2-HMAC-SHA256 (600,000 iterations).
      </p>
    </div>
  </div>

  <!-- Guard Flags -->
  <div class="card">
    <div class="card-head"><h2><Icon name="shield" size={16} /> Guard Flags &amp; Pomodoro</h2></div>
    <div class="card-body compact">
      {#each [
        ['safeSearch', 'SafeSearch & YouTube Restricted'],
        ['blockPortableApps', 'Block Portable Apps'],
        ['blockUsbExecution', 'Block USB Execution'],
        ['strictBrowserGuard', 'Strict Browser Guard (Extension)'],
        ['websiteAllowlistOnly', 'Allow-Only Mode — block everything except approved sites'],
        ['blockOtherExtensions', 'Block Other Extensions / VPN add-ons'],
        ['blockUnsupportedBrowsers', 'Block Unsupported / Portable Browsers'],
      ] as const as [flag, label]}
        <div class="status-row">
          <span class="label">{label}</span>
          <label class="switch">
            <input
              type="checkbox"
              checked={Boolean(snap?.guardFlags?.[flag])}
              onchange={(e) => toggleGuardFlag(flag, (e.currentTarget as HTMLInputElement).checked)}
              disabled={disabled}
            />
            <span class="track"><span class="knob"></span></span>
          </label>
        </div>
      {/each}
      <div class="row" style="padding: 10px 0 4px;">
        <span class="small muted">Pomodoro break (min)</span>
        <input type="number" min="0" max="240" style="width: 72px;" bind:value={pomodoroDraft} oninput={() => (dirtyPomodoro = true)} />
        <button class="mini" onclick={savePomodoro} disabled={disabled}>Save</button>
      </div>
    </div>
  </div>

  <!-- Content Filter + Strict Focus -->
  <div class="card">
    <div class="card-head"><h2><Icon name="globe" size={16} /> Content Filter &amp; Strict Focus</h2></div>
    <div class="card-body compact">
      {#each [
        ['social', 'Block Social'],
        ['gambling', 'Block Gambling'],
        ['adult', 'Block Adult'],
        ['gaming', 'Block Gaming'],
      ] as const as [cat, label]}
        <div class="status-row">
          <span class="label">{label}</span>
          <label class="switch">
            <input
              type="checkbox"
              checked={Boolean(snap?.contentFilter?.[cat])}
              onchange={(e) => toggleContentFilter(cat, (e.currentTarget as HTMLInputElement).checked)}
              disabled={disabled}
            />
            <span class="track"><span class="knob"></span></span>
          </label>
        </div>
      {/each}
      <div style="padding: 12px 0 4px; border-top: 1px dashed var(--highest); margin-top: 6px;">
        {#if sfActive && snap?.strictFocus}
          <p class="ok-text small" style="margin: 0 0 8px;">
            Strict Focus active — <b>{fmtRemaining(snap.strictFocus.until, gp.serverNow)}</b> remaining.
          </p>
          <button
            class="danger mini"
            disabled={disabled}
            onclick={() => savePatch({ strictFocus: { enabled: false, until: 0, challengeRequired: true } }, 'strictFocus')}
          >End Strict Focus</button>
        {:else}
          <div class="row">
            <span class="small muted">Strict Focus:</span>
            <button
              class="mini primary"
              disabled={disabled}
              onclick={() => savePatch({ strictFocus: { enabled: true, until: gp.serverNow + 45 * 60_000, challengeRequired: true } }, 'strictFocus')}
            >Start 45m</button>
            <button
              class="mini primary"
              disabled={disabled}
              onclick={() => savePatch({ strictFocus: { enabled: true, until: gp.serverNow + 120 * 60_000, challengeRequired: true } }, 'strictFocus')}
            >Start 120m</button>
          </div>
        {/if}
      </div>
    </div>
  </div>

  <!-- Schedule & Weekly Windows -->
  <div class="card span2">
    <div class="card-head"><h2><Icon name="clock" size={16} /> Allowed Hours &amp; Weekly Windows</h2></div>
    <div class="card-body">
      <div class="row" style="margin-bottom: 12px;">
        <label class="switch">
          <input type="checkbox" bind:checked={schedEnabled} onchange={() => (dirtySched = true)} disabled={disabled} />
          <span class="track"><span class="knob"></span></span>
          <span class="small">Enable schedule</span>
        </label>
        <input type="time" bind:value={schedStart} oninput={() => (dirtySched = true)} aria-label="Schedule start" />
        <span class="muted small">to</span>
        <input type="time" bind:value={schedEnd} oninput={() => (dirtySched = true)} aria-label="Schedule end" />
        <button class="primary mini" onclick={saveSchedule} disabled={disabled}>Save</button>
        <button class="ghost mini" onclick={() => savePatch({ schedule: null }, 'schedule')} disabled={disabled}>Clear</button>
      </div>

      {#if snap?.schedule?.weeklyWindows}
        {#each WEEK_DAYS as d}
          {@const wins = snap.schedule.weeklyWindows[d] || []}
          {#if wins.length > 0}
            <div class="status-row" style="padding: 5px 0;">
              <span class="label">{d.toUpperCase()}</span>
              <span class="value" style="flex-wrap: wrap;">
                {#each wins as w, idx}
                  <span class="chip">
                    {minuteToHHMM(w.startMinute)}–{minuteToHHMM(w.endMinute)}
                    <button
                      type="button"
                      class="ghost mini"
                      style="padding: 0 3px;"
                      onclick={() => removeWeeklyWindow(d, idx)}
                      disabled={disabled}
                    >✕</button>
                  </span>
                {/each}
              </span>
            </div>
          {/if}
        {/each}
      {/if}

      <div class="row" style="margin-top: 10px;">
        <select bind:value={wwDay}>
          {#each WEEK_DAYS as d}<option value={d}>{d.toUpperCase()}</option>{/each}
        </select>
        <input type="time" bind:value={wwStart} />
        <input type="time" bind:value={wwEnd} />
        <button class="mini" onclick={addWeeklyWindow} disabled={disabled}>Add window</button>
      </div>
    </div>
  </div>

  <!-- Auto-Scheduled Modes -->
  <div class="card span2">
    <div class="card-head"><h2><Icon name="modes" size={16} /> Auto-Scheduled Modes</h2></div>
    <div class="card-body">
      {#if (snap?.autoModes || []).length > 0}
        {#each snap?.autoModes || [] as am, idx}
          {@const mName = gp.modesInfo.modes.find((x) => x.modeId === am.modeId)?.name || am.modeId}
          <div class="status-row">
            <span>
              <b>{mName}</b> · {am.days.join(', ').toUpperCase()} · {minuteToHHMM(am.startMinute)}–{minuteToHHMM(am.endMinute)}
            </span>
            <button class="mini ghost danger" onclick={() => removeAutoMode(idx)} disabled={disabled}>Remove</button>
          </div>
        {/each}
      {:else}
        <p class="muted small" style="margin: 0 0 10px;">No auto-scheduled modes configured.</p>
      {/if}
      <div class="row" style="margin-top: 10px;">
        <select bind:value={amModeId}>
          {#if gp.modesInfo.modes.length === 0}
            <option value="">(Create a mode first)</option>
          {/if}
          {#each gp.modesInfo.modes as m (m.modeId)}
            <option value={m.modeId}>{m.name}</option>
          {/each}
        </select>
        {#each WEEK_DAYS as d}
          <label class="small" style="display: inline-flex; align-items: center; gap: 3px;">
            <input type="checkbox" bind:checked={amDays[d]} />{d.toUpperCase()}
          </label>
        {/each}
        <input type="time" bind:value={amStart} />
        <input type="time" bind:value={amEnd} />
        <button class="mini" onclick={addAutoMode} disabled={disabled}>Add</button>
      </div>
    </div>
  </div>

  <!-- Site Rules & Custom Blocked Sites -->
  <div class="card span2">
    <div class="card-head"><h2><Icon name="globe" size={16} /> Per-Website Rules &amp; Custom Blocked Sites</h2></div>
    <div class="card-body">
      <div class="bp-section">
        <span class="small muted" style="font-weight: 600;">Browser Protection Status</span>
        <BrowserProtectionBadges entries={gp.browserProtection} compact />
      </div>
      {#if siteRulesList.length > 0}
        <div style="margin-bottom: 12px;">
          {#each siteRulesList as r (r.domain)}
            <div class="status-row">
              <span>
                <span class="mono small">{r.domain}</span>
                {#if r.blocked}<span class="pill bad" style="margin-left: 6px;">Blocked</span>{/if}
                {#if r.exactHost}
                  <span class="pill info" style="margin-left: 6px;">Exact host</span>
                {:else}
                  <span class="faint small"> · whole site + subdomains</span>
                {/if}
                {#if r.dailyLimitMinutes != null}<span class="muted small"> · {r.dailyLimitMinutes} min/day</span>{/if}
                {#if r.startMinute != null && r.endMinute != null}
                  <span class="muted small"> · {minuteToHHMM(r.startMinute)}–{minuteToHHMM(r.endMinute)}</span>
                {/if}
              </span>
              <span class="value" style="gap: 10px;">
                <label class="switch" title="Exact host only (OFF = whole site + subdomains)">
                  <input
                    type="checkbox"
                    checked={Boolean(r.exactHost)}
                    disabled={disabled}
                    onchange={(e) => toggleSiteRuleExactHost(r, (e.currentTarget as HTMLInputElement).checked)}
                  />
                  <span class="track"><span class="knob"></span></span>
                  <span class="small muted">Exact host only</span>
                </label>
                <button class="mini ghost danger" onclick={() => removeSiteRule(r.domain)} disabled={disabled}>Remove</button>
              </span>
            </div>
          {/each}
        </div>
      {/if}
      <div class="row" style="margin-bottom: 16px;">
        <input placeholder="youtube.com" bind:value={srDomain} style="width: 180px;" />
        <input type="number" min="1" max="1440" placeholder="min/day" bind:value={srLimit} style="width: 90px;" />
        <input type="time" bind:value={srStart} />
        <input type="time" bind:value={srEnd} />
        <label class="small" style="display: inline-flex; align-items: center; gap: 4px;">
          <input type="checkbox" bind:checked={srBlocked} /> Blocked
        </label>
        <label class="small" style="display: inline-flex; align-items: center; gap: 4px;" title="OFF matches whole site + subdomains">
          <input type="checkbox" bind:checked={srExactHost} /> Exact host only
        </label>
        <button class="mini" onclick={saveSiteRule} disabled={disabled}>Save rule</button>
      </div>

      <div style="border-top: 1px dashed var(--line); padding-top: 14px;">
        <b class="small" style="color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em;">Custom Sites Registry</b>
        {#if knownSites.length > 0}
          <div style="margin: 8px 0;">
            {#each knownSites as d (d)}
              {@const dKey = canonicalDomainKey(d)}
              {@const isBlocked = gp.customDomains.some((x) => canonicalDomainKey(x) === dKey)}
              <div class="status-row" style="padding: 6px 0;">
                <span>
                  <span class="mono small">{d}</span>
                  <span class="small" style="margin-left: 6px;" class:err-text={isBlocked} class:muted={!isBlocked}>
                    {isBlocked ? 'Blocked' : 'Allowed'}
                  </span>
                </span>
                <span class="value">
                  <button
                    class="mini ghost"
                    disabled={disabled}
                    onclick={async () => {
                      const yes = await gp.askConfirm(`Remove ${d}?`, 'It will be forgotten and unblocked.', 'Remove', true);
                      if (!yes) return;
                      await updateCustomSites(
                        gp.customDomains.filter((x) => canonicalDomainKey(x) !== dKey),
                        gp.customSites.filter((x) => canonicalDomainKey(x) !== dKey)
                      );
                    }}
                  >✕</button>
                  <label class="switch">
                    <input
                      type="checkbox"
                      checked={!isBlocked}
                      disabled={disabled}
                      onchange={(e) => {
                        const allow = (e.currentTarget as HTMLInputElement).checked;
                        const nextBlocked = allow
                          ? gp.customDomains.filter((x) => canonicalDomainKey(x) !== dKey)
                          : [...gp.customDomains, d];
                        void updateCustomSites(nextBlocked, knownSites);
                      }}
                    />
                    <span class="track"><span class="knob"></span></span>
                  </label>
                </span>
              </div>
            {/each}
          </div>
        {:else}
          <p class="muted small" style="margin: 6px 0 10px;">No custom sites yet.</p>
        {/if}
        <div class="row">
          <input placeholder="example.com or youtube.com/shorts" bind:value={newDomain} style="flex: 1; max-width: 320px;" />
          <button onclick={addCustomDomain} disabled={disabled}>Add</button>
          {#if knownSites.length > 0}
            <button
              class="ghost danger"
              disabled={disabled}
              onclick={async () => {
                const yes = await gp.askConfirm('Remove all custom sites?', 'Every saved site will be forgotten and unblocked.', 'Clear all', true);
                if (yes) await updateCustomSites([], []);
              }}
            >Clear all</button>
          {/if}
        </div>
      </div>
    </div>
  </div>

  <!-- Co-Parents -->
  <div class="card">
    <div class="card-head"><h2><Icon name="devices" size={16} /> Co-Parent Access</h2></div>
    <div class="card-body">
      {#if gp.coOwners.length > 0}
        {#each gp.coOwners as uid (uid)}
          <div class="status-row" style="padding: 5px 0;">
            <span class="mono small">{uid}</span>
            <button class="mini ghost danger" onclick={() => handleRemoveCoOwner(uid)} disabled={disabled}>Remove</button>
          </div>
        {/each}
      {:else}
        <p class="muted small" style="margin: 0 0 10px;">No co-parents added.</p>
      {/if}
      <div class="row" style="margin-top: 8px;">
        <input placeholder="Co-parent Firebase UID" bind:value={coOwnerUid} style="flex: 1;" />
        <button onclick={handleAddCoOwner} disabled={disabled || !coOwnerUid.trim()}>Add</button>
      </div>
    </div>
  </div>

  <!-- Remote Diagnostics -->
  <div class="card">
    <div class="card-head"><h2><Icon name="sync" size={16} /> Remote Diagnostics</h2></div>
    <div class="card-body">
      <div class="row" style="margin-bottom: 10px;">
        <button class="mini" onclick={() => runCmd('fetchLogs', 'Fetch logs')} disabled={disabled}>Fetch Logs</button>
        <button class="mini" onclick={() => runCmd('checkUpdate', 'Check update')} disabled={disabled}>Check Update</button>
        <button class="mini ghost" onclick={() => runCmd('openSetup', 'Open setup')} disabled={disabled}>Open Setup</button>
      </div>
      <div class="row" style="margin-bottom: 8px;">
        {#if gp.appVersion}<span class="chip">Laptop v{gp.appVersion}</span>{/if}
        {#if gp.latestLaptopVersion}<span class="chip">Latest v{gp.latestLaptopVersion}</span>{/if}
        {#if gp.diagnosticsLogs?.updatedAt}
          <span class="muted small">Updated {fmtAge(gp.diagnosticsLogs.updatedAt, gp.serverNow)}</span>
        {/if}
      </div>
      {#if gp.diagnosticsLogs?.logs}
        <pre class="logbox mono small">{gp.diagnosticsLogs.logs}</pre>
      {:else}
        <p class="muted small" style="margin: 0;">No remote logs fetched yet.</p>
      {/if}
      <div style="border-top: 1px dashed var(--line); margin-top: 12px; padding-top: 10px;">
        <b class="small" style="color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em;">Per-Browser Protection</b>
        <div style="margin-top: 6px;">
          <BrowserProtectionBadges entries={gp.browserProtection} />
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .bp-section {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-bottom: 12px;
    margin-bottom: 12px;
    border-bottom: 1px dashed var(--line);
  }
  .rules-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
    align-items: start;
  }
  .span2 {
    grid-column: span 2;
  }
  @media (max-width: 900px) {
    .rules-grid {
      grid-template-columns: 1fr;
    }
    .span2 {
      grid-column: span 1;
    }
  }
  .logbox {
    max-height: 200px;
    overflow: auto;
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 10px;
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
  }
</style>
