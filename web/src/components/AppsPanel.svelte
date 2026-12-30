<script lang="ts">
  import { gp } from '../lib/store.svelte';
  import {
    fmtMs,
    localDayKey,
    packageKeyEncode,
    type AppUsageState,
    type MergedAppRow,
  } from '../lib/protocol';
  import { sendCommand, writeControl } from '../lib/writer';
  import Icon from './Icon.svelte';

  let searchQuery = $state('');
  let newPackageName = $state('');
  let limitDrafts = $state<Record<string, string>>({});
  let sessionDrafts = $state<Record<string, string>>({});
  let optimisticBlocked = $state<Record<string, boolean>>({});

  $effect(() => {
    // Clear optimistic overrides whenever a fresh snapshot arrives from RTDB
    void gp.snapshot?.revisionId;
    optimisticBlocked = {};
  });

  let usageMap = $derived.by(() => {
    const m: Record<string, AppUsageState> = {};
    for (const u of gp.usage) m[u.key] = u;
    return m;
  });

  let filteredApps = $derived.by(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return gp.apps;
    return gp.apps.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.packageName.toLowerCase().includes(q)
    );
  });

  function buildAppPatch(
    app: MergedAppRow,
    blocked: boolean,
    dailyLimit?: number | null,
    sessionLimit?: number | null
  ): Record<string, unknown> {
    const rule: Record<string, unknown> = {
      packageKey: app.key,
      packageName: app.packageName,
      manualBlocked: blocked,
    };
    if (dailyLimit === null) rule.dailyLimitMinutes = null;
    else if (dailyLimit !== undefined) rule.dailyLimitMinutes = dailyLimit;
    if (sessionLimit === null) rule.sessionLimitMinutes = null;
    else if (sessionLimit !== undefined) rule.sessionLimitMinutes = sessionLimit;
    return { apps: { [app.key]: rule } };
  }

  async function saveAppPatch(patch: Record<string, unknown>, target: string): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('appPolicy', async () => {
      const res = await writeControl(id, uid, patch, 'appPolicy', target);
      if (res.ok) {
        gp.noteWritten(res.revisionId);
        gp.toast('Sent to laptop — waiting for confirmation…', 'ok');
      } else {
        gp.toast(res.error || 'Failed to update app policy.', 'err');
      }
    });
  }

  async function toggleBlock(app: MergedAppRow): Promise<void> {
    const cur = optimisticBlocked[app.key] ?? app.blocked;
    const next = !cur;
    optimisticBlocked = { ...optimisticBlocked, [app.key]: next };
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('appPolicy', async () => {
      const res = await writeControl(id, uid, buildAppPatch(app, next), 'appPolicy', app.packageName);
      if (res.ok) {
        gp.noteWritten(res.revisionId);
        gp.toast('Sent to laptop — waiting for confirmation…', 'ok');
      } else {
        const reverted = { ...optimisticBlocked };
        delete reverted[app.key];
        optimisticBlocked = reverted;
        gp.toast(res.error || 'Failed to update app policy.', 'err');
      }
    });
  }

  async function saveDailyLimit(app: MergedAppRow): Promise<void> {
    const raw = (limitDrafts[app.key] ?? (app.dailyLimitMinutes != null ? String(app.dailyLimitMinutes) : '')).trim();
    if (raw !== '' && Number.isNaN(parseInt(raw, 10))) {
      gp.toast('Enter minutes between 1 and 1440.', 'err');
      return;
    }
    const lim = raw === '' ? null : Math.max(1, Math.min(1440, parseInt(raw, 10)));
    await saveAppPatch(buildAppPatch(app, app.blocked, lim), app.packageName);
  }

  async function saveSessionLimit(app: MergedAppRow): Promise<void> {
    const raw = (sessionDrafts[app.key] ?? (app.sessionLimitMinutes != null ? String(app.sessionLimitMinutes) : '')).trim();
    if (raw !== '' && Number.isNaN(parseInt(raw, 10))) {
      gp.toast('Enter minutes between 1 and 1440.', 'err');
      return;
    }
    const lim = raw === '' ? null : Math.max(1, Math.min(1440, parseInt(raw, 10)));
    await saveAppPatch(buildAppPatch(app, app.blocked, undefined, lim), app.packageName);
  }

  async function grantBonus(app: MergedAppRow, minutes: number): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('grantBonus', async () => {
      const today = localDayKey(gp.serverNow);
      const cur = gp.snapshot?.bonus?.dayKey === today ? gp.snapshot.bonus : null;
      const appBonusMinutes: Record<string, number> = {};
      if (cur?.appBonusMinutes) {
        for (const [pkg, val] of Object.entries(cur.appBonusMinutes)) {
          appBonusMinutes[packageKeyEncode(pkg)] = val;
        }
      }
      appBonusMinutes[app.key] = Math.min(1440, (appBonusMinutes[app.key] || 0) + minutes);
      const res = await writeControl(
        id,
        uid,
        {
          bonus: {
            deviceBonusMinutes: cur?.deviceBonusMinutes ?? 0,
            appBonusMinutes,
            dayKey: today,
          },
        },
        'bonus',
        app.packageName
      );
      if (res.ok) {
        gp.noteWritten(res.revisionId);
        gp.toast(`Granted +${minutes}m bonus to ${app.label}`, 'ok');
      } else {
        gp.toast(res.error || 'Bonus write failed.', 'err');
      }
    });
  }

  async function resetToday(app: MergedAppRow): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    const yes = await gp.askConfirm(
      'Reset today?',
      `Clears today's usage for ${app.label} so its daily limit restarts.`,
      'Reset'
    );
    if (!yes) return;
    await gp.runBusy('resetToday', async () => {
      await sendCommand(id, uid, 'resetToday', app.packageName);
      gp.toast(`Reset requested for ${app.label}.`, 'ok');
    });
  }

  async function rescanApps(): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('rescanApps', async () => {
      await sendCommand(id, uid, 'rescanApps');
      gp.toast('Rescan command sent.', 'ok');
    });
  }

  async function addAppByName(): Promise<void> {
    const pkg = newPackageName.trim();
    if (!pkg) return;
    const key = packageKeyEncode(pkg);
    await saveAppPatch(
      { apps: { [key]: { packageKey: key, packageName: pkg, manualBlocked: false } } },
      pkg
    );
    newPackageName = '';
  }

  function statusInfo(app: MergedAppRow, u: AppUsageState | undefined): {
    label: string;
    tone: 'on' | 'bad' | 'warn' | 'off';
  } {
    const desiredId = gp.syncDesired?.revisionId;
    const staleRuntime = !!(
      u &&
      u.controlRevisionId &&
      desiredId &&
      u.controlRevisionId !== desiredId
    );
    const effectiveLocked = u !== undefined ? !!u.lockBlocked : !!app.blocked;
    const isProtected = !!app.protectedReason && !effectiveLocked;
    if (staleRuntime) return { label: 'Waiting for laptop', tone: 'warn' };
    if (isProtected) return { label: 'Protected', tone: 'off' };
    if (u?.lockBlocked && u.lockReason === 'dailyLimit') return { label: 'Daily limit lock', tone: 'bad' };
    if (effectiveLocked) return { label: app.blocked ? 'Locked by parent' : 'Locked', tone: 'bad' };
    return { label: 'Allowed', tone: 'on' };
  }

  let disabled = $derived(!!gp.busyAction);
