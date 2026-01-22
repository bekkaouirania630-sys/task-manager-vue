import { ref, computed, watch } from 'vue'
import { storageService } from '../services/storage.service'

// State shared across the app
console.log('[useTasks] Initializing tasks from storage...')
const tasks = ref(storageService.getTasks())
console.log('[useTasks] Initial tasks count:', tasks.value.length)

// Sync to storage on every change
watch(tasks, (newTasks) => {
  console.log('[useTasks] Tasks updated, saving to storage...', newTasks.length)
  storageService.saveTasks(newTasks)
}, { deep: true })

export function useTasks() {
  
  // Actions
  function addTask(task) {
    console.log('[useTasks] Adding task:', task.title)
    tasks.value.push({
      ...task,
      id: Date.now(),
      is_completed: false
    })
  }

  function updateTask(updatedTask) {
    console.log('[useTasks] Updating task:', updatedTask.id)
    const index = tasks.value.findIndex(t => t.id == updatedTask.id)
    if (index !== -1) {
      tasks.value[index] = { ...updatedTask }
    }
  }

  function deleteTask(id) {
    console.log('[useTasks] Deleting task:', id)
    if (confirm('Are you sure you want to delete this task?')) {
      tasks.value = tasks.value.filter(t => t.id !== id)
    }
  }

  function toggleTask(id) {
    console.log('[useTasks] Toggling task:', id)
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.is_completed = !task.is_completed
    }
  }

  function getTaskById(id) {
    return tasks.value.find(t => t.id == id)
  }

  // Computed Properties for Stats
  const totalCount = computed(() => tasks.value.length)
  const completedCount = computed(() => tasks.value.filter(t => t.is_completed).length)
  const pendingCount = computed(() => tasks.value.filter(t => !t.is_completed).length)
  const completionRate = computed(() => {
    if (totalCount.value === 0) return 0
    return Math.round((completedCount.value / totalCount.value) * 100)
  })

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    getTaskById,
    totalCount,
    completedCount,
    pendingCount,
    completionRate
  }
}
