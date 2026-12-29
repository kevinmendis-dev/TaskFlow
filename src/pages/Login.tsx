import { useState } from 'react'
import type { SubmitEvent} from 'react'
import { Navigate } from 'react-router-dom'
import Button from '../components/Button'
import { useAuthStore } from '../store/authStore'

export default function Login() {
  const { token, login } = useAuthStore()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  if (token) return <Navigate to="/" replace />

  const nameError = username && username.trim().length < 3 ? 'Use at least 3 characters.' : ''
  const passError = password && password.length < 6 ? 'Use at least 6 characters.' : ''
  const invalid = username.trim().length < 3 || password.length < 6

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!invalid) login()
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Login</h2>
      <p>Demo only. Do not enter a real password.</p>
      <label htmlFor="username">Username</label>
      <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
      {nameError && <p className="error">{nameError}</p>}
      <label htmlFor="password">Password</label>
      <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {passError && <p className="error">{passError}</p>}
      <Button type="submit" disabled={invalid}>Log in</Button>
    </form>
  )
}