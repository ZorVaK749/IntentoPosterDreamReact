// src/pages/ProductosPage.jsx
import React, { useState } from 'react';
import { productos as allProducts } from '../logic/productData.js'; // Importa tus productos
import ProductCard from '../components/atoms/ProductCard/ProductCard.jsx';
import '../css/style.css'; // Para el 'productos-grid' y 'filtros-categorias'

function ProductosPage() {
  // Estado para la categoría de filtro, 'todos' por defecto
  const [filtro, setFiltro] = useState('todos');

  // Lógica de filtrado (de tu productos.js)
  const productosFiltrados = filtro === 'todos'
    ? allProducts
    : allProducts.filter(p => p.categoria === filtro);

  return (
    <main>
      <section className="productos-hero">
        <h1>Nuestros Posters</h1>
        <p>Descubre nuestra colección exclusiva</p>
      </section>

      <div className="filtros-categorias">
        <button onClick={() => setFiltro('todos')} className={filtro === 'todos' ? 'filtro-btn active' : 'filtro-btn'}>Todos</button>
        <button onClick={() => setFiltro('games')} className={filtro === 'games' ? 'filtro-btn active' : 'filtro-btn'}>Videojuegos</button>
        <button onClick={() => setFiltro('terror')} className={filtro === 'terror' ? 'filtro-btn active' : 'filtro-btn'}>Terror</button>
        <button onClick={() => setFiltro('anime')} className={filtro === 'anime' ? 'filtro-btn active' : 'filtro-btn'}>Anime</button>
        <button onClick={() => setFiltro('clasicas')} className={filtro === 'clasicas' ? 'filtro-btn active' : 'filtro-btn'}>Películas Clásicas</button>
      </div>

      <div className="productos-grid">
        {productosFiltrados.map(producto => (
          <ProductCard key={producto.id} producto={producto} />
        ))}
      </div>
    </main>
  );
}
export default ProductosPage;