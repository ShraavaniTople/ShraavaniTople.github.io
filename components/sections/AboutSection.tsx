"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const facts = [
  { label: "Education", value: "M.Tech — Electronics & Telecom", detail: "VJTI Mumbai" },
  { label: "Background", value: "Hardware + Software", detail: "Embedded · Full-Stack · ML" },
  { label: "Discipline", value: "Black Belt", detail: "Martial Arts" },
  { label: "Community", value: "WTM Ambassador", detail: "Google · 2025" },
];

const certs = [
  { color: "#00B4D8", name: "Google Project Management Professional Certificate", issuer: "Google" },
  { color: "#22C55E", name: "Advanced Data Analytics Certificate", issuer: "Google" },
  { color: "#a3e635", name: "Advanced CNNs, Transfer Learning & Recurrent Networks", issuer: "Deep Learning Specialization" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const a = (d = 0) => ({
    initial: { opacity: 0, y: 12 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.5, delay: d, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }} className="about-grid">
          <div>
            <motion.div {...a(0)} style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 48 }}>
              <span className="section-num">01</span>
              <h2 className="section-heading" style={{ fontSize: "clamp(32px,5vw,56px)" }}>About</h2>
            </motion.div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
              {facts.map((f, i) => (
                <motion.div key={f.label} {...a(0.06 + i * 0.06)}
                  style={{ padding: "20px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#333333", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 8 }}>{f.label}</p>
                  <p style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: 14, fontWeight: 700, color: "#EDEDED", marginBottom: 3, lineHeight: 1.3 }}>{f.value}</p>
                  <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#555555" }}>{f.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.p {...a(0.08)} style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#333333", marginBottom: 28, marginTop: "calc(clamp(32px,5vw,56px) + 48px + 2px)" }}>
              Certifications
            </motion.p>
            {certs.map((c, i) => (
              <motion.div key={c.name} {...a(0.14 + i * 0.08)}
                style={{ borderLeft: `2px solid ${c.color}`, paddingLeft: 16, marginBottom: 24 }}
              >
                <p style={{ fontSize: 13, fontWeight: 600, color: "#EDEDED", lineHeight: 1.45, marginBottom: 4, fontFamily: "var(--font-body, sans-serif)" }}>{c.name}</p>
                <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, fontWeight: 700, color: c.color, letterSpacing: "0.06em" }}>{c.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;gap:48px!important;}}`}</style>
    </section>
  );
}
