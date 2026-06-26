"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/helados", label: "Nuestros Helados" },
  { href: "/historia", label: "Historia" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setActiveLink(window.location.pathname);
    }
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <header
      id="navbar"
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
      role="banner"
    >
      <div className={`container ${styles.navInner}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo} aria-label="Helados Tazacorte - Inicio">
          <Image
            src="/images/logo.png"
            alt="Helados Tazacorte Logo"
            width={52}
            height={52}
            className={styles.logoImg}
            priority
          />
          <span className={styles.logoText}>
            <span className={styles.logoTop}>Helados</span>
            <span className={styles.logoBottom}>Tazacorte</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className={styles.desktopNav}
          role="navigation"
          aria-label="Navegación principal"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${
                activeLink === link.href ? styles.active : ""
              }`}
            >
              {link.label}
              <span className={styles.navLinkUnderline} />
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className={styles.navActions}>
          <Link href="/helados" className="btn btn-primary btn-sm" id="nav-cta-helados">
            Ver Sabores
          </Link>

          {/* Hamburger */}
          <button
            id="mobile-menu-toggle"
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}
        role="navigation"
        aria-label="Menú móvil"
      >
        <div className={styles.mobileMenuInner}>
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.mobileNavLink} ${
                activeLink === link.href ? styles.mobileActive : ""
              }`}
              onClick={() => setMenuOpen(false)}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            className="btn btn-primary"
            onClick={() => setMenuOpen(false)}
            id="mobile-cta-contacto"
          >
            Contáctanos
          </Link>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          className={styles.overlay}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
