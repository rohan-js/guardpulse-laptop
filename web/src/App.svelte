<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { gp } from './lib/store.svelte';
  import AuthView from './components/AuthView.svelte';
  import DevicesView from './components/DevicesView.svelte';
  import DashboardView from './components/DashboardView.svelte';
  import Modal from './components/Modal.svelte';
  import Toast from './components/Toast.svelte';
  import Icon from './components/Icon.svelte';

  onMount(() => {
    gp.start();
  });

  onDestroy(() => {
    gp.destroy();
  });

  async function handleSignOut(): Promise<void> {
    const yes = await gp.askConfirm(
      'Sign out?',
      'You will need to sign in again to control your devices.',
      'Sign out'
    );
    if (!yes) return;
    await gp.signOut();
  }
</script>

<header class="topbar">
  <span class="brand">
    <img src="/icon.svg" alt="" width="28" height="28" style="border-radius: 6px;" />
    GuardPulse
  </span>

  {#if gp.activeDeviceId}
    <span class="muted small" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
      · {gp.activeSummary?.label || gp.activeDeviceId}
      {#if gp.appVersion}
        <span class="mono">(v{gp.appVersion})</span>
      {/if}
    </span>
  {/if}

  <span class="spacer"></span>

  {#if gp.user}
    <span
      class="pill"
      class:on={gp.connected}
      class:bad={!gp.connected}
      title="Firebase Realtime Database WebSocket status"
    >
      <span class="dot"></span>{gp.connected ? 'live' : 'offline'}
    </span>
  {/if}

  {#if gp.activeDeviceId}
    <button class="ghost mini" onclick={() => gp.selectDevice(null)}>
      <Icon name="back" size={14} /> Devices
    </button>
  {/if}

  {#if gp.user}
    <button class="ghost mini" onclick={handleSignOut}>
      <Icon name="logout" size={14} /> Sign out
    </button>
  {/if}
</header>

<main class="main-container">
  {#if !gp.authReady}
    <div style="text-align: center; padding: 80px 20px;">
      <p class="muted">Connecting to GuardPulse…</p>
    </div>
  {:else if !gp.user}
    <AuthView />
  {:else if !gp.activeDeviceId}
    <DevicesView />
  {:else}
    <DashboardView />
  {/if}
</main>

<Modal />
<Toast />
