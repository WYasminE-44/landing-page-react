import React from 'react';
import './HeroSearch.css';

const HeroSearch = () => {
  return (
    <div className="hero-search-box">
      <input type="text" placeholder="Enter any destinations" />
      <button className="hero-search-btn">➔</button>
    </div>
  );
};

export default HeroSearch;