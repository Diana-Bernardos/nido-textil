import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          <h3>NIDO TEXTIL</h3>
          <span>ATELIER</span>
        </div>
        <div className="copyright">
          <p>&copy; {new Date().getFullYear()} Nido Textil Atelier. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
