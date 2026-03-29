import { Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";

const ORBIT_SIZES = [120, 90, 60];
const OUTCOME_STATS = [
  { stat: "\u2191 Google Ratings", sub: "Consistently above competitors" },
  { stat: "\u2191 Inbound Trust", sub: "Patients choose you first" },
  { stat: "\u2191 Patient Volume", sub: "Without ad spend" },
];
const SPHERE_FEATURES = [
  {
    icon: "\u2b50",
    text: "Automated review requests sent post-treatment at peak satisfaction",
  },
  {
    icon: "\ud83d\udcf8",
    text: "Captures 5-star moments before they\u2019re forgotten",
  },
  {
    icon: "\ud83d\udd12",
    text: "Filters negative experiences privately \u2014 before they reach Google",
  },
];

function OrbitAnimation() {
  return (
    <div
      style={{
        position: "relative",
        width: 260,
        height: 260,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {ORBIT_SIZES.map((size, i) => (
        <div
          key={size}
          style={{
            position: "absolute",
            width: size * 2,
            height: size * 2,
            borderRadius: "50%",
            border: "1px solid rgba(0,163,255,0.25)",
            animation: `${i % 2 === 0 ? "orbitSpin" : "orbitSpinReverse"} ${8 + i * 4}s linear infinite`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -5,
              left: "50%",
              transform: "translateX(-50%)",
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#00A3FF",
              boxShadow: "0 0 10px #00A3FF, 0 0 20px rgba(0,163,255,0.5)",
            }}
          />
        </div>
      ))}
      <div
        style={{
          position: "relative",
          width: 64,
          height: 64,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,163,255,0.3) 0%, rgba(0,163,255,0.05) 70%)",
          border: "2px solid #00A3FF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow:
            "0 0 20px rgba(0,163,255,0.4), 0 0 40px rgba(0,163,255,0.2)",
          animation: "nodePulse 2.5s ease-in-out infinite",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00A3FF"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>
    </div>
  );
}

export default function StrataSphere() {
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
              "radial-gradient(ellipse 60% 80% at 70% 40%, rgba(0,163,255,0.06) 0%, transparent 70%)",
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
              Layer 02 — Reputation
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
              Strata Sphere —<br />
              <span style={{ color: "#00A3FF" }}>
                Reputation Compounding Engine
              </span>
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
              Not marketing. Perception Engineering.
            </p>
            <Link
              to="/apply"
              className="btn-gold"
              data-ocid="sphere.primary_button"
            >
              Activate Strata Sphere
            </Link>
          </div>
          <div className="hidden md:flex" style={{ justifyContent: "center" }}>
            <OrbitAnimation />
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
            How Perception Engineering Works
          </h2>
          <div style={{ display: "grid", gap: 20 }}>
            {SPHERE_FEATURES.map(({ icon, text }) => (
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
            The Outcome
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 20,
              marginBottom: 48,
            }}
          >
            {OUTCOME_STATS.map(({ stat, sub }) => (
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
