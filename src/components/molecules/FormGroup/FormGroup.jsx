// src/components/molecules/FormGroup/FormGroup.jsx
import React from 'react';
import Input from '../../atoms/Input/Input.jsx';
import './FormGroup.css';

// Añadimos 'onChange' y 'name' a las props
function FormGroup({ label, type, id, name, placeholder, required, onChange }) {
  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <Input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        required={required}
        onChange={onChange} // <--- ¡LO PASAMOS AQUÍ!
      />
    </div>
  );
}
export default FormGroup;