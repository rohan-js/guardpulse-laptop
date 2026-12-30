<script lang="ts">
  import { gp } from '../lib/store.svelte';
  import { fmtMs, type AppUsageState, type ModeRow } from '../lib/protocol';
  import { writeControl } from '../lib/writer';
  import Icon from './Icon.svelte';

  let openModeId = $state<string | null>(null);
  let selectedAddByMode = $state<Record<string, string>>({});
  let modeLimDrafts = $state<Record<string, string>>({});
  let modeSlimDrafts = $state<Record<string, string>>({});
  let optimisticModeBlocked = $state<Record<string, boolean>>({});

  $effect(() => {
    void gp.snapshot?.revisionId;
    optimisticModeBlocked = {};
  });

  let usageMap = $derived.by(() => {
    const m: Record<string, AppUsageState> = {};
    for (const u of gp.usage) m[u.key] = u;
    return m;
  });

  let disabled = $derived(!!gp.busyAction);

  async function savePatch(
    patch: Record<string, unknown>,
    kind: 'modeCreate' | 'modeUpdate' | 'modeDelete' | 'modePolicy' | 'activeMode',
    target: string
  ): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy(kind, async () => {
      const res = await writeControl(id, uid, patch, kind, target);
      if (res.ok) {
        gp.noteWritten(res.revisionId);
        gp.toast('Sent to laptop — waiting for confirmation…', 'ok');
      } else {
        gp.toast(res.error || 'Mode update failed.', 'err');
      }
    });
  }

  async function createMode(): Promise<void> {
    const name = await gp.askText('New mode', 'Mode name', '', (v) =>
      v.trim() ? null : 'Mode name is required.'
    );
    if (!name) return;
    const modeId = 'm_' + Date.now().toString(36);
    await savePatch(
      { modes: { [modeId]: { modeId, name: name.trim(), apps: {} } } },
      'modeCreate',
      modeId
    );
  }

  async function renameMode(m: ModeRow): Promise<void> {
    const name = await gp.askText('Rename mode', 'Mode name', m.name, (v) =>
      v.trim() ? null : 'Mode name is required.'
    );
    if (!name) return;
    await savePatch(
      { modes: { [m.modeId]: { modeId: m.modeId, name: name.trim() } } },
      'modeUpdate',
      m.modeId
    );
  }

  async function deleteMode(m: ModeRow): Promise<void> {
    const isActive = gp.modesInfo.activeId === m.modeId;
    const yes = await gp.askConfirm(
      `Delete mode "${m.name}"?`,
      'This removes the mode and all of its app rules.' +
        (isActive ? ' It is currently active — the device will return to top-level rules.' : ''),
      'Delete',
      true
    );
    if (!yes) return;
    const patch: Record<string, unknown> = { modes: { [m.modeId]: null } };
    if (isActive) patch.activeMode = null;
    await savePatch(patch, 'modeDelete', m.modeId);
  }

  async function activateMode(m: ModeRow): Promise<void> {
    const yes = await gp.askConfirm(
      `Activate "${m.name}"?`,
      'Listed apps follow this mode’s rules; unlisted apps are allowed.',
      'Activate'
    );
    if (!yes) return;
    await savePatch({ activeMode: { modeId: m.modeId, modeName: m.name } }, 'activeMode', 'activeMode');
  }

  async function deactivateMode(): Promise<void> {
    const yes = await gp.askConfirm(
      'Deactivate mode?',
      'The laptop will return to its normal (top-level) app rules.',
      'Deactivate'
    );
    if (!yes) return;
    await savePatch({ activeMode: null }, 'activeMode', 'activeMode');
  }

  async function setModeApp(
    modeId: string,
    key: string,
    pkg: string,
    blocked: boolean,
    dailyLimit?: number | null,
    sessionLimit?: number | null
  ): Promise<void> {
    const rule: Record<string, unknown> = {
      packageKey: key,
      packageName: pkg,
      manualBlocked: blocked,
    };
    if (dailyLimit === null) rule.dailyLimitMinutes = null;
    else if (dailyLimit !== undefined) rule.dailyLimitMinutes = dailyLimit;
    if (sessionLimit === null) rule.sessionLimitMinutes = null;
    else if (sessionLimit !== undefined) rule.sessionLimitMinutes = sessionLimit;
    await savePatch(
      { modes: { [modeId]: { modeId, apps: { [key]: rule } } } },
      'modePolicy',
      `${modeId}:${pkg}`
    );
  }

  async function addAppToMode(m: ModeRow, candidates: typeof gp.apps): Promise<void> {
    const key = selectedAddByMode[m.modeId] || candidates[0]?.key;
    const app = candidates.find((a) => a.key === key);
    if (!app) return;
    await setModeApp(m.modeId, app.key, app.packageName, false);
  }

  async function removeModeApp(modeId: string, key: string, pkg: string): Promise<void> {
    await savePatch(
      { modes: { [modeId]: { modeId, apps: { [key]: null } } } },
      'modePolicy',
      `${modeId}:${pkg}`
    );
  }
