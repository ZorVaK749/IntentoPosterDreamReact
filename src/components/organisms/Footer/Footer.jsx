// src/components/organisms/Footer/Footer.jsx
import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2025 PosterDream. Todos los derechos reservados.</p>
        <div className="footer-links">
          <a href="#">Términos de Servicio</a>
          <a href="#">Política de Privacidad</a>
          <a href="#">Soporte</a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;