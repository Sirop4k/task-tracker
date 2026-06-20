<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="p-4 border-b border-gray-200 dark:border-gray-800 bg-tg-secondary_bg sticky top-0 z-10">
      <div class="flex justify-between items-center">
        <h1 class="text-xl font-bold">Task Entropy</h1>
        <button @click="resetView" class="text-sm text-blue-500">Projects</button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 p-4">
      <!-- Project View -->
      <div v-if="currentProjectId === null" class="space-y-4">
        <h2 class="text-sm font-semibold text-tg-hint uppercase tracking-wider">Your Projects</h2>
        <div v-for="project in projects" :key="project.id" 
             @click="selectProject(project.id)"
             class="p-4 bg-tg-secondary_bg rounded-xl shadow-sm active:scale-95 transition-transform cursor-pointer">
          <div class="font-bold text-lg">{{ project.name }}</div>
          <div class="text-sm text-tg-hint">{{ project.description || 'No description' }}</div>
        </div>
      </div>

      <!-- Task View -->
      <div v-else class="space-y-4">
        <div class="flex items-center gap-2">
          <button @click="currentProjectId = null" class="p-1 text-blue-500">←</button>
          <h2 class="text-lg font-bold">{{ currentProjectName }}</h2>
        </div>
        
        <div class="space-y-2">
          <task-item 
            v-for="task in tasks" 
            :key="task.id" 
            :task="task" 
            @update-task="handleUpdateTask"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { projectApi, taskApi } from './api'

const projects = ref([])
const currentProjectId = ref(null)
const currentProjectName = ref('')
const tasks = ref([])

onMounted(async () => {
  try {
    const res = await projectApi.getAll()
    projects.value = res.data
  } catch (e) {
    console.error("Failed to load projects", e)
  }
})

const selectProject = async (id) => {
  currentProjectId.value = id
  try {
    const res = await projectApi.get(id)
    currentProjectName.value = res.data.name
    const tasksRes = await taskApi.getByProject(id)
    tasks.value = tasksRes.data
  } catch (e) {
    console.error("Failed to load project details", e)
  }
}

const resetView = () => {
  currentProjectId.value = null
}

const handleUpdateTask = async (id, updatedData) => {
  try {
    await taskApi.update(id, updatedData)
    // Refresh tasks
    const res = await taskApi.getByProject(currentProjectId.value)
    tasks.value = res.data
  } catch (e) {
    console.error("Update failed", e)
  }
}
</script>
