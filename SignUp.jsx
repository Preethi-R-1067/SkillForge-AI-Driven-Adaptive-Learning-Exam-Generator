import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Auth.css'

export default function SignUp() {

  const navigate = useNavigate()

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'student',
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // ✅ UPDATED HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.firstName + " " + form.lastName,
          email: form.email,
          password: form.password,
        }),
      })

      const data = await response.json()
      setLoading(false)

      alert(data.message)

      if (data.message === "Account created successfully!") {
        navigate("/login")
      }

    } catch (error) {
      setLoading(false)
      console.error(error)
      alert("Server not connected")
    }
  }

  return (
    <div className="auth-page">
      <div className="mesh-bg" />
      <div className="auth-container">

        <div className="auth-brand">
          <h1>SkillForge</h1>
          <p className="auth-tagline">
            AI Driven Adaptive Learning & Exam Generator
          </p>
        </div>

        <div className="auth-card">
          <h2>Create account</h2>
          <p className="auth-card-desc">
            Join to access adaptive learning and AI recommendations
          </p>

          <form onSubmit={handleSubmit} className="auth-form">

            <div className="auth-form-row">
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
                className="auth-input"
              />

              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                required
                className="auth-input"
              />
            </div>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="auth-input"
            />

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              required
              minLength={8}
              className="auth-input"
            />

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="auth-input"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher / Mentor</option>
              <option value="admin">Admin</option>
            </select>

            <button type="submit" className="auth-btn primary" disabled={loading}>
              {loading ? "Creating..." : "Create account"}
            </button>

          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>

        </div>
      </div>
    </div>
  )
}