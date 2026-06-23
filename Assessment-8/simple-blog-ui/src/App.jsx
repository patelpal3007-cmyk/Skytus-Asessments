import { useState } from 'react'
import './App.css'
import BlogList from './components/BlogList.jsx'
import BlogDetail from './components/BlogDetail.jsx'

const initialBlogs = [
  {
    id: 1,
    title: 'A beginner’s guide to React state',
    category: 'React',
    date: 'June 10, 2026',
    author: 'Lina Perez',
    readTime: 5,
    excerpt: 'Learn how to store and update blog data using React state in a single-page app.',
    description: 'This post explains how React state keeps UI in sync while navigating inside a single page.',
    content: [
      'React state is the backbone of user-driven interfaces. When state changes, React updates the UI automatically.',
      'In a simple blog UI, state can store the active post and render either the list or a detail view without full reload.',
      'Passing data through props makes each component reusable and keeps your app organized.',
    ],
  },
  {
    id: 2,
    title: 'How to create reusable components',
    category: 'Components',
    date: 'June 14, 2026',
    author: 'Arun Singh',
    readTime: 4,
    excerpt: 'Build clean UI with reusable BlogList, BlogCard, and BlogDetail components in React.',
    description: 'Reusable components let you separate concerns and reuse presentation logic throughout your app.',
    content: [
      'BlogList renders a collection of BlogCard items. Each BlogCard receives a blog object through props.',
      'BlogDetail receives the selected blog and displays a full view, along with a back button for navigation.',
      'Event handlers connect user actions to state updates, creating an interactive experience without page reloads.',
    ],
  },
  {
    id: 3,
    title: 'SPA navigation with conditional rendering',
    category: 'UI',
    date: 'June 18, 2026',
    author: 'Mia Chen',
    readTime: 3,
    excerpt: 'Explore how conditional rendering can switch between list and detail views in a SPA.',
    description: 'Conditional rendering is the core technique for single-page navigation in React apps.',
    content: [
      'Instead of loading a new page, the app conditionally renders the current view based on state.',
      'A selected blog ID is enough to determine whether the list view or detail view should display.',
      'This keeps the app fast and preserves the SPA experience for readers.',
    ],
  },
]

function App() {
  const [blogs] = useState(initialBlogs)
  const [selectedBlogId, setSelectedBlogId] = useState(null)

  const selectedBlog = blogs.find((blog) => blog.id === selectedBlogId)

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="app-header__panel">
          <div className="app-header__intro">
            <p className="eyebrow">Assessment 8</p>
            <h1>Simple Blog UI</h1>
            <p className="subtitle">Browse posts and view detailed stories in a polished React single-page experience.</p>
          </div>
          <div className="app-header__stats">
            <div className="stat-card">
              <strong>3</strong>
              <span>Blog posts</span>
            </div>
            <div className="stat-card">
              <strong>3</strong>
              <span>Topics</span>
            </div>
            <div className="stat-card">
              <strong>SPA</strong>
              <span>React UI</span>
            </div>
          </div>
        </div>
      </header>

      <section className="app-content">
        {selectedBlog ? (
          <BlogDetail blog={selectedBlog} onBack={() => setSelectedBlogId(null)} />
        ) : (
          <BlogList blogs={blogs} onSelect={setSelectedBlogId} />
        )}
      </section>
    </main>
  )
}

export default App
