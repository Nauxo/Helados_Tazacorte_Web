import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contacto — Encuéntranos en Tazacorte, La Palma",
  description:
    "Contacta con Helados Tazacorte. Encuéntranos en Tazacorte, La Palma. Horario: Lunes a Domingo 11:00–22:00. Teléfono, email y formulario de contacto.",
};

const contactInfo = [
  { icon: "📍", label: "Dirección", value: "C/ Principal, 1, Tazacorte, 38770 La Palma, Islas Canarias", link: null },
  { icon: "📞", label: "Teléfono", value: "+34 600 000 000", link: "tel:+34600000000" },
  { icon: "✉️", label: "Email", value: "info@heladostazacorte.com", link: "mailto:info@heladostazacorte.com" },
  { icon: "🕐", label: "Horario", value: "Lunes a Domingo: 11:00 – 22:00", link: null },
];

export default function ContactoPage() {
  return (
    <div className={styles.contactoPage}>
      {/* Page Hero */}
      <div className={styles.pageHero}>
        <div className={styles.pageHeroBg} aria-hidden="true" />
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Contacto</span>
          </nav>
          <h1 className={styles.pageTitle}>
            ¡<span className="text-gradient-brand">Contáctanos</span>!
          </h1>
          <p className={styles.pageSubtitle}>
            Estamos en Tazacorte esperándote. También puedes escribirnos
            o llamarnos y te atendemos con mucho gusto.
          </p>
        </div>
        <div className={styles.pageHeroWave} aria-hidden="true">
          <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
            <path d="M0,20 C480,80 960,0 1440,60 L1440,80 L0,80 Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Contact Content */}
      <section className={`section ${styles.contactContent}`}>
        <div className="container">
          <div className={styles.contactGrid}>
            {/* Contact Form */}
            <div className={styles.formSection}>
              <h2 className={styles.sectionTitle}>Envíanos un mensaje</h2>
              <p className={styles.sectionDesc}>
                Rellena el formulario y te responderemos en menos de 24 horas.
              </p>

              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className={styles.infoSection}>
              <h2 className={styles.sectionTitle}>Dónde encontrarnos</h2>
              <p className={styles.sectionDesc}>
                En el corazón de Tazacorte, con el mar y el cielo de La Palma como fondo.
              </p>

              {/* Contact Cards */}
              <div className={styles.contactCards} role="list" aria-label="Información de contacto">
                {contactInfo.map((info) => (
                  <div key={info.label} className={styles.contactCard} role="listitem">
                    <span className={styles.contactCardIcon} aria-hidden="true">{info.icon}</span>
                    <div className={styles.contactCardInfo}>
                      <span className={styles.contactCardLabel}>{info.label}</span>
                      {info.link ? (
                        <a
                          href={info.link}
                          className={styles.contactCardValue}
                          id={`contact-info-${info.label.toLowerCase()}`}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <span className={styles.contactCardValue}>{info.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className={styles.mapWrapper} aria-label="Mapa de ubicación">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14084.356!2d-17.926!3d28.652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM5JzA3LjIiTiAxN8KwNTUnMjEuNiJX!5e0!3m2!1ses!2ses!4v1"
                  width="100%"
                  height="260"
                  style={{ border: "none", borderRadius: "var(--radius-xl)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Helados Tazacorte en Google Maps"
                />
              </div>

              {/* Social */}
              <div className={styles.socialSection}>
                <h3 className={styles.socialTitle}>Síguenos en redes</h3>
                <div className={styles.socialRow}>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={`btn btn-outline ${styles.socialBtn}`} id="contacto-instagram">
                    📸 Instagram
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={`btn btn-outline ${styles.socialBtn}`} id="contacto-facebook">
                    👍 Facebook
                  </a>
                  <a href="https://wa.me/34600000000" target="_blank" rel="noopener noreferrer" className={`btn btn-blue ${styles.socialBtn}`} id="contacto-whatsapp">
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
