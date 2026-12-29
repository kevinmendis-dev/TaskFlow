import { NavLink } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import Button from './Button'

export default function Navbar() {

    const { token, logout } = useAuthStore()
    
  return (
    <header>
      <h1>TaskFlow</h1>
      {token && (
        <nav className="menu" aria-label="Main navigation">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/tasks">My Tasks</NavLink>
          <NavLink to="/calendar">Calendar</NavLink>
          <Button variant="secondary" onClick={logout}>Log out</Button>
        </nav>
      )}
    </header>
  )
}