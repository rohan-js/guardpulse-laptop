<script lang="ts">
  import { gp } from '../lib/store.svelte';
  import {
    fmtAge,
    fmtMs,
    freshness,
    packageKeyDecode,
    weekStartMs,
  } from '../lib/protocol';
  import { resolveSnapshotImageBase64 } from '../lib/e2ee';
  import { clearSnapshot, sendCommand } from '../lib/writer';
  import Icon from './Icon.svelte';

  let histFilter = $state<'today' | '7d' | '30d'>('today');
  let resolvedImage = $state<string | null>(null);
  let snapshotNote = $state<string | null>(null);

  $effect(() => {
    const snap = gp.diagnosticsSnapshot;
    const privKey = gp.e2eePrivateKey;
    if (!snap) {
      resolvedImage = null;
      snapshotNote = null;
      return;
    }
    let cancelled = false;
    void resolveSnapshotImageBase64(snap, privKey).then((res) => {
      if (cancelled) return;
      resolvedImage = res.imageBase64;
      snapshotNote = res.error || (res.encrypted ? 'Decrypted with X25519 E2EE' : null);
    });
    return () => {
      cancelled = true;
    };
  });

  let actFresh = $derived(freshness(gp.activity?.updatedAt, gp.serverNow));
  let brwStale = $derived(
    !gp.browser?.updatedAt || gp.serverNow - gp.browser.updatedAt > 300_000
  );

  let topSites = $derived.by(() => {
    const dt = gp.browser?.domainsToday;
    if (!dt || typeof dt !== 'object') return [];
    return Object.entries(dt)
      .map(([d, ms]) => ({ domain: packageKeyDecode(d) || d, ms: Number(ms) || 0 }))
      .sort((a, b) => b.ms - a.ms)
      .slice(0, 15);
  });

  let weekStart = $derived(weekStartMs(gp.serverNow));
  let weekHist = $derived(gp.history.filter((h) => h.startedAt >= weekStart));
  let weekTotalMs = $derived(
    weekHist.reduce((acc, h) => acc + Math.max(0, (h.endedAt || 0) - h.startedAt), 0)
  );
  let weekTopApps = $derived.by(() => {
    const map: Record<string, number> = {};
    for (const h of weekHist) {
      const k = h.appLabel || h.appKey || '?';
      map[k] = (map[k] || 0) + Math.max(0, (h.endedAt || 0) - h.startedAt);
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 4);
  });
  let weekTampers = $derived(
    gp.tamperEvents.filter((e) => (e.createdAt || 0) >= weekStart).length
  );

  let filteredHist = $derived.by(() => {
    const todayMidnight = new Date(gp.serverNow).setHours(0, 0, 0, 0);
    const cutoff =
      histFilter === 'today'
        ? todayMidnight
        : histFilter === '7d'
          ? gp.serverNow - 7 * 86_400_000
          : gp.serverNow - 30 * 86_400_000;
    return gp.history.filter((h) => h.startedAt >= cutoff);
  });

  let chartDays = $derived(histFilter === '30d' ? 30 : 7);
  let chartBuckets = $derived.by(() => {
    const d = new Date(gp.serverNow);
    d.setHours(0, 0, 0, 0);
    const out: Array<{ label: string; mins: number }> = [];
    for (let i = chartDays - 1; i >= 0; i--) {
      const d0 = d.getTime() - i * 86_400_000;
      const d1 = d0 + 86_400_000;
      const mins = Math.round(
        gp.history
          .filter((h) => h.startedAt >= d0 && h.startedAt < d1)
          .reduce((acc, h) => acc + Math.max(0, (h.endedAt || 0) - h.startedAt), 0) / 60_000
      );
      out.push({
        label: new Date(d0).toLocaleDateString(undefined, { month: 'numeric', day: 'numeric' }),
        mins,
      });
    }
    return out;
  });
  let maxBucketMins = $derived(Math.max(1, ...chartBuckets.map((b) => b.mins)));

  async function requestSnapshot(): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('captureSnapshot', async () => {
      await gp.ensureE2eeKey(id);
      await sendCommand(id, uid, 'captureSnapshot');
      gp.toast('Screen capture requested.', 'ok');
    });
  }

  async function handleClearSnapshot(): Promise<void> {
    const id = gp.activeDeviceId;
    if (!id) return;
    await gp.runBusy('clearSnapshot', async () => {
      await clearSnapshot(id);
      gp.toast('Snapshot cleared.', 'ok');
    });
  }

  function viewTabsModal(): void {
    const tabs = gp.browser?.tabs || [];
    if (!tabs.length) {
      gp.toast('No open tabs reported.');
      return;
    }
    const text = tabs
      .map((t, i) => `${i + 1}. ${t.title || '(untitled)'}${t.url ? `\n   ${t.url}` : ''}`)
      .join('\n\n');
    gp.showHtmlInfo(`Open browser tabs (${tabs.length})`, text);
  }
</script>

