<script lang="ts">
  import { gp } from '../lib/store.svelte';
  import { sendCommand } from '../lib/writer';
  import Icon from './Icon.svelte';

  async function triggerUpdate(): Promise<void> {
    const id = gp.activeDeviceId;
    const uid = gp.user?.uid;
    if (!id || !uid) return;
    await gp.runBusy('checkUpdate', async () => {
      await sendCommand(id, uid, 'checkUpdate');
      gp.toast('Update check sent to laptop.', 'ok');
    });
  }
</script>

{#if gp.lastError}
  <div class="banner delayed" role="alert">
    <Icon name="warning" size={18} />
    <span><b>Last Error:</b> {gp.lastError}</span>
    <span class="spacer"></span>
    <button class="mini ghost" onclick={() => (gp.lastError = null)}>Dismiss</button>
  </div>
{/if}

{#if gp.pendingStatus === 'delayed'}
  <div class="banner delayed">
    <Icon name="warning" size={18} />
    <span>
      Device connection delayed — your change was written to Firebase but the laptop has not confirmed it yet. It will apply when the laptop reconnects.
    </span>
  </div>
{:else if gp.pendingStatus === 'waiting'}
  <div class="banner">
    <span class="spin"><Icon name="sync" size={17} /></span>
    <span>Waiting for the laptop to apply and confirm your change…</span>
  </div>
{/if}

{#if gp.updateAvailable && gp.latestLaptopVersion}
  <div class="banner update">
    <Icon name="download" size={18} />
    <span>
      <b>Update Available:</b> Laptop is on <span class="mono">v{gp.appVersion}</span>, latest release is
      <span class="mono">v{gp.latestLaptopVersion}</span>.
    </span>
    <span class="spacer"></span>
    <button
      class="mini"
      style="background: #fff; color: #0058be; border-color: #fff; font-weight: 700;"
      onclick={triggerUpdate}
      disabled={!!gp.busyAction}
    >
      Update Now
    </button>
  </div>
{/if}
