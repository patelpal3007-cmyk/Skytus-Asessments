import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const { login, loading, error } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await login(form)
      navigate(from, { replace: true })
    } catch {
      // Error state handled by context
    }
  }

  return (
    <main className="page page-center">
      <section className="card auth-card">
        <h1>Login</h1>
        <p className="muted">Access your stock dashboard account.</p>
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
              placeholder="Enter password"
            />
          </label>
          <button type="submit" className="button button-primary" disabled={loading}>
            {loading ? 'Signing in…' : 'Login'}
          </button>
          {error && <p className="form-error">{error}</p>}
        </form>
      </section>
    </main>
  )
}
