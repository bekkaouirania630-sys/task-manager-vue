<template>
  <div class="view-container page-container">
    <header class="view-header">
      <div>
        <h1 class="view-title">Dashboard</h1>
        <p class="view-subtitle">{{ totalCount }} Ongoing Projects</p>
      </div>
    </header>

    <div class="stats-overview">
      <div class="mini-stat glass-white">
        <span class="label">Pending</span>
        <span class="value">{{ pendingCount }}</span>
      </div>
      <div class="mini-stat glass-white">
        <span class="label">Completed</span>
        <span class="value accent">{{ completedCount }}</span>
      </div>
    </div>

    <!-- Debug helper if tasks are truly empty -->
    <div v-if="tasks.length === 0" class="debug-empty">
      <div class="empty-icon">📊</div>
      <h3>No Tasks Found</h3>
      <p>Your task list is currently empty. Click "New Task" in the sidebar to add one.</p>
    </div>

    <TaskList
      v-else
      :tasks="tasks"
      @delete-task="deleteTask"
      @toggle-task="toggleTask"
      @edit-task="editTask"
    />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useTasks } from '../composables/useTasks'
import TaskList from '../components/TaskList.vue'

const router = useRouter()
const { tasks, totalCount, pendingCount, completedCount, deleteTask, toggleTask } = useTasks()

function editTask(task) {
  router.push({ name: 'edit-task', params: { id: task.id } })
}
</script>

<style scoped>
.stats-overview {
  display: flex;
  gap: 2rem;
  margin-bottom: 4rem;
}

.mini-stat {
  flex: 1;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
}

.label {
  font-size: 0.9rem;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--text-title);
  letter-spacing: 0.1em;
  margin-bottom: 0.5rem;
}

.value {
  font-size: 3rem;
  font-weight: 950;
  color: var(--text-title);
  line-height: 1;
}

.value.accent { color: var(--accent); }

.debug-empty {
  text-align: center;
  padding: 6rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: var(--radius-lg);
  border: 2px dashed rgba(255, 255, 255, 0.2);
}

.empty-icon { font-size: 4rem; margin-bottom: 1.5rem; }
.debug-empty h3 { font-size: 2rem; font-weight: 900; margin-bottom: 1rem; }
.debug-empty p { font-size: 1.1rem; color: #94a3b8; }
</style>
