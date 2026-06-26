"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./FlavorsShowcase.module.css";

const featuredFlavors = [
  {
    id: "fresa",
    name: "Fresa Silvestre",
    description: "Fresas frescas de temporada con un toque de limón. Intenso y natural.",
    image: "/images/flavors/fresa.png",
    color: "#E01A7F",
    bgGradient: "linear-gradient(135deg, #FFD6E8, #FFB0CD)",
    emoji: "🍓",
    category: "Frutas",
    badge: "Más Popular",
  },
  {
    id: "chocolate",
    name: "Chocolate Belga",
    description: "Cacao puro de origen único. Una explosión de sabor oscuro e intenso.",
    image: "/images/flavors/chocolate.png",
    color: "#8B4513",
    bgGradient: "linear-gradient(135deg, #F5E6D3, #E8C9A0)",
    emoji: "🍫",
    category: "Cremas",
    badge: "Clásico",
  },
  {
    id: "mango",
    name: "Mango Tropical",
    description: "Mangos maduros de La Palma. Dulce, cremoso y con aroma a verano.",
    image: "/images/flavors/mango.png",
    color: "#E85D04",
    bgGradient: "linear-gradient(135deg, #FFF3D6, #FFE0A0)",
    emoji: "🥭",
    category: "Frutas",
    badge: "Nuevo",
  },
  {
    id: "coco",
    name: "Coco Caribeño",
    description: "Leche de coco cremosa con virutas tostadas. Refrescante y exótico.",
    image: "/images/flavors/coco.png",
    color: "#7AC424",
    bgGradient: "linear-gradient(135deg, #E8F5D6, #D4EBA8)",
    emoji: "🥥",
    category: "Exóticos",
    badge: "Vegano",
  },
  {
    id: "pistacho",
    name: "Pistacho Siciliano",
    description: "Pistachos seleccionados tostados. Suave, refinado y elegante.",
    image: "/images/flavors/pistacho.png",
    color: "#5A9A1A",
    bgGradient: "linear-gradient(135deg, #E0F2D0, #C8E8A8)",
    emoji: "🌿",
    category: "Cremas",
    badge: "Gourmet",
  },
  {
    id: "vainilla",
    name: "Vainilla Bourbon",
    description: "Vainilla natural de Madagascar. El sabor clásico perfectamente ejecutado.",
    image: "/images/flavors/vainilla.png",
    color: "#D4A017",
    bgGradient: "linear-gradient(135deg, #FFF8E8, #FFEDB8)",
    emoji: "🍦",
    category: "Cremas",
    badge: "Clásico",
  },
];

export default function FlavorsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sabores-destacados"
      className={`section ${styles.flavorsSection}`}
      ref={sectionRef}
      aria-label="Sabores destacados"
    >
      <div className="container">
        {/* Header */}
        <div className={`section-header reveal`}>
          <span className="badge badge-magenta">Nuestros Sabores</span>
          <h2>
            Una <span className="section-title-underline">explosión</span> de sabores
          </h2>
          <p>
            Descubre nuestra selección de sabores artesanales elaborados con los mejores
            ingredientes naturales, inspirados en los paisajes únicos de La Palma.
          </p>
        </div>

        {/* Flavors Grid */}
        <div className={styles.flavorsGrid} role="list" aria-label="Sabores de helado">
          {featuredFlavors.map((flavor, index) => (
            <article
              key={flavor.id}
              id={`flavor-card-${flavor.id}`}
              className={`${styles.flavorCard} reveal`}
              style={{ animationDelay: `${index * 100}ms`, transitionDelay: `${index * 80}ms` }}
              role="listitem"
            >
              {/* Background */}
              <div
                className={styles.cardBg}
                style={{ background: flavor.bgGradient }}
                aria-hidden="true"
              />

              {/* Badge */}
              <div className={styles.cardBadge} style={{ color: flavor.color }}>
                {flavor.badge}
              </div>

              {/* Image */}
              <div className={styles.cardImageWrapper}>
                <Image
                  src={flavor.image}
                  alt={`Helado de ${flavor.name}`}
                  width={220}
                  height={220}
                  className={styles.cardImage}
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className={styles.cardContent}>
                <span className={styles.cardCategory}>{flavor.emoji} {flavor.category}</span>
                <h3 className={styles.cardName}>{flavor.name}</h3>
                <p className={styles.cardDesc}>{flavor.description}</p>
              </div>

              {/* Hover Overlay */}
              <div className={styles.cardOverlay} aria-hidden="true">
                <div className={styles.overlayContent}>
                  <Link
                    href={`/helados#${flavor.id}`}
                    className="btn btn-primary btn-sm"
                    id={`flavor-link-${flavor.id}`}
                    aria-label={`Ver más sobre helado de ${flavor.name}`}
                  >
                    Ver más
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className={`${styles.flavorsCta} reveal`}>
          <p>¿Quieres ver todos los sabores?</p>
          <Link href="/helados" className="btn btn-blue btn-lg" id="flavors-cta-all">
            Ver Catálogo Completo →
          </Link>
        </div>
      </div>
    </section>
  );
}
