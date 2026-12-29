import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import { useTasks } from '../hooks/useTasks'

export default function Dashboard() {
  const { tasks, loading, error } = useTasks()
  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const today = new Date().toLocaleDateString('en-CA')
  const open = tasks.filter((t) => t.status !== 'Completed')

  const stats = [
    { title: 'Total', value: tasks.length },
    { title: 'Completed', value: tasks.length - open.length },
    { title: 'Open', value: open.length },
    { title: 'Overdue', value: open.filter((t) => t.dueDate < today).length },
  ]

  return (
    <section>
      <h2>Dashboard</h2>
      <div className="grid">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.title}>
            <h3>{stat.title}</h3>
            <p>{stat.value}</p>
          </article>
        ))}
      </div>
    </section>
  )
}