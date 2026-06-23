import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchStock } from '../api/mockApi'
import { useWatchlist } from '../contexts/WatchlistContext'

export default function StockDetailPage() {
  const { symbol } = useParams()
  const [stock, setStock] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { watchlist, toggleSymbol } = useWatchlist()

  useEffect(() => {
    let active = true
    fetchStock(symbol)
      .then((data) => {
        if (active) {
          setStock(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setError('Could not load stock details.')
          setLoading(false)
        }
      })
    return () => {
      active = false
    }
  }, [symbol])

  if (loading) {
    return (
      <main className="page page-center">
        <div className="loader">Loading stock details…</div>
      </main>
    )
  }

  if (error || !stock) {
    return (
      <main className="page page-center">
        <section className="card">
          <p>{error || 'Stock not found.'}</p>
        </section>
      </main>
    )
  }

  const isSaved = watchlist.includes(stock.symbol)

  return (
    <main className="page page-detail">
      <section className="detail-header">
        <div>
          <p className="eyebrow">{stock.sector}</p>
          <h1>{stock.name}</h1>
          <p className="stock-symbol">{stock.symbol}</p>
        </div>
        <button className="button button-primary" onClick={() => toggleSymbol(stock.symbol)}>
          {isSaved ? 'Remove from Watchlist' : 'Add to Watchlist'}
        </button>
      </section>
      <div className="detail-grid">
        <div className="detail-card">
          <div className="stock-metrics">
            <strong>${stock.price.toFixed(2)}</strong>
            <span className={stock.change >= 0 ? 'positive' : 'negative'}>
              {stock.change >= 0 ? '+' : ''}
              {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
            </span>
          </div>
          <p>{stock.description}</p>
          <ul className="detail-list">
            <li>
              <span>Market cap</span>
              <strong>{stock.marketCap}</strong>
            </li>
            <li>
              <span>Volume</span>
              <strong>{stock.volume.toLocaleString()}</strong>
            </li>
            <li>
              <span>Sector</span>
              <strong>{stock.sector}</strong>
            </li>
          </ul>
        </div>
        <div className="detail-card chart-card">
          <h2>Price chart</h2>
          <div className="chart-bars">
            {stock.history.map((value, index) => {
              const max = Math.max(...stock.history)
              const height = ((value / max) * 100).toFixed(0)
              return (
                <div key={index} className="chart-bar">
                  <div style={{ height: `${height}%` }} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
