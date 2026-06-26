import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";
import HeladosGrid from "./HeladosGrid";

export const metadata: Metadata = {
  title: "Nuestros Helados — Catálogo de Sabores",
  description:
    "Explora el catálogo completo de helados artesanales de Helados Tazacorte. Más de 40 sabores naturales agrupados por categorías: frutas, cremas, sorbetes y especiales.",
};

export default function HeladosPage() {
  return (
    <div className={styles.heladosPage}>
      {/* Page Hero */}
      <div className={styles.pageHero}>
        <div className={styles.pageHeroBlob1} aria-hidden="true" />
        <div className={styles.pageHeroBlob2} aria-hidden="true" />
        <div className="container">
          <div className={styles.pageHeroContent}>
            <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
              <Link href="/">Inicio</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">Nuestros Helados</span>
            </nav>
            <h1 className={styles.pageTitle}>
              Nuestros <span className="text-gradient-brand">Helados</span>
            </h1>
            <p className={styles.pageSubtitle}>
              Más de 40 sabores artesanales elaborados a diario con ingredientes
              naturales seleccionados. Cada helado, una experiencia única.
            </p>
          </div>
        </div>
        <div className={styles.pageHeroWave} aria-hidden="true">
          <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#FFF8F0"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.heladosContent}>
        <div className="container">
          {/* Interactive Filter + Grid (Client Component) */}
          <HeladosGrid />

          {/* Bottom CTA */}
          <div className={styles.heladosBottomCta}>
            <h3>¿No encuentras tu sabor favorito?</h3>
            <p>Contáctanos y te informamos sobre nuestra carta completa y sabores de temporada.</p>
            <Link href="/contacto" className="btn btn-primary btn-lg" id="helados-cta-contacto">
              Contáctanos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
