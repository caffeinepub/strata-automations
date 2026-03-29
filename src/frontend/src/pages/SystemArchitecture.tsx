import { Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";

function ArchitectureDiagram() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 800,
        margin: "0 auto",
      }}
    >
      <svg
        viewBox="0 0 800 500"
        width="100%"
        style={{ overflow: "visible" }}
        aria-hidden="true"
      >
        <defs>
          <filter id="arch-glow">
            <feGaussianBlur stdDeviation="5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <marker
            id="arrowhead"
            markerWidth="8"
            markerHeight="6"
            refX="8"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 8 3, 0 6" fill="#00A3FF" />
          </marker>
        </defs>

        {/* Animated paths */}
        <path
          d="M 400 160 L 200 260"
          stroke="#00A3FF"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="12 6"
          style={{ animation: "dashFlow 2s linear infinite" }}
          markerEnd="url(#arrowhead)"
        />
        <path
          d="M 400 160 L 600 260"
          stroke="#00A3FF"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="12 6"
          style={{ animation: "dashFlow 2.5s linear infinite" }}
          markerEnd="url(#arrowhead)"
        />
        <path
          d="M 200 340 L 360 420"
          stroke="#00A3FF"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="12 6"
          style={{ animation: "dashFlow 3s linear infinite reverse" }}
          markerEnd="url(#arrowhead)"
        />
        <path
          d="M 600 340 L 440 420"
          stroke="#00A3FF"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="12 6"
          style={{ animation: "dashFlow 3.5s linear infinite reverse" }}
          markerEnd="url(#arrowhead)"
        />
        <path
          d="M 400 460 C 760 460 760 80 440 100"
          stroke="rgba(0,163,255,0.5)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="10 6"
          style={{ animation: "dashFlow 4s linear infinite" }}
          markerEnd="url(#arrowhead)"
        />

        {/* BRAIN node */}
        <g transform="translate(400, 100)">
          <rect
            x="-90"
            y="-40"
            width="180"
            height="80"
            rx="10"
            fill="#071A33"
            stroke="#00A3FF"
            strokeWidth="2"
            filter="url(#arch-glow)"
            style={{ animation: "nodePulse 2s ease-in-out infinite" }}
          />
          <text
            y="-10"
            textAnchor="middle"
            fill="#F5F7FA"
            fontSize="13"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            BRAIN
          </text>
          <text
            y="8"
            textAnchor="middle"
            fill="#00A3FF"
            fontSize="10"
            fontFamily="Inter, sans-serif"
            letterSpacing="1"
          >
            AI MODEL
          </text>
          <text
            y="22"
            textAnchor="middle"
            fill="#A5B1C2"
            fontSize="9"
            fontFamily="Inter, sans-serif"
          >
            Core intelligence layer
          </text>
        </g>

        {/* NERVOUS SYSTEM node */}
        <g transform="translate(200, 300)">
          <rect
            x="-95"
            y="-45"
            width="190"
            height="90"
            rx="10"
            fill="#071A33"
            stroke="#00A3FF"
            strokeWidth="1.5"
            filter="url(#arch-glow)"
            style={{
              animation: "nodePulse 2.5s ease-in-out infinite",
              animationDelay: "0.5s",
            }}
          />
          <text
            y="-12"
            textAnchor="middle"
            fill="#F5F7FA"
            fontSize="12"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            NERVOUS SYSTEM
          </text>
          <text
            y="4"
            textAnchor="middle"
            fill="#00A3FF"
            fontSize="10"
            fontFamily="Inter, sans-serif"
            letterSpacing="1"
          >
            AUTOMATION ENGINE
          </text>
          <text
            y="18"
            textAnchor="middle"
            fill="#A5B1C2"
            fontSize="9"
            fontFamily="Inter, sans-serif"
          >
            Workflow orchestration
          </text>
          <text
            y="30"
            textAnchor="middle"
            fill="#A5B1C2"
            fontSize="9"
            fontFamily="Inter, sans-serif"
          >
            & routing logic
          </text>
        </g>

        {/* CHANNELS node */}
        <g transform="translate(600, 300)">
          <rect
            x="-95"
            y="-45"
            width="190"
            height="90"
            rx="10"
            fill="#071A33"
            stroke="#00A3FF"
            strokeWidth="1.5"
            filter="url(#arch-glow)"
            style={{
              animation: "nodePulse 3s ease-in-out infinite",
              animationDelay: "0.8s",
            }}
          />
          <text
            y="-12"
            textAnchor="middle"
            fill="#F5F7FA"
            fontSize="12"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            CHANNELS
          </text>
          <text
            y="4"
            textAnchor="middle"
            fill="#00A3FF"
            fontSize="10"
            fontFamily="Inter, sans-serif"
            letterSpacing="1"
          >
            CALLS | WHATSAPP
          </text>
          <text
            y="18"
            textAnchor="middle"
            fill="#00A3FF"
            fontSize="10"
            fontFamily="Inter, sans-serif"
            letterSpacing="1"
          >
            CALENDAR
          </text>
          <text
            y="32"
            textAnchor="middle"
            fill="#A5B1C2"
            fontSize="9"
            fontFamily="Inter, sans-serif"
          >
            Multi-channel delivery
          </text>
        </g>

        {/* FEEDBACK node */}
        <g transform="translate(400, 460)">
          <rect
            x="-100"
            y="-38"
            width="200"
            height="76"
            rx="10"
            fill="#071A33"
            stroke="rgba(0,163,255,0.6)"
            strokeWidth="1.5"
            filter="url(#arch-glow)"
            style={{
              animation: "nodePulse 2.8s ease-in-out infinite",
              animationDelay: "1s",
            }}
          />
          <text
            y="-8"
            textAnchor="middle"
            fill="#F5F7FA"
            fontSize="12"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            FEEDBACK LOOPS
          </text>
          <text
            y="8"
            textAnchor="middle"
            fill="#00A3FF"
            fontSize="10"
            fontFamily="Inter, sans-serif"
            letterSpacing="1"
          >
            CONTINUOUS IMPROVEMENT
          </text>
          <text
            y="22"
            textAnchor="middle"
            fill="#A5B1C2"
            fontSize="9"
            fontFamily="Inter, sans-serif"
          >
            Self-optimising system
          </text>
        </g>
      </svg>
    </div>
  );
}

