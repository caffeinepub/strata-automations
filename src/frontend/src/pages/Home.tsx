import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import CircuitSVG from "../components/CircuitSVG";
import { useScrollReveal } from "../hooks/useScrollReveal";

function RevealSection({
  children,
  style,
  className,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}) {
  const ref = useScrollReveal();
  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className={`reveal-section ${className ?? ""}`}
      style={style}
    >
      {children}
    </section>
  );
}

function Calculator() {
  const [missed, setMissed] = useState(5);
  const monthly = missed * 30 * 10000;

  function formatInr(n: number): string {
    const s = n.toString();
    if (s.length <= 3) return s;
    const last3 = s.slice(-3);
    const rest = s.slice(0, -3);
    const withCommas = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    return `${withCommas},${last3}`;
  }

  return (
    <div
      style={{
        background: "#071A33",
        border: "1px solid rgba(0,163,255,0.3)",
        borderRadius: 12,
        padding: "36px 40px",
        maxWidth: 520,
        margin: "0 auto",
      }}
      className="animate-glow-pulse"
    >
      <div
        style={{
          color: "#A5B1C2",
          fontSize: 13,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        Revenue Loss Calculator
      </div>
      <label
        htmlFor="missed-calls"
        style={{
          color: "#F5F7FA",
          fontSize: 15,
          fontWeight: 600,
          display: "block",
          marginBottom: 12,
        }}
      >
        Estimated missed calls per day
      </label>
      <input
        id="missed-calls"
        type="number"
        min={1}
        max={100}
        value={missed}
        onChange={(e) =>
          setMissed(Math.max(1, Number.parseInt(e.target.value) || 1))
        }
        className="input-strata"
        style={{ marginBottom: 24 }}
        data-ocid="calculator.input"
      />
      <div style={{ color: "#A5B1C2", fontSize: 13, marginBottom: 8 }}>
        Estimated monthly revenue loss
      </div>
      <div
        style={{
          color: "#00A3FF",
          fontSize: 44,
          fontWeight: 900,
          letterSpacing: "-0.02em",
          textShadow:
            "0 0 20px rgba(0,163,255,0.6), 0 0 40px rgba(0,163,255,0.3)",
          lineHeight: 1,
          marginBottom: 12,
        }}
      >
        ₹{formatInr(monthly)}
      </div>
      <div style={{ color: "#A5B1C2", fontSize: 13, lineHeight: 1.6 }}>
        Based on ₹10,000 avg. value per missed opportunity × 30 days.
      </div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    heroRef.current?.classList.add("visible");
  }, []);

  return (
    <div style={{ background: "#0A1E3C" }}>
      {/* HERO */}
      <section
        style={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          alignItems: "center",
          padding: "80px 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 60% at 60% 50%, rgba(0,163,255,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
          }}
        >
          <div
            ref={heroRef}
            className="reveal-section"
            style={{ animation: "fadeInUp 0.8s ease-out forwards" }}
          >
            <div
              style={{
                display: "inline-block",
                color: "#00A3FF",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                border: "1px solid rgba(0,163,255,0.35)",
                borderRadius: 4,
                padding: "4px 12px",
                marginBottom: 24,
              }}
            >
              AI NERVOUS SYSTEM FOR ELITE CLINICS
            </div>
            <h1
              style={{
                color: "#F5F7FA",
                fontSize: "clamp(48px, 6vw, 80px)",
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-0.025em",
                marginBottom: 24,
              }}
            >
              Architecture for
              <br />
              <span
                style={{
                  color: "#00A3FF",
                  textShadow: "0 0 30px rgba(0,163,255,0.4)",
                }}
              >
                Dominance.
              </span>
            </h1>
            <p
              style={{
                color: "#A5B1C2",
                fontSize: "clamp(16px, 1.4vw, 20px)",
                lineHeight: 1.65,
                maxWidth: 480,
                marginBottom: 32,
              }}
            >
              Your business doesn&apos;t need another tool. It needs an AI
              Nervous System that captures, responds, and converts instantly.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 32,
              }}
            >
              {[
                "Sub-1 Second Response",
                "Hinglish Fluent AI",
                "Calendar + WhatsApp Sync",
              ].map((badge) => (
                <span
                  key={badge}
                  style={{
                    color: "#00A3FF",
                    fontSize: 12,
                    fontWeight: 600,
                    border: "1px solid rgba(0,163,255,0.4)",
                    borderRadius: 100,
                    padding: "5px 14px",
                    boxShadow: "0 0 8px rgba(0,163,255,0.15)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
            <a
              href="https://instagram.com/strata.automations"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "#A5B1C2",
                fontSize: 12,
                textDecoration: "none",
                marginBottom: 36,
              }}
            >
              <svg
                width="14"
                height="14"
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
              Follow the build: @strata.automations
            </a>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <button
                type="button"
                className="btn-gold"
                data-ocid="hero.primary_button"
              >
                Watch 6-Minute Briefing
              </button>
              <Link
                to="/apply"
                className="btn-outline-blue"
                data-ocid="hero.secondary_button"
              >
                Apply for Alpha Deployment
              </Link>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 360,
            }}
            className="hidden md:flex"
          >
            <CircuitSVG />
          </div>
        </div>
      </section>

      {/* MATH OF LOSS */}
      <RevealSection
        style={{
          background: "linear-gradient(135deg, #071A33 0%, #0A1E3C 100%)",
          padding: "96px 24px",
          borderTop: "1px solid rgba(0,163,255,0.1)",
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2
            style={{
              color: "#F5F7FA",
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              marginBottom: 56,
              textAlign: "center",
            }}
          >
            The Math of Loss
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 24,
              marginBottom: 56,
            }}
          >
            {[
              {
                stat: "40%",
                text: "of your calls go unanswered.",
                color: "#00A3FF",
              },
              {
                stat: "\u20b915,000",
                text: "Each missed call costs \u20b95,000\u2013\u20b915,000.",
                color: "#00A3FF",
              },
              {
                stat: "Gone.",
                text: "Your competitor picked up.",
                color: "#FF4D4D",
              },
            ].map(({ stat, text, color }) => (
              <div
                key={stat}
                className="card-hover"
                style={{
                  background: "#071A33",
                  borderRadius: 12,
                  padding: "32px 28px",
                }}
              >
                <div
                  style={{
                    color,
                    fontSize: "clamp(32px, 4vw, 48px)",
                    fontWeight: 900,
                    lineHeight: 1,
                    marginBottom: 12,
                    textShadow:
                      color === "#00A3FF"
                        ? "0 0 20px rgba(0,163,255,0.5)"
                        : "0 0 20px rgba(255,77,77,0.4)",
                  }}
                >
                  {stat}
                </div>
                <div
                  style={{ color: "#A5B1C2", fontSize: 15, lineHeight: 1.5 }}
                >
                  {text}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: "center",
              color: "#F5F7FA",
              fontSize: "clamp(22px, 2.5vw, 32px)",
              fontWeight: 900,
              lineHeight: 1.3,
              letterSpacing: "-0.01em",
              marginBottom: 56,
            }}
          >
            &ldquo;You didn&apos;t lose the client.
            <br />
            <span style={{ color: "#00A3FF" }}>Your system did.</span>&rdquo;
          </div>
          <Calculator />
        </div>
      </RevealSection>

      {/* SYSTEM INTRO */}
      <RevealSection
        style={{
          padding: "96px 24px",
          borderTop: "1px solid rgba(0,163,255,0.1)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2
            style={{
              textAlign: "center",
              color: "#F5F7FA",
              fontSize: "clamp(28px, 3.5vw, 46px)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              marginBottom: 16,
            }}
          >
            One System. Three Layers. Total Infrastructure.
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "#A5B1C2",
              fontSize: 16,
              marginBottom: 56,
            }}
          >
            This is not a stack of tools. This is a nervous system.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {[
              {
                to: "/strata-sync" as const,
                name: "Strata Sync",
                tag: "Layer 01 \u2014 Capture",
                desc: "Captures every lead. Instantly.",
                detail:
                  "24/7 AI reception. Zero missed calls. Books directly into your calendar.",
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#00A3FF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.81 19.79 19.79 0 01.02 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
                  </svg>
                ),
              },
              {
                to: "/strata-sphere" as const,
                name: "Strata Sphere",
                tag: "Layer 02 \u2014 Reputation",
                desc: "Builds your reputation automatically.",
                detail:
                  "Automated review requests. 5-star filtering. Reputation compounding on autopilot.",
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#00A3FF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                    <path d="M2 12h20" />
                  </svg>
                ),
              },
              {
                to: "/strata-vault" as const,
                name: "Strata Vault",
                tag: "Layer 03 \u2014 Retention",
                desc: "Retains every client you\u2019ve earned.",
                detail:
                  "Automated follow-ups, occasion greetings, re-engagement sequences.",
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#00A3FF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                ),
              },
            ].map(({ to, name, tag, desc, detail, icon }) => (
              <Link
                key={to}
                to={to}
                data-ocid="home.card"
                style={{ textDecoration: "none" }}
              >
                <div
                  className="card-hover"
                  style={{
                    background: "#071A33",
                    borderRadius: 12,
                    overflow: "hidden",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      height: 3,
                      background:
                        "linear-gradient(90deg, #00A3FF, rgba(0,163,255,0.3))",
                    }}
                  />
                  <div style={{ padding: "32px 28px", flex: 1 }}>
                    <div style={{ marginBottom: 20 }}>{icon}</div>
                    <div
                      style={{
                        color: "#00A3FF",
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: 8,
                      }}
                    >
                      {tag}
                    </div>
                    <div
                      style={{
                        color: "#F5F7FA",
                        fontSize: 22,
                        fontWeight: 800,
                        marginBottom: 10,
                      }}
                    >
                      {name}
                    </div>
                    <div
                      style={{
                        color: "#F5F7FA",
                        fontSize: 16,
                        fontWeight: 600,
                        marginBottom: 12,
                      }}
                    >
                      {desc}
                    </div>
                    <div
                      style={{
                        color: "#A5B1C2",
                        fontSize: 14,
                        lineHeight: 1.6,
                      }}
                    >
                      {detail}
                    </div>
                    <div
                      style={{
                        marginTop: 24,
                        color: "#00A3FF",
                        fontSize: 13,
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                      }}
                    >
                      Learn more →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
