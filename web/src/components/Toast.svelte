<script lang="ts">
  import { gp } from '../lib/store.svelte';
</script>

{#if gp.toasts.length > 0}
  <div class="toast-stack" aria-live="polite">
    {#each gp.toasts as t (t.id)}
      <div class="toast" class:ok={t.tone === 'ok'} class:err={t.tone === 'err'}>
        {t.message}
      </div>
    {/each}
  </div>
{/if}

<style>
  .toast-stack {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    gap: 8px;
    z-index: 80;
    pointer-events: none;
    max-width: min(92vw, 480px);
  }
  .toast {
    background: var(--primary);
    color: #fff;
    padding: 10px 16px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 500;
    box-shadow: var(--shadow-lg);
    text-align: center;
  }
  .toast.ok {
    background: #065f46;
  }
  .toast.err {
    background: #991b1b;
  }
</style>
