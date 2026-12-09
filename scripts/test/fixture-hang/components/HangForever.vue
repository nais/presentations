<script setup>
  // Test fixture: blocks the page's main thread so the layout check must time out.
  import { onMounted } from 'vue'

  onMounted(() => {
    const end = Date.now() + 60000
    while (Date.now() < end) {}
  })
</script>

<template>
  <p>hang</p>
</template>
