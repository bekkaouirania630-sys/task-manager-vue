import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Homeviews.vue'
import CreateTaskView from '../views/CreateTaskView.vue'
import EditTaskView from '../views/EditTaskView.vue'
import StatsView from '../views/StatsView.vue'
import SettingsView from '../views/SettingsView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/create',
    name: 'create-task',
    component: CreateTaskView
  },
  {
    path: '/edit/:id',
    name: 'edit-task',
    component: EditTaskView
  },
  {
    path: '/stats',
    name: 'stats',
    component: StatsView
  },
  {
    path: '/settings',
    name: 'settings',
    component: SettingsView
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router