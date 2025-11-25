import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container about-container">
        <div className="about-image">
          <img src="/hilos.jpg" alt="Hilos y materiales artesanales" />
        </div>
        <div className="about-content">
          <span className="subtitle">Sobre Mí</span>
          <h2>Artesanía con Alma</h2>
          <p>
            Hola, soy la creadora detrás de NIDO TEXTIL ATELIER. 
            Cada pieza que ves aquí ha sido confeccionada a mano en mi pequeño taller, 
            poniendo atención en cada costura y detalle.
          </p>
          <p>
            Mi filosofía se basa en el "Slow Fashion": crear accesorios duraderos, 
            atemporales y funcionales que te acompañen en tu día a día. 
            Utilizo telas de alta calidad y diseños pensados para simplificar y embellecer tu vida.
          </p>
          <div className="values">
            <div className="value-item">
              <h4>Hecho a Mano</h4>
              <p>Piezas únicas con acabados perfectos.</p>
            </div>
            <div className="value-item">
              <h4>Diseño Funcional</h4>
              <p>Belleza que sirve a un propósito.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
