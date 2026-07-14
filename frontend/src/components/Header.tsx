"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/etudes-execution", label: "Études & Exécution" },
  { href: "/prefabrication-materiaux", label: "Préfabrication & Matériaux" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À Propos" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: scrolled ? "rgba(26,31,46,0.97)" : "#1A1F2E",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        transition: "background 0.3s",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <div>
            <span
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "1.75rem",
                color: "#C9952A",
                letterSpacing: "0.1em",
              }}
            >
              ARCSA
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.65rem",
                color: "#9CA3AF",
                display: "block",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginTop: -4,
              }}
            >
              Architecture · Construction · Structures
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: "1.75rem", alignItems: "center" }} className="hidden md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                color: pathname === link.href ? "#C9952A" : "#D1D5DB",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 500,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                borderBottom: pathname === link.href ? "2px solid #C9952A" : "2px solid transparent",
                paddingBottom: 2,
                transition: "color 0.2s, border-color 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/demande-de-devis" className="btn-primary" style={{ marginLeft: "0.5rem" }}>
            Demander un devis
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}
          className="flex md:hidden"
          aria-label="Menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "#1A1F2E",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            padding: "1rem 1.5rem 1.5rem",
          }}
          className="md:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                color: pathname === link.href ? "#C9952A" : "#D1D5DB",
                textDecoration: "none",
                padding: "0.75rem 0",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                fontSize: "0.9rem",
                fontWeight: 500,
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/demande-de-devis"
            onClick={() => setMenuOpen(false)}
            className="btn-primary"
            style={{ marginTop: "1rem", display: "inline-block" }}
          >
            Demander un devis
          </Link>
        </div>
      )}
    </header>
  );
}
