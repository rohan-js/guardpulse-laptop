<script lang="ts">
  import { gp } from '../lib/store.svelte';

  let inputVal = $state('');
  let errMsg = $state('');

  $effect(() => {
    if (gp.modal) {
      inputVal = gp.modal.initialValue ?? '';
      errMsg = '';
    }
  });

  function confirm(): void {
    const m = gp.modal;
    if (!m) return;
    if (m.input) {
      if (m.validate) {
        const err = m.validate(inputVal);
        if (err) {
          errMsg = err;
          return;
        }
      }
      m.resolve(inputVal);
    } else {
      m.resolve(true);
    }
  }

  function cancel(): void {
    gp.modal?.resolve(null);
  }

  function onKeydown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && gp.modal) cancel();
  }
</script>

<svelte:window onkeydown={onKeydown} />

{#if gp.modal}
  <div class="backdrop" role="dialog" aria-modal="true" aria-labelledby="gp-modal-title">
    <div class="box">
      <h3 id="gp-modal-title">{gp.modal.title}</h3>
      {#if gp.modal.body}
        <p class="muted small" style="margin: 0 0 14px; white-space: pre-wrap;">{gp.modal.body}</p>
      {/if}
      {#if gp.modal.input}
        <div class="field">
          {#if gp.modal.inputLabel}
            <label for="gp-modal-input">{gp.modal.inputLabel}</label>
          {/if}
          <input
            id="gp-modal-input"
            bind:value={inputVal}
            onkeydown={(e) => e.key === 'Enter' && confirm()}
          />
        </div>
      {/if}
      {#if errMsg}
        <p class="err-text small" style="margin: -6px 0 12px;" role="alert">{errMsg}</p>
      {/if}
      <div class="row" style="justify-content: flex-end;">
        {#if !gp.modal.hideCancel}
          <button class="ghost" onclick={cancel}>{gp.modal.cancelLabel || 'Cancel'}</button>
        {/if}
        <button class={gp.modal.danger ? 'danger' : 'primary'} onclick={confirm}>
          {gp.modal.okLabel || 'OK'}
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(9, 20, 38, 0.45);
    backdrop-filter: blur(5px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 60;
    padding: 20px;
  }
  .box {
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 14px;
    box-shadow: var(--shadow-lg);
    padding: 22px;
    width: 100%;
    max-width: 400px;
  }
  h3 {
    margin: 0 0 8px;
    font-size: 18px;
    font-weight: 700;
    color: var(--primary);
  }
</style>
