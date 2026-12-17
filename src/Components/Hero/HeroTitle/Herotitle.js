import React from 'react';
import './Herotitle.css';

const HeroTitle = () => {
  return (
    <>
      <h1 className="hero-title">
        Visit Your<br />
        Favourite beaches<br />
        in Cancún
      </h1>
      
      <div className="hero-promo">
        <h2>GET 50% OFF</h2>
        <p>Enter Voucher Code <span className="voucher-code">TravelstoCancún</span></p>
      </div>
    </>
  );
};

export default HeroTitle;