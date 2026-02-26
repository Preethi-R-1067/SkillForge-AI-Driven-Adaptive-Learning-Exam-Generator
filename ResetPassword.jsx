import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

export default function ResetPassword() {
  const { token } = useParams()
  const navigate = useNavigate()

  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (password !== confirm) {
      alert("Passwords do not match")
      return
    }

    try {
      const res = await fetch(`http://localhost:5000/reset-password/${token}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      })

      const data = await res.json()
      alert(data.message)
      navigate("/login")
    } catch (err) {
      alert("Error resetting password")
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h2>Reset Password</h2>

          <form onSubmit={handleSubmit} className="auth-form">
            <input
              type="password"
              placeholder="New Password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="auth-input"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />

            <button className="auth-btn primary">
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}