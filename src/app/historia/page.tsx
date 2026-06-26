import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Nuestra Historia — Helados Artesanales desde 2000",
  description:
    "Conoce la historia de Helados Tazacorte, una heladería familiar fundada en La Palma con más de 25 años de tradición artesanal y amor por los sabores naturales de las Islas Canarias.",
};

const timeline = [
  {
    year: "2000",
    title: "Los Orígenes",
    desc: "La familia Tazacorte abre sus puertas con una pequeña heladería en el centro del pueblo, con apenas 8 sabores artesanales y una gran ilusión.",
    icon: "🏪",
  },
  {
    year: "2005",
    title: "Primeros Premios",
    desc: "Reconocidos como la mejor heladería artesanal de La Palma en el certamen regional de gastronomía canaria. Un hito que confirmó nuestra pasión.",
    icon: "🏆",
  },
  {
    year: "2010",
    title: "Ampliación y Nuevos Sabores",
    desc: "Reformamos el local y ampliamos a más de 30 sabores, incorporando frutas tropicales únicas de la isla y especialidades de temporada.",
    icon: "🌴",
  },
  {
    year: "2015",
    title: "Innovación Artesanal",
    desc: "Introducimos técnicas modernas de gelato italiano manteniendo siempre nuestra esencia natural. Inauguramos el obrador visible para los clientes.",
    icon: "👨‍🍳",
  },
  {
    year: "2020",
    title: "25 Años de Dulce Historia",
    desc: "Celebramos nuestro 25 aniversario con 40+ sabores y una comunidad de clientes fieles que han crecido con nosotros. La isla nos ha dado todo.",
    icon: "🎉",
  },
  {
    year: "Hoy",
    title: "Siempre Mirando al Futuro",
    desc: "Continuamos innovando con nuevos sabores estacionales, ingredientes locales y sostenibilidad. Helados Tazacorte sigue siendo un orgullo palmero.",
    icon: "🚀",
  },
];

const values = [
  { icon: "🌱", title: "Sostenibilidad", desc: "Trabajamos con productores locales y reducimos nuestra huella medioambiental en cada proceso." },
  { icon: "👨‍👩‍👧", title: "Familia", desc: "Somos una empresa familiar donde cada empleado es tratado como parte de nuestra familia." },
  { icon: "❤️", title: "Pasión", desc: "Cada helado se elabora con el mismo amor y dedicación que el primero que hicimos en el año 2000." },
  { icon: "🌟", title: "Calidad", desc: "Nunca comprometemos la calidad. Solo los mejores ingredientes son dignos de llevar nuestra marca." },
];

export default function HistoriaPage() {
  return (
    <div className={styles.historiaPage}>
      {/* Page Hero */}
      <div className={styles.pageHero}>
        <div className={styles.pageHeroBlob} aria-hidden="true" />
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Historia</span>
          </nav>
          <h1 className={styles.pageTitle}>
            Nuestra <span className="text-gradient-brand">Historia</span>
          </h1>
          <p className={styles.pageSubtitle}>
            Más de 25 años creando momentos de felicidad en La Palma,
            con sabores artesanales y el amor de una familia.
          </p>
        </div>
        <div className={styles.pageHeroWave} aria-hidden="true">
          <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
            <path d="M0,40 C360,0 1080,80 1440,40 L1440,80 L0,80 Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <section className={`section ${styles.historiaContent}`}>
        <div className="container">
          {/* Intro with Image */}
          <div className={styles.introGrid}>
            <div className={styles.introText}>
              <span className="badge badge-blue">Desde el año 2000</span>
              <h2>Una heladería con <span className="section-title-underline">alma canaria</span></h2>
              <p>
                Helados Tazacorte nació del sueño de una familia palmera que quería
                compartir con el mundo los sabores únicos de su isla. Desde el primer
                día, nuestra filosofía ha sido clara: solo ingredientes naturales,
                elaboración artesanal y mucho amor en cada cucharada.
              </p>
              <p>
                La Palma, conocida como "La Isla Bonita", nos regala frutas tropicales
                extraordinarias. El plátano canario, los mangos, los aguacates y los
                cítricos locales son los protagonistas de nuestra carta, convirtiendo
                cada helado en un pequeño homenaje a nuestra tierra.
              </p>
              <Link href="/contacto" className="btn btn-blue" id="historia-cta-contacto">
                Visítanos hoy
              </Link>
            </div>
            <div className={styles.introImageWrapper}>
              <Image
                src="/images/historia.png"
                alt="Interior de la heladería Tazacorte - obrador artesanal"
                width={560}
                height={440}
                className={styles.introImage}
                priority
              />
              <div className={styles.introImageBadge}>
                <span className={styles.badgeNumber}>25+</span>
                <span className={styles.badgeText}>años de<br/>tradición</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={`section ${styles.timelineSection}`} aria-label="Historia de la empresa">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-magenta">Nuestra Trayectoria</span>
            <h2>Un viaje <span className="section-title-underline">dulce</span></h2>
            <p>Hitos que han marcado nuestra historia y nos han hecho lo que somos hoy.</p>
          </div>

          <div className={styles.timeline} role="list">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`${styles.timelineItem} ${i % 2 === 0 ? styles.timelineLeft : styles.timelineRight}`}
                role="listitem"
                id={`timeline-${item.year.toLowerCase()}`}
              >
                <div className={styles.timelineContent}>
                  <div className={styles.timelineIcon} aria-hidden="true">{item.icon}</div>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <h3 className={styles.timelineTitle}>{item.title}</h3>
                  <p className={styles.timelineDesc}>{item.desc}</p>
                </div>
                <div className={styles.timelineDot} aria-hidden="true">
                  <div className={styles.timelineDotInner} />
                </div>
              </div>
            ))}
            <div className={styles.timelineLine} aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`section ${styles.valuesSection}`} aria-label="Nuestros valores">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-lime">Nuestros Valores</span>
            <h2>Lo que nos <span className="section-title-underline">define</span></h2>
          </div>
          <div className={styles.valuesGrid} role="list">
            {values.map((val) => (
              <div
                key={val.title}
                className={styles.valueCard}
                id={`value-${val.title.toLowerCase()}`}
                role="listitem"
              >
                <span className={styles.valueIcon} aria-hidden="true">{val.icon}</span>
                <h3 className={styles.valueTitle}>{val.title}</h3>
                <p className={styles.valueDesc}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
