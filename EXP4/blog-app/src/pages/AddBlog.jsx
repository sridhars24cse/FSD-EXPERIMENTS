import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddBlog({ addPost }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !content) {
      alert("Please fill all fields");
      return;
    }
    const newPost = { title, description, content };
    addPost(newPost);
    navigate('/');
  };

  return (
    <div className="page-content">
      <h1>Add New Blog</h1>
      <form onSubmit={handleSubmit} className="add-blog-form">
        <div className="form-group">
          <label>Title</label>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="Enter blog title" 
          />
        </div>
        <div className="form-group">
          <label>Short Description</label>
          <input 
            type="text" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Enter short description" 
          />
        </div>
        <div className="form-group">
          <label>Content</label>
          <textarea 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            placeholder="Enter blog content" 
            rows="5"
          ></textarea>
        </div>
        <button type="submit" className="submit-btn">Add Blog</button>
      </form>
    </div>
  );
}

export default AddBlog;
