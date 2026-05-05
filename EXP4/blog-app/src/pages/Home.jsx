import React from 'react';
import BlogList from '../components/BlogList';

function Home({ posts, deletePost }) {
  return (
    <div className="page-content">
      <h1>Latest Posts</h1>
      <BlogList posts={posts} deletePost={deletePost} />
    </div>
  );
}

export default Home;
