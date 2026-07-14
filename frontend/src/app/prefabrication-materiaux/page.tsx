"use client";
import { useState } from "react";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

type CartItem = { id: string; name: string; quantity: number; unit: string };

const products = [
  {
    id: "parpaing-15",
    category: "Blocs & Parpaings",
    name: "Parpaing creux 15×20×40",
    desc: "Bloc en béton vibré — résistance à la compression ≥ 5 MPa. Idéal pour murs porteurs et cloisons.",
    specs: ["Dimensions : 15×20×40 cm", "Masse : ~7,5 kg/unité", "R≥5 MPa (NF EN 771-3)", "Vendu par palette de 120 unités"],
    unit: "palette",
    ref: "PAR-1520",
  },
  {
    id: "parpaing-20",
    category: "Blocs & Parpaings",
    name: "Parpaing creux 20×20×40",
    desc: "Bloc béton haute densité pour structures portantes. Excellent rapport résistance/isolation.",
    specs: ["Dimensions : 20×20×40 cm", "Masse : ~10 kg/unité", "R≥7 MPa", "Vendu par palette de 96 unités"],
    unit: "palette",
    ref: "PAR-2020",
  },
  {
    id: "dalette",
    category: "Dalles & Dallages",
    name: "Dalette béton 40×40×5",
    desc: "Dalle de sol préfabriquée pour trottoirs, cours et espaces extérieurs. Surface lisse ou granit.",
    specs: ["Dimensions : 40×40×5 cm", "Charge admissible : classe D400", "Finition : lisse ou granit exposé", "Palette de 40 unités (6,4 m²)"],
    unit: "palette",
    ref: "DAL-4040",
  },
  {
    id: "bordure-T2",
    category: "Voirie & Assainissement",
    name: "Bordure de trottoir T2",
    desc: "Bordure béton vibré conforme NF EN 1340. Standard voirie urbaine et lotissements.",
    specs: ["Longueur : 100 cm", "H×L : 20×8 cm", "NF EN 1340 — Classe I", "Livraison par pack de 20 ml"],
    unit: "ml",
    ref: "BOR-T2",
  },
  {
    id: "caniveau",
    category: "Voirie & Assainissement",
    name: "Caniveau béton U30",
    desc: "Élément de collecte des eaux de ruissellement. Section U, grille amovible en fonte.",
    specs: ["Section intérieure : 30×30 cm", "Longueur d'élément : 100 cm", "Charge admissible : C250", "Grille fonte galvanisée incluse"],
    unit: "ml",
    ref: "CAN-U30",
  },
  {
    id: "cunette",
    category: "Voirie & Assainissement",
    name: "Cunette fossé VW30",
    desc: "Préfabriqué en béton pour fossés routiers. Pose rapide, étanchéité garantie.",
    specs: ["Largeur base : 30 cm", "Épaisseur : 8 cm", "Longueur d'élément : 100 cm", "Compatible fossé 30 à 60 cm"],
    unit: "ml",
    ref: "CUN-VW30",
  },
  {
    id: "pave-tomette",
    category: "Pavés & Revêtements",
    name: "Pavé tomette hexagonal",
    desc: "Pavé béton coloré hexagonal — esthétique et résistant. Idéal pour allées, terrasses et espaces publics.",
    specs: ["Hexagone côté 10 cm", "Épaisseur : 6 cm", "Couleurs disponibles : rouge, ocre, gris", "Boîte de 0,5 m²"],
    unit: "m²",
    ref: "PAV-HEX",
  },
  {
    id: "pave-autoblocant",
    category: "Pavés & Revêtements",
    name: "Pavé autobloquant 10×20",
    desc: "Pavé béton à joints serrés pour parkings et voies de circulation légère.",
    specs: ["Dimensions : 10×20×6 cm", "Classe de résistance : 1", "Finition : sablée anti-dérapante", "Palette 10 m²"],
    unit: "m²",
    ref: "PAV-AUT",
  },
];

const categories = ["Tous", "Blocs & Parpaings", "Dalles & Dallages", "Voirie & Assainissement", "Pavés & Revêtements"];

