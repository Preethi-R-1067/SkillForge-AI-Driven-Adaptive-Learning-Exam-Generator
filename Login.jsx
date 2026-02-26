import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Auth.css'

export default function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()
      setLoading(false)

      alert(data.message)

    if (data.message === "Login successful") {
  localStorage.setItem("token", data.token)  // 🔥 STORE TOKEN
  navigate('/dashboard')
} 
    } catch (error) {
      setLoading(false)
      console.error(error)
      alert("Server connection failed!")
    }
  }

  const handleForgotPassword = async () => {
    if (!email) {
      alert("Please enter your email first.")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()
      alert(data.message)
    } catch (err) {
      console.error(err)
      alert("Server connection failed!")
    }
  }

  return (
    <div className="auth-page">
      <div className="mesh-bg" />

      <div className="auth-container">

        {/* 🔥 BRAND SECTION WITH LOGO */}
        <div className="auth-brand">
          <img 
            src="/favicon.svg"
            alt="SkillForge Logo"
            className="auth-logo"
          />

          <h1>SkillForge</h1>

          <p className="auth-tagline">
            AI Driven Adaptive Learning & Exam Generator
          </p>
        </div>

        {/* LOGIN CARD */}
        <div className="auth-card">
          <h2>Welcome back</h2>

          <p className="auth-card-desc">
            Sign in to continue to your dashboard
          </p>

          <form onSubmit={handleSubmit} className="auth-form">

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className="auth-input"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="auth-input"
            />

            <div className="auth-options">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="auth-link-small"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  color: "var(--accent-blue)"
                }}
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="auth-btn primary"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

          </form>

          <div className="auth-footer">
            Don't have an account? <Link to="/signup">Create account</Link>
          </div>

        </div>

      </div>
    </div>
  )
}