import { Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";

const WAVE_BARS = [0.4, 0.7, 1, 0.85, 0.6, 0.9, 0.5, 1, 0.75, 0.55, 0.8, 0.65];
const SYNC_FEATURES = [
  {
    icon: "\u26a1",
    text: "AI answers every call instantly \u2014 zero hold time",
  },
  {
    icon: "\ud83d\udde3\ufe0f",
    text: "Speaks natural Hinglish \u2014 patients feel understood",
  },
  {
    icon: "\ud83d\udcc5",
    text: "Books appointments directly into Google Calendar",
  },
  { icon: "\ud83d\udcac", text: "Sends instant WhatsApp confirmations" },
];

function WaveformAnimation() {
  return (
    <div
      style={{
        background: "#071A33",
        borderRadius: 24,
        border: "1px solid rgba(0,163,255,0.25)",
        width: 240,
        padding: "32px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", gap: 6 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#FF4D4D",
            }}
          />
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#FFB800",
            }}
          />
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#00C853",
            }}
          />
        </div>
        <div
          style={{
            color: "#00A3FF",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.1em",
          }}
        >
          AI RECEPTION
        </div>
      </div>
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            color: "#F5F7FA",
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          Incoming Call
        </div>
        <div style={{ color: "#00A3FF", fontSize: 11 }}>Connecting...</div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          height: 48,
        }}
      >
        {WAVE_BARS.map((scale, i) => (
          <div
            key={`bar-${i + 1}`}
            style={{
              width: 4,
              borderRadius: 2,
              background: "#00A3FF",
              boxShadow: "0 0 6px rgba(0,163,255,0.7)",
              animationName: "waveBar",
              animationDuration: `${0.7 + (i % 4) * 0.15}s`,
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              animationDelay: `${i * 0.08}s`,
              transform: `scaleY(${scale})`,
              minHeight: 6,
            }}
          />
        ))}
      </div>
      <div
        style={{
          textAlign: "center",
          color: "#A5B1C2",
          fontSize: 11,
          lineHeight: 1.5,
        }}
      >
        Responding in 0.4s • Hinglish Active
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(0,200,83,0.12)",
            border: "1px solid rgba(0,200,83,0.3)",
            borderRadius: 100,
            padding: "4px 12px",
            color: "#00C853",
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#00C853",
              display: "inline-block",
            }}
          />
          Call Answered
        </span>
      </div>
    </div>
  );
}

export default function StrataSync() {
  const s1 = useScrollReveal();
  const s2 = useScrollReveal();
  const s3 = useScrollReveal();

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
              "radial-gradient(ellipse 50% 70% at 80% 50%, rgba(0,163,255,0.06) 0%, transparent 70%)",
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
              Layer 01 — Capture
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
              Strata Sync —<br />
              <span style={{ color: "#00A3FF" }}>
                Your 24/7 AI Reception Layer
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
              This is a Revenue Capture System, not a chatbot.
            </p>
            <Link
              to="/apply"
              className="btn-gold"
              data-ocid="sync.primary_button"
            >
              Deploy Strata Sync
            </Link>
          </div>
          <div className="hidden md:flex" style={{ justifyContent: "center" }}>
            <WaveformAnimation />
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
            How It Works
          </h2>
          <div style={{ display: "grid", gap: 20 }}>
            {SYNC_FEATURES.map(({ icon, text }) => (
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
          <div
            style={{
              background: "#071A33",
              border: "1px solid rgba(0,163,255,0.3)",
              borderRadius: 12,
              padding: "40px 48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 24,
              boxShadow: "0 0 32px rgba(0,163,255,0.1)",
            }}
          >
            <div>
              <div
                style={{
                  color: "#FFB800",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                ROI
              </div>
              <div
                style={{
                  color: "#F5F7FA",
                  fontSize: "clamp(20px, 2.5vw, 28px)",
                  fontWeight: 800,
                  lineHeight: 1.3,
                }}
              >
                Recover just 2 missed calls.
                <br />
                <span style={{ color: "#FFB800" }}>
                  The system pays for itself.
                </span>
              </div>
            </div>
            <Link
              to="/apply"
              className="btn-gold"
              data-ocid="sync.secondary_button"
            >
              Deploy Now
            </Link>
          </div>
        </div>
      </section>

      <section
        ref={s3 as React.RefObject<HTMLElement>}
        className="reveal-section"
        style={{ padding: "0 24px 64px" }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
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
