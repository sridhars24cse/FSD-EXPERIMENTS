import React, { useContext } from 'react';
import { UserContext } from '../App';
import '../styling/Navbar.css';

function Navbar() {
  const { userName } = useContext(UserContext);

  return (
    <nav className="navbar">
      <h1>Dashboard Platform</h1>
      
      <div className="user-section">
        <div className="user-greeting">
          Welcome, <strong>{userName}</strong>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
