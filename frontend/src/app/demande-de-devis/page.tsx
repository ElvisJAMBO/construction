"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

type FormType = "etude" | "materiaux" | null;

function DevisForm() {
  const searchParams = useSearchParams();
  const defaultType = searchParams.get("type") === "materiaux" ? "materiaux" : null;

  const [formType, setFormType] = useState<FormType>(defaultType as FormType);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({
    nom: "", email: "", telephone: "", message: "",
    // étude
    superficie: "", typeConstruction: "", budget: "", typeInfra: "",
    // matériaux
    produit: "", quantite: "",
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: formType }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.75rem 1rem",
    border: "1px solid #D1D5DB",
    background: "white",
    fontSize: "0.9rem",
    color: "#1A1F2E",
    outline: "none",
    fontFamily: "'Inter', sans-serif",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.8rem",
    fontWeight: 600,
    color: "#374151",
    marginBottom: "0.4rem",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  };

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <section style={{ background: "#1A1F2E", padding: "5rem 1.5rem 4rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,149,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,149,42,0.05) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1, textAlign: "center" }}>
          <div style={{ background: "rgba(201,149,42,0.15)", border: "1px solid rgba(201,149,42,0.4)", color: "#C9952A", padding: "0.4rem 1.25rem", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 100%, 8px 100%)", display: "inline-block", marginBottom: "1.5rem" }}>
            Conversion
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#F7F5F1", letterSpacing: "0.04em", marginBottom: "1.25rem" }}>
            DEMANDE DE DEVIS
          </h1>
          <p style={{ color: "#9CA3AF", fontSize: "1.1rem", lineHeight: 1.7 }}>
            Remplissez le formulaire ci-dessous. Notre équipe vous envoie une offre personnalisée sous 48h.
          </p>
        </div>
        <div style={{ position: "absolute", bottom: -2, left: 0, right: 0, height: 60, background: "#F7F5F1", clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }} />
      </section>

      {/* Form */}
      <section style={{ background: "#F7F5F1", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          {status === "sent" ? (
            <div style={{ background: "white", padding: "4rem 2rem", textAlign: "center", borderTop: "4px solid #C9952A" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1.25rem" }}>✅</div>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", color: "#1A1F2E", letterSpacing: "0.05em", marginBottom: "1rem" }}>
                DEMANDE ENVOYÉE
              </h2>
              <p style={{ color: "#6B7280", lineHeight: 1.7, maxWidth: 480, margin: "0 auto" }}>
                Votre demande a bien été reçue. Notre équipe vous contacte dans les 48h ouvrables pour vous soumettre une offre adaptée.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: "white", padding: "3rem 2.5rem", boxShadow: "0 4px 30px rgba(26,31,46,0.1)" }}>
              {/* Type selector */}
              <div style={{ marginBottom: "2.5rem" }}>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#1A1F2E", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  1. Type de demande *
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  {[
                    { value: "etude", label: "Étude & Ingénierie", desc: "Architecture, calcul de structures, BPU, suivi chantier", icon: "📐" },
                    { value: "materiaux", label: "Matériaux & Préfabriqués", desc: "Parpaings, caniveaux, pavés, bordures, dalettes...", icon: "🧱" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormType(opt.value as FormType)}
                      style={{
                        padding: "1.5rem",
                        border: "2px solid",
                        borderColor: formType === opt.value ? "#C9952A" : "#E5E7EB",
                        background: formType === opt.value ? "rgba(201,149,42,0.06)" : "white",
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{opt.icon}</div>
                      <div style={{ fontWeight: 700, color: formType === opt.value ? "#C9952A" : "#1A1F2E", fontSize: "0.9rem", marginBottom: "0.25rem" }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize: "0.78rem", color: "#9CA3AF", lineHeight: 1.4 }}>{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact info */}
              <div style={{ marginBottom: "2rem" }}>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#1A1F2E", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  2. Vos coordonnées *
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <label style={labelStyle}>Nom complet *</label>
                    <input type="text" required value={form.nom} onChange={set("nom")} placeholder="Jean Dupont" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Téléphone *</label>
                    <input type="tel" required value={form.telephone} onChange={set("telephone")} placeholder="+XXX XX XX XX XX" style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Email *</label>
                  <input type="email" required value={form.email} onChange={set("email")} placeholder="votre@email.com" style={inputStyle} />
                </div>
              </div>

              {/* Conditional fields — Étude */}
              {formType === "etude" && (
                <div style={{ marginBottom: "2rem", borderLeft: "3px solid #C9952A", paddingLeft: "1.5rem" }}>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#1A1F2E", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    3. Détails de votre projet
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                    <div>
                      <label style={labelStyle}>Superficie du terrain (m²)</label>
                      <input type="number" value={form.superficie} onChange={set("superficie")} placeholder="ex: 500" style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Budget estimatif</label>
                      <select value={form.budget} onChange={set("budget")} style={inputStyle}>
                        <option value="">Sélectionner</option>
                        <option>Moins de 5 000 000 FCFA</option>
                        <option>5 000 000 — 20 000 000 FCFA</option>
                        <option>20 000 000 — 100 000 000 FCFA</option>
                        <option>Plus de 100 000 000 FCFA</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={labelStyle}>Type de construction</label>
                    <select value={form.typeConstruction} onChange={set("typeConstruction")} style={inputStyle}>
                      <option value="">Sélectionner</option>
                      <option>Maison individuelle / Villa</option>
                      <option>Immeuble résidentiel</option>
                      <option>Bâtiment commercial / industriel</option>
                      <option>Infrastructure routière</option>
                      <option>Ouvrage d'assainissement</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Type d'infrastructure (si routier)</label>
                    <input type="text" value={form.typeInfra} onChange={set("typeInfra")} placeholder="ex: Route nationale, piste, parking..." style={inputStyle} />
                  </div>
                  <div style={{ marginTop: "1rem" }}>
                    <label style={labelStyle}>Fichiers joints (plans, croquis)</label>
                    <div style={{ padding: "1.25rem", border: "2px dashed #D1D5DB", background: "#F9FAFB", textAlign: "center", fontSize: "0.85rem", color: "#9CA3AF" }}>
                      📎 Glissez vos fichiers ici ou cliquez pour parcourir (PDF, DWG, JPG — max 10 Mo)
                      <input type="file" multiple accept=".pdf,.dwg,.jpg,.jpeg,.png" style={{ position: "absolute", opacity: 0, inset: 0, cursor: "pointer" }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Conditional fields — Matériaux */}
              {formType === "materiaux" && (
                <div style={{ marginBottom: "2rem", borderLeft: "3px solid #C9952A", paddingLeft: "1.5rem" }}>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#1A1F2E", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    3. Votre commande
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={labelStyle}>Produit(s) souhaité(s) *</label>
                    <select value={form.produit} onChange={set("produit")} style={inputStyle} required>
                      <option value="">Sélectionner un produit</option>
                      <option>Parpaing creux 15×20×40</option>
                      <option>Parpaing creux 20×20×40</option>
                      <option>Dalette béton 40×40×5</option>
                      <option>Bordure de trottoir T2</option>
                      <option>Caniveau béton U30</option>
                      <option>Cunette fossé VW30</option>
                      <option>Pavé tomette hexagonal</option>
                      <option>Pavé autobloquant 10×20</option>
                      <option>Plusieurs produits (préciser dans le message)</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Quantité estimée</label>
                    <input type="text" value={form.quantite} onChange={set("quantite")} placeholder="ex: 10 palettes, 200 ml, 500 m²..." style={inputStyle} />
                  </div>
                </div>
              )}

              {/* Message */}
              <div style={{ marginBottom: "2rem" }}>
                <label style={labelStyle}>Message complémentaire</label>
                <textarea
                  value={form.message}
                  onChange={set("message")}
                  rows={4}
                  placeholder="Précisions sur votre projet, délai souhaité, lieu de livraison..."
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </div>

              {status === "error" && (
                <div style={{ background: "#FEF2F2", border: "1px solid #FCA5A5", color: "#DC2626", padding: "0.75rem 1rem", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
                  Une erreur s&apos;est produite. Veuillez réessayer ou nous contacter directement par WhatsApp.
                </div>
              )}

              <button
                type="submit"
                disabled={!formType || status === "sending"}
                className="btn-primary"
                style={{ opacity: (!formType || status === "sending") ? 0.6 : 1, cursor: (!formType || status === "sending") ? "not-allowed" : "pointer" }}
              >
                {status === "sending" ? "Envoi en cours..." : "Envoyer ma demande de devis"}
              </button>

              <p style={{ fontSize: "0.75rem", color: "#9CA3AF", marginTop: "1rem" }}>
                * Champs obligatoires. Réponse garantie sous 48h ouvrables.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default function DemandeDevis() {
  return (
    <Suspense fallback={<div style={{ paddingTop: 72, minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>Chargement...</div>}>
      <DevisForm />
    </Suspense>
  );
}
