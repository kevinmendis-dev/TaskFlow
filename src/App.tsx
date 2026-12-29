import { HashRouter,Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Calendar from './pages/Calendar'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import TaskDetails from './pages/TaskDetails'
import Tasks from './pages/Tasks'
import { useAuthStore } from './store/authStore'
import './App.css'




function ProtectedRoute() {
  const token = useAuthStore((s) => s.token)
  return token ? <Outlet /> : <Navigate to="/login" replace />
}


function App() {
  return (
    <HashRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/tasks/:id" element={<TaskDetails />} />
            <Route path="/calendar" element={<Calendar />} />
          </Route> 
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>
        <p>TaskFlow</p>
      </footer>
    </HashRouter>
  )
}

export default App