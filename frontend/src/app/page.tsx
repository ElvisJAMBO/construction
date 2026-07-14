"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

const slides = [
  {
    title: "Excellence en Ingénierie Structurelle",
    subtitle: "Bureau d'études spécialisé en architecture, calcul de structures et dimensionnement d'ouvrages.",
    cta: "Nos études & exécution",
    href: "/etudes-execution",
    bg: "linear-gradient(135deg, #1A1F2E 0%, #2D3548 50%, #1A1F2E 100%)",
    accent: "Études & Ingénierie",
  },
  {
    title: "Préfabrication Béton de Haute Qualité",
    subtitle: "Parpaings, dalettes, bordures de route, cunettes, caniveaux, pavés tomettes — conformes aux normes.",
    cta: "Voir le catalogue",
    href: "/prefabrication-materiaux",
    bg: "linear-gradient(135deg, #2D1F0A 0%, #4A3015 50%, #2D1F0A 100%)",
    accent: "Préfabrication",
  },
  {
    title: "Matériaux de Construction — Négoce & Distribution",
    subtitle: "Approvisionnement fiable, délais maîtrisés, gamme complète pour vos chantiers.",
    cta: "Demander un devis",
    href: "/demande-de-devis",
    bg: "linear-gradient(135deg, #0A1F1A 0%, #153025 50%, #0A1F1A 100%)",
    accent: "Négoce",
  },
];

const services = [
  {
    icon: "📐",
    title: "Études & Ingénierie",
    desc: "Architecture, plans de conception, dimensionnement de structures (bâtiments + routes), notes de calcul, devis BPU.",
    href: "/etudes-execution",
  },
  {
    icon: "🏗️",
    title: "Préfabrication & Exécution",
    desc: "Chantiers de construction et production industrielle d'éléments en béton : parpaings, caniveaux, pavés, cunettes.",
    href: "/prefabrication-materiaux",
  },
  {
    icon: "🧱",
    title: "Négoce de Matériaux",
    desc: "Vente et distribution de matériaux de construction. Approvisionnement en volume pour entreprises et collectivités.",
    href: "/prefabrication-materiaux",
  },
];

