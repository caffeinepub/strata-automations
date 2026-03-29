import { Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";

const VAULT_FEATURES = [
  { icon: "\ud83d\udd04", text: "Automated follow-ups after every visit" },
  {
    icon: "\ud83c\udf89",
    text: "Festival and occasion greetings (Diwali, birthdays, anniversaries)",
  },
  {
    icon: "\ud83d\udce1",
    text: "Re-engagement sequences for dormant patients",
  },
];
const VAULT_STATS = [
  { stat: "\u2191 Repeat Visits", sub: "Patients come back consistently" },
  { stat: "\u2191 Patient Relationships", sub: "Trust built at scale" },
  { stat: "\u2191 Lifetime Value", sub: "Higher revenue per client" },
];
const VAULT_SPOKES = [0, 60, 120, 180, 240, 300];

function VaultAnimation() {
  return (
    <div
      style={{ position: "relative", width: 220, height: 220, flexShrink: 0 }}
    >
      <svg viewBox="0 0 220 220" width="220" height="220" aria-hidden="true">
        <defs>
          <filter id="vault-glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx="110"
          cy="110"
          r="100"
          fill="#071A33"
          stroke="#00A3FF"
          strokeWidth="3"
          filter="url(#vault-glow)"
        />
        <g
          style={{
            transformOrigin: "110px 110px",
            animation: "orbitSpin 12s linear infinite",
          }}
        >
          {VAULT_SPOKES.map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 110 + 70 * Math.cos(rad);
            const y1 = 110 + 70 * Math.sin(rad);
            const x2 = 110 + 90 * Math.cos(rad);
            const y2 = 110 + 90 * Math.sin(rad);
            return (
              <g key={angle}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#00A3FF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle
                  cx={x2}
                  cy={y2}
                  r="5"
                  fill="#00A3FF"
                  filter="url(#vault-glow)"
                />
              </g>
            );
          })}
          <circle
            cx="110"
            cy="110"
            r="70"
            fill="none"
            stroke="rgba(0,163,255,0.3)"
            strokeWidth="1.5"
            strokeDasharray="8 4"
          />
        </g>
        <circle
          cx="110"
          cy="110"
          r="55"
          fill="rgba(0,163,255,0.05)"
          stroke="rgba(0,163,255,0.4)"
          strokeWidth="1.5"
        />
        <circle
          cx="110"
          cy="110"
          r="38"
          fill="rgba(0,163,255,0.08)"
          stroke="#00A3FF"
          strokeWidth="2"
          filter="url(#vault-glow)"
        />
        <circle
          cx="110"
          cy="110"
          r="18"
          fill="rgba(0,163,255,0.2)"
          stroke="#5FD3FF"
          strokeWidth="2.5"
          filter="url(#vault-glow)"
          style={{ animation: "nodePulse 2s ease-in-out infinite" }}
        />
        <rect x="103" y="106" width="14" height="10" rx="2" fill="#00A3FF" />
        <path
          d="M 107 106 L 107 102 A 3 3 0 0 1 113 102 L 113 106"
          fill="none"
          stroke="#00A3FF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function StrataVault() {
  const s1 = useScrollReveal();
  const s2 = useScrollReveal();

  return (
    <div style={{ background: "#0A1E3C" }}>
      <section
        style={{
          padding: "96px 24px 80px",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(0,163,255,0.1)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 50% 70% at 75% 50%, rgba(0,163,255,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 64,
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                color: "#00A3FF",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Layer 03 — Retention
            </div>
            <h1
              style={{
                color: "#F5F7FA",
                fontSize: "clamp(34px, 5vw, 62px)",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                marginBottom: 20,
              }}
            >
              Strata Vault —<br />
              <span style={{ color: "#00A3FF" }}>Retention Infrastructure</span>
            </h1>
            <p
              style={{
                color: "#A5B1C2",
                fontSize: 18,
                lineHeight: 1.65,
                maxWidth: 520,
                marginBottom: 36,
              }}
            >
              Not messaging. Relationship Infrastructure.
            </p>
            <Link
              to="/apply"
              className="btn-gold"
              data-ocid="vault.primary_button"
            >
              Unlock Strata Vault
            </Link>
          </div>
          <div className="hidden md:flex" style={{ justifyContent: "center" }}>
            <VaultAnimation />
          </div>
        </div>
      </section>

      <section
        ref={s1 as React.RefObject<HTMLElement>}
        className="reveal-section"
        style={{ padding: "80px 24px" }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2
            style={{
              color: "#F5F7FA",
              fontSize: 32,
              fontWeight: 800,
              marginBottom: 48,
              textAlign: "center",
            }}
          >
            How It Retains
          </h2>
          <div style={{ display: "grid", gap: 20 }}>
            {VAULT_FEATURES.map(({ icon, text }) => (
              <div
                key={text}
                className="card-hover"
                style={{
                  background: "#071A33",
                  borderRadius: 10,
                  padding: "24px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <span style={{ fontSize: 28, flexShrink: 0 }}>{icon}</span>
                <span
                  style={{
                    color: "#F5F7FA",
                    fontSize: 17,
                    fontWeight: 500,
                    lineHeight: 1.5,
                  }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={s2 as React.RefObject<HTMLElement>}
        className="reveal-section"
        style={{ padding: "0 24px 80px" }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2
            style={{
              color: "#F5F7FA",
              fontSize: 28,
              fontWeight: 800,
              marginBottom: 32,
              textAlign: "center",
            }}
          >
            The Result
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 20,
              marginBottom: 48,
            }}
          >
            {VAULT_STATS.map(({ stat, sub }) => (
              <div
                key={stat}
                className="card-hover animate-glow-pulse"
                style={{
                  background: "#071A33",
                  borderRadius: 12,
                  padding: "28px 24px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    color: "#00A3FF",
                    fontSize: 22,
                    fontWeight: 800,
                    marginBottom: 8,
                    textShadow: "0 0 16px rgba(0,163,255,0.5)",
                  }}
                >
                  {stat}
                </div>
                <div style={{ color: "#A5B1C2", fontSize: 13 }}>{sub}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" }}>
            <Link
              to="/"
              style={{ color: "#A5B1C2", fontSize: 14, textDecoration: "none" }}
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
