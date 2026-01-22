<template>
  <div class="container">
    <header class="header">
      <h1>Task Manager</h1>
      <router-link to="/create" class="add-link">Add New Task</router-link>
    </header>

    <TaskList
      :tasks="tasks"
      @delete-task="deleteTask"
      @toggle-task="toggleTask"
      @edit-task="editTask"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import TaskList from '../components/TaskList.vue'

const router = useRouter()
const tasks = ref([])

onMounted(() => {
  tasks.value = JSON.parse(localStorage.getItem('tasks')) || []
})

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}

function deleteTask(id) {
  if (confirm('Are you sure you want to delete this task?')) {
    tasks.value = tasks.value.filter(t => t.id !== id)
    saveTasks()
  }
}

function toggleTask(id) {
  const task = tasks.value.find(t => t.id === id)
  if (task) {
    task.is_completed = !task.is_completed
    saveTasks()
  }
}

function editTask(task) {
  router.push({ name: 'edit-task', params: { id: task.id } })
}
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

h1 {
  margin: 0;
  font-size: 2rem;
  background: linear-gradient(to right, #6366f1, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.add-link {
  padding: 0.6rem 1.2rem;
  background: #6366f1;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: opacity 0.2s;
}

.add-link:hover {
  opacity: 0.9;
}
</style>
