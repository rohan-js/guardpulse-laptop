<script lang="ts">
  import { gp } from '../lib/store.svelte';
  import { POLICY, SYNC_STATUS_TEXT } from '../lib/protocol';
  import { repairControlFromLegacy, sendCommand, writeControl } from '../lib/writer';
  import SyncBanner from './SyncBanner.svelte';
  import AppsPanel from './AppsPanel.svelte';
  import ModesPanel from './ModesPanel.svelte';
  import RulesPanel from './RulesPanel.svelte';
  import ActivityPanel from './ActivityPanel.svelte';
  import EventsPanel from './EventsPanel.svelte';
  import BrowserProtectionBadges from './BrowserProtectionBadges.svelte';
  import Icon from './Icon.svelte';

  type Tab = 'overview' | 'apps' | 'modes' | 'rules' | 'activity' | 'events';
  let activeTab = $state<Tab>('overview');

  let syncText = $derived(SYNC_STATUS_TEXT[gp.syncState] || 'Synchronized');
  let syncTone = $derived<'on' | 'warn' | 'bad'>(
    gp.syncState === 'APPLIED' || (gp.syncState === 'IDLE' && gp.syncFreshness === 'live')
      ? 'on'
      : gp.syncState === 'FAILED' || gp.syncState === 'TV_UPDATE_REQUIRED'
        ? 'bad'
        : 'warn'
  );

  async function handleRepair(): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    const yes = await gp.askConfirm(
      'Repair synchronized control?',
      'Rebuilds control/v2 from the legacy policy nodes.',
      'Repair',
      true
    );
    if (!yes) return;
    await gp.runBusy('repairControl', async () => {
      const res = await repairControlFromLegacy(id, uid);
      if (res.ok) {
        gp.noteWritten(res.revisionId);
        gp.toast('Control repaired from legacy nodes.', 'ok');
      } else {
        gp.toast(res.error || 'Repair failed.', 'err');
      }
    });
  }

  async function handleWriteTest(): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('writeTest', async () => {
      const res = await writeControl(id, uid, {}, 'migration', 'writeTest');
      if (res.ok) {
        gp.noteWritten(res.revisionId);
        gp.toast(`Write test sent (${res.revisionId?.slice(0, 8)}…) — waiting for laptop…`, 'ok');
      } else {
        gp.toast(res.error || 'Write test failed.', 'err');
      }
    });
  }

  async function openLaptopSetup(): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('openSetup', async () => {
      await sendCommand(id, uid, 'openSetup');
      gp.toast('Setup request sent to laptop.', 'ok');
    });
  }
</script>

<SyncBanner />

