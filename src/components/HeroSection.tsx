"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY, currentTarget } = e;
      const target = currentTarget as HTMLElement;
      const { width, height } = target.getBoundingClientRect();
      const xPercent = (clientX / width - 0.5) * 20;
      const yPercent = (clientY / height - 0.5) * 10;

      const floatingImg = heroRef.current.querySelector(`.${styles.heroImage}`) as HTMLElement;
      if (floatingImg) {
        floatingImg.style.transform = `translateY(-10px) rotate(${xPercent * 0.3}deg) perspective(800px) rotateY(${xPercent * 0.5}deg) rotateX(${-yPercent * 0.3}deg)`;
      }
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener("mousemove", handleMouseMove);
      return () => hero.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  return (
    <section
      id="hero"
      className={styles.hero}
      ref={heroRef}
      aria-label="Sección principal"
    >
      {/* Animated Background Blobs */}
      <div className={styles.blobContainer} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blobMagenta}`} />
        <div className={`${styles.blob} ${styles.blobOrange}`} />
        <div className={`${styles.blob} ${styles.blobLime}`} />
      </div>

      {/* Decorative floating shapes */}
      <div className={styles.decorShapes} aria-hidden="true">
        <div className={`${styles.shape} ${styles.shape1}`}>🍓</div>
        <div className={`${styles.shape} ${styles.shape2}`}>🍦</div>
        <div className={`${styles.shape} ${styles.shape3}`}>🥭</div>
        <div className={`${styles.shape} ${styles.shape4}`}>🍃</div>
        <div className={`${styles.shape} ${styles.shape5}`}>⭐</div>
      </div>

      <div className="container">
        <div className={styles.heroLayout}>
          {/* Text Content */}
          <div className={styles.heroContent}>
            <div className={`badge badge-magenta ${styles.heroBadge} animate-fadeInDown`}>
              🌴 Elaborados en La Palma, Canarias
            </div>

            <h1 className={`${styles.heroTitle} animate-fadeInUp`}>
              El sabor
              <br />
              <span className="text-gradient-brand">artesanal</span>
              <br />
              de la isla
            </h1>

            <p className={`${styles.heroSubtitle} animate-fadeInUp delay-200`}>
              Helados elaborados con ingredientes naturales y la pasión de
              Tazacorte. Más de 40 sabores únicos que capturan la esencia
              de La Palma en cada cucharada.
            </p>

            <div className={`${styles.heroStats} animate-fadeInUp delay-300`}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>40+</span>
                <span className={styles.statLabel}>Sabores</span>
              </div>
              <div className={styles.statDivider} aria-hidden="true" />
              <div className={styles.stat}>
                <span className={styles.statNumber}>25+</span>
                <span className={styles.statLabel}>Años</span>
              </div>
              <div className={styles.statDivider} aria-hidden="true" />
              <div className={styles.stat}>
                <span className={styles.statNumber}>100%</span>
                <span className={styles.statLabel}>Natural</span>
              </div>
            </div>

            <div className={`${styles.heroCta} animate-fadeInUp delay-400`}>
              <Link href="/helados" className="btn btn-primary btn-lg" id="hero-cta-helados">
                Descubrir Sabores
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link href="/historia" className="btn btn-secondary btn-lg" id="hero-cta-historia">
                Nuestra Historia
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className={styles.heroImageWrapper}>
            <div className={styles.heroImageGlow} aria-hidden="true" />
            <Image
              src="/images/hero.png"
              alt="Helados artesanales Tazacorte - cono con sabores tropicales"
              width={560}
              height={620}
              className={styles.heroImage}
              priority
              quality={90}
            />
            {/* Floating chips */}
            <div className={`${styles.chip} ${styles.chipFresa} animate-floatSlow`}>
              🍓 Fresa Natural
            </div>
            <div className={`${styles.chip} ${styles.chipMango} animate-float delay-300`}>
              🥭 Mango
            </div>
            <div className={`${styles.chip} ${styles.chipRating} animate-floatSlow delay-500`}>
              ⭐ 4.9/5
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator} aria-label="Scroll hacia abajo">
        <span className={styles.scrollText}>Desplázate</span>
        <div className={styles.scrollIcon}>
          <div className={styles.scrollDot} />
        </div>
      </div>

      {/* Bottom Wave */}
      <div className={styles.heroWave} aria-hidden="true">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
