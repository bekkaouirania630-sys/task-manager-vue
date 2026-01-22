<template>
  <div class="task-list-container">
    <div class="filters">
      <button 
        v-for="f in ['all', 'pending', 'completed']" 
        :key="f"
        @click="filter = f"
        :class="{ active: filter === f }"
        class="filter-btn"
      >
        {{ f.charAt(0).toUpperCase() + f.slice(1) }}
      </button>
    </div>

    <div v-if="filteredTasks.length" class="task-list">
      <TaskItem 
        v-for="task in filteredTasks" 
        :key="task.id" 
        :task="task"
        @toggle="$emit('toggle-task', $event)"
        @edit="$emit('edit-task', $event)"
        @delete="$emit('delete-task', $event)"
      />
    </div>
    <div v-else class="empty-state">
      No tasks found.
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TaskItem from './TaskItem.vue'

const props = defineProps({
  tasks: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['toggle-task', 'edit-task', 'delete-task'])

const filter = ref('all')

const filteredTasks = computed(() => {
  if (filter.value === 'completed') return props.tasks.filter(t => t.is_completed)
  if (filter.value === 'pending') return props.tasks.filter(t => !t.is_completed)
  return props.tasks
})
</script>

<style scoped>
.filters {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.filter-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  background: white;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s;
}

.filter-btn.active {
  background: #6366f1;
  color: white;
  border-color: #6366f1;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #9ca3af;
  background: #f9fafb;
  border-radius: 12px;
  border: 2px dashed #e5e7eb;
}
</style>
