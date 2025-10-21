// src/pages/ContactoPage.jsx
import React from 'react';
import '../css/style.css'; // Asegúrate de que los estilos de 'contact-main' etc. estén aquí

function ContactoPage() {
  return (
    <main className="contact-main">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h2>Contáctanos</h2>
          <p>¿Tienes alguna duda o quieres enviarnos un mensaje? Completa el formulario abajo.</p>
          <form className="contact-form" action="#" method="post">
            <label htmlFor="name">Nombre:</label>
            <input type="text" id="name" name="name" required />

            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" required />

            <label htmlFor="message">Mensaje:</label>
            <textarea id="message" name="message" required></textarea>

            <button type="submit" className="cta-button">Enviar</button>
          </form>
        </div>
      </section>   
    </main>
  );
}
export default ContactoPage;