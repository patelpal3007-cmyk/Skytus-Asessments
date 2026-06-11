import React from "react";

function BlogCard({ blog, onSelectBlog }) {
  return (
    <div className="blog-card" onClick={() => onSelectBlog(blog)}>
      <img src={blog.image} alt={blog.title} />

      <div className="blog-card-content">
        <span className="date">{blog.date}</span>
        <h2>{blog.title}</h2>
        <p>{blog.description}</p>
        <h4>By {blog.author}</h4>
        <button>Read More</button>
      </div>
    </div>
  );
}

export default BlogCard;