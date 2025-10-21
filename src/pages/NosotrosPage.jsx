// src/pages/NosotrosPage.jsx
import React from 'react';
import '../css/style.css'; // Asegúrate de que los estilos de 'about-hero' etc. estén aquí

function NosotrosPage() {
  return (
    <main>
      <section className="about-hero">
        <h1>Sobre PosterDream</h1>
        <p>Transformando sueños en arte para tus paredes desde 2020</p>
      </section>

      <div className="about-content">
        <section className="about-section">
          <h2>Nuestra Historia</h2>
          <p>PosterDream nació en 2020 del amor por los posters y arte. Todo comenzó cuando nuestro fundador, Vicente, quería decorar su nuevo apartamento...</p>
        </section>

        <section className="about-section team-section">
          <h2>Nuestro Equipo</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-photo">M</div>
              <h3>Matias Espinoza</h3>
              <p>Director de Arte</p>
            </div>
            <div className="team-member">
              <div className="member-photo">I</div>
              <h3>Ian Badilla</h3>
              <p>Diseñador Gráfico</p>
            </div>
            <div className="team-member">
              <div className="member-photo">M</div>
              <h3>Martin Villarroel</h3>
              <p>Community Manager</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
export default NosotrosPage;