const LAYERS = [
  {
    num: "01",
    name: "BRAIN \u2014 AI Model",
    desc: "The central intelligence that processes every inbound signal, understands natural Hinglish, and determines the optimal response in under a second.",
  },
  {
    num: "02",
    name: "NERVOUS SYSTEM \u2014 Automation Engine",
    desc: "Orchestrates workflows across all channels. Routes, triggers, schedules, and sequences every action with zero manual intervention.",
  },
  {
    num: "03",
    name: "CHANNELS \u2014 Calls, WhatsApp, Calendar",
    desc: "The execution layer. Every call answered, every WhatsApp sent, every appointment booked \u2014 without human delay.",
  },
  {
    num: "04",
    name: "FEEDBACK LOOPS \u2014 Continuous Improvement",
    desc: "Data flows back to the brain. Every interaction improves the next. The system gets sharper the longer it runs.",
  },
];

export default function SystemArchitecture() {
  const s1 = useScrollReveal();
  const s2 = useScrollReveal();
  const s3 = useScrollReveal();

  return (
    <div style={{ background: "#0A1E3C" }}>
      <section
        style={{
          padding: "96px 24px 64px",
          textAlign: "center",
          borderBottom: "1px solid rgba(0,163,255,0.1)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse 60% 40% at 50% 20%, rgba(0,163,255,0.06) 0%, transparent 70%)",
          }}
        />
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
          Deep Architecture
        </div>
        <h1
          style={{
            color: "#F5F7FA",
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            marginBottom: 20,
          }}
        >
          The Strata Nervous System
        </h1>
        <p
          style={{
            color: "#A5B1C2",
            fontSize: 18,
            lineHeight: 1.65,
            maxWidth: 560,
            margin: "0 auto",
          }}
        >
          We don&apos;t sell tools. We deploy infrastructure.
        </p>
      </section>

      <section
        ref={s1 as React.RefObject<HTMLElement>}
        className="reveal-section"
        style={{ padding: "80px 24px" }}
      >
        <ArchitectureDiagram />
      </section>

      <section
        ref={s2 as React.RefObject<HTMLElement>}
        className="reveal-section"
        style={{ padding: "0 24px 80px" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2
            style={{
              color: "#F5F7FA",
              fontSize: 28,
              fontWeight: 800,
              textAlign: "center",
              marginBottom: 40,
            }}
          >
            System Layers
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {LAYERS.map(({ num, name, desc }) => (
              <div
                key={num}
                className="card-hover"
                style={{
                  background: "#071A33",
                  borderRadius: 12,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: 3,
                    background:
                      "linear-gradient(90deg, #00A3FF, rgba(0,163,255,0.2))",
                  }}
                />
                <div style={{ padding: "24px" }}>
                  <div
                    style={{
                      color: "#00A3FF",
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      marginBottom: 8,
                    }}
                  >
                    NODE {num}
                  </div>
                  <div
                    style={{
                      color: "#F5F7FA",
                      fontSize: 16,
                      fontWeight: 700,
                      marginBottom: 12,
                      lineHeight: 1.3,
                    }}
                  >
                    {name}
                  </div>
                  <div
                    style={{ color: "#A5B1C2", fontSize: 14, lineHeight: 1.65 }}
                  >
                    {desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={s3 as React.RefObject<HTMLElement>}
        className="reveal-section"
        style={{ padding: "0 24px 96px", textAlign: "center" }}
      >
        <Link
          to="/apply"
          className="btn-gold"
          style={{ fontSize: 16, padding: "14px 36px" }}
          data-ocid="arch.primary_button"
        >
          Apply for Alpha Deployment
        </Link>
        <div style={{ marginTop: 24 }}>
          <Link
            to="/"
            style={{ color: "#A5B1C2", fontSize: 14, textDecoration: "none" }}
          >
            ← Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
