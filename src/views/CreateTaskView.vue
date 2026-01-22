<template>
  <div class="page-container narrow">
    <header class="view-header">
      <div>
        <h1 class="view-title">Create Task</h1>
        <p class="view-subtitle">Add a new item to your orbit</p>
      </div>
      <router-link to="/" class="back-link glass">
        Cancel
      </router-link>
    </header>

    <div class="form-wrapper glass">
      <div class="form-glow"></div>
      <TaskForm @submit="handleAddTask" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useTasks } from '../composables/useTasks'
import TaskForm from '../components/TaskForm.vue'

const router = useRouter()
const { addTask } = useTasks()

function handleAddTask(task) {
  addTask(task)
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
</style>