</script>

<div class="card">
  <div class="card-head">
    <h2><Icon name="modes" size={16} /> Modes</h2>
    <span class="count">{gp.modesInfo.modes.length}</span>
    <span class="spacer"></span>
    <button class="mini primary" onclick={createMode} disabled={disabled}>
      <Icon name="plus" size={14} /> New mode
    </button>
  </div>

  <div class="card-body">
    <p class="muted small" style="margin: 0 0 14px;">
      When a mode is active, listed apps follow the mode rules and unlisted apps are allowed.
    </p>

    {#if gp.modesInfo.modes.length === 0}
      <p class="muted small">No modes created yet. Create a mode like “Homework” or “Weekend”.</p>
    {/if}

    <div class="modes-list">
      {#each gp.modesInfo.modes as m (m.modeId)}
        {@const isActive = gp.modesInfo.activeId === m.modeId}
        {@const isOpen = openModeId === m.modeId}
        {@const existingKeys = new Set(m.apps.map((a) => a.key))}
        {@const candidates = gp.apps.filter((a) => !existingKeys.has(a.key))}
        {@const lockedN = m.apps.filter((a) => a.blocked).length}
        {@const limitN = m.apps.filter((a) => a.dailyLimitMinutes != null).length}

        <div class="modebox" class:active={isActive}>
          <div class="row">
            <b style="font-size: 15px; color: var(--primary);">{m.name}</b>
            {#if isActive}
              <span class="pill on"><span class="dot"></span>Active</span>
            {/if}
            <span class="muted small">{lockedN} locked · {limitN} limits</span>
            <span class="spacer"></span>
            {#if isActive}
              <button class="mini" onclick={deactivateMode} disabled={disabled}>Deactivate</button>
            {:else}
              <button class="mini primary" onclick={() => activateMode(m)} disabled={disabled}>Activate</button>
            {/if}
            <button class="mini ghost" onclick={() => (openModeId = isOpen ? null : m.modeId)}>
              {isOpen ? 'Close' : 'Edit rules'}
            </button>
            <button class="mini ghost" onclick={() => renameMode(m)} disabled={disabled}>Rename</button>
            <button class="mini ghost danger" onclick={() => deleteMode(m)} disabled={disabled}>Delete</button>
          </div>

          {#if isOpen}
            <div class="modebody">
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>App</th>
                      <th>Status</th>
                      <th>Daily limit</th>
                      <th>Session limit</th>
                      <th>Used today</th>
                      <th style="text-align: right;">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {#if m.apps.length === 0}
                      <tr><td colspan="6" class="muted">No app rules in this mode yet.</td></tr>
                    {/if}
                    {#each m.apps as a (a.key)}
                      {@const u = usageMap[a.key]}
                      {@const limKey = `${m.modeId}:${a.key}`}
                      <tr>
                        <td>
                          <div class="app-cell">
                            <span class="app-tile">{(a.label || '?').charAt(0).toUpperCase()}</span>
                            <span>{a.label}</span>
                          </div>
                        </td>
                        <td>
                          <span class="pill" class:bad={a.blocked} class:on={!a.blocked}>
                            <span class="dot"></span>{a.blocked ? 'Locked' : 'Allowed'}
                          </span>
                        </td>
                        <td>
                          <div class="row" style="flex-wrap: nowrap;">
                            <input
                              type="number"
                              min="1"
                              max="1440"
                              style="width: 72px; padding: 5px 7px;"
                              value={modeLimDrafts[limKey] ?? (a.dailyLimitMinutes ?? '')}
                              oninput={(e) => (modeLimDrafts[limKey] = (e.currentTarget as HTMLInputElement).value)}
                            />
                            <button
                              class="mini"
                              disabled={disabled}
                              onclick={() => {
                                const raw = (modeLimDrafts[limKey] ?? (a.dailyLimitMinutes != null ? String(a.dailyLimitMinutes) : '')).trim();
                                if (raw === '') {
                                  void setModeApp(m.modeId, a.key, a.packageName, a.blocked, null, undefined);
                                  return;
                                }
                                const n = parseInt(raw, 10);
                                if (Number.isNaN(n)) return;
                                void setModeApp(m.modeId, a.key, a.packageName, a.blocked, Math.max(1, Math.min(1440, n)), undefined);
                              }}
                            >Set</button>
                            {#if a.dailyLimitMinutes}
                              <button
                                class="mini ghost"
                                disabled={disabled}
                                onclick={() => setModeApp(m.modeId, a.key, a.packageName, a.blocked, null, undefined)}
                              >Clear</button>
                            {/if}
                          </div>
                        </td>
                        <td>
                          <div class="row" style="flex-wrap: nowrap;">
                            <input
                              type="number"
                              min="1"
                              max="1440"
                              style="width: 72px; padding: 5px 7px;"
                              value={modeSlimDrafts[limKey] ?? (a.sessionLimitMinutes ?? '')}
                              oninput={(e) => (modeSlimDrafts[limKey] = (e.currentTarget as HTMLInputElement).value)}
                            />
                            <button
                              class="mini"
                              disabled={disabled}
                              onclick={() => {
                                const raw = (modeSlimDrafts[limKey] ?? (a.sessionLimitMinutes != null ? String(a.sessionLimitMinutes) : '')).trim();
                                if (raw === '') {
                                  void setModeApp(m.modeId, a.key, a.packageName, a.blocked, undefined, null);
                                  return;
                                }
                                const n = parseInt(raw, 10);
                                if (Number.isNaN(n)) return;
                                void setModeApp(m.modeId, a.key, a.packageName, a.blocked, undefined, Math.max(1, Math.min(1440, n)));
                              }}
                            >Set</button>
                            {#if a.sessionLimitMinutes}
                              <button
                                class="mini ghost"
                                disabled={disabled}
                                onclick={() => setModeApp(m.modeId, a.key, a.packageName, a.blocked, undefined, null)}
                              >Clear</button>
                            {/if}
                          </div>
                        </td>
                        <td>
                          <span class="chip" class:bad={u?.lockBlocked}>{u ? fmtMs(u.ms) : '0s'}</span>
                        </td>
                        <td style="text-align: right;">
                          <div class="row" style="justify-content: flex-end; flex-wrap: nowrap;">
                            <label class="switch">
                              <input
                                type="checkbox"
                                checked={!(optimisticModeBlocked[limKey] ?? a.blocked)}
                                onchange={() => {
                                  const next = !(optimisticModeBlocked[limKey] ?? a.blocked);
                                  optimisticModeBlocked = { ...optimisticModeBlocked, [limKey]: next };
                                  void setModeApp(m.modeId, a.key, a.packageName, next);
                                }}
                                aria-label="Allow {a.label} in {m.name}"
                              />
                              <span class="track"><span class="knob"></span></span>
                            </label>
                            <button
                              class="mini ghost danger"
                              disabled={disabled}
                              onclick={() => removeModeApp(m.modeId, a.key, a.packageName)}
                            >Remove</button>
                          </div>
                        </td>
                      </tr>
                    {/each}
                  </tbody>
                </table>
              </div>

              {#if candidates.length > 0}
                <div class="row" style="margin-top: 12px;">
                  <select
                    value={selectedAddByMode[m.modeId] ?? candidates[0].key}
                    onchange={(e) => (selectedAddByMode[m.modeId] = (e.currentTarget as HTMLSelectElement).value)}
                  >
                    {#each candidates as c (c.key)}
                      <option value={c.key}>{c.label}</option>
                    {/each}
                  </select>
                  <button class="mini" onclick={() => addAppToMode(m, candidates)} disabled={disabled}>
                    Add app to mode
                  </button>
                </div>
              {/if}
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .modes-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .modebox {
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 14px;
    background: #fff;
  }
  .modebox.active {
    border: 2px solid var(--accent);
    background: var(--accent-soft);
  }
  .modebody {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px dashed var(--line);
  }
</style>
