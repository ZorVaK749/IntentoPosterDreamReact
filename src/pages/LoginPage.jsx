// src/pages/LoginPage.jsx
import React, { useEffect } from 'react'; // Importa useEffect
import LoginForm from '../components/organisms/LoginForm/LoginForm.jsx';
import RegisterForm from '../components/organisms/RegisterForm/RegisterForm.jsx';
import '../css/stylelogin.css'; 

function LoginPage() {

  // Efecto para limpiar clases del body al montar/desmontar
  useEffect(() => {
    // Al entrar a esta página, limpia cualquier clase del body
    document.body.className = '';
    // Opcional: añade una clase específica si la necesitas
    document.body.classList.add('login-page-body');

    // Al salir de esta página, limpia la clase específica del login
    return () => {
      document.body.classList.remove('login-page-body');
    };
  }, []); // El array vacío asegura que se ejecute solo al montar/desmontar

  return (
    <>
      <header>
        <div className="logo"></div>
        <LoginForm />
      </header>

      <main>
        {/* Cambiamos la clase 'hero' por una específica para evitar conflicto */}
        <div className="login-main-container">
          <div className="banner">
            <h3>Donde tus sueños pueden convertirse en el poster perfecto para tu pared. <br /> Descubre nuestra colección exclusiva y decora tus espacios con estilo.</h3>
          </div>
          <RegisterForm />
        </div>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2025 PosterDream. Todos los derechos reservados.</p>
          <div className="footer-links">
            <a href="#">Términos de Servicio</a>
            <a href="#">Política de Privacidad</a>
            <a href="#">Soporte</a>
            {/* Quitamos Contacto aquí si no va */}
          </div>
        </div>
      </footer>
    </>
  );
}
export default LoginPage;