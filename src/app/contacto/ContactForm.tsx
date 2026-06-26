"use client";

import styles from "./page.module.css";

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("Form submitted:", data);
    alert("¡Gracias por tu mensaje! Te responderemos en menos de 24 horas. 🍦");
  };

  return (
    <form
      className={styles.contactForm}
      id="contact-form"
      aria-label="Formulario de contacto"
      onSubmit={handleSubmit}
    >
      <div className={styles.formRow}>
        <div className="form-group">
          <label htmlFor="contact-nombre" className="form-label">
            Nombre *
          </label>
          <input
            type="text"
            id="contact-nombre"
            name="nombre"
            className="form-input"
            placeholder="Tu nombre completo"
            required
            autoComplete="name"
          />
        </div>
        <div className="form-group">
          <label htmlFor="contact-email" className="form-label">
            Email *
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            className="form-input"
            placeholder="tu@email.com"
            required
            autoComplete="email"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="contact-telefono" className="form-label">
          Teléfono
        </label>
        <input
          type="tel"
          id="contact-telefono"
          name="telefono"
          className="form-input"
          placeholder="+34 600 000 000"
          autoComplete="tel"
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-asunto" className="form-label">
          Asunto *
        </label>
        <select
          id="contact-asunto"
          name="asunto"
          className="form-select"
          required
        >
          <option value="">Selecciona un asunto</option>
          <option value="info">Información general</option>
          <option value="pedido">Pedido especial / Evento</option>
          <option value="sugerencia">Sugerencia de sabor</option>
          <option value="prensa">Prensa / Colaboración</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="contact-mensaje" className="form-label">
          Mensaje *
        </label>
        <textarea
          id="contact-mensaje"
          name="mensaje"
          className="form-textarea"
          placeholder="Cuéntanos en qué podemos ayudarte..."
          required
          rows={5}
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-lg"
        id="contact-submit"
        style={{ width: "100%" }}
      >
        Enviar Mensaje
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      </button>
    </form>
  );
}