<div class="overview-grid">
  <!-- Now on laptop -->
  <div class="card col-4">
    <div class="card-head">
      <h2><Icon name="clock" size={16} /> Now on laptop</h2>
      <span class="spacer"></span>
      <span class="pill" class:on={actFresh === 'live'} class:warn={actFresh === 'delayed'}>
        <span class="dot"></span>{actFresh}
      </span>
    </div>
    <div class="card-body compact">
      {#if !gp.activity?.appLabel}
        <p class="muted small">Waiting for laptop activity report.</p>
      {:else}
        <div class="status-row">
          <span class="label">Current App</span>
          <span class="value">{gp.activity.appLabel}</span>
        </div>
        {#if gp.activity.overlayState === 'locked'}
          <div class="status-row">
            <span class="label">Overlay</span>
            <span class="pill bad"><span class="dot"></span>PIN Lock Wall</span>
          </div>
        {/if}
        <div class="status-row">
          <span class="label">Session</span>
          <span class="value">{gp.activity.appStartedAt ? fmtMs(Math.max(0, gp.serverNow - gp.activity.appStartedAt)) : '—'}</span>
        </div>
        <div class="status-row">
          <span class="label">Updated</span>
          <span class="value">{fmtAge(gp.activity.updatedAt, gp.serverNow) || '—'}</span>
        </div>
      {/if}
    </div>
  </div>

  <!-- Weekly Digest -->
  <div class="card col-4">
    <div class="card-head">
      <h2><Icon name="activity" size={16} /> This week</h2>
      <span class="spacer"></span>
      <span class="faint small">since {new Date(weekStart).toLocaleDateString()}</span>
    </div>
    <div class="card-body compact">
      <div class="status-row">
        <span class="label">Total Time</span>
        <span class="value">{fmtMs(weekTotalMs)}</span>
      </div>
      <div class="status-row">
        <span class="label">Tamper Events</span>
        <span class="value">{weekTampers}</span>
      </div>
      {#each weekTopApps as [label, ms]}
        <div class="status-row">
          <span class="small">{label}</span>
          <span class="chip">{fmtMs(ms)}</span>
        </div>
      {/each}
    </div>
  </div>

  <!-- Hardening Scorecard -->
  <div class="card col-4">
    <div class="card-head">
      <h2><Icon name="shield" size={16} /> Hardening</h2>
      {#if gp.diagnosticsHardening?.score != null}
        <span class="spacer"></span>
        <span
          class="pill"
          class:on={gp.diagnosticsHardening.score >= 80}
          class:warn={gp.diagnosticsHardening.score >= 50 && gp.diagnosticsHardening.score < 80}
          class:bad={gp.diagnosticsHardening.score < 50}
        >
          {gp.diagnosticsHardening.score} / 100
        </span>
      {/if}
    </div>
    <div class="card-body compact">
      {#if !gp.diagnosticsHardening}
        <p class="muted small">Waiting for hardening report.</p>
      {:else}
        {@const h = gp.diagnosticsHardening}
        {#each [
          ['BitLocker', h.bitlocker],
          ['Secure Boot', h.secureBoot],
          ['UAC', h.uacEnabled],
          ['Standard Account', h.standardAccount],
        ] as const as [label, val]}
          <div class="status-row">
            <span class="label">{label}</span>
            <span class="pill" class:on={val === true} class:warn={val === false}>
              <span class="dot"></span>{val === true ? 'Enabled' : val === false ? 'Off' : '—'}
            </span>
          </div>
        {/each}
        <div class="status-row">
          <span class="label">VPN Adapters</span>
          {#if h.vpnAdapters.length > 0}
            <span class="pill warn">{h.vpnAdapters.join(', ')}</span>
          {:else}
            <span class="pill on">None</span>
          {/if}
        </div>
      {/if}
    </div>
  </div>

  <!-- Browser Now -->
  {#if gp.browser}
    <div class="card col-6">
      <div class="card-head">
        <h2><Icon name="globe" size={16} /> Browser now</h2>
        <span class="count">{gp.browser.tabCount ?? gp.browser.tabs?.length ?? 0}</span>
        <span class="pill" class:on={!brwStale} class:warn={brwStale}>
          <span class="dot"></span>{brwStale ? 'stale' : 'live'}
        </span>
        <span class="spacer"></span>
        {#if (gp.browser.tabs?.length ?? 0) > 0}
          <button class="mini" onclick={viewTabsModal}>View tabs</button>
        {/if}
      </div>
      <div class="card-body compact">
        <div class="status-row">
          <span class="label">Browser</span>
          <span class="value">{gp.browser.label || gp.browser.browser || '—'}</span>
        </div>
        <div class="status-row">
          <span class="label">Active Tab</span>
          <span class="value">{gp.browser.activeTab || '—'}</span>
        </div>
        {#if gp.browser.activeUrl}
          <div class="status-row">
            <span class="label">URL</span>
            <span class="value mono small">{gp.browser.activeUrl}</span>
          </div>
        {/if}
      </div>
    </div>
  {/if}

  <!-- Today by Site -->
  <div class="card" class:col-6={!!gp.browser} class:col-12={!gp.browser}>
    <div class="card-head">
      <h2><Icon name="globe" size={16} /> Today by site</h2>
    </div>
    <div class="card-body compact">
      {#if topSites.length === 0}
        <p class="muted small">No site activity recorded today.</p>
      {:else}
        {#each topSites as t (t.domain)}
          <div class="status-row">
            <span class="mono small">{t.domain}</span>
            <span class="chip">{fmtMs(t.ms)}</span>
          </div>
        {/each}
      {/if}
    </div>
  </div>

  <!-- Screen Snapshot (E2EE + plaintext fallback) -->
  <div class="card col-6">
    <div class="card-head">
      <h2><Icon name="devices" size={16} /> Screen snapshot</h2>
      <span class="spacer"></span>
      <button class="mini primary" onclick={requestSnapshot} disabled={!!gp.busyAction}>Capture Screen</button>
    </div>
    <div class="card-body">
      {#if resolvedImage}
        <img src="data:image/jpeg;base64,{resolvedImage}" alt="Laptop screen snapshot" style="width: 100%; border-radius: 8px; border: 1px solid var(--line);" />
        <div class="row" style="margin-top: 8px;">
          <span class="muted small">
            {gp.diagnosticsSnapshot?.capturedAt ? `Captured ${fmtAge(gp.diagnosticsSnapshot.capturedAt, gp.serverNow)}` : ''}
          </span>
          {#if snapshotNote}<span class="pill info">{snapshotNote}</span>{/if}
          <span class="spacer"></span>
          <button class="mini ghost danger" onclick={handleClearSnapshot}>Clear</button>
        </div>
      {:else if snapshotNote}
        <p class="err-text small" style="margin: 0;">{snapshotNote}</p>
      {:else}
        <p class="muted small" style="margin: 0;">Opt-in snapshot on demand. Click Capture Screen to request one.</p>
      {/if}
    </div>
  </div>

  <!-- DNS Query Log -->
  <div class="card col-6">
    <div class="card-head">
      <h2><Icon name="globe" size={16} /> DNS Query Log</h2>
      <span class="count">{gp.diagnosticsDnsQueries.length}</span>
    </div>
    <div class="card-body compact" style="max-height: 290px; overflow: auto;">
      {#if gp.diagnosticsDnsQueries.length === 0}
        <p class="muted small">No DNS queries logged yet.</p>
      {:else}
        {#each gp.diagnosticsDnsQueries as q (q.id)}
          <div class="status-row">
            <span>
              <span class="mono small">{q.domain}</span>
              {#if q.timestamp}
                <br /><span class="faint small">{new Date(q.timestamp).toLocaleTimeString()}</span>
              {/if}
            </span>
            <span class="pill" class:bad={q.blocked} class:on={!q.blocked}>
              <span class="dot"></span>{q.blocked ? 'Blocked' : 'Allowed'}
            </span>
          </div>
        {/each}
      {/if}
    </div>
  </div>

  <!-- History + SVG Chart -->
  <div class="card col-12">
    <div class="card-head">
      <h2><Icon name="activity" size={16} /> History</h2>
      <span class="spacer"></span>
      {#each ['today', '7d', '30d'] as const as f}
        <button
          class="mini"
          class:primary={histFilter === f}
          class:ghost={histFilter !== f}
          onclick={() => (histFilter = f)}
        >
          {f === 'today' ? 'Today' : f.toUpperCase()}
        </button>
      {/each}
    </div>
    <div class="card-body">
      <div class="muted small" style="margin-bottom: 6px;">Daily screen time ({chartDays}d)</div>
      <svg viewBox="0 0 320 76" style="width: 100%; max-height: 92px; display: block; margin-bottom: 14px;">
        {#each chartBuckets as b, i}
          {@const bw = Math.floor(310 / chartDays)}
          {@const gap = Math.max(1, Math.floor(bw * 0.2))}
          {@const h = Math.max(2, Math.round((b.mins / maxBucketMins) * 54))}
          <rect
            x={5 + i * bw}
            y={58 - h}
            width={Math.max(2, bw - gap)}
            height={h}
            rx="2"
            fill="var(--accent)"
          >
            <title>{b.label}: {b.mins} min</title>
          </rect>
        {/each}
      </svg>

      {#if filteredHist.length === 0}
        <p class="muted small" style="margin: 0;">No activity recorded in this window.</p>
      {:else}
        <div style="max-height: 360px; overflow: auto;">
          {#each filteredHist.slice(0, 100) as h (h.id)}
            <div class="status-row">
              <span style="text-align: left;">
                <b>{h.title || h.appLabel || h.appKey || '(activity)'}</b>
                {#if h.url}
                  <span class="mono faint small"> {h.url}</span>
                {/if}
                <br />
                <span class="faint small">{h.startedAt ? new Date(h.startedAt).toLocaleString() : ''}</span>
              </span>
              <span class="chip">{fmtMs(Math.max(0, (h.endedAt || 0) - h.startedAt))}</span>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </div>
</div>
