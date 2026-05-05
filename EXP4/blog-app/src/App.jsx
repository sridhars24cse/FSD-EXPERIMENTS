import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddBlog from './pages/AddBlog';
import BlogDetails from './pages/BlogDetails';
import { blogPosts as initialData } from './data/dummyData';
import './App.css';

function App() {
  const [posts, setPosts] = useState(initialData);

  const addPost = (newPost) => {
    // Generate a simple ID
    newPost.id = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
    setPosts([...posts, newPost]);
  };

  const deletePost = (id) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home posts={posts} deletePost={deletePost} />} />
            <Route path="/add" element={<AddBlog addPost={addPost} />} />
            <Route path="/post/:id" element={<BlogDetails posts={posts} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
