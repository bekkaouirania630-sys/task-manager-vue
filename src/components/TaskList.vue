<template>
  <div class="task-list-wrapper">
    <div class="list-controls">
      <div class="search-box glass-white">
        <span class="icon">🔍</span>
        <input v-model="search" type="text" placeholder="Find tasks..." />
      </div>
      <div class="filters glass-white">
        <button 
          v-for="f in ['all', 'pending', 'completed']" 
          :key="f"
          @click="filter = f"
          :class="{ active: filter === f }"
          class="filter-tab"
        >
          {{ f }}
        </button>
      </div>
    </div>

    <div class="task-grid">
      <TaskItem 
        v-for="task in filteredTasks" 
        :key="task.id" 
        :task="task"
        @toggle="$emit('toggle-task', $event)"
        @edit="$emit('edit-task', $event)"
        @delete="$emit('delete-task', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TaskItem from './TaskItem.vue'

const props = defineProps({
  tasks: { type: Array, required: true }
})

const emit = defineEmits(['toggle-task', 'edit-task', 'delete-task'])

const filter = ref('all')
const search = ref('')

const filteredTasks = computed(() => {
  let result = props.tasks || []
  
  if (filter.value === 'completed') result = result.filter(t => t.is_completed)
  if (filter.value === 'pending') result = result.filter(t => !t.is_completed)
  
  if (search.value) {
    result = result.filter(t => 
      t.title.toLowerCase().includes(search.value.toLowerCase()) ||
      t.description?.toLowerCase().includes(search.value.toLowerCase())
    )
  }
  
  return result
})
</script>

<style scoped>
.list-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4rem;
  gap: 2rem;
}

.search-box {
  display: flex;
  align-items: center;
  padding: 0.5rem 1.5rem;
  flex: 1;
  max-width: 450px;
}

.search-box input {
  padding: 1rem;
  background: transparent;
  border: none;
  font-size: 1.1rem;
  font-weight: 700;
  color: black;
  width: 100%;
}

.search-box input:focus { outline: none; }

.filters {
  display: flex;
  padding: 0.5rem;
}

.filter-tab {
  padding: 0.75rem 1.75rem;
  border-radius: 10px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 900;
  text-transform: uppercase;
  color: #64748b;
  transition: all 0.3s;
}

.filter-tab.active {
  background: #000;
  color: #fff;
}

.task-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 3rem;
}
</style>
