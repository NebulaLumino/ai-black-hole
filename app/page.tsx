"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const APP_NAME = "Black Hole Physics Visualizer";
const TAGLINE = "Understand event horizons, spaghettification & Hawking radiation";
const ACCENT = "hsl(90, 70%, 50%)";
const ACCENT_MID = "hsl(90, 60%, 40%)";

export default function BlackHolePage() {
  const [mass, setMass] = useState("");
  const [spin, setSpin] = useState("");
  const [distance, setDistance] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!mass || !spin || !distance) { setOutput("⚠️ Please fill in mass, spin parameter, and distance."); return; }
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert astrophysicist specializing in black hole physics. Explain the physics of the following black hole in accessible, engaging terms with vivid descriptions of the extreme phenomena involved.

**Black Hole Parameters:**
- Mass: ${mass}
- Spin Parameter (a = Jc/M², 0 = non-rotating, 1 = maximal): ${spin}
- Distance from Earth: ${distance}

Please provide a comprehensive explanation covering:

## 🕳️ Black Hole Classification
Identify what type of black hole this is (stellar-mass, intermediate, supermassive) and estimate its Schwarzschild radius, event horizon area, and physical size compared to familiar objects.

## ⚫ Event Horizon & Singularity
Describe the event horizon — what it is, its physical meaning, and what happens to information and matter that crosses it. Describe the central singularity and its nature (point-like, ring singularity for rotating BHs).

## 🌀 Frame Dragging & Ergosphere (Kerr Metric)
For a spinning black hole (a=${spin}), describe the ergosphere and frame-dragging effect. Explain how rotational energy can theoretically be extracted (Penrose process).

## 🧬 Spaghettification (Tidal Disruption)
Estimate where the tidal disruption radius lies. Describe in vivid, physical terms what spaghettification means for an object falling toward this black hole — at what point atomic bonds break, then molecular bonds, then the body itself.

## ⏳ Time Dilation
Calculate and describe the gravitational time dilation factor at various distances from the event horizon. Explain what an observer far from the black hole would see vs. what an infalling observer would experience.

## 🌡️ Hawking Radiation
Explain Hawking radiation in accessible terms — why it arises from quantum effects near the event horizon, estimate the black body temperature of this black hole, and how long it would take to evaporate completely.

## 🖼️ Observable Signatures
Describe how we would actually detect this black hole (X-ray binaries, gravitational lensing, stellar motion, Event Horizon Telescope imaging potential).

## 📋 Plain-Language Summary`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response received.");
    } catch { setOutput("❌ Error generating explanation. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #111 0%, #0a0a0a 50%, #111 100%)", color: "#e5e7eb", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <header style={{ borderBottom: `1px solid ${ACCENT}33`, padding: "1.5rem 2rem", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
            <span style={{ color: ACCENT, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>AI x Astronomy</span>
          </div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.5rem", color: "#f9fafb", letterSpacing: "-0.02em" }}>{APP_NAME}</h1>
          <p style={{ color: "#9ca3af", fontSize: "0.9rem", marginTop: "0.25rem" }}>{TAGLINE}</p>
        </div>
      </header>
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem" }}>
        <div style={{ height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${ACCENT_MID}, ${ACCENT}, ${ACCENT_MID})`, marginBottom: "2rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          <div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#f3f4f6", marginBottom: "1.25rem" }}>Black Hole Parameters</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Mass *</label>
                  <input type="text" value={mass} onChange={(e) => setMass(e.target.value)} placeholder="e.g., 10 solar masses, 4 million solar masses" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Spin Parameter (0–1) *</label>
                  <input type="text" value={spin} onChange={(e) => setSpin(e.target.value)} placeholder="e.g., 0.0 (Schwarzschild), 0.9 (Kerr), 0.998 (maximal)" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Distance from Earth *</label>
                  <input type="text" value={distance} onChange={(e) => setDistance(e.target.value)} placeholder="e.g., 6,500 light-years, 53 million light-years" style={inputStyle} />
                </div>
                <button onClick={handleGenerate} disabled={loading} style={{ ...buttonStyle, background: loading ? "rgba(80,160,0,0.3)" : ACCENT, cursor: loading ? "not-allowed" : "pointer", boxShadow: loading ? "none" : `0 0 20px ${ACCENT}55` }}>
                  {loading ? "⏳ Computing..." : "🕳️ Visualize Black Hole"}
                </button>
              </div>
            </div>
            <div style={{ marginTop: "1rem", background: "rgba(80,160,0,0.05)", border: `1px solid ${ACCENT}22`, borderRadius: 12, padding: "1rem 1.25rem" }}>
              <p style={{ fontSize: "0.78rem", color: "#9ca3af", lineHeight: 1.6 }}>
                <span style={{ color: ACCENT, fontWeight: 600 }}>💡 Info:</span> The spin parameter a = Jc/GM² ranges from 0 (no spin) to 1 (maximal spin). Sgr A*, our galactic center black hole, has a spin of ~0.9. Stellar-mass black holes in X-ray binaries can also be rapidly spinning.
              </p>
            </div>
          </div>
          <div>
            {output ? (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem", minHeight: 400 }}>
                <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#d1d5db", marginBottom: "1.25rem" }}>Physics Explanation</h2>
                <div style={{ color: "#d1d5db", fontSize: "0.875rem", lineHeight: 1.75, overflowY: "auto", maxHeight: "calc(100vh - 380px)" }}>
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "1.75rem", minHeight: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", border: `2px solid ${ACCENT}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>🕳️</div>
                <p style={{ color: "#6b7280", fontSize: "0.875rem", textAlign: "center" }}>Enter black hole parameters<br /><strong style={{ color: "#9ca3af" }}>to visualize the physics</strong></p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer style={{ borderTop: `1px solid ${ACCENT}22`, padding: "1.25rem 2rem", textAlign: "center", color: "#4b5563", fontSize: "0.75rem", marginTop: "2rem" }}>AI x Astronomy · Cycle 67 · Powered by DeepSeek · For educational and research purposes</footer>
    </div>
  );
}

const labelStyle: React.CSSProperties = { display: "block", fontSize: "0.75rem", fontWeight: 600, color: "#9ca3af", marginBottom: "0.35rem", letterSpacing: "0.04em", textTransform: "uppercase" };
const inputStyle: React.CSSProperties = { width: "100%", padding: "0.6rem 0.85rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#f3f4f6", fontSize: "0.875rem", outline: "none", boxSizing: "border-box" };
const buttonStyle: React.CSSProperties = { width: "100%", padding: "0.75rem 1rem", borderRadius: 10, border: "none", color: "#fff", fontSize: "0.875rem", fontWeight: 700, transition: "all 0.2s", marginTop: "0.5rem" };
