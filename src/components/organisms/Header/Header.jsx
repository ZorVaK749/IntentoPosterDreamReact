// src/components/organisms/Header/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../logic/AuthContext.jsx';
import { useCart } from '../../../logic/CartContext.jsx'; // 1. Importa el hook del carrito
import './Header.css';

function Header() {
  const { usuarioActual, logout } = useAuth();
  const { itemCount } = useCart(); // 2. Saca el contador del cerebro

  return (
    <header>
      <div className="logo"></div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/productos">Productos</Link></li>
          <li><Link to="/nosotros">Nosotros</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>

          {usuarioActual ? (
            <>
              {/* 3. Muestra el contador del carrito */}
              <li><Link to="/carrito">Carrito ({itemCount})</Link></li> 
              {usuarioActual.isAdmin && <li><Link to="/admin">Admin</Link></li>}
              <li><a href="#" onClick={logout}>Salir</a></li>
            </>
          ) : (
            <li><Link to="/login">Login/Registro</Link></li>
          )}
        </ul>
      </nav>
    </header>
  );
}
export default Header;