import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import { useTasks } from '../hooks/useTasks'

export default function Calendar() {
  const { tasks, loading, error } = useTasks()
  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const dates = [...new Set(tasks.map((t) => t.dueDate))].sort()

  return (
    <section>
      <h2>Calendar</h2>
      {dates.length === 0 && <p>No tasks scheduled.</p>}
      {dates.map((date) => (
        <article key={date}>
          <h3>{date}</h3>
          <ul>
            {tasks.filter((t) => t.dueDate === date).map((t) => (
              <li key={t.id}>{t.title} ({t.status})</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  )
}