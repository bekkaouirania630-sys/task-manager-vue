<template>
  <form @submit.prevent="handleSubmit" class="task-form">
    <div class="form-body">
      <div class="input-group">
        <label>Task Title</label>
        <input 
          v-model="title" 
          type="text" 
          placeholder="e.g. Finish the design" 
          required 
          class="jewel-input"
        />
      </div>
      <div class="input-group">
        <label>Extra Details</label>
        <textarea 
          v-model="description" 
          placeholder="Add more information if needed..." 
          class="jewel-input"
        ></textarea>
      </div>
    </div>
    
    <div class="form-actions">
      <button type="submit" class="jewel-btn" :disabled="!title.trim()">
        {{ isEditing ? 'Update Task Now' : 'Save Task' }}
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  initialTask: { type: Object, default: null },
  isEditing: { type: Boolean, default: false }
})

const emit = defineEmits(['submit'])

const title = ref('')
const description = ref('')

watch(() => props.initialTask, (newVal) => {
  if (newVal) {
    title.value = newVal.title
    description.value = newVal.description || ''
  }
}, { immediate: true })

function handleSubmit() {
  if (!title.value.trim()) return

  emit('submit', {
    title: title.value,
    description: description.value,
    is_completed: props.initialTask?.is_completed || false,
    id: props.initialTask?.id
  })

  title.value = ''
  description.value = ''
}
</script>

<style scoped>
.task-form {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.form-body {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.input-group label {
  font-size: 0.85rem;
  font-weight: 900;
  text-transform: uppercase;
  color: var(--text-title); /* Black */
  letter-spacing: 0.05em;
}

.jewel-input {
  width: 100%;
  padding: 1.25rem;
  border-radius: var(--radius-md);
  border: 2px solid #e2e8f0;
  background: #f8fafc;
  font-size: 1.1rem;
  font-weight: 600;
  color: #000;
  transition: all 0.3s;
}

.jewel-input:focus {
  outline: none;
  border-color: var(--primary);
  background: white;
  box-shadow: 0 0 0 5px rgba(99, 102, 241, 0.1);
}

textarea.jewel-input {
  min-height: 160px;
  resize: vertical;
}

.jewel-btn {
  width: 100%;
  padding: 1.25rem;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-weight: 900;
  font-size: 1.1rem;
  cursor: pointer;
  box-shadow: var(--shadow-md);
  transition: all 0.3s;
}

.jewel-btn:hover:not(:disabled) {
  transform: translateY(-3px);
  background: var(--primary-hover);
  box-shadow: var(--shadow-lg);
}

.jewel-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
