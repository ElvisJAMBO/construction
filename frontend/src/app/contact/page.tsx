"use client";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ nom: "", email: "", telephone: "", message: "" });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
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
    marginBottom: "1rem",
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
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ background: "rgba(201,149,42,0.15)", border: "1px solid rgba(201,149,42,0.4)", color: "#C9952A", padding: "0.4rem 1.25rem", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 100%, 8px 100%)", display: "inline-block", marginBottom: "1.5rem" }}>
            Contact
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#F7F5F1", letterSpacing: "0.04em", marginBottom: "1.25rem" }}>
            CONTACTEZ-NOUS
          </h1>
          <p style={{ color: "#9CA3AF", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7 }}>
            Une question, une demande d&apos;information ou besoin d&apos;un devis rapide — nous sommes disponibles du lundi au vendredi, 8h–18h.
          </p>
        </div>
        <div style={{ position: "absolute", bottom: -2, left: 0, right: 0, height: 60, background: "#F7F5F1", clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }} />
      </section>

      {/* Content */}
      <section style={{ background: "#F7F5F1", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem" }}>
          {/* Info */}
          <div>
            <span className="gold-line" />
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", color: "#1A1F2E", letterSpacing: "0.05em", marginBottom: "2rem" }}>
              INFORMATIONS
            </h2>
            {[
              { icon: "📍", label: "Adresse", value: "À préciser — Zone d'activité ARCSA Company" },
              { icon: "📞", label: "Téléphone", value: "+XXX XX XX XX XX" },
              { icon: "✉️", label: "Email", value: "contact@arcsa-company.com" },
              { icon: "💬", label: "WhatsApp Business", value: "Disponible 8h–20h" },
              { icon: "🕐", label: "Horaires", value: "Lundi — Vendredi : 8h00 – 18h00\nSamedi : 9h00 – 13h00" },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
                <span style={{ fontSize: "1.5rem", flexShrink: 0, marginTop: 2 }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#C9952A", marginBottom: 2 }}>{item.label}</div>
                  <div style={{ color: "#4B5563", fontSize: "0.9rem", whiteSpace: "pre-line" }}>{item.value}</div>
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div style={{ height: 240, background: "#1A1F2E", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2rem", border: "1px solid #E5E7EB" }}>
              <div style={{ textAlign: "center", color: "#9CA3AF" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🗺️</div>
                <div style={{ fontSize: "0.85rem" }}>Carte Google Maps<br />à intégrer lors de la mise en production</div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <span className="gold-line" />
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", color: "#1A1F2E", letterSpacing: "0.05em", marginBottom: "2rem" }}>
              ENVOYEZ UN MESSAGE
            </h2>

            {status === "sent" ? (
              <div style={{ background: "white", padding: "3rem 2rem", textAlign: "center", borderTop: "4px solid #C9952A" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✅</div>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.75rem", color: "#1A1F2E", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>
                  MESSAGE ENVOYÉ
                </h3>
                <p style={{ color: "#6B7280", lineHeight: 1.7 }}>Nous vous répondons sous 24h ouvrables.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ background: "white", padding: "2.5rem 2rem", boxShadow: "0 4px 20px rgba(26,31,46,0.08)" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 1rem" }}>
                  <div>
                    <label style={labelStyle}>Nom complet *</label>
                    <input type="text" required value={form.nom} onChange={set("nom")} placeholder="Jean Dupont" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Téléphone</label>
                    <input type="tel" value={form.telephone} onChange={set("telephone")} placeholder="+XXX XX XX XX XX" style={inputStyle} />
                  </div>
                </div>
                <label style={labelStyle}>Email *</label>
                <input type="email" required value={form.email} onChange={set("email")} placeholder="votre@email.com" style={inputStyle} />
                <label style={labelStyle}>Message *</label>
                <textarea required value={form.message} onChange={set("message")} rows={5} placeholder="Votre message..." style={{ ...inputStyle, resize: "vertical", marginBottom: "1.5rem" }} />

                {status === "error" && (
                  <div style={{ background: "#FEF2F2", border: "1px solid #FCA5A5", color: "#DC2626", padding: "0.75rem 1rem", marginBottom: "1.25rem", fontSize: "0.875rem" }}>
                    Erreur d&apos;envoi. Veuillez réessayer ou nous contacter par WhatsApp.
                  </div>
                )}

                <button type="submit" className="btn-primary" disabled={status === "sending"} style={{ opacity: status === "sending" ? 0.6 : 1 }}>
                  {status === "sending" ? "Envoi..." : "Envoyer le message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
