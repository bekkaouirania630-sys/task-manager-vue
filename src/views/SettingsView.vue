<template>
  <div class="page-container narrow">
    <header class="view-header">
      <h1 class="view-title">Settings</h1>
      <p class="view-subtitle">Personalize your high-contrast experience</p>
    </header>

    <div class="settings-stack">
      <div class="setting-group">
        <h2 class="group-title">Preferences</h2>
        <div class="setting-card glass-light">
          <div class="setting-row">
            <div class="setting-info">
              <span class="setting-label">Jewel Theme</span>
              <p class="setting-hint">Currently active: High-Contrast Amethyst mode.</p>
            </div>
            <div class="setting-action">
              <span class="status-badge active">Active</span>
            </div>
          </div>
          
          <div class="divider"></div>

          <div class="setting-row">
            <div class="setting-info">
              <span class="setting-label">Atmospheric Blur</span>
              <p class="setting-hint">Toggle glassmorphism effects on cards.</p>
            </div>
            <div class="setting-action">
              <span class="status-badge">Planned</span>
            </div>
          </div>
        </div>
      </div>

      <div class="setting-group">
        <h2 class="group-title">Data Management</h2>
        <div class="setting-card glass-light">
          <div class="setting-row">
            <div class="setting-info">
              <span class="setting-label">Export Data</span>
              <p class="setting-hint">Backup your tasks to a local file.</p>
            </div>
            <div class="setting-action">
              <button class="ghost-btn" disabled>Export</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.narrow { max-width: 850px; }

.settings-stack {
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.group-title {
  font-size: 0.9rem;
  font-weight: 800;
  text-transform: uppercase;
  color: #fff;
  letter-spacing: 0.15em;
  margin-bottom: 1.5rem;
}

.setting-card {
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.setting-row {
  padding: 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.3s;
}

.setting-row:hover {
  background: rgba(0, 0, 0, 0.02);
}

.setting-label {
  display: block;
  font-weight: 900;
  font-size: 1.25rem;
  margin-bottom: 0.4rem;
  color: var(--text-title); /* Black */
}

.setting-hint {
  color: var(--text-body);
  font-size: 1rem;
}

.divider {
  height: 1px;
  background: rgba(0, 0, 0, 0.1);
  margin: 0 2.5rem;
}

.status-badge {
  background: #f1f5f9;
  color: #64748b;
  padding: 0.6rem 1.25rem;
  border-radius: 30px;
  font-size: 0.8rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.status-badge.active {
  background: var(--accent);
  color: white;
  box-shadow: 0 0 15px rgba(16, 185, 129, 0.3);
}

.ghost-btn {
  padding: 0.75rem 1.5rem;
  background: white;
  border: 1px solid var(--border-color);
  color: var(--text-muted);
  border-radius: var(--radius-md);
  font-weight: 900;
  cursor: not-allowed;
  box-shadow: var(--shadow-sm);
}
</style>
