<template>
  <div class="p-4 bg-tg-secondary_bg rounded-xl shadow-sm active:scale-95 transition-transform cursor-pointer">
    <div class="font-bold text-lg">{{ name }}</div>
    <div class="text-sm text-tg-hint">{{ description || 'No description' }}</div>
  </div>
</template>
<script setup>
defineProps(['name', 'description'])
</script>
