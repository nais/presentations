<script setup>
  // Test fixture: blocks the page's main thread for good, so the layout check must time out.
  import { onMounted } from 'vue'

  onMounted(() => {
    for (;;);
  })
</script>

<template>
  <p>hang</p>
</template>
