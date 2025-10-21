// src/components/molecules/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../logic/AuthContext.jsx';

function ProtectedRoute({ children }) {
  const { usuarioActual } = useAuth();

  if (!usuarioActual) {
    // ¡No estás logueado! Te redirige al login.
    return <Navigate to="/login" replace />;
  }

  // Estás logueado, puedes ver la página.
  return children;
}

export default ProtectedRoute;