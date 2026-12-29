import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import { Link, useParams } from 'react-router-dom'
import { useTasks } from '../hooks/useTasks'

export default function TaskDetails() {
  const { id } = useParams()
  const { tasks, loading, error } = useTasks()
  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const task = tasks.find((t) => t.id === Number(id))
  if (!task) return <ErrorMessage message="Task not found." />

  return (
    <section>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Priority: {task.priority}</p>
      <p>Due: {task.dueDate}</p>
      <Link to="/tasks">Back to my tasks</Link>
    </section>
  )
}