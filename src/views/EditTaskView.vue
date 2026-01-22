<template>
  <div class="page-container narrow">
    <header class="view-header">
      <div>
        <h1 class="view-title">Edit Task</h1>
        <p class="view-subtitle">Modify your task details</p>
      </div>
      <router-link to="/" class="back-link glass">
        Cancel
      </router-link>
    </header>

    <div class="form-wrapper glass">
      <div class="form-glow"></div>
      <TaskForm 
        v-if="task" 
        :initial-task="task" 
        :is-editing="true" 
        @submit="handleUpdateTask" 
      />
      <div v-else class="loading-state">
        <div class="spinner"></div>
        <p>Locating task in orbit...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTasks } from '../composables/useTasks'
import TaskForm from '../components/TaskForm.vue'

const route = useRoute()
const router = useRouter()
const { getTaskById, updateTask } = useTasks()
const task = ref(null)

onMounted(() => {
  const foundTask = getTaskById(route.params.id)
  if (foundTask) {
    task.value = { ...foundTask }
  } else {
    router.push('/')
  }
})

function handleUpdateTask(updatedTask) {
  updateTask(updatedTask)
  router.push('/')
}
</script>

<style scoped>
.narrow { max-width: 850px; }

.back-link {
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  transition: all 0.3s;
  border: 1px solid var(--border-color);
}

.back-link:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  border-color: rgba(255, 255, 255, 0.2);
}

.form-wrapper {
  padding: 3.5rem;
  border-radius: var(--radius-lg);
  position: relative;
  overflow: hidden;
}

.form-glow {
  position: absolute;
  top: -50%;
  right: -50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.07) 0%, transparent 70%);
  pointer-events: none;
}

.loading-state {
  padding: 4rem;
  text-align: center;
  color: var(--text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(139, 92, 246, 0.1);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
