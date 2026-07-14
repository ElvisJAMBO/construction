import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

const values = [
  { icon: "🎯", title: "Rigueur", desc: "Chaque calcul, chaque plan, chaque élément préfabriqué est vérifié avant livraison. Aucun compromis sur la qualité technique." },
  { icon: "🔒", title: "Sécurité", desc: "La sécurité des structures que nous concevons ou construisons est une priorité absolue, conforme aux Eurocodes et normes locales." },
  { icon: "⚡", title: "Réactivité", desc: "Devis sous 48h, réponse WhatsApp en heures ouvrables, livraisons selon les délais convenus — nous respectons votre planning chantier." },
  { icon: "🤝", title: "Transparence", desc: "Prix clairs, métrés détaillés, comptes-rendus de chantier réguliers. Pas de surprises en fin de mission." },
];

const team = [
  { name: "Fondateur & Directeur Général", role: "Ingénieur en Génie Civil — 15 ans d'expérience en calcul de structures et direction de projets.", initials: "DG" },
  { name: "Chef du Bureau d'Études", role: "Architecte DPLG, spécialiste en conception architecturale et coordination technique.", initials: "BE" },
  { name: "Responsable Production", role: "Technicien supérieur en béton préfabriqué, garant de la qualité des produits fabriqués.", initials: "RP" },
];

export default function APropos() {
  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <section style={{ background: "#1A1F2E", padding: "5rem 1.5rem 4rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,149,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,149,42,0.05) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ background: "rgba(201,149,42,0.15)", border: "1px solid rgba(201,149,42,0.4)", color: "#C9952A", padding: "0.4rem 1.25rem", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 100%, 8px 100%)", display: "inline-block", marginBottom: "1.5rem" }}>
            Notre histoire
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#F7F5F1", letterSpacing: "0.04em", marginBottom: "1.25rem" }}>
            À PROPOS D&apos;ARCSA
          </h1>
          <p style={{ color: "#9CA3AF", fontSize: "1.1rem", maxWidth: 640, lineHeight: 1.7 }}>
            Architecture, Construction and Structural Analysis — une entreprise fondée sur la conviction que l&apos;ingénierie rigoureuse et la maîtrise industrielle peuvent coexister sous un même toit.
          </p>
        </div>
        <div style={{ position: "absolute", bottom: -2, left: 0, right: 0, height: 60, background: "#F7F5F1", clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }} />
      </section>

      {/* Story */}
      <section style={{ background: "#F7F5F1", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "center" }}>
            <RevealOnScroll>
              <div>
                <span className="gold-line" />
                <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#1A1F2E", letterSpacing: "0.05em", marginBottom: "1.5rem" }}>
                  NOTRE HISTOIRE
                </h2>
                <p style={{ color: "#4B5563", lineHeight: 1.8, marginBottom: "1.25rem" }}>
                  ARCSA Company est née de la volonté de créer une entité pluridisciplinaire capable d&apos;intervenir sur l&apos;ensemble du cycle de vie d&apos;un projet de construction — de la feuille blanche jusqu&apos;à la livraison clé en main.
                </p>
                <p style={{ color: "#4B5563", lineHeight: 1.8, marginBottom: "1.25rem" }}>
                  Fondée par un ingénieur en génie civil fort de 15 ans d&apos;expérience sur des chantiers résidentiels, industriels et d&apos;infrastructure, l&apos;entreprise a structuré progressivement ses trois pôles : le bureau d&apos;études, l&apos;unité de préfabrication et le négoce de matériaux.
                </p>
                <p style={{ color: "#4B5563", lineHeight: 1.8 }}>
                  Aujourd&apos;hui, ARCSA accompagne aussi bien des particuliers qui construisent leur première maison que des maîtres d&apos;ouvrage publics sur des projets d&apos;infrastructure routière de plusieurs kilomètres.
                </p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={150}>
              <div style={{ background: "#1A1F2E", padding: "3rem 2rem", position: "relative" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "#C9952A" }} />
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "5rem", color: "rgba(201,149,42,0.15)", lineHeight: 1, position: "absolute", top: "1rem", right: "1.5rem" }}>"</div>
                <p style={{ color: "#F7F5F1", fontSize: "1.1rem", lineHeight: 1.8, fontStyle: "italic", position: "relative", zIndex: 1, marginBottom: "1.5rem" }}>
                  &quot;La rigueur de l&apos;ingénieur ne s&apos;arrête pas au bureau — elle se vérifie sur le terrain, dans chaque parpaing produit et chaque mètre de route posé.&quot;
                </p>
                <div style={{ color: "#C9952A", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  — Fondateur, ARCSA Company
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "#1A1F2E", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <RevealOnScroll>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <span className="gold-line" style={{ margin: "0 auto 1rem" }} />
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#F7F5F1", letterSpacing: "0.05em" }}>
                NOS VALEURS
              </h2>
            </div>
          </RevealOnScroll>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2rem" }}>
            {values.map((v, i) => (
              <RevealOnScroll key={v.title} delay={i * 100}>
                <div style={{ textAlign: "center", padding: "2rem 1.5rem", border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{v.icon}</div>
                  <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.4rem", letterSpacing: "0.1em", color: "#C9952A", marginBottom: "0.75rem" }}>{v.title}</h4>
                  <p style={{ color: "#9CA3AF", fontSize: "0.875rem", lineHeight: 1.7 }}>{v.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ background: "#F7F5F1", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <RevealOnScroll>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <span className="gold-line" style={{ margin: "0 auto 1rem" }} />
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#1A1F2E", letterSpacing: "0.05em" }}>
                L&apos;ÉQUIPE
              </h2>
              <p style={{ color: "#6B7280", fontSize: "0.9rem", marginTop: "0.5rem" }}>Les profils à compléter avec les vrais noms et photos lors de la mise en production.</p>
            </div>
          </RevealOnScroll>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2rem" }}>
            {team.map((member, i) => (
              <RevealOnScroll key={member.initials} delay={i * 100}>
                <div className="product-card" style={{ padding: "2rem", textAlign: "center" }}>
                  <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#1A1F2E", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem", border: "3px solid #C9952A" }}>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", color: "#C9952A" }}>{member.initials}</span>
                  </div>
                  <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.2rem", letterSpacing: "0.05em", color: "#1A1F2E", marginBottom: "0.5rem" }}>{member.name}</h4>
                  <p style={{ color: "#6B7280", fontSize: "0.85rem", lineHeight: 1.6 }}>{member.role}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#C9952A", padding: "4rem 1.5rem", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#1A1F2E", letterSpacing: "0.05em", marginBottom: "1rem" }}>
          TRAVAILLONS ENSEMBLE
        </h2>
        <p style={{ color: "#4B3A1A", marginBottom: "2rem", maxWidth: 480, margin: "0 auto 2rem" }}>
          Un projet de construction, d&apos;infrastructure ou un besoin en matériaux ? Contactez-nous.
        </p>
        <Link href="/contact" style={{ background: "#1A1F2E", color: "#F7F5F1" }} className="btn-primary">
          Nous contacter
        </Link>
      </section>
    </div>
  );
}
