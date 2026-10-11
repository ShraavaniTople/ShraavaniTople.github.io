"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, ExternalLink } from "lucide-react";

const mainProjects = [
  {
    num: "01",
    cat: "Robotics / Control",
    name: "Origin Navigation",
    hook: "ROS2 framework for autonomous trajectory tracking with C2-continuous splines and adaptive lookahead.",
    approach: "Cubic spline interpolation enforcing C2 continuity across waypoints. Pure Pursuit controller with curvature-adaptive lookahead — tighter curves shrink the radius, open paths extend it. 38-case automated test suite.",
    metric: "91.9%", metricLabel: "tracking accuracy",
    metricB: "38", metricBLabel: "automated tests",
    tags: ["ROS2", "C++", "Gazebo", "TurtleBot3", "Pure Pursuit"],
    github: null as string | null,
    accent: "#00B4D8",
  },
  {
    num: "02",
    cat: "Robotics / Computer Vision",
    name: "StrikeBot",
    hook: "Autonomous marble-playing robot combining real-time vision with inverse kinematics actuation.",
    approach: "Raspberry Pi running a live OpenCV detection pipeline — localization, tracking, and targeting at 15 FPS. Inverse kinematics drives the mechanical arm. Tested across 50 match conditions.",
    metric: "92%", metricLabel: "localization accuracy",
    metricB: "15 FPS", metricBLabel: "on Raspberry Pi",
    tags: ["Python", "C++", "OpenCV", "Raspberry Pi", "IK"],
    github: "https://github.com/ShraavaniTople/StrikeBot-Autonomous-Marble-Playing-Robot",
    accent: "#F59E0B",
  },
  {
    num: "03",
    cat: "AI / Security",
    name: "InferenceCache",
    hook: "Tamper-proof AI inference proxy with cryptographic audit trails.",
    approach: "Proxy layer that intercepts model outputs, signs them with Ed25519, and commits to a Merkle tree. Subsequent queries validate against the tree root — tampering is always detectable.",
    metric: "Ed25519", metricLabel: "signature scheme",
    metricB: "Merkle", metricBLabel: "audit trail",
    tags: ["Python", "FastAPI", "SHA-256", "Merkle Trees"],
    github: "https://github.com/ShraavaniTople/inferencecache",
    accent: "#A78BFA",
  },
  {
    num: "04",
    cat: "Robotics / Deep RL",
    name: "GRASP-X",
    hook: "Deep RL pick-and-place for KUKA IIWA7 — no manual state engineering.",
    approach: "PPO agent trained on raw 84×84 RGB frames with domain randomization across textures, lighting, and positions. Generalizes to unseen configurations without manual feature engineering.",
    metric: "80%+", metricLabel: "pick success rate",
    metricB: "60%+", metricBLabel: "zero-shot generalization",
    tags: ["PyTorch", "PPO", "PyBullet", "Python"],
    github: "https://github.com/ShraavaniTople/grasp-x",
    accent: "#34D399",
  },
];

const smallProjects = [
  {
    name: "Indian Sign Language Recognition",
    desc: "Real-time ISL gesture recognition using hand landmark detection and a CNN classifier.",
    tags: ["OpenCV", "TensorFlow", "MediaPipe"],
    github: null as string | null, live: null as string | null,
  },
  {
    name: "16-bit Non-Restoring Division",
    desc: "Hardware implementation of a 16-bit integer divider using the non-restoring algorithm on FPGA.",
    tags: ["VHDL", "FPGA", "Digital Design"],
    github: null as string | null, live: null as string | null,
  },
  {
    name: "PublicAI Pulse",
    desc: "Browser simulation exploring how AI governance parameters affect public service outcomes in real time.",
    tags: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/ShraavaniTople/publicai-pulse",
    live: "https://shraavanitople.github.io/publicai-pulse",
  },
  {
    name: "AI Output Comparator",
    desc: "Side-by-side tool for comparing outputs from multiple AI models across identical prompts.",
    tags: ["React", "TypeScript"],
    github: null as string | null, live: null as string | null,
  },
  {
    name: "Sakura Lanterns",
    desc: "Digital sky lantern web app with animated visuals, themes, and shareable links.",
    tags: ["React", "JavaScript", "Tailwind"],
    github: "https://github.com/ShraavaniTople/sakura-lanterns",
    live: null as string | null,
  },
  {
    name: "ResilienceOps",
    desc: "Desktop app simulating incident-to-impact orchestration with real-time execution tracking.",
    tags: ["Electron", "React", "TypeScript"],
    github: "https://github.com/ShraavaniTople/resilienceops",
    live: null as string | null,
  },
];

