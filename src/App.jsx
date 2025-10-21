// src/App.jsx

// --- IMPORTS ESENCIALES ---
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Importa tus componentes de página
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import NosotrosPage from './pages/NosotrosPage.jsx';
import ContactoPage from './pages/ContactoPage.jsx';
import ProductosPage from './pages/ProductosPage.jsx';
import CarritoPage from './pages/CarritoPage.jsx'; // Asegúrate de haber creado esta página

// Importa tus organismos de Layout (Header/Footer genéricos)
import Header from './components/organisms/Header/Header.jsx';
import Footer from './components/organisms/Footer/Footer.jsx';
import ProtectedRoute from './components/molecules/ProtectedRoute.jsx'; // El "Guardia"

// ¡NO importamos style.css aquí! Se importa dentro de DefaultLayout
// --- FIN DE IMPORTS ---

function App() {
  return (
    <Routes>
      {/* RUTA PÚBLICA: El login. */}
      <Route path="/login" element={<LoginPage />} />

      {/* RUTAS PROTEGIDAS: Todo lo demás */}
      <Route
        path="/*" // Cualquier otra ruta (incluyendo "/")
        element={
          <ProtectedRoute> {/* Vigilada por el Guardia */}
            <DefaultLayout />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

// --- LAYOUT PARA PÁGINAS PROTEGIDAS ---
function DefaultLayout() {
  // Importa y aplica el CSS SOLO para este layout
  document.body.className = 'default-layout-body'; // Aplica clase para fondo

  return (
    <>
      <Header />
      {/* Las rutas anidadas dentro del layout */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/productos" element={<ProductosPage />} />
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/carrito" element={<CarritoPage />} />
        {/* Aquí puedes añadir más rutas protegidas */}
      </Routes>
      <Footer />
    </>
  );
}
// --- FIN DE LAYOUT ---

export default App;