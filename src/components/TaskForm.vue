<template>
  <form @submit.prevent="handleSubmit" class="task-form">
    <div class="form-group">
      <input 
        v-model="title" 
        type="text" 
        placeholder="Task title..." 
        required 
        class="form-input"
      />
    </div>
    <div class="form-group">
      <textarea 
        v-model="description" 
        placeholder="Description (optional)" 
        class="form-textarea"
      ></textarea>
    </div>
    <button type="submit" class="submit-btn">
      {{ isEditing ? 'Update Task' : 'Add Task' }}
    </button>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  initialTask: {
    type: Object,
    default: null
  },
  isEditing: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['submit'])

const title = ref('')
const description = ref('')

// Pre-fill if editing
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
    id: props.initialTask?.id || Date.now()
  })

  if (!props.isEditing) {
    title.value = ''
    description.value = ''
  }
}
</script>

<style scoped>
.task-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
}

.form-input, .form-textarea {
  width: 100%;
  padding: 0.8rem;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-input:focus, .form-textarea:focus {
  outline: none;
  border-color: #6366f1;
}

.form-textarea {
  min-height: 100px;
  resize: vertical;
}

.submit-btn {
  padding: 0.8rem;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s;
}

.submit-btn:hover {
  background: #4f46e5;
  transform: translateY(-2px);
}

.submit-btn:active {
  transform: translateY(0);
}
</style>
