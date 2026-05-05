import React from 'react';
import { useParams, Link } from 'react-router-dom';

function BlogDetails({ posts }) {
  const { id } = useParams();
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) {
    return <div className="page-content"><h2>Post not found</h2><Link to="/" className="back-link">&larr; Back to Home</Link></div>;
  }

  return (
    <div className="page-content">
      <Link to="/" className="back-link">&larr; Back to Home</Link>
      <div className="blog-detail">
        <h2>{post.title}</h2>
        <p className="description"><em>{post.description}</em></p>
        <div className="content">
          <p>{post.content}</p>
        </div>
      </div>
    </div>
  );
}

export default BlogDetails;
