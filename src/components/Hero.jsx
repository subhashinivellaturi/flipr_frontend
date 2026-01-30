import React from 'react';
import '../styles/Hero.css';
import heroImage from '../assets/images/hero/young-couple-examining-blueprints-with-real-estate-agent-while-buying-new-home 1.svg';

const Hero = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="hero-overlay">
        <div className="container text-center">
          <h1 className="hero-title">Welcome to Our Portfolio</h1>
          <p className="hero-subtitle">Showcasing our best projects and happy clients</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
