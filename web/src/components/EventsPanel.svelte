<script lang="ts">
  import { gp } from '../lib/store.svelte';
  import { fmtAge, fmtMs } from '../lib/protocol';
  import { respondUnlock, sendMessage, type UnlockAction } from '../lib/writer';
  import Icon from './Icon.svelte';

  let msgText = $state('');

  async function handleUnlock(requestId: string, action: UnlockAction): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('unlock', async () => {
      await respondUnlock(id, uid, requestId, action);
      gp.toast('Unlock response sent.', 'ok');
    });
  }

  async function handleSendMessage(): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    const clean = msgText.trim();
    if (!clean) return;
    await gp.runBusy('sendMessage', async () => {
      await sendMessage(id, uid, clean);
      gp.rememberMessage(id, clean);
      msgText = '';
      gp.toast('Message sent to laptop.', 'ok');
    });
  }
</script>

<div class="overview-grid">
  <!-- Pending Unlock Requests -->
  <div class="card col-6">
    <div class="card-head">
      <h2><Icon name="apps" size={16} /> Pending unlock requests</h2>
      <span class="count">{gp.pendingUnlocks.length}</span>
    </div>
    <div class="card-body">
      {#if gp.pendingUnlocks.length === 0}
        <p class="muted small" style="margin: 0;">No pending unlock requests.</p>
      {:else}
        {#each gp.pendingUnlocks as r (r.requestId)}
          {@const critical = !!(r.expiresAt && r.expiresAt - gp.serverNow < 120_000)}
          <div class="reqrow" class:critical>
            <div class="row" style="align-items: flex-start;">
              <span class="app-tile">{(r.label || '?').charAt(0).toUpperCase()}</span>
              <div>
                <b>{r.label || r.packageName}</b>
                <div class="muted small">
                  {r.reason || ''} · requested {fmtAge(r.createdAt, gp.serverNow)}
                  {#if r.expiresAt}
                    · expires in {fmtMs(Math.max(0, r.expiresAt - gp.serverNow))}
                  {/if}
                </div>
                {#if r.note}
                  <div class="small" style="font-style: italic; margin-top: 4px;">Note: {r.note}</div>
                {/if}
              </div>
            </div>
            <div class="row" style="margin-top: 10px;">
              <button class="mini" onclick={() => handleUnlock(r.requestId, 'approveOneVisit')}>One visit</button>
              <button class="mini" onclick={() => handleUnlock(r.requestId, 'approve15')}>15 min</button>
              <button class="mini" onclick={() => handleUnlock(r.requestId, 'approve30')}>30 min</button>
              <button class="mini ghost danger" onclick={() => handleUnlock(r.requestId, 'deny')}>Deny</button>
            </div>
          </div>
        {/each}
      {/if}
    </div>
  </div>

  <!-- Message to Laptop -->
  <div class="card col-6">
    <div class="card-head">
      <h2><Icon name="devices" size={16} /> Message to laptop</h2>
    </div>
    <div class="card-body">
      <div class="row">
        <input
          maxlength="500"
          placeholder="Shown as a toast on the laptop screen…"
          bind:value={msgText}
          style="flex: 1;"
          onkeydown={(e) => e.key === 'Enter' && handleSendMessage()}
        />
        <button class="primary" onclick={handleSendMessage} disabled={!!gp.busyAction || !msgText.trim()}>
          Send
        </button>
      </div>
      {#if gp.liveMessages.length > 0}
        <div class="faint small" style="margin: 12px 0 4px;">Recent messages</div>
        {#each gp.liveMessages.slice(0, 10) as m (m.messageId)}
          <div class="status-row" style="padding: 5px 0;">
            <span class="small">{m.text}</span>
            {#if m.createdAt}
              <span class="faint small">{new Date(m.createdAt).toLocaleTimeString()}</span>
            {/if}
          </div>
        {/each}
      {:else if gp.recentMessages.length > 0}
        <div class="faint small" style="margin: 12px 0 4px;">Recent messages</div>
        {#each gp.recentMessages as m}
          <div class="status-row" style="padding: 5px 0;">
            <span class="small">{m}</span>
          </div>
        {/each}
      {/if}
    </div>
  </div>

  <!-- Tamper Events -->
  <div class="card col-12">
    <div class="card-head">
      <h2><Icon name="warning" size={16} /> Protection &amp; tamper events</h2>
      <span class="count">{gp.tamperEvents.length}</span>
    </div>
    <div class="card-body">
      {#if gp.tamperEvents.length === 0}
        <p class="muted small" style="margin: 0;">No tamper or protection events reported.</p>
      {:else}
        {#each gp.tamperEvents as e (e.id)}
          {@const critical = /disabled|risky|killed|tamper/i.test(e.type)}
          <div class="reqrow" class:critical>
            <div class="row" style="margin-bottom: 4px;">
              <span class="pill" class:bad={critical} class:warn={!critical}>{e.type}</span>
              <span class="faint small">{e.createdAt ? new Date(e.createdAt).toLocaleString() : ''}</span>
            </div>
            <div class="small">{e.message || ''}</div>
          </div>
        {/each}
      {/if}
    </div>
  </div>
</div>
