// src/components/atoms/Input/Input.jsx
import React from 'react';
import './Input.css';

// Añadimos 'onChange' y 'value'
function Input({ type = 'text', id, name, placeholder, required, className = '', value, onChange }) {
  return (
    <input
      type={type}
      id={id}
      name={name}
      placeholder={placeholder}
      required={required}
      className={`atomic-input ${className}`}
      value={value}       // <-- Añadido
      onChange={onChange} // <-- Añadido
    />
  );
}
export default Input;