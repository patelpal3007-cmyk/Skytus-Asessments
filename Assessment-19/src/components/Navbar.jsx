import { NavLink } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="navbar">
      <div className="brand">StockDash</div>
      <nav className="nav-links">
        <NavLink className={({ isActive }) => (isActive ? 'active' : undefined)} to="/dashboard">
          Dashboard
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? 'active' : undefined)} to="/stocks">
          Stocks
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? 'active' : undefined)} to="/watchlist">
          Watchlist
        </NavLink>
      </nav>
      {user ? (
        <div className="nav-actions">
          <span className="user-tag">{user.role.toUpperCase()}</span>
          <button type="button" className="button button-ghost" onClick={logout}>
            Logout
          </button>
        </div>
      ) : (
        <div className="nav-actions">
          <NavLink to="/login" className="button button-primary">
            Login
          </NavLink>
          <NavLink to="/signup" className="button button-secondary">
            Signup
          </NavLink>
        </div>
      )}
    </header>
  )
}
