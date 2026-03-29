import { Link } from "@tanstack/react-router";

const NAV_LINKS = [
  { label: "Home", to: "/" as const },
  { label: "Strata Sync", to: "/strata-sync" as const },
  { label: "Strata Sphere", to: "/strata-sphere" as const },
  { label: "Strata Vault", to: "/strata-vault" as const },
  { label: "System Architecture", to: "/system-architecture" as const },
  { label: "Apply", to: "/apply" as const },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: "#071A33",
        borderTop: "1px solid rgba(0,163,255,0.14)",
        padding: "56px 24px 28px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 48,
            marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                color: "#00A3FF",
                fontWeight: 900,
                fontSize: 18,
                letterSpacing: "0.08em",
                marginBottom: 8,
              }}
            >
              STRATA AUTOMATIONS
            </div>
            <p
              style={{
                color: "#A5B1C2",
                fontSize: 13,
                lineHeight: 1.6,
                marginBottom: 16,
                maxWidth: 220,
              }}
            >
              Infrastructure for Dominance.
            </p>
            <a
              href="https://instagram.com/strata.automations"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Strata Automations on Instagram"
              style={{
                color: "#00A3FF",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                textDecoration: "none",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="0.5"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
              @strata.automations
            </a>
          </div>

          {/* Pages */}
          <div>
            <div
              style={{
                color: "#F5F7FA",
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Pages
            </div>
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                style={{
                  display: "block",
                  color: "#A5B1C2",
                  textDecoration: "none",
                  fontSize: 13,
                  padding: "5px 0",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#F5F7FA";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#A5B1C2";
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* System */}
          <div>
            <div
              style={{
                color: "#F5F7FA",
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              System
            </div>
            {["Strata Sync", "Strata Sphere", "Strata Vault"].map((t) => (
              <div
                key={t}
                style={{ color: "#A5B1C2", fontSize: 13, padding: "5px 0" }}
              >
                {t}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div>
            <div
              style={{
                color: "#F5F7FA",
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Deploy
            </div>
            <p
              style={{
                color: "#A5B1C2",
                fontSize: 13,
                lineHeight: 1.6,
                marginBottom: 16,
              }}
            >
              3 clinic slots open per month.
            </p>
            <Link
              to="/apply"
              className="btn-gold"
              style={{ padding: "10px 20px", fontSize: 13 }}
            >
              Apply for Alpha
            </Link>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(0,163,255,0.1)",
            paddingTop: 20,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ color: "#A5B1C2", fontSize: 12 }}>
            © {year} Strata Automations. All rights reserved.
          </span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#A5B1C2", fontSize: 12, textDecoration: "none" }}
          >
            Built with ❤ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
