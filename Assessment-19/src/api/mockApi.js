const STOCKS = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 189.73,
    change: 1.84,
    changePercent: 0.98,
    marketCap: '3.0T',
    sector: 'Technology',
    volume: 74_100_000,
    description:
      'Apple designs, manufactures, and markets smartphones, computers, tablets, wearables, and services.',
    history: [167, 170, 168, 172, 169, 171, 189.73],
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 377.57,
    change: -2.34,
    changePercent: -0.62,
    marketCap: '2.8T',
    sector: 'Technology',
    volume: 27_800_000,
    description:
      'Microsoft develops software, services, devices, and solutions for personal computing and productivity.',
    history: [360, 365, 368, 380, 382, 379, 377.57],
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 214.12,
    change: 5.38,
    changePercent: 2.58,
    marketCap: '660B',
    sector: 'Automotive',
    volume: 50_600_000,
    description:
      'Tesla designs, manufactures, and sells electric vehicles and energy storage systems.',
    history: [190, 195, 200, 205, 210, 208, 214.12],
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 183.04,
    change: -1.15,
    changePercent: -0.63,
    marketCap: '1.8T',
    sector: 'Consumer',
    volume: 34_900_000,
    description:
      'Amazon operates online marketplaces, digital streaming, cloud computing, and artificial intelligence services.',
    history: [178, 180, 182, 186, 184, 186, 183.04],
  },
  {
    symbol: 'NFLX',
    name: 'Netflix Inc.',
    price: 520.92,
    change: 8.55,
    changePercent: 1.67,
    marketCap: '230B',
    sector: 'Entertainment',
    volume: 2_700_000,
    description:
      'Netflix provides subscription streaming services for films and television series across multiple genres.',
    history: [500, 505, 510, 520, 515, 518, 520.92],
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 126.17,
    change: 3.21,
    changePercent: 2.61,
    marketCap: '1.1T',
    sector: 'Semiconductors',
    volume: 79_000_000,
    description:
      'NVIDIA designs accelerated computing and graphics processing units for gaming, data centers, and AI.',
    history: [110, 115, 118, 120, 122, 124, 126.17],
  },
  {
    symbol: 'JNJ',
    name: 'Johnson & Johnson',
    price: 168.56,
    change: -0.72,
    changePercent: -0.43,
    marketCap: '430B',
    sector: 'Healthcare',
    volume: 5_600_000,
    description:
      'Johnson & Johnson researches and develops pharmaceuticals, medical devices, and consumer health products.',
    history: [172, 171, 169, 170, 169, 168, 168.56],
  },
  {
    symbol: 'JPM',
    name: 'JPMorgan Chase',
    price: 175.91,
    change: 1.12,
    changePercent: 0.64,
    marketCap: '530B',
    sector: 'Finance',
    volume: 10_400_000,
    description:
      'JPMorgan Chase is a consumer and commercial banking services provider with investment banking and asset management services.',
    history: [170, 171, 172, 174, 176, 175, 175.91],
  },
  {
    symbol: 'V',
    name: 'Visa Inc.',
    price: 247.70,
    change: -0.36,
    changePercent: -0.15,
    marketCap: '540B',
    sector: 'Finance',
    volume: 5_100_000,
    description:
      'Visa provides digital payment processing services to merchants, financial institutions, and consumers.',
    history: [240, 242, 244, 246, 248, 249, 247.70],
  },
  {
    symbol: 'BA',
    name: 'Boeing Co.',
    price: 200.44,
    change: -3.17,
    changePercent: -1.55,
    marketCap: '125B',
    sector: 'Aerospace',
    volume: 12_700_000,
    description:
      'Boeing manufactures commercial jetliners, defense systems, and space exploration equipment.',
    history: [210, 208, 205, 202, 203, 205, 200.44],
  },
  {
    symbol: 'META',
    name: 'Meta Platforms',
    price: 357.18,
    change: 4.88,
    changePercent: 1.38,
    marketCap: '980B',
    sector: 'Technology',
    volume: 22_100_000,
    description:
      'Meta builds social networking products and develops applications for virtual reality and the metaverse.',
    history: [338, 342, 344, 349, 352, 354, 357.18],
  },
]

const DEFAULT_USERS = [
  { email: 'admin@stockdash.com', password: 'admin123', role: 'admin', name: 'Admin' },
  { email: 'user@stockdash.com', password: 'user123', role: 'user', name: 'Investor' },
]

const USER_STORAGE_KEY = 'stock-dashboard-users'

function delay(ms = 450) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function getUsers() {
  try {
    const stored = localStorage.getItem(USER_STORAGE_KEY)
    if (stored) return JSON.parse(stored)
  } catch {
    // ignore parse errors
  }
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(DEFAULT_USERS))
  return DEFAULT_USERS
}

function saveUsers(users) {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users))
}

export async function fetchStocks() {
  await delay()
  return STOCKS
}

export async function fetchStock(symbol) {
  await delay()
  const stock = STOCKS.find((item) => item.symbol === symbol.toUpperCase())
  if (!stock) {
    throw new Error('Stock not found')
  }
  return stock
}

export async function loginUser({ email, password }) {
  await delay()
  const users = getUsers()
  const matched = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password,
  )
  if (!matched) {
    throw new Error('Invalid email or password')
  }
  const { password: _, ...userWithoutPassword } = matched
  return userWithoutPassword
}

export async function registerUser({ email, password, role }) {
  await delay()
  const users = getUsers()
  const existing = users.find((user) => user.email.toLowerCase() === email.toLowerCase())
  if (existing) {
    throw new Error('A user with this email already exists')
  }
  const newUser = {
    email,
    password,
    role: role === 'admin' ? 'admin' : 'user',
    name: email.split('@')[0],
  }
  const nextUsers = [...users, newUser]
  saveUsers(nextUsers)
  const { password: _, ...userWithoutPassword } = newUser
  return userWithoutPassword
}

export async function fetchDashboardStats() {
  await delay()
  const sorted = [...STOCKS].sort((a, b) => b.price - a.price)
  return {
    totalStocks: STOCKS.length,
    topGainer: STOCKS.reduce((best, item) => (item.changePercent > best.changePercent ? item : best), STOCKS[0]),
    topLoser: STOCKS.reduce((worst, item) => (item.changePercent < worst.changePercent ? item : worst), STOCKS[0]),
    totalMarketCap: '11.1T',
    highestPrice: sorted[0],
  }
}
