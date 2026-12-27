<script lang="ts">
  import { onDestroy } from 'svelte';
  import { ref, onValue, type Unsubscribe } from 'firebase/database';
  import { db } from '../lib/firebase';
  import { gp } from '../lib/store.svelte';
  import { parsePairPayload, type DeviceSummary } from '../lib/protocol';
  import { createPairRequest, removeDevice } from '../lib/writer';
  import Icon from './Icon.svelte';

  let pairPayload = $state('');
  let pairDeviceId = $state('');
  let pairSecret = $state('');
  let pairCode = $state('');
  let pairStatus = $state('');
  let pairUnsub: Unsubscribe | null = null;

  onDestroy(() => {
    if (pairUnsub) pairUnsub();
  });

  function applyPayload(): void {
    const parsed = parsePairPayload(pairPayload);
    if (parsed) {
      pairDeviceId = parsed.deviceId;
      pairSecret = parsed.secret;
    }
  }

  async function handlePair(): Promise<void> {
    const uid = gp.user?.uid;
    if (!uid) return;
    const parsed = parsePairPayload(pairPayload);
    const deviceId = (parsed?.deviceId || pairDeviceId).trim();
    const secret = (parsed?.secret || pairSecret).trim();
    const code = pairCode.trim();

    if (!deviceId || !secret) {
      gp.toast('Device ID and secret are required.', 'err');
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      gp.toast('Enter the 6-digit pairing code shown on the laptop.', 'err');
      return;
    }

    await gp.runBusy('pairLaptop', async () => {
      if (pairUnsub) {
        pairUnsub();
        pairUnsub = null;
      }
      pairStatus = 'Sending pairing request…';
      const requestId = await createPairRequest(uid, deviceId, secret, code, gp.serverNow);
      pairStatus = 'Status: pending — waiting for laptop…';
      gp.toast('Pairing request sent.');

      // Real-time listener on root pairRequests/{deviceId}/{requestId}
      pairUnsub = onValue(ref(db, `pairRequests/${deviceId}/${requestId}`), (snap) => {
        if (!snap.exists()) return;
        const data = snap.val() as { status?: string; error?: string };
        const st = String(data.status || 'pending').toLowerCase();
        if (st === 'accepted') {
          pairStatus = 'Status: accepted — laptop paired!';
          gp.toast('Laptop paired!', 'ok');
          pairPayload = '';
          pairDeviceId = '';
          pairSecret = '';
          pairCode = '';
          pairUnsub?.();
          pairUnsub = null;
        } else if (st === 'rejected' || st === 'expired' || st === 'failed') {
          pairStatus = `Status: ${st}${data.error ? ` (${data.error})` : ''}`;
          gp.toast(`Pairing ${st}`, 'err');
          pairUnsub?.();
          pairUnsub = null;
        } else {
          pairStatus = 'Status: pending — waiting for laptop…';
        }
      });
    });
  }

  async function handleRemove(d: DeviceSummary): Promise<void> {
    const uid = gp.user?.uid;
    if (!uid) return;
    const yes = await gp.askConfirm(
      `Remove ${d.label || d.deviceId}?`,
      'The laptop will be instructed to unpair the next time it checks in.',
      'Remove',
      true
    );
    if (!yes) return;
    await gp.runBusy('removeDevice', async () => {
      await removeDevice(d.deviceId, uid);
      gp.markUnpairPending(d.deviceId, d.label || d.deviceId);
      gp.toast('Removal requested — completes when the laptop confirms.');
    });
  }
</script>

