"use client";
import { useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

const projects = [
  {
    id: 1,
    title: "Immeuble R+4 Résidentiel",
    category: "Bâtiment",
    location: "Zone urbaine",
    year: 2024,
    desc: "Étude structurelle complète d'un immeuble R+4 en béton armé. Calcul des fondations sur pieux, dimensionnement des voiles et dalles.",
    tags: ["Béton armé", "Fondations profondes", "Eurocodes"],
    color: "#C9952A",
    placeholder: "🏢",
  },
  {
    id: 2,
    title: "Route Nationale — 12 km",
    category: "Infrastructures",
    location: "Axe principal",
    year: 2024,
    desc: "Dimensionnement de chaussée, réalisation de bordures T2 et cunettes béton sur 12 km. Fourniture de 8 400 ml de bordures préfabriquées.",
    tags: ["Voirie", "Bordures T2", "Cunettes"],
    color: "#3B82F6",
    placeholder: "🛣️",
  },
  {
    id: 3,
    title: "Résidence Privée Villa",
    category: "Bâtiment",
    location: "Périphérie urbaine",
    year: 2023,
    desc: "Architecture et ingénierie d'une villa R+1 de 350 m² avec piscine. Permis de construire, plans détaillés et suivi de chantier.",
    tags: ["Architecture", "Villa", "Suivi chantier"],
    color: "#C9952A",
    placeholder: "🏡",
  },
  {
    id: 4,
    title: "Place Publique — Dallage Pavés",
    category: "Aménagement",
    location: "Centre ville",
    year: 2023,
    desc: "Fourniture et pose de 2 400 m² de pavés tomettes hexagonaux pour l'aménagement d'une place publique. Motif bichromatique rouge/ocre.",
    tags: ["Pavés tomettes", "Aménagement urbain", "2400 m²"],
    color: "#10B981",
    placeholder: "🏛️",
  },
  {
    id: 5,
    title: "Entrepôt Industriel 2000 m²",
    category: "Bâtiment",
    location: "Zone industrielle",
    year: 2023,
    desc: "Structure métallique et béton pour entrepôt logistique. Calcul des charges d'exploitation, fondations superficielles, dalle industrielle.",
    tags: ["Industriel", "Structure mixte", "Dalle industrielle"],
    color: "#C9952A",
    placeholder: "🏭",
  },
  {
    id: 6,
    title: "Réseau Assainissement Municipal",
    category: "Infrastructures",
    location: "Zone périurbaine",
    year: 2022,
    desc: "Étude et fourniture de 3 200 ml de caniveaux U30 et dalettes de couverture pour réseau pluvial communal.",
    tags: ["Assainissement", "Caniveaux", "3200 ml"],
    color: "#3B82F6",
    placeholder: "🌊",
  },
];

const categories = ["Tous", "Bâtiment", "Infrastructures", "Aménagement"];

export default function Realisations() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  const filtered = activeCategory === "Tous" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <section style={{ background: "#1A1F2E", padding: "5rem 1.5rem 4rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,149,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,149,42,0.05) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ background: "rgba(201,149,42,0.15)", border: "1px solid rgba(201,149,42,0.4)", color: "#C9952A", padding: "0.4rem 1.25rem", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 100%, 8px 100%)", display: "inline-block", marginBottom: "1.5rem" }}>
            Portfolio
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#F7F5F1", letterSpacing: "0.04em", marginBottom: "1.25rem" }}>
            NOS RÉALISATIONS
          </h1>
          <p style={{ color: "#9CA3AF", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7 }}>
            Un aperçu de nos projets en ingénierie structurelle, voirie et aménagement. Chaque réalisation témoigne de notre engagement envers la qualité et les délais.
          </p>
        </div>
        <div style={{ position: "absolute", bottom: -2, left: 0, right: 0, height: 60, background: "#F7F5F1", clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }} />
      </section>

      {/* Gallery */}
      <section style={{ background: "#F7F5F1", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Category filters */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "3rem", justifyContent: "center" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "0.5rem 1.5rem",
                  border: "2px solid",
                  borderColor: activeCategory === cat ? "#C9952A" : "#D1D5DB",
                  background: activeCategory === cat ? "#C9952A" : "white",
                  color: activeCategory === cat ? "#1A1F2E" : "#6B7280",
                  fontWeight: 600,
                  fontSize: "0.8rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  cursor: "pointer",
                  clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 100%, 8px 100%)",
                  transition: "all 0.2s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
            {filtered.map((project, i) => (
              <RevealOnScroll key={project.id} delay={i * 80}>
                <div
                  className="product-card"
                  style={{ overflow: "hidden", cursor: "pointer" }}
                  onClick={() => setSelected(project)}
                >
                  {/* Placeholder image area */}
                  <div style={{ height: 200, background: `linear-gradient(135deg, ${project.color}22 0%, ${project.color}11 100%)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "5rem", borderBottom: `3px solid ${project.color}` }}>
                    {project.placeholder}
                  </div>
                  <div style={{ padding: "1.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span style={{ fontSize: "0.7rem", color: project.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{project.category}</span>
                      <span style={{ fontSize: "0.75rem", color: "#9CA3AF" }}>{project.year}</span>
                    </div>
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.35rem", letterSpacing: "0.05em", color: "#1A1F2E", marginBottom: "0.5rem" }}>
                      {project.title}
                    </h3>
                    <p style={{ color: "#6B7280", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: "1rem" }}>{project.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {project.tags.map((tag) => (
                        <span key={tag} style={{ fontSize: "0.7rem", background: "#F3F4F6", color: "#4B5563", padding: "0.2rem 0.6rem", borderRadius: 2, fontWeight: 500 }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Project modal */}
      {selected && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
          <div onClick={() => setSelected(null)} style={{ position: "absolute", inset: 0, background: "rgba(26,31,46,0.85)" }} />
          <div style={{ position: "relative", background: "white", maxWidth: 600, width: "100%", padding: "2.5rem", zIndex: 1 }}>
            <button onClick={() => setSelected(null)} style={{ position: "absolute", top: "1rem", right: "1rem", background: "none", border: "none", cursor: "pointer", fontSize: "1.5rem", color: "#6B7280" }}>✕</button>
            <div style={{ fontSize: "0.7rem", color: "#C9952A", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
              {selected.category} — {selected.year}
            </div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: "0.05em", color: "#1A1F2E", marginBottom: "1rem" }}>
              {selected.title}
            </h2>
            <div style={{ height: 160, background: `linear-gradient(135deg, ${selected.color}22 0%, ${selected.color}11 100%)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem", marginBottom: "1.5rem", border: `2px solid ${selected.color}22` }}>
              {selected.placeholder}
            </div>
            <p style={{ color: "#6B7280", lineHeight: 1.7, marginBottom: "1.25rem" }}>{selected.desc}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
              {selected.tags.map((tag) => (
                <span key={tag} style={{ fontSize: "0.75rem", background: "#F3F4F6", color: "#4B5563", padding: "0.3rem 0.75rem", borderRadius: 2, fontWeight: 500 }}>
                  {tag}
                </span>
              ))}
            </div>
            <p style={{ fontSize: "0.8rem", color: "#9CA3AF", fontStyle: "italic" }}>
              📍 {selected.location}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
