// src/components/organisms/RegisterForm/RegisterForm.jsx
import React, { useState } from 'react';
import { useAuth } from '../../../logic/AuthContext.jsx'; // Importa el cerebro
import FormGroup from '../../molecules/FormGroup/FormGroup.jsx';
import Button from '../../atoms/Button/Button.jsx'; 
import './RegisterForm.css';

function RegisterForm() {
  const { register } = useAuth(); // Saca la función register
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    rut: '',
    direccion: ''
  });

  // Manejador genérico para todos los inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    register(formData); // Llama a la lógica de registro
  };

  return (
    <div className="register-container">
      <form id="registerForm" onSubmit={handleSubmit}>
        <h2>Registro de Usuario</h2>

        <FormGroup label="Nombre y Apellido" type="text" id="nombre" name="nombre" required onChange={handleChange} />
        <FormGroup label="Email" type="email" id="email" name="email" required onChange={handleChange} />
        <FormGroup label="Contraseña" type="password" id="password" name="password" required onChange={handleChange} />
        <FormGroup label="Confirme Contraseña" type="password" id="confirmPassword" name="confirmPassword" required onChange={handleChange} />
        <FormGroup label="RUT" type="text" id="rut" name="rut" placeholder="Ej: 12345678-9" required onChange={handleChange} />
        <FormGroup label="Direccion" type="text" id="direccion" name="direccion" required onChange={handleChange} />

        <Button type="submit">
          Registrarse
        </Button>
      </form>
    </div>
  );
}
export default RegisterForm;