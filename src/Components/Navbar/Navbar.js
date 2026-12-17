import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [enlaceActivo, setEnlaceActivo] = useState('HOME');
  const manejarClic = (nombreEnlace) => {
    setEnlaceActivo(nombreEnlace);
    console.log(`Pestaña activa cambiada a: ${nombreEnlace}`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        TRAVEL <span className="logo-italic">with Us</span>
      </div>
      
      <ul className="navbar-links">
        <li>
          <button 
            className={`nav-btn ${enlaceActivo === 'HOME' ? 'active' : ''}`} 
            onClick={() => manejarClic('HOME')}
          >
            HOME
          </button>
        </li>
        <li>
          <button 
            className={`nav-btn ${enlaceActivo === 'ABOUT US' ? 'active' : ''}`} 
            onClick={() => manejarClic('ABOUT US')}
          >
            ABOUT US
          </button>
        </li>
        <li>
          <button 
            className={`nav-btn ${enlaceActivo === 'BOOKING' ? 'active' : ''}`} 
            onClick={() => manejarClic('BOOKING')}
          >
            BOOKING
          </button>
        </li>
        <li>
          <button 
            className={`nav-btn ${enlaceActivo === 'CONTACT US' ? 'active' : ''}`} 
            onClick={() => manejarClic('CONTACT US')}
          >
            CONTACT US
          </button>
        </li>
      </ul> 
    </nav>
  );
};

export default Navbar;