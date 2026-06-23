export default function BlogDetail({ blog, onBack }) {
  return (
    <div className="blog-detail">
      <button type="button" className="blog-detail__back" onClick={onBack}>
        ← Back to posts
      </button>
      <div className="blog-detail__header">
        <span className="blog-detail__tag">{blog.category}</span>
        <span className="blog-detail__date">{blog.date}</span>
      </div>
      <h2 className="blog-detail__title">{blog.title}</h2>
      <p className="blog-detail__description">{blog.description}</p>
      <div className="blog-detail__body">
        {blog.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <div className="blog-detail__meta">
        <span>Author: {blog.author}</span>
        <span>{blog.readTime} min read</span>
      </div>
    </div>
  )
}
