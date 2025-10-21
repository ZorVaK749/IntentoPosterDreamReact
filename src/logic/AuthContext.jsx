// src/logic/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. Importa tus funciones de validación que ya probamos
import { validarRUT, validarEmail } from './validation.js';

const AuthContext = createContext();

// 2. Un "hook" simple para usar el contexto fácilmente
export function useAuth() {
  return useContext(AuthContext);
}

// 3. El componente "Proveedor" que envuelve la App
export function AuthProvider({ children }) {
  const [usuarioActual, setUsuarioActual] = useState(null);
  const navigate = useNavigate();

  // 4. Lógica de tu auth.js: Cargar usuarios y crear admin al inicio
  useEffect(() => {
    // Revisa si ya hay alguien en sessionStorage al cargar la app
    const storedUser = sessionStorage.getItem('usuarioActual');
    if (storedUser) {
      setUsuarioActual(JSON.parse(storedUser));
    }

    // Crea el admin por defecto si no existe
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const adminEmail = 'admin@posterdream.com';
    if (!usuarios.some(u => u.email === adminEmail)) {
      usuarios.push({
        id: Date.now(),
        nombre: 'Admin',
        email: adminEmail,
        password: '123456',
        rut: '12345678-9',
        isAdmin: true
      });
      localStorage.setItem('usuarios', JSON.stringify(usuarios));
    }
  }, []);

  // 5. Función de Login (de tu auth.js)
  const login = (email, password) => {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuario = usuarios.find(user => user.email === email && user.password === password);

    if (usuario) {
      sessionStorage.setItem('usuarioActual', JSON.stringify(usuario));
      setUsuarioActual(usuario);
      alert('Login exitoso.');
      // Redirige al Home (o admin) después de loguear
      if (usuario.isAdmin) {
        navigate('/admin'); // (Crearemos esta ruta después)
      } else {
        navigate('/'); // Redirige a la Home
      }
      return true;
    } else {
      alert('Usuario o contraseña incorrectos.');
      return false;
    }
  };

  // 6. Función de Registro (de tu auth.js)
  const register = (userData) => {
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    // Validaciones (usamos las funciones de validation.js)
    if (!validarEmail(userData.email)) {
      alert('El correo debe ser de dominio @duocuc.cl, @profesor.duocuc.cl o @gmail.com.');
      return;
    }
    if (userData.password !== userData.confirmPassword) {
      alert('Las contraseñas no coinciden.');
      return;
    }
    if (!validarRUT(userData.rut)) {
      alert('El RUN ingresado no es válido.');
      return;
    }
    if (usuarios.some(u => u.email === userData.email)) {
      alert('El correo ya está registrado.');
      return;
    }

    // Crea el usuario
    const nuevoUsuario = {
      id: Date.now(),
      nombre: userData.nombre,
      email: userData.email,
      password: userData.password,
      rut: userData.rut,
      direccion: userData.direccion,
      isAdmin: false
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    alert('Registro exitoso. Ahora puedes iniciar sesión.');
  };

  // 7. Función de Logout
  const logout = () => {
    sessionStorage.removeItem('usuarioActual');
    setUsuarioActual(null);
    navigate('/login'); // Manda al login al salir
  };

  // 8. Pasa todas las funciones y el estado al resto de la app
  const value = {
    usuarioActual,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}