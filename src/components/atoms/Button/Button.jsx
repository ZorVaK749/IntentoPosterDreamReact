// src/components/atoms/Button/Button.jsx
import React from 'react';
import './Button.css';

// Añadimos 'className' a las props
function Button({ children, type = 'button', onClick, className = '' }) {
  return (
    <button 
      type={type} 
      // Combinamos la clase base con la clase personalizada
      className={`atomic-button ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
export default Button;