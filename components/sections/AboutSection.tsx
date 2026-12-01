"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const facts = [
  { label: "Education", value: "M.Tech VJTI Mumbai", sub: "Electronics & Telecom" },
  { label: "Focus", value: "Robotics + Full-Stack", sub: "Research & Product" },
  { label: "Discipline", value: "Black Belt", sub: "Martial Arts" },
  { label: "Community", value: "WTM Ambassador", sub: "Google · 2025" },
];

const certs = [
  { color: "#00B4D8", name: "Google Project Management Professional Certificate", issuer: "Google" },
  { color: "#22C55E", name: "Advanced Data Analytics Certificate", issuer: "Google" },
  { color: "#a3e635", name: "Advanced CNNs, Transfer Learning & Recurrent Networks", issuer: "Deep Learning Specialization" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="about" ref={ref} style={{
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "56px 0",
    }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }} className="about-compact-grid">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 24 }}
            >
              <span className="section-num">01</span>
              <h2 style={{
                fontFamily: "var(--font-display, sans-serif)",
                fontSize: "clamp(20px, 3vw, 32px)", fontWeight: 700,
                letterSpacing: "-0.03em", color: "#F0EEFF",
              }}>About</h2>
            </motion.div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
              {facts.map((f, i) => (
                <motion.div key={f.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.07 + i * 0.07 }}
                  style={{
                    padding: "16px 14px",
                    background: "rgba(10,10,14,0.6)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    borderRadius: 6,
                  }}
                >
                  <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#2A3240", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>{f.label}</p>
                  <p style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: 14, fontWeight: 700, color: "#F0EEFF", marginBottom: 2 }}>{f.value}</p>
                  <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#555566" }}>{f.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div style={{ paddingTop: 56 }}>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.08 }}
              style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#2A3240", marginBottom: 18 }}
            >
              Certifications
            </motion.p>
            {certs.map((c, i) => (
              <motion.div key={c.name}
                initial={{ opacity: 0, x: 12 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.14 + i * 0.08 }}
                style={{ borderLeft: `2px solid ${c.color}`, paddingLeft: 14, marginBottom: 18 }}
              >
                <p style={{ fontSize: 12, fontWeight: 600, color: "#F0EEFF", lineHeight: 1.4, marginBottom: 3, fontFamily: "var(--font-body, sans-serif)" }}>{c.name}</p>
                <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, fontWeight: 700, color: c.color, letterSpacing: "0.06em" }}>{c.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:640px){.about-compact-grid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}
