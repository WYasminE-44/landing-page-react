import React from 'react';
import './Stats.css';

const Stats = () => {
  return (
    <div className="stats-container">
      
      <div className="stat-box">
        <div className="stat-number">Most Famous</div>
        <div className="stat-text">
          <h3>PLAYA DELFINES</h3>
          <p>AROUND THE CANCÚN</p>
        </div>
        <button className="stat-arrow-btn">➔</button>
      </div>

    
      <div className="stat-box">
        <div className="stat-number">More Relaxing</div>
        <div className="stat-text">
          <h3>PLAYA LANGOSTA</h3>
          <p>AROUND THE CANCÚN</p>
        </div>
        <button className="stat-arrow-btn">➔</button>
      </div>
    </div>
  );
};

export default Stats;