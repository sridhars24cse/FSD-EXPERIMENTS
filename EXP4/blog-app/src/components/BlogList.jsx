import React from 'react';
import BlogItem from './BlogItem';

function BlogList({ posts, deletePost }) {
  if (posts.length === 0) {
    return <p>No blogs available. Please add a new blog.</p>;
  }

  return (
    <div className="blog-list">
      {posts.map((post) => (
        <BlogItem key={post.id} post={post} deletePost={deletePost} />
      ))}
    </div>
  );
}

export default BlogList;
