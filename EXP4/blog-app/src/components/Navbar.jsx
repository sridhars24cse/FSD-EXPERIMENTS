import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <h2><Link to="/">My Simple Blog</Link></h2>
      <ul>
        <li><Link to="/add" className="add-btn">Add New Blog</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
