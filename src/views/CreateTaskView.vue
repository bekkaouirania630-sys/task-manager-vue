<template>
  <div class="container">
    <header class="header">
      <h1>Create New Task</h1>
      <router-link to="/" class="back-link">Back to List</router-link>
    </header>

    <TaskForm @submit="handleAddTask" />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import TaskForm from '../components/TaskForm.vue'

const router = useRouter()

function handleAddTask(task) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || []
  tasks.push(task)
  localStorage.setItem('tasks', JSON.stringify(tasks))
  router.push('/')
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
