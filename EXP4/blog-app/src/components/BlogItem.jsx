import React from 'react';
import { Link } from 'react-router-dom';

function BlogItem({ post, deletePost }) {
  return (
    <div className="blog-card">
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <div className="card-actions">
        <Link to={`/post/${post.id}`} className="read-more">Read More</Link>
        <button onClick={() => deletePost(post.id)} className="delete-btn">Delete</button>
      </div>
    </div>
  );
}

export default BlogItem;
