// src/components/atoms/ProductCard/ProductCard.jsx
import React from 'react';
import Button from '../Button/Button.jsx';
import './ProductCard.css';

// 'producto' es el objeto que recibimos
function ProductCard({ producto }) {

  const handleAddToCart = () => {
    // Lógica del carrito (de tu 'productos.js') la añadiremos después
    alert('Añadido al carrito (lógica pendiente)');
  };

  return (
    <div className="producto-card">
      <img src={producto.imagen} alt={producto.nombre} className="producto-imagen" />
      <div className="producto-info">
        <h3>{producto.nombre}</h3>
        <p>${producto.precio.toLocaleString('es-CL')}</p>
        <Button onClick={handleAddToCart} className="btn-anadir">
          Añadir al carrito
        </Button>
      </div>
    </div>
  );
}
export default ProductCard;