export default function PrefabricationMateriaux() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const filtered = activeCategory === "Tous" ? products : products.filter((p) => p.category === activeCategory);

  const addToCart = (product: typeof products[0]) => {
    const qty = quantities[product.id] || 1;
    setCart((prev) => {
      const existing = prev.find((c) => c.id === product.id);
      if (existing) {
        return prev.map((c) => c.id === product.id ? { ...c, quantity: c.quantity + qty } : c);
      }
      return [...prev, { id: product.id, name: product.name, quantity: qty, unit: product.unit }];
    });
    setCartOpen(true);
  };

  const totalItems = cart.reduce((s, c) => s + c.quantity, 0);

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <section style={{ background: "#1A1F2E", padding: "5rem 1.5rem 4rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,149,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,149,42,0.05) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ background: "rgba(201,149,42,0.15)", border: "1px solid rgba(201,149,42,0.4)", color: "#C9952A", padding: "0.4rem 1.25rem", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 100%, 8px 100%)", display: "inline-block", marginBottom: "1.5rem" }}>
            Pôle 02 & 03
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#F7F5F1", letterSpacing: "0.04em", marginBottom: "1.25rem" }}>
            PRÉFABRICATION & MATÉRIAUX
          </h1>
          <p style={{ color: "#9CA3AF", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7, marginBottom: "2rem" }}>
            Catalogue de produits béton préfabriqués et matériaux de construction. Ajoutez les produits souhaités à votre panier de devis — nous vous envoyons une facture proforma sous 48h.
          </p>
          {totalItems > 0 && (
            <button onClick={() => setCartOpen(true)} className="btn-primary" style={{ position: "relative" }}>
              Voir mon panier de devis ({totalItems} article{totalItems > 1 ? "s" : ""})
            </button>
          )}
        </div>
        <div style={{ position: "absolute", bottom: -2, left: 0, right: 0, height: 60, background: "#F7F5F1", clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }} />
      </section>

      {/* Catalogue */}
      <section style={{ background: "#F7F5F1", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Filters */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "3rem" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "0.5rem 1.25rem",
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

          {/* Products */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "2rem" }}>
            {filtered.map((p, i) => (
              <RevealOnScroll key={p.id} delay={i * 60}>
                <div className="product-card" style={{ padding: "1.75rem" }}>
                  <div style={{ fontSize: "0.7rem", color: "#C9952A", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.5rem" }}>
                    {p.category} — {p.ref}
                  </div>
                  <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.35rem", letterSpacing: "0.05em", color: "#1A1F2E", marginBottom: "0.75rem" }}>
                    {p.name}
                  </h3>
                  <p style={{ color: "#6B7280", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "1rem" }}>{p.desc}</p>
                  <ul style={{ margin: "0 0 1.25rem", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                    {p.specs.map((spec) => (
                      <li key={spec} style={{ fontSize: "0.78rem", color: "#4B5563", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <span style={{ color: "#C9952A" }}>▸</span> {spec}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", border: "1px solid #D1D5DB", background: "white" }}>
                      <button
                        onClick={() => setQuantities((q) => ({ ...q, [p.id]: Math.max(1, (q[p.id] || 1) - 1) }))}
                        style={{ width: 32, height: 36, border: "none", background: "none", cursor: "pointer", fontWeight: 700, color: "#6B7280" }}
                      >−</button>
                      <span style={{ padding: "0 0.5rem", fontSize: "0.9rem", fontWeight: 600, minWidth: 32, textAlign: "center" }}>
                        {quantities[p.id] || 1}
                      </span>
                      <button
                        onClick={() => setQuantities((q) => ({ ...q, [p.id]: (q[p.id] || 1) + 1 }))}
                        style={{ width: 32, height: 36, border: "none", background: "none", cursor: "pointer", fontWeight: 700, color: "#6B7280" }}
                      >+</button>
                    </div>
                    <span style={{ fontSize: "0.75rem", color: "#9CA3AF" }}>{p.unit}</span>
                    <button onClick={() => addToCart(p)} className="btn-primary" style={{ flex: 1, padding: "0.5rem 1rem", fontSize: "0.75rem" }}>
                      + Ajouter au devis
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Cart panel */}
      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex" }}>
          <div onClick={() => setCartOpen(false)} style={{ flex: 1, background: "rgba(0,0,0,0.5)" }} />
          <div style={{ width: 420, maxWidth: "100vw", background: "white", padding: "2rem", overflowY: "auto", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.75rem", letterSpacing: "0.05em", color: "#1A1F2E" }}>
                PANIER DE DEVIS
              </h2>
              <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.5rem", color: "#6B7280" }}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p style={{ color: "#6B7280", fontSize: "0.9rem" }}>Aucun produit dans le panier.</p>
            ) : (
              <>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
                  {cart.map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem", border: "1px solid #E5E7EB" }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "#1A1F2E" }}>{item.name}</div>
                        <div style={{ fontSize: "0.8rem", color: "#9CA3AF" }}>{item.quantity} {item.unit}</div>
                      </div>
                      <button
                        onClick={() => setCart((c) => c.filter((x) => x.id !== item.id))}
                        style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", fontSize: "1.1rem" }}
                      >✕</button>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: "2px solid #E5E7EB", paddingTop: "1.5rem" }}>
                  <p style={{ color: "#6B7280", fontSize: "0.85rem", marginBottom: "1.25rem", lineHeight: 1.6 }}>
                    Validez pour envoyer votre demande de facture proforma. Notre équipe calcule les frais de livraison et vous recontacte sous 48h.
                  </p>
                  <Link
                    href={`/demande-de-devis?type=materiaux&items=${encodeURIComponent(JSON.stringify(cart))}`}
                    className="btn-primary"
                    style={{ display: "block", textAlign: "center", width: "100%" }}
                    onClick={() => setCartOpen(false)}
                  >
                    Valider le panier de devis
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
