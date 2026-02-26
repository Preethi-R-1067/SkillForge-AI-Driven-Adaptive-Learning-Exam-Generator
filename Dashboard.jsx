import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Dashboard.css'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { label: 'Courses', icon: 'courses' },
  { label: 'Study Materials', icon: 'materials' },
  { label: 'Quizzes & Exams', icon: 'quiz' },
  { label: 'Progress', icon: 'progress' },
  { label: 'AI Recommendations', icon: 'ai' },
]

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const navigate = useNavigate()

  // ✅ PROTECT PAGE + FETCH DATA
  useEffect(() => {
    const fetchProtectedData = async () => {
      const token = localStorage.getItem("token")

      // 🔴 If no token → go to login
      if (!token) {
        navigate("/login")
        return
      }

      try {
        const res = await fetch("http://localhost:5000/dashboard-data", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        })

        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem("token")
          navigate("/login")
          return
        }

        const data = await res.json()
        console.log("Protected Response:", data)

      } catch (err) {
        console.log("Error:", err)
      }
    }

    fetchProtectedData()
  }, [navigate])


  // ✅ LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <div className="dashboard-layout">
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <Link to="/dashboard">SkillForge</Link>
        </div>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="sidebar-link">
            ⎋ Sign out
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <h1>Dashboard</h1>
        <p>Welcome to your protected dashboard 🚀</p>
      </main>
    </div>
  )
}