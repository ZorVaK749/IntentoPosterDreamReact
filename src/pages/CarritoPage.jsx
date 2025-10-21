// src/pages/CarritoPage.jsx
import React from 'react';
import { useCart } from '../logic/CartContext.jsx'; // Importa el cerebro
import Button from '../components/atoms/Button/Button.jsx';
import './CarritoPage.css'; // CSS nuevo

function CarritoPage() {
  // Saca la lógica del cerebro
  const { carrito, eliminarDelCarrito, vaciarCarrito, actualizarCantidad } = useCart();

  const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  return (
    <div className="cart-outer">
      <h2>Carrito de Compras</h2>
      <div className="cart-super-container">
        <div className="cart-main">
          <div className="cart-items">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Nombre</th>
                  <th>Cantidad</th>
                  <th>Precio</th>
                  <th>Subtotal</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {carrito.map(item => (
                  <tr key={item.id}>
                    <td><img src={item.imagen} alt={item.nombre} /></td>
                    <td>{item.nombre}</td>
                    <td>
                      <input 
                        type="number" 
                        min="1" 
                        value={item.cantidad} 
                        className="cantidad-input"
                        onChange={(e) => actualizarCantidad(item.id, parseInt(e.target.value))}
                      />
                    </td>
                    <td>${item.precio.toLocaleString('es-CL')}</td>
                    <td>${(item.precio * item.cantidad).toLocaleString('es-CL')}</td>
                    <td>
                      <button onClick={() => eliminarDelCarrito(item.id)} className="delete-item">
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {carrito.length === 0 && (
              <div className="cart-empty">🛒 Tu carrito está vacío</div>
            )}
          </div>

          <aside className="cart-summary">
            <h3>Resumen</h3>
            <p>Total: <span>${total.toLocaleString('es-CL')}</span></p>
            <Button onClick={vaciarCarrito} className="cart-btn vaciar">
              Vaciar carrito
            </Button>
            <Button onClick={() => alert('¡Gracias por tu compra!')} className="cart-btn comprar">
              Comprar ahora
            </Button>
          </aside>
        </div>
      </div>
    </div>
  );
}
export default CarritoPage;