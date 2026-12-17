import React from 'react';
import './Sidebar.css';
import logoFacebook from './fbIcon.png'; 
import logoTwitter from './twitter.png';
import logoInstagram from './instagram.png';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-top-search">
        <div className="search-wrapper">
          <input type="text" placeholder="SEARCH" />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      <div className="sidebar-icons">
        <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon">
          <img src={logoFacebook} alt="Facebook" className="social-img" />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon">
         <img src={logoTwitter} alt="Facebook" className="social-img" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon">
         <img src={logoInstagram} alt="Facebook" className="social-img" />
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;