</script>

<div class="card">
  <div class="card-head">
    <h2><Icon name="apps" size={16} /> Apps</h2>
    <span class="count">{gp.apps.length}</span>
    <span class="spacer"></span>
    <button class="mini" onclick={rescanApps} disabled={disabled}>
      <Icon name="sync" size={13} /> Rescan apps
    </button>
  </div>

  <div class="card-body" style="padding-bottom: 10px;">
    <div class="search-wrap">
      <Icon name="search" size={15} />
      <input
        placeholder="Search apps by name or path…"
        bind:value={searchQuery}
        aria-label="Search apps"
      />
    </div>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>App</th>
          <th>Status</th>
          <th>Daily limit (min)</th>
          <th>Session limit (min)</th>
          <th>Used today</th>
          <th style="text-align: right;">Actions</th>
        </tr>
      </thead>
      <tbody>
        {#if filteredApps.length === 0}
          <tr>
            <td colspan="6" class="muted">No matching apps found.</td>
          </tr>
        {/if}
        {#each filteredApps as app (app.key)}
          {@const u = usageMap[app.key]}
          {@const effectiveBlocked = optimisticBlocked[app.key] ?? app.blocked}
          {@const st = statusInfo({ ...app, blocked: effectiveBlocked }, u)}
          {@const isProtected = !!app.protectedReason && !(u ? u.lockBlocked : effectiveBlocked)}
          {@const usedMs = u ? u.ms : 0}
          <tr class:rowbad={st.tone === 'bad'}>
            <td>
              <div class="app-cell" title={app.packageName}>
                <span class="app-tile">{(app.label || '?').charAt(0).toUpperCase()}</span>
                <span class="app-label">{app.label}</span>
              </div>
            </td>
            <td>
              <span class="pill" class:on={st.tone === 'on'} class:bad={st.tone === 'bad'} class:warn={st.tone === 'warn'}>
                <span class="dot"></span>{st.label}
              </span>
            </td>
            <td>
              <div class="inline-edit">
                <input
                  type="number"
                  min="1"
                  max="1440"
                  value={limitDrafts[app.key] ?? (app.dailyLimitMinutes ?? '')}
                  oninput={(e) => (limitDrafts[app.key] = (e.currentTarget as HTMLInputElement).value)}
                  placeholder="—"
                  aria-label="Daily limit minutes"
                />
                <button class="mini" onclick={() => saveDailyLimit(app)} disabled={disabled}>Set</button>
              </div>
            </td>
            <td>
              <div class="inline-edit">
                <input
                  type="number"
                  min="1"
                  max="1440"
                  value={sessionDrafts[app.key] ?? (app.sessionLimitMinutes ?? '')}
                  oninput={(e) => (sessionDrafts[app.key] = (e.currentTarget as HTMLInputElement).value)}
                  placeholder="—"
                  aria-label="Session limit minutes"
                />
                <button class="mini" onclick={() => saveSessionLimit(app)} disabled={disabled}>Set</button>
              </div>
            </td>
            <td>
              {#if usedMs >= 1000}
                <span class="chip" class:bad={u?.lockBlocked}>{fmtMs(usedMs)}</span>
              {:else}
                <span class="faint">—</span>
              {/if}
            </td>
            <td style="text-align: right;">
              <div class="row" style="justify-content: flex-end; flex-wrap: nowrap;">
                <label
                  class="switch"
                  title={isProtected
                    ? app.protectedReason || 'Protected'
                    : app.blocked
                      ? 'Allow app'
                      : 'Lock app'}
                >
                  <input
                    type="checkbox"
                    checked={!effectiveBlocked}
                    disabled={isProtected}
                    onchange={() => toggleBlock(app)}
                    aria-label="Allow {app.label}"
                  />
                  <span class="track"><span class="knob"></span></span>
                </label>
                <button class="mini ghost" onclick={() => grantBonus(app, 15)} disabled={disabled} title="+15m bonus">+15m</button>
                <button class="mini ghost" onclick={() => grantBonus(app, 30)} disabled={disabled} title="+30m bonus">+30m</button>
                <button class="mini ghost" onclick={() => resetToday(app)} disabled={disabled}>Reset</button>
              </div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <div class="card-body" style="border-top: 1px solid var(--highest);">
    <div class="row">
      <input
        placeholder="Add executable path or package key…"
        bind:value={newPackageName}
        style="flex: 1; max-width: 340px;"
        aria-label="Add app"
      />
      <button onclick={addAppByName} disabled={disabled || !newPackageName.trim()}>Add app</button>
    </div>
  </div>
</div>

<style>
  .search-wrap {
    position: relative;
    max-width: 340px;
    display: flex;
    align-items: center;
  }
  .search-wrap :global(svg) {
    position: absolute;
    left: 10px;
    color: var(--faint);
    pointer-events: none;
  }
  .search-wrap input {
    width: 100%;
    padding-left: 32px;
  }
  .app-label {
    max-width: 210px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .inline-edit {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .inline-edit input {
    width: 72px;
    padding: 5px 8px;
  }
</style>