const stats = [
  { value: "15+", label: "Années d'expérience" },
  { value: "120+", label: "Projets réalisés" },
  { value: "3", label: "Pôles d'expertise" },
  { value: "100%", label: "Conformité normes" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <div>
      {/* Hero slider */}
      <section
        style={{
          minHeight: "100vh",
          background: slide.bg,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "6rem 1.5rem 4rem",
          position: "relative",
          overflow: "hidden",
          transition: "background 1s ease",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(201,149,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,149,42,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div
          style={{
            background: "rgba(201,149,42,0.15)",
            border: "1px solid rgba(201,149,42,0.4)",
            color: "#C9952A",
            padding: "0.4rem 1.25rem",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
            clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 100%, 8px 100%)",
            position: "relative",
            zIndex: 1,
          }}
        >
          {slide.accent}
        </div>

        <h1
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.5rem, 7vw, 5rem)",
            color: "#F7F5F1",
            lineHeight: 1.05,
            letterSpacing: "0.03em",
            maxWidth: 800,
            position: "relative",
            zIndex: 1,
            marginBottom: "1.5rem",
          }}
        >
          {slide.title}
        </h1>

        <p
          style={{
            color: "#9CA3AF",
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            maxWidth: 600,
            lineHeight: 1.7,
            marginBottom: "2.5rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          {slide.subtitle}
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", position: "relative", zIndex: 1 }}>
          <Link href={slide.href} className="btn-primary">
            {slide.cta}
          </Link>
          <Link href="/demande-de-devis" className="btn-outline" style={{ color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
            Demander un devis
          </Link>
        </div>

        <div style={{ position: "absolute", bottom: "2rem", display: "flex", gap: "0.5rem", zIndex: 1 }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`slider-dot${i === currentSlide ? " active" : ""}`}
              aria-label={`Slide ${i + 1}`}
              style={{ border: "none", padding: 0 }}
            />
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: -2,
            left: 0,
            right: 0,
            height: 80,
            background: "#F7F5F1",
            clipPath: "polygon(0 100%, 100% 0, 100% 100%)",
          }}
        />
      </section>

      {/* Stats */}
      <section style={{ background: "#1A1F2E", padding: "2.5rem 1.5rem" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "2rem",
            textAlign: "center",
          }}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="stat-number">{s.value}</div>
              <div style={{ color: "#9CA3AF", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 4 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "6rem 1.5rem", background: "#F7F5F1" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <RevealOnScroll>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <span className="gold-line" style={{ margin: "0 auto 1rem" }} />
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#1A1F2E", letterSpacing: "0.05em" }}>
                NOS TROIS PÔLES D&apos;EXPERTISE
              </h2>
              <p style={{ color: "#6B7280", maxWidth: 560, margin: "1rem auto 0", lineHeight: 1.7 }}>
                ARCSA Company structure son activité autour de trois métiers complémentaires du secteur de la construction.
              </p>
            </div>
          </RevealOnScroll>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
            {services.map((s, i) => (
              <RevealOnScroll key={s.title} delay={i * 100}>
                <div className="product-card" style={{ padding: "2.5rem 2rem", borderTop: "3px solid #C9952A" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{s.icon}</div>
                  <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.6rem", letterSpacing: "0.05em", color: "#1A1F2E", marginBottom: "0.75rem" }}>
                    {s.title}
                  </h3>
                  <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "0.9rem", marginBottom: "1.5rem" }}>{s.desc}</p>
                  <Link href={s.href} style={{ color: "#C9952A", fontWeight: 600, fontSize: "0.85rem", textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    En savoir plus →
                  </Link>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Reassurance dark */}
      <section style={{ background: "#1A1F2E", padding: "6rem 1.5rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,149,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,149,42,0.04) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <RevealOnScroll>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "center" }}>
              <div>
                <span className="gold-line" />
                <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F7F5F1", letterSpacing: "0.05em", marginBottom: "1.5rem" }}>
                  POURQUOI CHOISIR ARCSA ?
                </h2>
                <p style={{ color: "#9CA3AF", lineHeight: 1.8, marginBottom: "2rem" }}>
                  ARCSA Company réunit sous un même toit les compétences d&apos;un bureau d&apos;études rigoureux, d&apos;un fabricant industriel de produits béton et d&apos;un distributeur de matériaux fiable.
                </p>
                <Link href="/a-propos" className="btn-primary">
                  Notre histoire
                </Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {[
                  { icon: "✅", title: "Rigueur technique", desc: "Calculs structurels conformes aux Eurocodes et normes locales." },
                  { icon: "⚡", title: "Réactivité", desc: "Devis sous 48h, délais de livraison maîtrisés." },
                  { icon: "🔒", title: "Sécurité & Conformité", desc: "Tous nos produits béton sont contrôlés qualité avant livraison." },
                  { icon: "🤝", title: "Accompagnement complet", desc: "De l'étude de faisabilité jusqu'à la réception du chantier." },
                ].map((item) => (
                  <div key={item.title} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>{item.icon}</span>
                    <div>
                      <div style={{ color: "#F7F5F1", fontWeight: 600, marginBottom: 2 }}>{item.title}</div>
                      <div style={{ color: "#9CA3AF", fontSize: "0.875rem", lineHeight: 1.6 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* CTA final */}
      <section style={{ background: "#C9952A", padding: "5rem 1.5rem", textAlign: "center" }}>
        <RevealOnScroll>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#1A1F2E", letterSpacing: "0.05em", marginBottom: "1rem" }}>
            UN PROJET ? PARLONS-EN.
          </h2>
          <p style={{ color: "#4B3A1A", maxWidth: 500, margin: "0 auto 2rem", lineHeight: 1.7 }}>
            Études, matériaux ou construction — notre équipe vous répond sous 48h avec une offre adaptée à votre besoin.
          </p>
          <Link href="/demande-de-devis" style={{ background: "#1A1F2E", color: "#F7F5F1" }} className="btn-primary">
            Demander un devis gratuit
          </Link>
        </RevealOnScroll>
      </section>
    </div>
  );
}
