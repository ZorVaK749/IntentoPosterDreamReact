// src/components/organisms/LoginForm/LoginForm.jsx
import React, { useState } from 'react';
import { useAuth } from '../../../logic/AuthContext.jsx'; // Importa el cerebro
import Input from '../../atoms/Input/Input.jsx';
import Button from '../../atoms/Button/Button.jsx'; 
import './LoginForm.css';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth(); // Saca la función login del cerebro

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password); // Llama a la lógica de login
  };

  return (
    // Usamos <form> para manejar el 'submit'
    <form className="loginNav" onSubmit={handleSubmit}>
      <div className="correo">
        <p>Correo</p>
        <Input 
          type="email" 
          className="login-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)} // Captura el email
          required
        />
      </div>
      <div className="contrasena">
        <p>Contraseña</p>
        <Input 
          type="password" 
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)} // Captura la pass
          required
        />
        <a href="#">¿Has olvidado tu contraseña?</a>
      </div>
      <div>
        <Button type="submit" className="BtnIngresar">
          Ingresar
        </Button>
      </div>
    </form>
  );
}
export default LoginForm;