function ProjectCard({ p, index, inView }: { p: typeof mainProjects[0]; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.25, ease: "easeOut" } }}
      style={{
        background: "rgba(10,10,14,0.8)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1px solid rgba(255,255,255,0.07)`,
        borderRadius: 16,
        padding: "36px 36px 32px",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
        transition: "box-shadow 0.3s, border-color 0.3s",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.boxShadow = `0 24px 60px ${p.accent}18, 0 0 0 1px ${p.accent}30`;
        el.style.borderColor = `${p.accent}30`;
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.boxShadow = "none";
        el.style.borderColor = "rgba(255,255,255,0.07)";
      }}
    >
      {/* Top accent bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, ${p.accent} 0%, transparent 60%)`,
      }} />

      {/* Faint glow blob behind content */}
      <div style={{
        position: "absolute", top: -60, left: -40,
        width: 260, height: 260, borderRadius: "50%",
        background: `radial-gradient(circle, ${p.accent}0D 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      {/* Big watermark number */}
      <div style={{
        position: "absolute", bottom: -16, right: 20,
        fontFamily: "var(--font-display, sans-serif)",
        fontSize: 140, fontWeight: 700, fontStyle: "italic",
        color: `${p.accent}09`,
        letterSpacing: "-0.06em",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
      }}>{p.num}</div>

      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <span style={{
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 9, color: `${p.accent}80`,
          letterSpacing: "0.14em", textTransform: "uppercase",
        }}>{p.cat}</span>
        <span style={{
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 10, color: "rgba(255,255,255,0.14)",
          letterSpacing: "0.1em",
        }}>{p.num}</span>
      </div>

      {/* Name */}
      <h3 style={{
        fontFamily: "var(--font-display, sans-serif)",
        fontSize: "clamp(28px, 3vw, 42px)",
        fontWeight: 700,
        letterSpacing: "-0.03em",
        color: "#F0EEFF",
        marginBottom: 12,
        lineHeight: 1.0,
        position: "relative",
      }}>
        {p.name}
      </h3>

      {/* Hook */}
      <p style={{
        fontSize: 13, color: p.accent,
        fontWeight: 500, marginBottom: 14,
        lineHeight: 1.6,
        fontFamily: "var(--font-body, sans-serif)",
        opacity: 0.85, position: "relative",
      }}>
        {p.hook}
      </p>

      {/* Approach */}
      <p style={{
        fontSize: 13, color: "#4E5A6A",
        lineHeight: 1.8, marginBottom: 24,
        fontFamily: "var(--font-body, sans-serif)",
        position: "relative", flex: 1,
      }}>
        {p.approach}
      </p>

      {/* Metrics */}
      <div style={{
        display: "flex", gap: 0,
        marginBottom: 22, position: "relative",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "16px 0",
      }}>
        {[
          { val: p.metric, label: p.metricLabel },
          { val: p.metricB, label: p.metricBLabel },
        ].map((m, i) => (
          <div key={m.label} style={{
            flex: 1,
            paddingLeft: i === 1 ? 20 : 0,
            borderLeft: i === 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
          }}>
            <p style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 22, fontWeight: 700,
              color: p.accent, marginBottom: 3, lineHeight: 1,
            }}>{m.val}</p>
            <p style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 9, color: "#333444",
              letterSpacing: "0.1em", textTransform: "uppercase",
            }}>{m.label}</p>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20, position: "relative" }}>
        {p.tags.map(t => (
          <span key={t} style={{
            display: "inline-flex", alignItems: "center",
            padding: "3px 10px", borderRadius: 3,
            border: `1px solid ${p.accent}22`,
            fontSize: 10, fontWeight: 500,
            color: `${p.accent}90`,
            fontFamily: "var(--font-mono, monospace)",
          }}>{t}</span>
        ))}
      </div>

      {/* Link */}
      {p.github && (
        <a href={p.github} target="_blank" rel="noopener noreferrer"
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 11, fontWeight: 700,
            color: "rgba(255,255,255,0.25)",
            textDecoration: "none", transition: "color 0.15s",
            fontFamily: "var(--font-mono, monospace)",
            letterSpacing: "0.08em", textTransform: "uppercase",
            position: "relative",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = p.accent)}
          onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}
        >
          <Github size={13} /> GitHub →
        </a>
      )}
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const smallRef = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const smallInView = useInView(smallRef, { once: true, amount: 0.08 });

  return (
    <section className="section" id="projects" ref={ref} style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 8 }}
        >
          <span className="section-num">02</span>
          <h2 className="section-heading" style={{ fontSize: "clamp(32px,5vw,64px)" }}>
            Research &amp; Projects
          </h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          style={{ fontSize: 16, color: "#888899", marginBottom: 56, lineHeight: 1.7 }}
        >
          Built, tested, and measured.
        </motion.p>

        {/* 2×2 grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
        }} className="proj-grid">
          {mainProjects.map((p, i) => (
            <ProjectCard key={p.name} p={p} index={i} inView={inView} />
          ))}
        </div>

        {/* Small projects */}
        <div ref={smallRef} style={{ marginTop: 72 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={smallInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}
          >
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.05)" }} />
            <p style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 9, color: "#333444",
              letterSpacing: "0.16em", textTransform: "uppercase",
            }}>More projects</p>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.05)" }} />
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }} className="small-proj-grid">
            {smallProjects.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                animate={smallInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.06 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                style={{
                  padding: "22px 20px",
                  background: "rgba(10,10,14,0.75)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 10,
                  display: "flex", flexDirection: "column",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(0,180,216,0.2)";
                  el.style.boxShadow = "0 12px 32px rgba(0,180,216,0.08)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  el.style.boxShadow = "none";
                }}
              >
                <p style={{
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: 9, color: "#2A3240",
                  letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10,
                }}>{String(i + 1).padStart(2, "0")}</p>
                <p style={{
                  fontFamily: "var(--font-display, sans-serif)",
                  fontSize: 15, fontWeight: 700,
                  color: "#F0EEFF", marginBottom: 8, lineHeight: 1.2, flex: 1,
                }}>{p.name}</p>
                <p style={{
                  fontSize: 12, color: "#3E4A5A",
                  lineHeight: 1.7, marginBottom: 14,
                  fontFamily: "var(--font-body, sans-serif)",
                }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
                  {p.tags.map(t => <span key={t} className="chip">{t}</span>)}
                </div>
                <div style={{ display: "flex", gap: 16 }}>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer"
                      style={{
                        display: "flex", alignItems: "center", gap: 4,
                        fontSize: 11, fontWeight: 600, color: "#2A3240",
                        textDecoration: "none", transition: "color 0.15s",
                        fontFamily: "var(--font-mono, monospace)",
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#00B4D8")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#2A3240")}
                    >
                      <Github size={12} /> GitHub
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer"
                      style={{
                        display: "flex", alignItems: "center", gap: 4,
                        fontSize: 11, fontWeight: 600, color: "#2A3240",
                        textDecoration: "none", transition: "color 0.15s",
                        fontFamily: "var(--font-mono, monospace)",
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#00B4D8")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#2A3240")}
                    >
                      <ExternalLink size={12} /> Live
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .proj-grid { grid-template-columns: 1fr !important; }
          .small-proj-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media(max-width:480px){
          .small-proj-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
