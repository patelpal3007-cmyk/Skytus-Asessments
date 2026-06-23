import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="page page-center">
      <section className="card auth-card">
        <h1>404</h1>
        <p className="muted">We couldn't find the page you were looking for.</p>
        <Link to="/dashboard" className="button button-primary">
          Return to Dashboard
        </Link>
      </section>
    </main>
  )
}
