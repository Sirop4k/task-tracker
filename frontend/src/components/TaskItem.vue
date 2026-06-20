<template>
  <div class="flex items-center justify-between p-3 bg-tg-secondary_bg rounded-lg">
    <div class="flex flex-col">
      <span :class="['text-sm font-medium', task.status === 'completed' ? 'line-through text-tg-hint' : '']">
        {{ task.title }}
      </span>
      <span v-if="task.description" class="text-xs text-tg-hint">{{ task.description }}</span>
    </div>
    
    <div class="flex gap-2">
      <button 
        v-if="task.status !== 'completed'"
        @click="setStatus('completed')"
        class="p-2 bg-green-500/20 text-green-500 rounded-full"
      >
        ✓
      </button>
      <button 
        v-if="task.status === 'completed'"
        @click="setStatus('in_progress')"
        class="p-2 bg-blue-500/20 text-blue-500 rounded-full"
      >
        ⋯
      </button>
      <button 
        v-if="task.status === 'in_progress'"
        @click="setStatus('pending')"
        class="p-2 bg-gray-500/20 text-gray-500 rounded-full"
      >
        ⟳
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps(['task'])
const emit = defineEmits(['update-task'])

const setStatus = (newStatus) => {
  emit('update-task', props.task.id, { status: newStatus })
}
</script>
