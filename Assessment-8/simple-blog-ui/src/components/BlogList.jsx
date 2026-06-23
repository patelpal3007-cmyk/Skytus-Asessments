import BlogCard from './BlogCard.jsx'

export default function BlogList({ blogs, onSelect }) {
  return (
    <div className="blog-list">
      <div className="blog-list__intro">
        <h2>Latest Posts</h2>
        <p>Browse blog cards and click any post to view details without leaving the page.</p>
      </div>
      <div className="blog-list__grid">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} onSelect={onSelect} />
        ))}
      </div>
    </div>
  )
}
