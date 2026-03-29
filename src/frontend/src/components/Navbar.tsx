import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", to: "/" as const },
  { label: "Strata Sync", to: "/strata-sync" as const },
  { label: "Strata Sphere", to: "/strata-sphere" as const },
  { label: "Strata Vault", to: "/strata-vault" as const },
  { label: "System Architecture", to: "/system-architecture" as const },
  { label: "Apply", to: "/apply" as const },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header
      style={{
        background: "#071A33",
        borderBottom: "1px solid rgba(0,163,255,0.18)",
        boxShadow: "0 1px 24px rgba(0,163,255,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
      data-ocid="nav.panel"
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{ textDecoration: "none", flexShrink: 0 }}
          data-ocid="nav.link"
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              lineHeight: 1.1,
            }}
          >
            <span
              style={{
                color: "#00A3FF",
                fontWeight: 900,
                fontSize: 18,
                letterSpacing: "0.08em",
                fontFamily: "Inter, sans-serif",
              }}
            >
              STRATA AUTOMATIONS
            </span>
            <span
              style={{
                color: "#A5B1C2",
                fontSize: 9,
                fontWeight: 600,
                letterSpacing: "0.18em",
              }}
            >
              AI INFRASTRUCTURE
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            flex: 1,
            justifyContent: "center",
          }}
          className="hidden lg:flex"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              data-ocid="nav.link"
              style={{
                color: pathname === l.to ? "#F5F7FA" : "#A5B1C2",
                textDecoration: "none",
                fontSize: 13,
                fontWeight: pathname === l.to ? 700 : 500,
                letterSpacing: "0.04em",
                transition: "color 0.2s",
                borderBottom:
                  pathname === l.to
                    ? "1px solid #00A3FF"
                    : "1px solid transparent",
                paddingBottom: 2,
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            flexShrink: 0,
          }}
        >
          {/* Instagram */}
          <a
            href="https://instagram.com/strata.automations"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#00A3FF", display: "flex", alignItems: "center" }}
            data-ocid="nav.link"
          >
            <svg
              width="18"
              height="18"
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
            <span
              style={{
                position: "absolute",
                width: 1,
                height: 1,
                overflow: "hidden",
                clip: "rect(0,0,0,0)",
                whiteSpace: "nowrap",
              }}
            >
              Instagram
            </span>
          </a>

          {/* CTA */}
          <Link
            to="/apply"
            className="btn-gold hidden sm:inline-flex"
            style={{ padding: "8px 18px", fontSize: 13 }}
            data-ocid="nav.primary_button"
          >
            Apply for Alpha
          </Link>

          {/* Hamburger */}
          <button
            type="button"
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            style={{
              color: "#A5B1C2",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 4,
            }}
            data-ocid="nav.toggle"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            background: "#071A33",
            borderTop: "1px solid rgba(0,163,255,0.12)",
            padding: "16px 24px 20px",
          }}
          className="lg:hidden"
          data-ocid="nav.dropdown_menu"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              data-ocid="nav.link"
              style={{
                display: "block",
                color: pathname === l.to ? "#F5F7FA" : "#A5B1C2",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
                padding: "10px 0",
                borderBottom: "1px solid rgba(0,163,255,0.08)",
              }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/apply"
            onClick={() => setOpen(false)}
            className="btn-gold"
            style={{ marginTop: 16, width: "100%" }}
            data-ocid="nav.primary_button"
          >
            Apply for Alpha
          </Link>
        </div>
      )}
    </header>
  );
}
