import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function SignupPage() {
  const [form, setForm] = useState({ email: '', password: '', role: 'user' })
  const { signup, loading, error } = useAuth()
  const navigate = useNavigate()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await signup(form)
      navigate('/dashboard', { replace: true })
    } catch {
      // handled through auth context
    }
  }

  return (
    <main className="page page-center">
      <section className="card auth-card">
        <h1>Signup</h1>
        <p className="muted">Create a new investor account.</p>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Choose a password"
            />
          </label>
          <label>
            Role
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="user">Investor</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button type="submit" className="button button-primary" disabled={loading}>
            {loading ? 'Registering…' : 'Signup'}
          </button>
          {error && <p className="form-error">{error}</p>}
        </form>
      </section>
    </main>
  )
}
