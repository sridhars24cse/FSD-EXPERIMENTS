import React, { useState, createContext, useEffect } from 'react';
import Navbar from './components/Navbar';
import Clock from './components/Clock';
import Settings from './components/Settings';
import './styling/index.css';

export const UserContext = createContext();

function App() {
  const [userName, setUserName] = useState("Student");
  
  // Theme state that persists via UserContext
  const [theme, setTheme] = useState("dark");

  // Read initial theme preference from localstorage if desired
  useEffect(() => {
    const saved = localStorage.getItem('themePref');
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('themePref', theme);
  }, [theme]);

  return (
    <UserContext.Provider value={{ userName, setUserName, theme, setTheme }}>
      <div className={`app-container ${theme}`}>
        <Navbar />
        
        <main className="main-content">
          <div className="card clock-card">
            <Clock />
          </div>
          {/* Dashboard controls fully replace the Todo component */}
          <div className="card settings-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Settings />
          </div>
        </main>
        
      </div>
    </UserContext.Provider>
  );
}

export default App;
