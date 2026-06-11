import React from "react";

function BlogDetail({ blog, onBack }) {
  return (
    <div className="blog-detail">
      <button className="back-btn" onClick={onBack}>
        ← Back to Blogs
      </button>

      <img src={blog.image} alt={blog.title} />

      <div className="detail-content">
        <span>{blog.date}</span>
        <h1>{blog.title}</h1>
        <h3>Written by {blog.author}</h3>
        <p>{blog.content}</p>
      </div>
    </div>
  );
}

export default BlogDetail;