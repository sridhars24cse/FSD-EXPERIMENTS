import React, { useContext, useState } from 'react';
import { UserContext } from '../App';
import '../styling/Settings.css';

function Settings() {
  const { userName, setUserName, theme, setTheme } = useContext(UserContext);
  const [inputValue, setInputValue] = useState(userName);

  const saveName = () => {
    if (inputValue.trim() !== '') {
      setUserName(inputValue);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') saveName();
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div style={{ width: '100%', textAlign: 'center' }}>
      <h2 style={{ 
        marginBottom: '2rem', 
        fontSize: '1.5rem', 
        fontWeight: 600, 
        color: theme === 'light' ? '#334155' : '#94a3b8' 
      }}>
        Dashboard Controls
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', width: '100%' }}>
        <div className="settings-box" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <input 
            type="text" 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)} 
            onKeyDown={handleKeyPress}
            placeholder="New user name..."
            style={{ flex: 1 }}
          />
          <button onClick={saveName} style={{ minWidth: '120px' }}>Update Name</button>
        </div>
        
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          style={{ width: '100%', padding: '1rem', fontSize: '1.2rem', marginTop: '1rem' }}
        >
          {theme === 'dark' ? '🌞 Switch to Light Mode' : '🌙 Switch to Dark Mode'}
        </button>
      </div>
    </div>
  );
}

export default Settings;
