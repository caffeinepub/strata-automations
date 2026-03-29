import { useState } from "react";
import { useActor } from "../hooks/useActor";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface FormState {
  name: string;
  clinicName: string;
  revenueRange: string;
  city: string;
  phone: string;
  missedCalls: string;
  referralSource: string;
}

const INITIAL: FormState = {
  name: "",
  clinicName: "",
  revenueRange: "",
  city: "",
  phone: "",
  missedCalls: "",
  referralSource: "",
};

const REVENUE_OPTIONS = [
  { value: "10L-25L", label: "\u20b910L \u2013 \u20b925L" },
  { value: "25L-50L", label: "\u20b925L \u2013 \u20b950L" },
  { value: "50L-1Cr", label: "\u20b950L \u2013 \u20b91Cr" },
  { value: "1Cr+", label: "\u20b91Cr+" },
];

const labelStyle: React.CSSProperties = {
  color: "#A5B1C2",
  fontSize: 13,
  fontWeight: 600,
  display: "block",
  marginBottom: 6,
  letterSpacing: "0.04em",
};

export default function Apply() {
  const { actor } = useActor();
  const [form, setForm] = useState<FormState>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useScrollReveal();

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (
      !form.name ||
      !form.clinicName ||
      !form.revenueRange ||
      !form.city ||
      !form.phone ||
      !form.missedCalls
    ) {
      setError("Please complete all required fields.");
      return;
    }
    if (!actor) {
      setError("Connection not ready. Please wait and try again.");
      return;
    }
    setLoading(true);
    try {
      await actor.submitApplication({
        name: form.name,
        clinicName: form.clinicName,
        revenueRange: form.revenueRange,
        city: form.city,
        phone: form.phone,
        missedCalls: BigInt(Number.parseInt(form.missedCalls, 10) || 0),
        referralSource: form.referralSource || undefined,
      });
      setSuccess(true);
    } catch (err) {
      setError("Submission failed. Please try again or contact us directly.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ background: "#0A1E3C", minHeight: "100vh" }}>
      <section
        style={{
          padding: "96px 24px 64px",
          textAlign: "center",
          borderBottom: "1px solid rgba(0,163,255,0.1)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(0,163,255,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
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
          Alpha Programme
        </div>
        <h1
          style={{
            color: "#F5F7FA",
            fontSize: "clamp(36px, 5vw, 62px)",
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            marginBottom: 20,
          }}
        >
          Apply for Alpha Deployment
        </h1>
        <p
          style={{
            color: "#A5B1C2",
            fontSize: "clamp(15px, 1.5vw, 18px)",
            lineHeight: 1.65,
            maxWidth: 580,
            margin: "0 auto",
          }}
        >
          We select{" "}
          <strong style={{ color: "#FFB800" }}>3 clinics per month</strong>.
          This is not a sales call. This is an infrastructure deployment
          decision.
        </p>
      </section>

      <section
        ref={formRef as React.RefObject<HTMLElement>}
        className="reveal-section"
        style={{ padding: "72px 24px 96px" }}
      >
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          {success ? (
            <div
              data-ocid="apply.success_state"
              style={{
                background: "#071A33",
                border: "1px solid rgba(0,163,255,0.4)",
                borderRadius: 16,
                padding: "56px 48px",
                textAlign: "center",
                boxShadow: "0 0 40px rgba(0,163,255,0.12)",
              }}
              className="animate-glow-pulse"
            >
              <div style={{ color: "#00A3FF", fontSize: 48, marginBottom: 20 }}>
                &#10003;
              </div>
              <h2
                style={{
                  color: "#F5F7FA",
                  fontSize: 26,
                  fontWeight: 800,
                  marginBottom: 16,
                  lineHeight: 1.3,
                }}
              >
                Application Received.
              </h2>
              <p style={{ color: "#A5B1C2", fontSize: 16, lineHeight: 1.7 }}>
                If selected, you will be contacted within{" "}
                <strong style={{ color: "#F5F7FA" }}>48 hours</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate data-ocid="apply.modal">
              <div style={{ display: "grid", gap: 20 }}>
                <div>
                  <label htmlFor="apply-name" style={labelStyle}>
                    Full Name *
                  </label>
                  <input
                    id="apply-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Dr. Arjun Sharma"
                    className="input-strata"
                    autoComplete="name"
                    data-ocid="apply.input"
                  />
                </div>
                <div>
                  <label htmlFor="apply-clinic" style={labelStyle}>
                    Clinic Name *
                  </label>
                  <input
                    id="apply-clinic"
                    name="clinicName"
                    type="text"
                    value={form.clinicName}
                    onChange={handleChange}
                    placeholder="Sharma Dental & Aesthetics"
                    className="input-strata"
                    autoComplete="organization"
                    data-ocid="apply.input"
                  />
                </div>
                <div>
                  <label htmlFor="apply-revenue" style={labelStyle}>
                    Monthly Revenue *
                  </label>
                  <select
                    id="apply-revenue"
                    name="revenueRange"
                    value={form.revenueRange}
                    onChange={handleChange}
                    className="input-strata"
                    data-ocid="apply.select"
                  >
                    <option value="" disabled>
                      Select revenue range
                    </option>
                    {REVENUE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                  }}
                >
                  <div>
                    <label htmlFor="apply-city" style={labelStyle}>
                      City *
                    </label>
                    <input
                      id="apply-city"
                      name="city"
                      type="text"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Mumbai"
                      className="input-strata"
                      autoComplete="address-level2"
                      data-ocid="apply.input"
                    />
                  </div>
                  <div>
                    <label htmlFor="apply-phone" style={labelStyle}>
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="apply-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="input-strata"
                      autoComplete="tel"
                      data-ocid="apply.input"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="apply-missed" style={labelStyle}>
                    Estimated Missed Calls Per Week *
                  </label>
                  <input
                    id="apply-missed"
                    name="missedCalls"
                    type="number"
                    min={0}
                    value={form.missedCalls}
                    onChange={handleChange}
                    placeholder="e.g. 15"
                    className="input-strata"
                    data-ocid="apply.input"
                  />
                </div>
                <div>
                  <label htmlFor="apply-referral" style={labelStyle}>
                    How did you hear about us?{" "}
                    <span style={{ opacity: 0.6 }}>(optional)</span>
                  </label>
                  <input
                    id="apply-referral"
                    name="referralSource"
                    type="text"
                    value={form.referralSource}
                    onChange={handleChange}
                    placeholder="Instagram, referral, etc."
                    className="input-strata"
                    data-ocid="apply.input"
                  />
                </div>
                {error && (
                  <div
                    data-ocid="apply.error_state"
                    style={{
                      background: "rgba(255,77,77,0.08)",
                      border: "1px solid rgba(255,77,77,0.3)",
                      borderRadius: 8,
                      padding: "12px 16px",
                      color: "#FF6B6B",
                      fontSize: 14,
                    }}
                  >
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  className="btn-gold"
                  disabled={loading}
                  style={{
                    width: "100%",
                    padding: "14px 24px",
                    fontSize: 16,
                    opacity: loading ? 0.7 : 1,
                  }}
                  data-ocid="apply.submit_button"
                >
                  {loading ? "Submitting..." : "Request Access"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
