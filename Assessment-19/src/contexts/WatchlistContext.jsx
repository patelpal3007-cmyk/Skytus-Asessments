import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const WatchlistContext = createContext(null)
const STORAGE_KEY = 'stock-dashboard-watchlist'

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist))
  }, [watchlist])

  const addSymbol = (symbol) => {
    setWatchlist((current) => {
      if (current.includes(symbol)) return current
      return [...current, symbol]
    })
  }

  const removeSymbol = (symbol) => {
    setWatchlist((current) => current.filter((item) => item !== symbol))
  }

  const toggleSymbol = (symbol) => {
    setWatchlist((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol],
    )
  }

  const value = useMemo(
    () => ({ watchlist, addSymbol, removeSymbol, toggleSymbol }),
    [watchlist],
  )

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>
}

export function useWatchlist() {
  const context = useContext(WatchlistContext)
  if (!context) {
    throw new Error('useWatchlist must be used within WatchlistProvider')
  }
  return context
}
