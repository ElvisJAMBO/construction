import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#1A1F2E", color: "#9CA3AF", padding: "4rem 0 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "2.5rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", color: "#C9952A", letterSpacing: "0.1em" }}>
              ARCSA
            </div>
            <p style={{ fontSize: "0.85rem", lineHeight: 1.7, marginTop: "0.75rem", color: "#9CA3AF" }}>
              Architecture, Construction et Analyse Structurelle. Expertise technique au service de vos projets de bâtiment et d&apos;infrastructure.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: "#F7F5F1", fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.1rem", letterSpacing: "0.1em", marginBottom: "1rem" }}>
              NOS PÔLES
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li><Link href="/etudes-execution" style={{ color: "#9CA3AF", textDecoration: "none", fontSize: "0.875rem" }}>Études & Exécution</Link></li>
              <li><Link href="/prefabrication-materiaux" style={{ color: "#9CA3AF", textDecoration: "none", fontSize: "0.875rem" }}>Préfabrication & Matériaux</Link></li>
              <li><Link href="/realisations" style={{ color: "#9CA3AF", textDecoration: "none", fontSize: "0.875rem" }}>Nos Réalisations</Link></li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ color: "#F7F5F1", fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.1rem", letterSpacing: "0.1em", marginBottom: "1rem" }}>
              LIENS UTILES
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li><Link href="/a-propos" style={{ color: "#9CA3AF", textDecoration: "none", fontSize: "0.875rem" }}>À Propos</Link></li>
              <li><Link href="/demande-de-devis" style={{ color: "#9CA3AF", textDecoration: "none", fontSize: "0.875rem" }}>Demande de Devis</Link></li>
              <li><Link href="/contact" style={{ color: "#9CA3AF", textDecoration: "none", fontSize: "0.875rem" }}>Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "#F7F5F1", fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.1rem", letterSpacing: "0.1em", marginBottom: "1rem" }}>
              CONTACT
            </h4>
            <div style={{ fontSize: "0.875rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <p style={{ margin: 0 }}>📍 Adresse à préciser</p>
              <p style={{ margin: 0 }}>📞 +XXX XX XX XX XX</p>
              <p style={{ margin: 0 }}>✉️ contact@arcsa-company.com</p>
              <p style={{ margin: 0 }}>💬 WhatsApp Business</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ margin: 0, fontSize: "0.8rem" }}>© 2026 ARCSA Company. Tous droits réservés.</p>
          <p style={{ margin: 0, fontSize: "0.8rem", color: "#C9952A" }}>Architecture · Construction · Structures</p>
        </div>
      </div>
    </footer>
  );
}
