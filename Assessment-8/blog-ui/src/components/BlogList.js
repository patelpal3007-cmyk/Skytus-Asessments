import React from "react";
import BlogCard from "./BlogCard";

function BlogList({ blogs, onSelectBlog }) {
  return (
    <div className="blog-list">
      {blogs.length === 0 ? (
        <h2 className="no-blog">No blog posts available</h2>
      ) : (
        blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            onSelectBlog={onSelectBlog}
          />
        ))
      )}
    </div>
  );
}

export default BlogList;