<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <div class="logo">
        <div class="logo-icon-bg">
          <span class="logo-icon">⚡</span>
        </div>
        <span class="logo-text">Taskly</span>
      </div>
    </div>
    
    <nav class="nav-menu">
      <router-link to="/" class="nav-item" active-class="active">
        <span class="icon">🏠</span> 
        <span class="label">Dashboard</span>
      </router-link>
      <router-link to="/stats" class="nav-item" active-class="active">
        <span class="icon">📊</span> 
        <span class="label">Analytics</span>
      </router-link>
      <router-link to="/settings" class="nav-item" active-class="active">
        <span class="icon">⚙️</span> 
        <span class="label">Settings</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <router-link to="/create" class="create-btn">
        <span class="plus">+</span> New Task
      </router-link>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: var(--sidebar-width);
  background: var(--bg-sidebar);
  color: white;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  box-shadow: 10px 0 30px rgba(0, 0, 0, 0.5);
  z-index: 100;
}

.sidebar-header {
  padding: 3.5rem 2rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo-icon-bg {
  background: var(--secondary);
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 20px rgba(217, 70, 239, 0.4);
}

.logo-text {
  font-size: 1.8rem;
  font-weight: 950;
  letter-spacing: -1px;
  color: white; /* NO BLACK HERE */
}

.nav-menu {
  flex: 1;
  padding: 0 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.1rem 1.5rem;
  border-radius: var(--radius-md);
  color: #94a3b8;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.05);
  color: white;
}

.nav-item.active {
  background: white;
  color: #000; /* High contrast active state */
  box-shadow: 0 10px 20px rgba(0,0,0,0.3);
}

.sidebar-footer {
  padding: 2.5rem;
}

.create-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1.25rem;
  background: var(--primary);
  color: white;
  border-radius: var(--radius-lg);
  font-weight: 900;
  text-decoration: none;
  box-shadow: 0 15px 30px -10px rgba(99, 102, 241, 0.6);
  transition: all 0.3s;
}

.create-btn:hover {
  transform: translateY(-4px);
  background: var(--primary-hover);
}

@media (max-width: 768px) {
  .sidebar { width: 100%; height: auto; position: relative; }
  .logo { margin-bottom: 0; }
  .nav-menu { flex-direction: row; padding: 1rem; overflow-x: auto; }
  .sidebar-footer { display: none; }
}
</style>
