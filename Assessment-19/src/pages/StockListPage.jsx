import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchStocks } from '../api/mockApi'
import { useWatchlist } from '../contexts/WatchlistContext'

export default function StockListPage() {
  const [stocks, setStocks] = useState([])
  const [query, setQuery] = useState('')
  const [sector, setSector] = useState('all')
  const [loading, setLoading] = useState(true)
  const { watchlist, toggleSymbol } = useWatchlist()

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

  const sectors = useMemo(() => ['all', ...new Set(stocks.map((stock) => stock.sector))], [stocks])

  const filtered = useMemo(
    () =>
      stocks.filter((stock) => {
        const matchesQuery = [stock.symbol, stock.name]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase())
        const matchesSector = sector === 'all' || stock.sector === sector
        return matchesQuery && matchesSector
      }),
    [query, sector, stocks],
  )

  return (
    <main className="page page-list">
      <section className="heading-row">
        <div>
          <p className="eyebrow">Stocks</p>
          <h1>Market movers</h1>
        </div>
        <div className="filter-row">
          <input
            type="search"
            placeholder="Search symbol or company"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select value={sector} onChange={(event) => setSector(event.target.value)}>
            {sectors.map((item) => (
              <option key={item} value={item}>
                {item === 'all' ? 'All sectors' : item}
              </option>
            ))}
          </select>
        </div>
      </section>
      {loading ? (
        <div className="loader">Loading stocks…</div>
      ) : (
        <div className="stock-grid">
          {filtered.map((stock) => {
            const isSaved = watchlist.includes(stock.symbol)
            return (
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
                    className={isSaved ? 'button button-secondary' : 'button button-ghost'}
                    onClick={() => toggleSymbol(stock.symbol)}
                  >
                    {isSaved ? 'Saved' : 'Watch'}
                  </button>
                </div>
                <div className="stock-metrics">
                  <strong>${stock.price.toFixed(2)}</strong>
                  <span className={stock.change >= 0 ? 'positive' : 'negative'}>
                    {stock.change >= 0 ? '+' : ''}
                    {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                  </span>
                </div>
                <p className="stock-sector">{stock.sector}</p>
              </article>
            )
          })}
          {filtered.length === 0 && <p className="empty-state">No stocks match your filters.</p>}
        </div>
      )}
    </main>
  )
}
