import React from 'react';
import './Hero.css';
import HeroSearch from './HeroSearch/HeroSearch';
import HeroTitle from './HeroTitle/Herotitle';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <HeroTitle />
        <HeroSearch />
      </div>
    </section>
  );
};

export default Hero;