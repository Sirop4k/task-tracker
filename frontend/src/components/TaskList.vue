<template>
  <div class="space-y-2">
    <task-item 
      v-for="task in tasks" 
      :key="task.id" 
      :task="task" 
      @update-task="$emit('update-task', $event)"
    />
  </div>
</template>
<script setup>
import TaskItem from './TaskItem.vue'
defineProps(['tasks'])
defineEmits(['update-task'])
</script>
