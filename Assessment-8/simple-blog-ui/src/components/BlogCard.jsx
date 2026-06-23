export default function BlogCard({ blog, onSelect }) {
  return (
    <article className="blog-card" onClick={() => onSelect(blog.id)}>
      <div className="blog-card__meta">
        <span className="blog-card__tag">{blog.category}</span>
        <span className="blog-card__date">{blog.date}</span>
      </div>
      <h3 className="blog-card__title">{blog.title}</h3>
      <p className="blog-card__excerpt">{blog.excerpt}</p>
      <div className="blog-card__footer">
        <span>{blog.readTime} min read</span>
        <button type="button" className="blog-card__button">Read more</button>
      </div>
    </article>
  )
}
