"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./WhyUs.module.css";

const stats = [
  { value: 25, suffix: "+", label: "Años de experiencia", icon: "🏆", color: "var(--color-brand-blue)" },
  { value: 40, suffix: "+", label: "Sabores artesanales", icon: "🍦", color: "var(--color-brand-magenta)" },
  { value: 100, suffix: "%", label: "Ingredientes naturales", icon: "🌿", color: "var(--color-brand-lime)" },
  { value: 50000, suffix: "+", label: "Clientes felices", icon: "❤️", color: "var(--color-brand-orange)" },
];

const features = [
  {
    icon: "🌱",
    title: "100% Natural",
    desc: "Solo utilizamos ingredientes naturales de primera calidad, sin colorantes artificiales ni conservantes.",
    color: "var(--color-brand-lime)",
  },
  {
    icon: "👨‍🍳",
    title: "Elaboración Artesanal",
    desc: "Cada helado es elaborado a mano con técnicas tradicionales transmitidas de generación en generación.",
    color: "var(--color-brand-magenta)",
  },
  {
    icon: "🌴",
    title: "Sabor de La Palma",
    desc: "Aprovechamos los frutos tropicales únicos de la isla para crear sabores que no encontrarás en ningún otro lugar.",
    color: "var(--color-brand-orange)",
  },
  {
    icon: "❄️",
    title: "Siempre Fresco",
    desc: "Producción diaria para garantizar que cada cuchara sea tan fresca y deliciosa como la primera.",
    color: "var(--color-brand-blue)",
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-right")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="por-que-nosotros"
      className={`section ${styles.whySection}`}
      ref={sectionRef}
      aria-label="Por qué elegirnos"
    >
      {/* Stats Banner */}
      <div className={styles.statsBanner} aria-label="Estadísticas de la empresa">
        <div className="container">
          <div className={styles.statsGrid} role="list">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`${styles.statCard} reveal`}
                style={{ transitionDelay: `${i * 100}ms` }}
                role="listitem"
              >
                <span className={styles.statIcon} aria-hidden="true">{stat.icon}</span>
                <div className={styles.statValueWrapper}>
                  <span
                    className={styles.statValue}
                    style={{ color: stat.color }}
                    aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
                  >
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="container">
        <div className={`section-header reveal`} style={{ marginTop: "4rem" }}>
          <span className="badge badge-blue">¿Por qué elegirnos?</span>
          <h2>La diferencia <span className="section-title-underline">Tazacorte</span></h2>
          <p>
            Más de 25 años creando momentos de felicidad con helados que van más allá
            de lo ordinario. Descubre lo que nos hace únicos.
          </p>
        </div>

        <div className={styles.featuresGrid} role="list" aria-label="Nuestros valores">
          {features.map((feat, i) => (
            <div
              key={feat.title}
              id={`feature-${feat.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
              className={`${styles.featureCard} reveal`}
              style={{ transitionDelay: `${i * 120}ms` }}
              role="listitem"
            >
              <div
                className={styles.featureIconWrapper}
                style={{ background: `${feat.color}18`, border: `2px solid ${feat.color}30` }}
                aria-hidden="true"
              >
                <span className={styles.featureIcon}>{feat.icon}</span>
              </div>
              <h3 className={styles.featureTitle} style={{ color: feat.color }}>
                {feat.title}
              </h3>
              <p className={styles.featureDesc}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
