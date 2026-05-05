import React, { useState, useEffect } from 'react';
import '../styling/Clock.css';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  let rawHours = time.getHours();
  const ampm = rawHours >= 12 ? 'PM' : 'AM';
  
  if (rawHours > 12) rawHours -= 12;
  if (rawHours === 0) rawHours = 12;

  const hours = rawHours.toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');

  return (
    <>
      <h2>Current Time</h2>
      
      <div className="digital-clock-container">
        <div className="time-display">
          <span>{hours}</span>
          <span className="colon">:</span>
          <span>{minutes}</span>
          <span className="colon">:</span>
          <span>{seconds}</span>
          <span className="ampm">{ampm}</span>
        </div>
      </div>
    </>
  );
}

export default Clock;
