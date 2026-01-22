<template>
  <div class="container">
    <header class="header">
      <h1>Edit Task</h1>
      <router-link to="/" class="back-link">Back to List</router-link>
    </header>

    <TaskForm 
      v-if="task" 
      :initial-task="task" 
      :is-editing="true" 
      @submit="handleUpdateTask" 
    />
    <div v-else>Loading task...</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TaskForm from '../components/TaskForm.vue'

const route = useRoute()
const router = useRouter()
const task = ref(null)

onMounted(() => {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || []
  const foundTask = tasks.find(t => t.id == route.params.id)
  if (foundTask) {
    task.value = { ...foundTask }
  } else {
    router.push('/')
  }
})

function handleUpdateTask(updatedTask) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || []
  const index = tasks.findIndex(t => t.id == updatedTask.id)
  if (index !== -1) {
    tasks[index] = updatedTask
    localStorage.setItem('tasks', JSON.stringify(tasks))
    router.push('/')
  }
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
}

.back-link {
  color: #6366f1;
  text-decoration: none;
  font-weight: 500;
}

.back-link:hover {
  text-decoration: underline;
}
</style>
