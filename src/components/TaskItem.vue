<template>
  <div class="task-item" :class="{ 'is-completed': task.is_completed }">
    <div class="task-content">
      <input 
        type="checkbox" 
        :checked="task.is_completed" 
        @change="$emit('toggle', task.id)"
        class="task-checkbox"
      />
      <div class="task-text">
        <h3 class="task-title">{{ task.title }}</h3>
        <p v-if="task.description" class="task-description">{{ task.description }}</p>
      </div>
    </div>
    <div class="task-actions">
      <button @click="$emit('edit', task)" class="action-btn edit-btn">Edit</button>
      <button @click="$emit('delete', task.id)" class="action-btn delete-btn">Delete</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  task: {
    type: Object,
    required: true
  }
})

defineEmits(['toggle', 'edit', 'delete'])
</script>

<style scoped>
.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: white;
  border-radius: 10px;
  margin-bottom: 0.8rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
  border-left: 4px solid #6366f1;
}

.task-item.is-completed {
  opacity: 0.6;
  border-left-color: #10b981;
}

.task-item.is-completed .task-title {
  text-decoration: line-through;
}

.task-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.task-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.task-title {
  margin: 0;
  font-size: 1.1rem;
  color: #1f2937;
}

.task-description {
  margin: 0.2rem 0 0 0;
  font-size: 0.9rem;
  color: #6b7280;
}

.task-actions {
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 500;
  transition: background 0.2s;
}

.edit-btn {
  background: #f3f4f6;
  color: #374151;
}

.edit-btn:hover {
  background: #e5e7eb;
}

.delete-btn {
  background: #fee2e2;
  color: #ef4444;
}

.delete-btn:hover {
  background: #fecaca;
}
</style>
