"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

const categories = ["Todos", "Frutas", "Cremas", "Sorbetes", "Exóticos", "Especiales"];

const allFlavors = [
  { id: "fresa", name: "Fresa Silvestre", cat: "Frutas", emoji: "🍓", desc: "Fresas frescas con limón", img: "/images/flavors/fresa.png", color: "#E01A7F", highlight: true },
  { id: "chocolate", name: "Chocolate Belga", cat: "Cremas", emoji: "🍫", desc: "Cacao puro de origen único", img: "/images/flavors/chocolate.png", color: "#8B4513", highlight: false },
  { id: "mango", name: "Mango Tropical", cat: "Frutas", emoji: "🥭", desc: "Mangos maduros de La Palma", img: "/images/flavors/mango.png", color: "#E85D04", highlight: true },
  { id: "coco", name: "Coco Caribeño", cat: "Exóticos", emoji: "🥥", desc: "Leche de coco con virutas", img: "/images/flavors/coco.png", color: "#7AC424", highlight: false },
  { id: "pistacho", name: "Pistacho Siciliano", cat: "Cremas", emoji: "🌿", desc: "Pistachos seleccionados tostados", img: "/images/flavors/pistacho.png", color: "#5A9A1A", highlight: false },
  { id: "vainilla", name: "Vainilla Bourbon", cat: "Cremas", emoji: "🍦", desc: "Vainilla natural de Madagascar", img: "/images/flavors/vainilla.png", color: "#D4A017", highlight: false },
  { id: "limon", name: "Limón de La Palma", cat: "Sorbetes", emoji: "🍋", desc: "Limones frescos isleños, ácido y refrescante", img: "/images/flavors/vainilla.png", color: "#E8C424", highlight: false },
  { id: "platano", name: "Plátano Canario", cat: "Frutas", emoji: "🍌", desc: "Plátano de Canarias, sabor intenso y dulce", img: "/images/flavors/mango.png", color: "#F5C518", highlight: true },
  { id: "naranja", name: "Naranja Sanguina", cat: "Sorbetes", emoji: "🍊", desc: "Zumo de naranja sanguina fresca", img: "/images/flavors/fresa.png", color: "#FF6B35", highlight: false },
  { id: "turron", name: "Turrón de Alicante", cat: "Especiales", emoji: "⭐", desc: "Turrón artesanal con almendras tostadas", img: "/images/flavors/chocolate.png", color: "#C8A850", highlight: true },
  { id: "cafe", name: "Café con Leche", cat: "Cremas", emoji: "☕", desc: "Café de origen con leche cremosa", img: "/images/flavors/chocolate.png", color: "#6B3A2A", highlight: false },
  { id: "frutaDelBosque", name: "Fruta del Bosque", cat: "Frutas", emoji: "🫐", desc: "Mezcla de moras, arándanos y frambuesas", img: "/images/flavors/fresa.png", color: "#7B2D8B", highlight: false },
];

export default function HeladosGrid() {
  const [activeFilter, setActiveFilter] = useState("Todos");

  const filteredFlavors = activeFilter === "Todos"
    ? allFlavors
    : allFlavors.filter((f) => f.cat === activeFilter);

  return (
    <>
      {/* Category Filter */}
      <div className={styles.filterRow} role="navigation" aria-label="Filtrar por categoría">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`filter-${cat.toLowerCase()}`}
            className={`${styles.filterBtn} ${activeFilter === cat ? styles.filterActive : ""}`}
            onClick={() => setActiveFilter(cat)}
            aria-pressed={activeFilter === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Flavors Grid */}
      <div className={styles.heladosGrid} role="list" aria-label="Catálogo de sabores">
        {filteredFlavors.map((flavor) => (
          <article
            key={flavor.id}
            id={flavor.id}
            className={`${styles.heladoCard} ${flavor.highlight ? styles.heladoHighlight : ""}`}
            role="listitem"
          >
            {flavor.highlight && (
              <div className={styles.heladoFeaturedBadge} aria-label="Sabor destacado">
                ⭐ Destacado
              </div>
            )}
            <div
              className={styles.heladoImageBg}
              style={{ background: `${flavor.color}15` }}
              aria-hidden="true"
            />
            <div className={styles.heladoImageWrapper}>
              <Image
                src={flavor.img}
                alt={`Helado de ${flavor.name}`}
                width={160}
                height={160}
                className={styles.heladoImage}
                loading="lazy"
              />
            </div>
            <div className={styles.heladoInfo}>
              <span className={styles.heladoEmoji} aria-hidden="true">{flavor.emoji}</span>
              <span
                className={styles.heladoCat}
                style={{ color: flavor.color }}
              >
                {flavor.cat}
              </span>
              <h2 className={styles.heladoName}>{flavor.name}</h2>
              <p className={styles.heladoDesc}>{flavor.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
