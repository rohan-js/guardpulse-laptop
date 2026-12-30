<script lang="ts">
  import type { BrowserProtectionEntry } from '../lib/protocol';

  let {
    entries,
    compact = false,
  }: {
    entries: BrowserProtectionEntry[];
    compact?: boolean;
  } = $props();

  function toneClass(level: BrowserProtectionEntry['level']): string {
    if (level === 'protected') return 'on';
    if (level === 'basic') return 'warn';
    return 'bad';
  }
</script>

{#if entries.length === 0}
  <p class="muted small" style="margin: 0;">No per-browser status reported yet.</p>
{:else if compact}
  <div class="bp-strip" role="list" aria-label="Per-browser protection status">
    {#each entries as b (b.id)}
      <span
        role="listitem"
        class="pill {toneClass(b.level)}"
        title="{b.label}: {b.badge}{b.rawStatus ? ` (${b.rawStatus})` : ''}"
      >
        <span class="dot"></span>{b.label}: {b.badge}
      </span>
    {/each}
  </div>
{:else}
  <div class="bp-list" role="list" aria-label="Per-browser protection status">
    {#each entries as b (b.id)}
      <div class="status-row" role="listitem">
        <span class="label">{b.label}</span>
        <span class="pill {toneClass(b.level)}">
          <span class="dot"></span>{b.badge}
        </span>
      </div>
    {/each}
  </div>
{/if}

<style>
  .bp-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .bp-list {
    display: flex;
    flex-direction: column;
  }
</style>
