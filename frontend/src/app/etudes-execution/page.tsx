import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

const services = [
  {
    title: "Architecture & Conception",
    desc: "Élaboration de plans architecturaux, de permis de construire, et de dossiers de conception pour tous types de bâtiments résidentiels, commerciaux ou industriels.",
    specs: ["Plans de masse et de situation", "Plans de façades et coupes", "Dossier permis de construire", "Rendu 3D (ArchiCAD / Revit)"],
  },
  {
    title: "Calcul de Structures",
    desc: "Dimensionnement des éléments structuraux (fondations, poteaux, poutres, dalles) selon les Eurocodes et les normes locales en vigueur.",
    specs: ["Notes de calcul béton armé", "Dimensionnement des fondations", "Analyse sismique et charges", "Conformité Eurocodes (EC2, EC7, EC8)"],
  },
  {
    title: "Infrastructures Routières",
    desc: "Études de tracé, dimensionnement de chaussées, ouvrages d'assainissement et équipements de voirie.",
    specs: ["Tracé en plan et profil en long", "Dimensionnement de chaussées", "Ouvrages d'assainissement", "BPU & CCTP techniques"],
  },
  {
    title: "Devis BPU & Métrés",
    desc: "Établissement des Bordereaux de Prix Unitaires, métrés quantitatifs et estimatifs pour marchés publics et privés.",
    specs: ["BPU (Bordereau des Prix Unitaires)", "DQE (Détail Quantitatif Estimatif)", "DPGF (Décomposition Prix Globaux)", "CCAP & CCTP"],
  },
  {
    title: "Suivi & Direction de Travaux",
    desc: "Coordination des intervenants, contrôle d'exécution, réception de chantier et levée de réserves.",
    specs: ["OPC (Ordonnancement Pilotage Coordination)", "Comptes-rendus de chantier", "Contrôle qualité matériaux", "Réception & levée de réserves"],
  },
  {
    title: "Expertise & Diagnostic",
    desc: "Diagnostic structural d'ouvrages existants, expertise de sinistres, préconisations de renforcement.",
    specs: ["Diagnostic pathologique", "Expertise sinistres", "Plans de renforcement", "Rapport d'expertise contradictoire"],
  },
];

const process = [
  { step: "01", title: "Prise de contact", desc: "Échange téléphonique ou WhatsApp pour qualifier votre besoin — gratuit et sans engagement." },
  { step: "02", title: "Visite de site", desc: "Relevé terrain, prise de côtes, analyse du sol et du contexte réglementaire." },
  { step: "03", title: "Proposition technique", desc: "Remise d'une offre de mission détaillée avec délais et tarification." },
  { step: "04", title: "Études & livrables", desc: "Réalisation des plans, notes de calcul et dossiers selon le planning validé." },
  { step: "05", title: "Suivi chantier", desc: "Contrôle d'exécution sur site, réunions de chantier et réception des travaux." },
];

export default function EtudesExecution() {
  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <section style={{ background: "#1A1F2E", padding: "5rem 1.5rem 4rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,149,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,149,42,0.05) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ background: "rgba(201,149,42,0.15)", border: "1px solid rgba(201,149,42,0.4)", color: "#C9952A", padding: "0.4rem 1.25rem", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 100%, 8px 100%)", display: "inline-block", marginBottom: "1.5rem" }}>
            Pôle 01
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#F7F5F1", letterSpacing: "0.04em", marginBottom: "1.25rem" }}>
            ÉTUDES & EXÉCUTION
          </h1>
          <p style={{ color: "#9CA3AF", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7, marginBottom: "2rem" }}>
            Bureau d'études pluridisciplinaire : architecture, ingénierie structurelle, infrastructures routières et direction de travaux.
          </p>
          <Link href="/demande-de-devis" className="btn-primary">
            Demander une étude
          </Link>
        </div>
        <div style={{ position: "absolute", bottom: -2, left: 0, right: 0, height: 60, background: "#F7F5F1", clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }} />
      </section>

      {/* Services grid */}
      <section style={{ background: "#F7F5F1", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <RevealOnScroll>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <span className="gold-line" style={{ margin: "0 auto 1rem" }} />
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#1A1F2E", letterSpacing: "0.05em" }}>
                NOS PRESTATIONS D&apos;INGÉNIERIE
              </h2>
            </div>
          </RevealOnScroll>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
            {services.map((s, i) => (
              <RevealOnScroll key={s.title} delay={i * 80}>
                <div className="product-card" style={{ padding: "2rem" }}>
                  <div style={{ width: 40, height: 3, background: "#C9952A", marginBottom: "1.25rem" }} />
                  <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.4rem", letterSpacing: "0.05em", color: "#1A1F2E", marginBottom: "0.75rem" }}>
                    {s.title}
                  </h3>
                  <p style={{ color: "#6B7280", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>{s.desc}</p>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    {s.specs.map((spec) => (
                      <li key={spec} style={{ fontSize: "0.8rem", color: "#4B5563", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <span style={{ color: "#C9952A", fontWeight: 700 }}>—</span> {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ background: "#1A1F2E", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <RevealOnScroll>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <span className="gold-line" style={{ margin: "0 auto 1rem" }} />
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#F7F5F1", letterSpacing: "0.05em" }}>
                NOTRE PROCESSUS
              </h2>
            </div>
          </RevealOnScroll>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
            {process.map((p, i) => (
              <RevealOnScroll key={p.step} delay={i * 100}>
                <div style={{ textAlign: "center", padding: "1.5rem" }}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "3rem", color: "#C9952A", lineHeight: 1 }}>{p.step}</div>
                  <div style={{ width: 40, height: 2, background: "rgba(201,149,42,0.3)", margin: "0.75rem auto" }} />
                  <h4 style={{ color: "#F7F5F1", fontWeight: 600, marginBottom: "0.5rem" }}>{p.title}</h4>
                  <p style={{ color: "#9CA3AF", fontSize: "0.85rem", lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#C9952A", padding: "4rem 1.5rem", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#1A1F2E", letterSpacing: "0.05em", marginBottom: "1rem" }}>
          CONFIEZ-NOUS VOS ÉTUDES
        </h2>
        <p style={{ color: "#4B3A1A", marginBottom: "2rem", maxWidth: 480, margin: "0 auto 2rem" }}>
          Réponse sous 48h. Déposez vos plans ou croquis directement via notre formulaire de devis.
        </p>
        <Link href="/demande-de-devis" style={{ background: "#1A1F2E", color: "#F7F5F1" }} className="btn-primary">
          Déposer une demande d&apos;étude
        </Link>
      </section>
    </div>
  );
}
