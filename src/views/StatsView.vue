<template>
  <div class="page-container">
    <header class="view-header">
      <h1 class="view-title">Analytics</h1>
      <p class="view-subtitle">Task Efficiency & Progress</p>
    </header>

    <div class="stats-grid">
      <div class="stat-main glass-light">
        <span class="label">Completion Rate</span>
        <div class="big-value">
          {{ completionRate }}<span class="symbol">%</span>
        </div>
        <div class="progress">
          <div class="fill" :style="{ width: completionRate + '%' }"></div>
        </div>
      </div>

      <div class="stat-group">
        <div class="mini-stat glass-light">
          <span class="label">Pending Tasks</span>
          <span class="value">{{ pendingCount }}</span>
        </div>
        <div class="mini-stat glass-light">
          <span class="label">Completed Tasks</span>
          <span class="value accent">{{ completedCount }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTasks } from '../composables/useTasks'

const { completionRate, pendingCount, completedCount } = useTasks()
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2.5rem;
}

.stat-main {
  padding: 3.5rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  color: black;
}

.stat-group {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.mini-stat {
  padding: 2.5rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  color: black;
}

.label {
  font-size: 0.9rem;
  font-weight: 900;
  text-transform: uppercase;
  color: black;
  letter-spacing: 0.1em;
}

.big-value {
  font-size: 6rem;
  font-weight: 950;
  line-height: 1;
  margin: 1rem 0 2rem;
}

.symbol { font-size: 2.5rem; opacity: 0.5; }

.value {
  font-size: 3rem;
  font-weight: 950;
  display: block;
}

.value.accent { color: var(--accent); }

.progress {
  height: 20px;
  background: white;
  border-radius: 10px;
  padding: 4px;
}

.fill {
  height: 100%;
  background: var(--secondary);
  border-radius: 6px;
  box-shadow: 0 0 20px rgba(217, 70, 239, 0.4);
}

@media (max-width: 1024px) {
  .stats-grid { grid-template-columns: 1fr; }
}
</style>
