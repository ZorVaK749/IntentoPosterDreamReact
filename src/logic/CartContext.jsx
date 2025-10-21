// src/logic/CartContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();
export function useCart() { return useContext(CartContext); }

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([]);
  const [itemCount, setItemCount] = useState(0); // ESTADO PARA EL CONTADOR

  // Cargar del localStorage al iniciar la app
  useEffect(() => {
    const carritoGuardado = JSON.parse(localStorage.getItem('carrito')) || [];
    setCarrito(carritoGuardado);
  }, []);

  // ¡LÓGICA DEL CONTADOR! Se ejecuta cada vez que 'carrito' cambia
  useEffect(() => {
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    setItemCount(totalItems);
  }, [carrito]);

  const guardarCarrito = (nuevoCarrito) => {
    localStorage.setItem('carrito', JSON.stringify(nuevoCarrito));
    setCarrito(nuevoCarrito);
  };

  const agregarAlCarrito = (producto) => {
    const existe = carrito.find(item => item.id === producto.id);
    let nuevoCarrito;
    if (existe) {
      nuevoCarrito = carrito.map(item =>
        item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
      );
    } else {
      nuevoCarrito = [...carrito, { ...producto, cantidad: 1 }];
    }
    guardarCarrito(nuevoCarrito);
    alert('Producto añadido al carrito');
  };

  const eliminarDelCarrito = (productoId) => {
    const nuevoCarrito = carrito.filter(item => item.id !== productoId);
    guardarCarrito(nuevoCarrito);
  };

  const vaciarCarrito = () => {
    if (confirm('¿Estás seguro de vaciar el carrito?')) {
      guardarCarrito([]);
    }
  };

  const actualizarCantidad = (productoId, cantidad) => {
    if (cantidad < 1) {
      eliminarDelCarrito(productoId);
      return;
    }
    const nuevoCarrito = carrito.map(item => 
      item.id === productoId ? { ...item, cantidad: cantidad } : item
    );
    guardarCarrito(nuevoCarrito);
  };

  const value = {
    carrito,
    itemCount, // <-- PASAMOS EL CONTADOR
    agregarAlCarrito,
    eliminarDelCarrito,
    vaciarCarrito,
    actualizarCantidad
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}