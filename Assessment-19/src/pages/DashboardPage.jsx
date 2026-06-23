import { useEffect, useState } from 'react'
import { fetchDashboardStats } from '../api/mockApi'

export default function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetchDashboardStats().then((data) => {
      if (active) {
        setStats(data)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <main className="page page-dashboard">
      <section className="heading-row">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Stock Market Dashboard</h1>
        </div>
      </section>
      <div className="grid grid-3">
        <div className="stat-card">
          <span>Total Stocks</span>
          <strong>{loading ? '…' : stats?.totalStocks}</strong>
        </div>
        <div className="stat-card">
          <span>Top Gainer</span>
          <strong>{loading ? '…' : stats?.topGainer.symbol}</strong>
          <p>{loading ? '' : stats?.topGainer.name}</p>
        </div>
        <div className="stat-card">
          <span>Top Loser</span>
          <strong>{loading ? '…' : stats?.topLoser.symbol}</strong>
          <p>{loading ? '' : stats?.topLoser.name}</p>
        </div>
      </div>
      <div className="grid grid-2">
        <div className="wide-card">
          <h2>Market snapshot</h2>
          <p>
            A curated watchlist and stock details help investors explore current
            market movements, gauge price action, and monitor top performers.
          </p>
          <div className="market-row">
            <div>
              <span>Market cap</span>
              <strong>{loading ? '…' : stats?.totalMarketCap}</strong>
            </div>
            <div>
              <span>Highest price</span>
              <strong>{loading ? '…' : stats?.highestPrice?.symbol}</strong>
            </div>
          </div>
        </div>
        <div className="wide-card card-highlight">
          <h2>How to use</h2>
          <ul>
            <li>Browse the stock list for price, gain/loss, and fundamentals.</li>
            <li>View details on any company using the stock details page.</li>
            <li>Add stocks to your watchlist for quick access anytime.</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
