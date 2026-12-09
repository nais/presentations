<script setup>
  // Simple code editor frame, the sibling of BrowserWindow: title bar, breadcrumb and tabs.
  // tabs: [{ name, chip?, chipColor? }]; active: index of the tab shown as selected.
  defineProps({
    title: { type: String, default: '' },
    path: { type: String, default: '' },
    tabs: { type: Array, default: () => [] },
    active: { type: Number, default: 0 },
  })
</script>

<template>
  <div class="editor-window">
    <div class="ew-chrome">
      <i /><i /><i />
      <span class="ew-title">{{ title }}</span>
    </div>
    <div v-if="tabs.length" class="ew-tabs">
      <span v-for="(t, n) in tabs" :key="n" class="ew-tab" :class="{ on: n === active }">
        <span class="i-carbon-document" />
        {{ t.name }}
        <span v-if="t.chip" class="chip" :class="t.chipColor || 'green'">{{ t.chip }}</span>
      </span>
    </div>
    <div v-if="path" class="ew-path">{{ path }}</div>
    <div class="ew-body">
      <slot />
    </div>
  </div>
</template>

<style>
  .editor-window {
    display: flex;
    flex-direction: column;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid #334155;
    background: #fff;
    color: #0f172a;
    box-shadow: 0 16px 40px rgb(0 0 0 / 0.25);
  }

  .ew-chrome {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0.25rem 0.7rem;
    background: #e2e8f0;
  }

  .ew-chrome i {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #f87171;
  }

  .ew-chrome i:nth-child(2) {
    background: #fbbf24;
  }

  .ew-chrome i:nth-child(3) {
    background: #34d399;
  }

  .ew-title {
    flex: 1;
    text-align: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.62rem;
    color: #475569;
  }

  .ew-tabs {
    display: flex;
    background: #f1f5f9;
    border-bottom: 1px solid #e2e8f0;
  }

  .ew-tab {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.3rem 0.8rem;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.66rem;
    color: #64748b;
    border-right: 1px solid #e2e8f0;
  }

  .ew-tab.on {
    background: #fff;
    color: #0f172a;
    box-shadow: inset 0 2px 0 #2563eb;
  }

  .ew-tab .chip {
    font-size: 0.55rem;
    padding: 0 0.4rem;
  }

  .ew-path {
    padding: 0.2rem 0.9rem;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.6rem;
    color: #94a3b8;
  }

  .ew-body {
    flex: 1;
    min-height: 0;
    position: relative;
  }

  .ew-body .slidev-code-wrapper,
  .ew-body pre {
    background: transparent !important;
    border-radius: 0 !important;
    margin: 0 !important;
  }
</style>
