<template>
  <div class="task-card glass-white" :class="{ 'completed': task.is_completed }">
    <div class="card-header">
      <div class="checkbox-wrapper" @click="$emit('toggle', task.id)">
        <div class="custom-checkbox">
          <span v-if="task.is_completed">✓</span>
        </div>
      </div>
      <div class="content">
        <h3 class="title">{{ task.title }}</h3>
        <p v-if="task.description" class="desc">{{ task.description }}</p>
      </div>
    </div>
    
    <div class="card-footer">
      <div class="badge" :class="task.is_completed ? 'success' : 'pending'">
        {{ task.is_completed ? 'Finished' : 'Waiting' }}
      </div>
      <div class="actions">
        <button class="icon-btn edit" @click="$emit('edit', task)" title="Edit">✏️</button>
        <button class="icon-btn delete" @click="$emit('delete', task.id)" title="Delete">🗑️</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  task: { type: Object, required: true }
})
defineEmits(['toggle', 'edit', 'delete'])
</script>

<style scoped>
.task-card {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.task-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 40px 80px -20px rgba(0,0,0,0.6);
}

.task-card.completed {
  border-left: 10px solid var(--accent);
}

.card-header {
  display: flex;
  gap: 1.5rem;
}

.custom-checkbox {
  width: 30px;
  height: 30px;
  border: 3px solid #cbd5e1;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  color: white;
  flex-shrink: 0;
}

.completed .custom-checkbox {
  background: var(--accent);
  border-color: var(--accent);
}

.title {
  color: var(--text-title);
  font-size: 1.35rem;
  font-weight: 900;
  margin-bottom: 0.5rem;
}

.completed .title {
  text-decoration: line-through;
  opacity: 0.5;
}

.desc {
  color: var(--text-body);
  font-size: 1rem;
  line-height: 1.6;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.badge {
  font-size: 0.8rem;
  font-weight: 900;
  text-transform: uppercase;
  padding: 0.5rem 1.25rem;
  border-radius: 30px;
  letter-spacing: 0.05em;
}

.badge.pending { background: #fee2e2; color: #b91c1c; }
.badge.success { background: #dcfce7; color: #166534; }

.actions {
  display: flex;
  gap: 0.75rem;
}

.icon-btn {
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  padding: 0.75rem;
  border-radius: 12px;
  cursor: pointer;
  font-size: 1.1rem;
  transition: all 0.2s;
}

.icon-btn:hover {
  background: #e2e8f0;
  transform: scale(1.1);
}

.icon-btn.delete:hover {
  background: #fee2e2;
  border-color: #fecaca;
}
</style>
