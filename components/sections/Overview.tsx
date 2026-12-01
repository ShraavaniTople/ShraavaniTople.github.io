"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!now) return null;
  const dateStr = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const timeStr = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  return (
    <div>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "#555", marginBottom: 4 }}>{dateStr}</p>
      <p style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 600, color: "#ffffff", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.03em" }}>{timeStr}</p>
    </div>
  );
}

const techLeft = ["ROS2", "C++", "OpenCV", "Gazebo", "Raspberry Pi", "FPGA", "MATLAB"];
const techRight = ["PyTorch", "React", "TypeScript", "FastAPI", "Node.js", "Python"];

export default function Overview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} style={{ padding: "0 0 0" }}>
      <div className="container" style={{ paddingTop: 0 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          style={{ display: "grid", gridTemplateColumns: "1fr 2fr 1fr", gap: 10, alignItems: "stretch", minHeight: 360 }}
          className="overview-grid"
        >
          {/* Left card — tagline + CTA + live clock */}
          <div style={{
            background: "#1c1c1c",
            borderRadius: 16,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div>
              <p style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(16px, 1.6vw, 20px)",
                fontWeight: 400,
                lineHeight: 1.55,
                color: "#f97066",
                marginBottom: 16,
              }}>
                Engineer working across embedded systems, robotics, and full-stack products.
              </p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "#555", lineHeight: 1.7, marginBottom: 28 }}>
                If you&apos;re looking for someone who can build end-to-end — from hardware to UI — get in touch to discuss.
              </p>
              <a
                href="mailto:shraavanitople@gmail.com"
                style={{
                  display: "inline-block",
                  background: "#ffffff",
                  color: "#111111",
                  borderRadius: 999,
                  padding: "11px 22px",
                  fontSize: 13,
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "opacity 0.15s",
                  fontFamily: "var(--font-body)",
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
              >
                Say hello
              </a>
            </div>
            <LiveClock />
          </div>

          {/* Center card — big achievement statement */}
          <div style={{
            background: "#1c1c1c",
            borderRadius: 16,
            padding: "40px 44px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <p style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(24px, 3vw, 44px)",
              fontWeight: 400,
              lineHeight: 1.3,
              color: "#ffffff",
            }}>
              Built autonomous navigation at 91.9% accuracy. Trained RL agents to 80%+ grasp success. Deployed vision at 15 FPS on Raspberry Pi.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 32 }}>
              <div style={{ display: "flex", gap: 6 }}>
                {[0, 1, 2].map(i => (
                  <span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: i === 0 ? "#f97066" : "#2a2a2a", display: "block" }} />
                ))}
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500, color: "#ffffff" }}>Shraavani Tople</p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "#555" }}>M.Tech — Electronics & Telecom, VJTI Mumbai</p>
              </div>
            </div>
          </div>

          {/* Right — two stacked skill cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{
              background: "#1c1c1c",
              borderRadius: 16,
              padding: 24,
              border: "1px solid rgba(255,255,255,0.06)",
              flex: 1,
            }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "#ffffff", marginBottom: 6 }}>Robotics & Systems</p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "#555", lineHeight: 1.6, marginBottom: 16 }}>Autonomous navigation, computer vision, and embedded hardware.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {techLeft.map(t => (
                  <span key={t} style={{
                    fontSize: 10, color: "#555", fontFamily: "var(--font-mono)",
                    background: "#252525", padding: "2px 8px", borderRadius: 4,
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{
              background: "#1c1c1c",
              borderRadius: 16,
              padding: 24,
              border: "1px solid rgba(255,255,255,0.06)",
              flex: 1,
            }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "#ffffff", marginBottom: 6 }}>AI & Full-Stack</p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "#555", lineHeight: 1.6, marginBottom: 16 }}>ML models to production web apps, APIs, and AI pipelines.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {techRight.map(t => (
                  <span key={t} style={{
                    fontSize: 10, color: "#555", fontFamily: "var(--font-mono)",
                    background: "#252525", padding: "2px 8px", borderRadius: 4,
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <style>{`
        @media(max-width:960px){
          .overview-grid{grid-template-columns:1fr 1fr!important;}
          .overview-grid > :last-child{grid-column:span 2;}
        }
        @media(max-width:640px){
          .overview-grid{grid-template-columns:1fr!important;}
          .overview-grid > :last-child{grid-column:span 1;}
        }
      `}</style>
    </section>
  );
}
