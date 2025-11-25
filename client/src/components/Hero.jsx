import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="subtitle">Nueva Colección</span>
          <h2>Nido Textil Atelier</h2>
          <p>
            Accesorios textiles hechos a mano con amor y delicadeza. 
            Diseños únicos para organizar tu vida con estilo.
          </p>
          <a href="#gallery" className="btn btn-primary">Ver Colección</a>
        </div>
        <div className="hero-image">
          <img src="/ChatGPT Image 25 nov 2025, 17_51_32.png" alt="Nido Textil Atelier Artesanía" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
