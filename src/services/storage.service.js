const STORAGE_KEY = 'tasks'

export const storageService = {
  getTasks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    } catch (e) {
      console.error('Failed to parse tasks from storage', e)
      return []
    }
  },

  saveTasks(tasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch (e) {
      console.error('Failed to save tasks to storage', e)
    }
  }
}
