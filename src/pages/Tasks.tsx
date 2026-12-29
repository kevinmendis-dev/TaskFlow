import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import { useState } from 'react'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import { useTasks } from '../hooks/useTasks'
import { fakeRequest } from '../services/taskService'
import { useTaskStore } from '../store/taskStore'
import type { Task } from '../types/task'

export default function Tasks() {
  const { tasks, loading, error } = useTasks()
  const { addTask, updateTask, deleteTask, updateStatus } = useTaskStore()
  const [editing, setEditing] = useState<Task>()
  const [formKey, setFormKey] = useState(0)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [message, setMessage] = useState('')
  const [actionError, setActionError] = useState('')
  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const visible = tasks
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
    .filter((t) => status === 'All' || t.status === status)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  async function run(action: () => void, success: string) {
    setMessage('Saving...')
    setActionError('')
    try {
      await fakeRequest()
      action()
      setMessage(success)
    } catch {
      setMessage('')
      setActionError('Something went wrong. Please try again.')
    }
  }

  function resetForm() {
    setEditing(undefined)
    setFormKey((key) => key + 1)
  }

  function handleSave(task: Task) {
    run(() => (editing ? updateTask(task) : addTask(task)), editing ? 'Task updated.' : 'Task added.')
    resetForm()
  }

  return (
    <section>
      <h2>My Tasks</h2>
      <p>Note: changes are lost when you refresh the page.</p>
      <TaskForm key={editing?.id ?? formKey} task={editing} onSave={handleSave} onCancel={resetForm} />
      <p role="status">{message}</p>
      {actionError && <ErrorMessage message={actionError} />}

      <div className="filters">
        <label>
          Search
          <input value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </label>
      </div>

      {visible.length === 0 && <p>No tasks found.</p>}
      <div className="grid">
        {visible.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={setEditing}
            onDelete={(id) => {
              if (editing?.id === id) resetForm()
              run(() => deleteTask(id), 'Task deleted.')
            }}
            onStatusChange={(id, next) => run(() => updateStatus(id, next), 'Status updated.')}
          />
        ))}
      </div>
    </section>
  )
}