<div class="tab-bar" role="tablist" aria-label="Device console sections">
  {#each [
    ['overview', 'Overview', 'devices'],
    ['apps', 'Apps', 'apps'],
    ['modes', 'Modes', 'modes'],
    ['rules', 'Rules', 'rules'],
    ['activity', 'Activity', 'activity'],
    ['events', 'Events', 'warning'],
  ] as const as [id, label, ic]}
    <button
      role="tab"
      aria-selected={activeTab === id}
      class="tab-btn"
      class:active={activeTab === id}
      onclick={() => (activeTab = id)}
    >
      <Icon name={ic} size={15} />
      {label}
      {#if id === 'events' && gp.pendingUnlocks.length > 0}
        <span class="badge">{gp.pendingUnlocks.length}</span>
      {/if}
    </button>
  {/each}
</div>

{#if activeTab === 'overview'}
  <div class="overview-grid">
    <!-- Synchronization -->
    <div class="card col-4">
      <div class="card-head">
        <h2><Icon name="sync" size={16} /> Synchronization</h2>
        <span class="spacer"></span>
        <button class="mini" onclick={handleWriteTest} disabled={!!gp.busyAction}>Write test</button>
      </div>
      <div class="card-body compact">
        <div class="status-row">
          <span class="label">Status</span>
          <span class="pill" class:on={syncTone === 'on'} class:warn={syncTone === 'warn'} class:bad={syncTone === 'bad'}>
            <span class="dot"></span>{syncText}
          </span>
        </div>
        <div class="status-row">
          <span class="label">Connection</span>
          <span class="pill" class:on={gp.syncFreshness === 'live'} class:warn={gp.syncFreshness === 'delayed'}>
            <span class="dot"></span>{gp.syncFreshness}
          </span>
        </div>
        <div class="status-row">
          <span class="label">WebSocket</span>
          <span class="pill" class:on={gp.connected} class:bad={!gp.connected}>
            <span class="dot"></span>{gp.connected ? 'Live' : 'Disconnected'}
          </span>
        </div>
        <div class="status-row">
          <span class="label">Protocol</span>
          <span class="value mono small">
            {gp.protocolVersion >= POLICY.SYNC_PROTOCOL_VERSION ? 'V2' : `v${gp.protocolVersion || 0}`}
          </span>
        </div>
        {#if gp.syncRuntime?.pipelineLatencyMs != null}
          <div class="status-row">
            <span class="label">Pipeline Latency</span>
            <span class="chip">
              {gp.syncRuntime.pipelineLatencyMs} ms
              {#if gp.syncRuntime.pipelineLatencyMs < 2000}
                (fast)
              {:else if gp.syncRuntime.pipelineLatencyMs < 6000}
                (normal)
              {:else}
                (slow)
              {/if}
            </span>
          </div>
        {/if}
        {#if gp.syncRuntime?.lastPolicyAppliedAt}
          <div class="status-row">
            <span class="label">Last Policy Apply</span>
            <span class="small">{new Date(gp.syncRuntime.lastPolicyAppliedAt).toLocaleTimeString()}</span>
          </div>
        {/if}
        {#if gp.syncRuntime?.lastError}
          <div class="status-row">
            <span class="label">Sync Error</span>
            <span class="err-text small">{gp.syncRuntime.lastError}</span>
          </div>
        {/if}
        {#if gp.syncApplied?.appliedAt}
          <div class="status-row">
            <span class="label">Last Applied</span>
            <span class="small">{new Date(gp.syncApplied.appliedAt).toLocaleTimeString()}</span>
          </div>
        {/if}
        {#if gp.availability === 'invalid'}
          <div style="margin-top: 10px;">
            <button class="danger mini" onclick={handleRepair}>Repair synchronized control</button>
          </div>
        {/if}
      </div>
    </div>

    <!-- Device Status -->
    <div class="card col-4">
      <div class="card-head">
        <h2><Icon name="devices" size={16} /> Device status</h2>
        <span class="spacer"></span>
        <button class="mini" onclick={openLaptopSetup} disabled={!!gp.busyAction}>Open setup</button>
      </div>
      <div class="card-body compact">
        <div class="status-row">
          <span class="label">Online</span>
          <span class="pill" class:on={!!gp.activeSummary?.online}>
            <span class="dot"></span>{gp.activeSummary?.online ? 'Online' : 'Offline'}
          </span>
        </div>
        <div class="status-row">
          <span class="label">Agent Version</span>
          <span class="chip">{gp.appVersion ? `v${gp.appVersion}` : '—'}</span>
        </div>
        <div class="status-row">
          <span class="label">Enforcement</span>
          <span class="mono small">{gp.activeSummary?.enforcementMode || '—'}</span>
        </div>
        <div class="status-row">
          <span class="label">Health</span>
          <span
            class="pill"
            class:on={gp.activeSummary?.protectionHealthy === true}
            class:warn={gp.activeSummary?.protectionHealthy === false}
          >
            <span class="dot"></span>
            {gp.activeSummary?.protectionHealthy === true
              ? 'Healthy'
              : gp.activeSummary?.protectionHealthy === false
                ? 'Needs setup'
                : '—'}
          </span>
        </div>
        <div class="status-row">
          <span class="label">Active Mode</span>
          <span class="value">{gp.modesInfo.activeName || 'Normal policy'}</span>
        </div>
      </div>
    </div>

    <!-- Protection Health -->
    <div class="card col-4">
      <div class="card-head">
        <h2><Icon name="shield" size={16} /> Protection health</h2>
      </div>
      <div class="card-body compact">
        <div class="status-row">
          <span class="label">Parent PIN</span>
          <span class="pill" class:on={Boolean(gp.snapshot?.pin)} class:warn={!gp.snapshot?.pin}>
            <span class="dot"></span>{gp.snapshot?.pin ? 'Configured' : 'Missing'}
          </span>
        </div>
        <div class="status-row">
          <span class="label">Safe Mode</span>
          <span
            class="pill"
            class:warn={Boolean(gp.snapshot?.safeMode?.enabled && gp.snapshot.safeMode.until > gp.serverNow)}
            class:on={!(gp.snapshot?.safeMode?.enabled && gp.snapshot.safeMode.until > gp.serverNow)}
          >
            <span class="dot"></span>
            {gp.snapshot?.safeMode?.enabled && gp.snapshot.safeMode.until > gp.serverNow ? 'Paused' : 'Off'}
          </span>
        </div>
        <div class="status-row">
          <span class="label">Allowlist</span>
          <span class="pill" class:info={Boolean(gp.snapshot?.allowlist?.enabled)}>
            <span class="dot"></span>{gp.snapshot?.allowlist?.enabled ? 'On' : 'Off'}
          </span>
        </div>
        <div class="status-row">
          <span class="label">Browser Extension</span>
          <span
            class="pill"
            class:on={gp.security?.browserExtensionConnected === true}
            class:warn={gp.security?.browserExtensionConnected !== true}
          >
            <span class="dot"></span>
            {gp.security?.browserExtensionConnected === true ? 'Connected' : 'Not Installed'}
          </span>
        </div>
        {#if gp.browserProtection.length > 0}
          <div style="padding: 8px 0; border-bottom: 1px dashed var(--highest);">
            <div class="label" style="color: var(--muted); font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">
              Browser Protection
            </div>
            <BrowserProtectionBadges entries={gp.browserProtection} compact />
          </div>
        {/if}
        <div class="status-row">
          <span class="label">Foreground</span>
          <span class="mono small">{gp.security?.lastForegroundPackage || '—'}</span>
        </div>
        <div class="status-row">
          <span class="label">Pending Unlocks</span>
          <span class="count">{gp.pendingUnlocks.length}</span>
        </div>
      </div>
    </div>

    <div class="col-12">
      <AppsPanel />
    </div>
  </div>
{:else if activeTab === 'apps'}
  <AppsPanel />
{:else if activeTab === 'modes'}
  <ModesPanel />
{:else if activeTab === 'rules'}
  <RulesPanel />
{:else if activeTab === 'activity'}
  <ActivityPanel />
{:else if activeTab === 'events'}
  <EventsPanel />
{/if}

<style>
  .badge {
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 999px;
    background: var(--danger);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
</style>