<div class="devices-page">
  <div class="page-head">
    <h1>Your devices</h1>
    {#if gp.devices.length > 0}
      <span class="muted small">· {gp.devices.length} paired</span>
    {/if}
  </div>

  <div class="card" style="margin-bottom: 20px;">
    <div class="card-head">
      <h2><Icon name="plus" size={16} /> Pair a new laptop</h2>
    </div>
    <div class="card-body">
      <p class="muted small" style="margin: 0 0 12px;">
        Open setup on the laptop and paste its pairing payload (<span class="mono">guardpulse://pair?deviceId=…&amp;secret=…</span>), or enter the fields manually with the 6-digit code.
      </p>
      <div class="row" style="margin-bottom: 8px;">
        <input
          placeholder="guardpulse://pair?deviceId=…&secret=…"
          bind:value={pairPayload}
          oninput={applyPayload}
          style="flex: 1; min-width: 260px;"
          aria-label="Pairing payload"
        />
      </div>
      <div class="row">
        <input
          placeholder="Device ID"
          bind:value={pairDeviceId}
          style="flex: 1; min-width: 200px;"
          aria-label="Device ID"
        />
        <input
          placeholder="Secret"
          bind:value={pairSecret}
          style="flex: 1; min-width: 160px;"
          aria-label="Pairing secret"
        />
        <input
          placeholder="123456"
          maxlength="6"
          inputmode="numeric"
          bind:value={pairCode}
          style="width: 112px; letter-spacing: 0.14em;"
          class="mono"
          aria-label="6-digit pairing code"
        />
        <button class="primary" onclick={handlePair} disabled={!!gp.busyAction}>Connect</button>
      </div>
      {#if pairStatus}
        <p class="small muted" style="margin: 10px 0 0;">{pairStatus}</p>
      {/if}
    </div>
  </div>

  {#if gp.devicesLoading}
    <div class="card" style="padding: 40px; text-align: center;">
      <p class="muted">Loading devices…</p>
    </div>
  {:else if gp.devices.length === 0}
    <div class="empty-dash">
      <b>No devices paired yet.</b>
      <p class="muted small" style="margin: 6px 0 0;">
        Pair a Windows laptop above or from the Android parent app to see it here in real time.
      </p>
    </div>
  {:else}
    <div class="dev-grid">
      {#each gp.devices as d (d.deviceId)}
        {@const healthLabel =
          d.protectionHealthy === undefined ? '—' : d.protectionHealthy ? 'Healthy' : 'Needs setup'}
        <div
          class="dev-card"
          role="button"
          tabindex="0"
          onclick={() => gp.selectDevice(d.deviceId)}
          onkeydown={(e) => e.key === 'Enter' && gp.selectDevice(d.deviceId)}
        >
          <div class="strip" class:on={d.online}></div>
          <div class="row" style="justify-content: flex-end;">
            <span class="pill" class:on={d.online}>
              <span class="dot"></span>{d.online ? 'online' : 'offline'}
            </span>
          </div>

          {#if d.waitingForLaptop}
            <div class="mini-banner warn">Waiting for laptop — removal completes when it confirms.</div>
          {:else if d.stoppedBy === 'parentPin'}
            <div class="mini-banner info">Removed with parent PIN — protection ended cleanly.</div>
          {:else if d.lastSeen && gp.serverNow - d.lastSeen > 24 * 3_600_000}
            <div class="mini-banner warn">Not reporting for over 24 hours.</div>
          {:else if !d.online && d.lastSeen}
            <div class="mini-banner bad">POSSIBLE REMOVAL — protection appears stopped on this device.</div>
          {/if}

          <div class="dev-name">{d.label || d.deviceId}</div>
          <div class="dev-id mono">{d.deviceId}</div>

          <div class="tiles">
            <div class="tile">
              <span>Mode</span>
              <b>{d.enforcementMode || '—'}</b>
            </div>
            <div class="tile">
              <span>Health</span>
              <b>{healthLabel}</b>
            </div>
            <div class="tile">
              <span>Platform</span>
              <b>{d.platform || '—'}</b>
            </div>
          </div>

          <div class="row">
            <span class="faint small">
              {d.lastSeen ? `Last seen ${new Date(d.lastSeen).toLocaleString()}` : 'Never seen'}
            </span>
            <span class="spacer"></span>
            <button
              class="ghost danger mini"
              onclick={(e) => {
                e.stopPropagation();
                void handleRemove(d);
              }}
            >
              Remove
            </button>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .page-head {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin: 4px 0 18px;
  }
  .page-head h1 {
    margin: 0;
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--primary);
  }
  .dev-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 18px;
  }
  .dev-card {
    position: relative;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 18px;
    cursor: pointer;
    overflow: hidden;
    box-shadow: var(--shadow-sm);
    transition: transform 0.14s, box-shadow 0.14s, border-color 0.14s;
  }
  .dev-card:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
    border-color: var(--accent);
  }
  .strip {
    position: absolute;
    inset: 0 0 auto 0;
    height: 4px;
    background: var(--high);
  }
  .strip.on {
    background: var(--accent);
  }
  .dev-name {
    margin-top: 8px;
    font-size: 17px;
    font-weight: 700;
    color: var(--primary);
  }
  .dev-id {
    font-size: 12px;
    color: var(--faint);
    margin-top: 2px;
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin: 14px 0 12px;
  }
  .tile {
    background: var(--surface-alt);
    border: 1px solid var(--highest);
    border-radius: 8px;
    padding: 8px 10px;
  }
  .tile span {
    display: block;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--faint);
    margin-bottom: 2px;
  }
  .tile b {
    font-size: 12px;
    color: var(--primary);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: block;
  }
  .mini-banner {
    margin-top: 10px;
    padding: 7px 10px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
  }
  .mini-banner.warn {
    background: var(--warn-bg);
    color: var(--warn-text);
    border: 1px solid var(--warn-border);
  }
  .mini-banner.bad {
    background: var(--danger-bg);
    color: var(--danger-text);
    border: 1px solid var(--danger-border);
  }
  .mini-banner.info {
    background: var(--accent-soft);
    color: var(--accent);
    border: 1px solid rgba(0, 88, 190, 0.25);
  }
  .empty-dash {
    border: 2px dashed var(--line);
    border-radius: var(--radius);
    background: var(--surface);
    padding: 44px 20px;
    text-align: center;
  }
</style>
