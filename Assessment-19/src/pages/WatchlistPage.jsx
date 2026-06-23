import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useWatchlist } from '../contexts/WatchlistContext'
import { fetchStocks } from '../api/mockApi'

export default function WatchlistPage() {
  const { watchlist, removeSymbol } = useWatchlist()
  const [stocks, setStocks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetchStocks().then((data) => {
      if (active) {
        setStocks(data)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [])

  const savedStocks = useMemo(
    () => stocks.filter((stock) => watchlist.includes(stock.symbol)),
    [stocks, watchlist],
  )

  const hasStocks = watchlist.length > 0

  return (
    <main className="page page-watchlist">
      <section className="heading-row">
        <div>
          <p className="eyebrow">Watchlist</p>
          <h1>Followed symbols</h1>
        </div>
      </section>
      {hasStocks ? (
        <div className="watchlist-grid">
          {loading ? (
            <div className="loader">Loading saved stocks…</div>
          ) : savedStocks.length > 0 ? (
            savedStocks.map((stock) => (
              <article key={stock.symbol} className="stock-card">
                <div className="stock-card-title">
                  <div>
                    <Link to={`/stocks/${stock.symbol}`} className="stock-link">
                      <h2>{stock.symbol}</h2>
                      <p>{stock.name}</p>
                    </Link>
                  </div>
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() => removeSymbol(stock.symbol)}
                  >
                    Remove
                  </button>
                </div>
                <div className="stock-metrics">
                  <strong>${stock.price.toFixed(2)}</strong>
                  <span className={stock.change >= 0 ? 'positive' : 'negative'}>
                    {stock.change >= 0 ? '+' : ''}
                    {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                  </span>
                </div>
              </article>
            ))
          ) : (
            <p className="empty-state">No saved stocks could be found for your watchlist.</p>
          )}
        </div>
      ) : (
        <section className="card empty-card">
          <p>No saved symbols yet.</p>
          <Link to="/stocks" className="button button-primary">
            Browse stocks
          </Link>
        </section>
      )}
    </main>
  )
}
