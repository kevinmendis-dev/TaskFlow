
import { useEffect, useState } from 'react'
import { getTasks } from '../services/taskService'
import { useTaskStore } from '../store/taskStore'


export function useTasks() {
  const { tasks, loaded, setTasks } = useTaskStore()
  const [error, setError] = useState('')

  useEffect(() => {
    if (loaded) return
    getTasks()
      .then(setTasks)
      .catch(() => setError('Unable to load tasks. Please refresh and try again.'))
  }, [loaded, setTasks])

  return { tasks, loading: !loaded && !error, error }
}