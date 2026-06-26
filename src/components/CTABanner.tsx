"use client";

import Link from "next/link";
import styles from "./CTABanner.module.css";

export default function CTABanner() {
  return (
    <section
      id="cta-banner"
      className={styles.ctaBanner}
      aria-label="Llamada a la acción"
    >
      {/* Background Decorations */}
      <div className={styles.decorLeft} aria-hidden="true">🍦</div>
      <div className={styles.decorRight} aria-hidden="true">🍓</div>
      <div className={styles.decorCenter} aria-hidden="true">✨</div>

      <div className="container">
        <div className={styles.ctaContent}>
          <div className={styles.ctaText}>
            <span className={styles.ctaEmoji} aria-hidden="true">🌴</span>
            <h2 className={styles.ctaTitle}>
              Ven a visitarnos en
              <br />
              <span className={styles.ctaHighlight}>Tazacorte, La Palma</span>
            </h2>
            <p className={styles.ctaSubtitle}>
              Abiertos todos los días de 11:00 a 22:00. Encuéntranos en el
              centro de Tazacorte y vive la experiencia de nuestros helados frescos.
            </p>
          </div>

          <div className={styles.ctaActions}>
            <Link
              href="/helados"
              className="btn btn-primary btn-lg"
              id="cta-banner-helados"
            >
              🍦 Ver Nuestros Helados
            </Link>
            <Link
              href="/contacto"
              className="btn btn-secondary btn-lg"
              id="cta-banner-contacto"
            >
              📍 Cómo Llegar
            </Link>
          </div>

          <div className={styles.ctaInfo}>
            <div className={styles.ctaInfoItem}>
              <span className={styles.ctaInfoIcon}>🕐</span>
              <div>
                <span className={styles.ctaInfoLabel}>Horario</span>
                <span className={styles.ctaInfoValue}>Lun–Dom: 11:00–22:00</span>
              </div>
            </div>
            <div className={styles.ctaInfoDivider} aria-hidden="true" />
            <div className={styles.ctaInfoItem}>
              <span className={styles.ctaInfoIcon}>📍</span>
              <div>
                <span className={styles.ctaInfoLabel}>Ubicación</span>
                <span className={styles.ctaInfoValue}>Tazacorte, La Palma</span>
              </div>
            </div>
            <div className={styles.ctaInfoDivider} aria-hidden="true" />
            <div className={styles.ctaInfoItem}>
              <span className={styles.ctaInfoIcon}>📞</span>
              <div>
                <span className={styles.ctaInfoLabel}>Teléfono</span>
                <a href="tel:+34600000000" className={styles.ctaInfoValue}>
                  +34 600 000 000
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
