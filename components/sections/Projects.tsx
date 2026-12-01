"use client";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Github, ExternalLink } from "lucide-react";

const mainProjects = [
  {
    num: "01", cat: "Robotics / Control", name: "Origin Navigation",
    hook: "ROS2 framework for autonomous trajectory tracking with C2-continuous splines and adaptive lookahead.",
    approach: "Cubic spline interpolation enforcing C2 continuity. Pure Pursuit controller with curvature-adaptive lookahead — tighter curves shrink the radius. 38-case automated test suite.",
    metric: "91.9%", metricLabel: "tracking accuracy",
    metricB: "38", metricBLabel: "automated tests",
    tags: ["ROS2", "C++", "Gazebo", "TurtleBot3", "Pure Pursuit"],
    github: null as string | null, live: null as string | null, accent: "#00B4D8",
  },
  {
    num: "02", cat: "Robotics / Computer Vision", name: "StrikeBot",
    hook: "Autonomous marble-playing robot combining real-time vision with inverse kinematics actuation.",
    approach: "Raspberry Pi running live OpenCV detection at 15 FPS. Inverse kinematics drives mechanical arm. Tested across 50 match conditions.",
    metric: "92%", metricLabel: "localization accuracy",
    metricB: "15 FPS", metricBLabel: "on Raspberry Pi",
    tags: ["Python", "C++", "OpenCV", "Raspberry Pi", "IK"],
    github: "https://github.com/ShraavaniTople/StrikeBot-Autonomous-Marble-Playing-Robot",
    live: null as string | null, accent: "#F59E0B",
  },
  {
    num: "03", cat: "AI / Security", name: "InferenceCache",
    hook: "Tamper-proof AI inference proxy with cryptographic audit trails.",
    approach: "Proxy layer signing outputs with Ed25519 and committing to a Merkle tree. Tampering always detectable on subsequent queries.",
    metric: "Ed25519", metricLabel: "signature scheme",
    metricB: "Merkle", metricBLabel: "audit trail",
    tags: ["Python", "FastAPI", "SHA-256", "Merkle Trees"],
    github: "https://github.com/ShraavaniTople/inferencecache",
    live: null as string | null, accent: "#A78BFA",
  },
  {
    num: "04", cat: "Robotics / Deep RL", name: "GRASP-X",
    hook: "Deep RL pick-and-place for KUKA IIWA7 — no manual state engineering.",
    approach: "PPO agent trained on raw 84×84 RGB frames with domain randomization. Generalizes zero-shot to unseen object configurations without manual feature engineering.",
    metric: "80%+", metricLabel: "pick success rate",
    metricB: "60%+", metricBLabel: "zero-shot generalization",
    tags: ["PyTorch", "PPO", "PyBullet", "Python"],
    github: "https://github.com/ShraavaniTople/grasp-x",
    live: null as string | null, accent: "#34D399",
  },
];

const smallProjects = [
  {
    name: "GPF Website",
    desc: "Conference website for The Great Product Fest 2026 — full TypeScript stack, live session listings, speaker profiles.",
    tags: ["TypeScript", "React", "Vercel"], cat: "Web",
    github: "https://github.com/ShraavaniTople/gpf-website",
    live: "https://gpf-website.vercel.app",
  },
  {
    name: "WowDrobe",
    desc: "Android fashion app for wardrobe management — outfit suggestions, catalog management, and sharing.",
    tags: ["Kotlin", "Android", "Firebase"], cat: "Mobile",
    github: "https://github.com/ShraavaniTople/Wow-Drobe",
    live: null as string | null,
  },
  {
    name: "MedSegTumor",
    desc: "Deep learning pipeline for brain tumor segmentation from MRI scans using U-Net architecture.",
    tags: ["Python", "TensorFlow", "U-Net"], cat: "ML / CV",
    github: "https://github.com/ShraavaniTople/MedSegTumor-Deep-Learning-for-Medical-Image-Segmentation",
    live: null as string | null,
  },
  {
    name: "IPMV — YOLO Detector",
    desc: "Real-time object detection pipeline using YOLO. Grid prediction, bounding boxes, and class probability in a single forward pass.",
    tags: ["Python", "YOLO", "OpenCV", "Jupyter"], cat: "ML / CV",
    github: "https://github.com/ShraavaniTople/IPMV",
    live: null as string | null,
  },
  {
    name: "CropDoctor",
    desc: "Crop disease detection using CNN-based image classification for early agricultural diagnosis in the field.",
    tags: ["Python", "CNN", "TensorFlow"], cat: "ML / CV",
    github: "https://github.com/ShraavaniTople/CropDoctor---Crop-Disease-Detection",
    live: null as string | null,
  },
  {
    name: "DataStructureBooks",
    desc: "Curated open-access DSA resource library. 31 stars. Used by students and self-learners across India.",
    tags: ["Open Source", "Education", "DSA"], cat: "Community",
    github: "https://github.com/ShraavaniTople/DataStructureBooks",
    live: null as string | null,
  },
  {
    name: "Miles of Memories",
    desc: "Cinematic friendship universe for long-distance friends — 16 animated sections, parallax starfields, glassmorphic cards.",
    tags: ["JavaScript", "HTML", "CSS", "Canvas"], cat: "Creative",
    github: "https://github.com/ShraavaniTople/Miles-of-Memories",
    live: null as string | null,
  },
  {
    name: "Hand Gesture Recognition",
    desc: "Real-time hand gesture detection pipeline using MediaPipe landmark tracking and CNN classification.",
    tags: ["Python", "MediaPipe", "TensorFlow"], cat: "ML / CV",
    github: "https://github.com/ShraavaniTople/Hand-Gesture-Recognition",
    live: null as string | null,
  },
  {
    name: "Indian Sign Language Recognition",
    desc: "Real-time ISL gesture recognition using hand landmark detection and a CNN classifier.",
    tags: ["OpenCV", "TensorFlow", "MediaPipe"], cat: "ML / CV",
    github: null as string | null, live: null as string | null,
  },
  {
    name: "16-bit Non-Restoring Division",
    desc: "Hardware implementation of a 16-bit integer divider using the non-restoring algorithm on FPGA.",
    tags: ["VHDL", "FPGA", "Digital Design"], cat: "Hardware",
    github: null as string | null, live: null as string | null,
  },
  {
    name: "PublicAI Pulse",
    desc: "Browser simulation exploring how AI governance parameters affect public service outcomes in real time.",
    tags: ["JavaScript", "HTML", "CSS"], cat: "Web",
    github: "https://github.com/ShraavaniTople/publicai-pulse",
    live: "https://shraavanitople.github.io/publicai-pulse",
  },
  {
    name: "Sakura Lanterns",
    desc: "Digital sky lantern web app with animated visuals, themes, and shareable links.",
    tags: ["React", "JavaScript", "Tailwind"], cat: "Creative",
    github: "https://github.com/ShraavaniTople/sakura-lanterns",
    live: null as string | null,
  },
  {
    name: "ResilienceOps",
    desc: "Desktop app simulating incident-to-impact orchestration with real-time execution tracking.",
    tags: ["Electron", "React", "TypeScript"], cat: "Product",
    github: "https://github.com/ShraavaniTople/resilienceops",
    live: null as string | null,
  },
  {
    name: "AI Output Comparator",
    desc: "Side-by-side tool for comparing outputs from multiple AI models across identical prompts.",
    tags: ["React", "TypeScript"], cat: "AI Tools",
    github: null as string | null, live: null as string | null,
  },
];

const catColors: Record<string, string> = {
  "Web": "#00B4D8",
  "Mobile": "#A78BFA",
  "ML / CV": "#34D399",
  "Hardware": "#F59E0B",
  "Creative": "#F472B6",
  "Community": "#FBBF24",
  "Product": "#F97316",
  "AI Tools": "#818CF8",
};

function ScrollReveal({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "start 55%"] });
  const y = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  return (
    <motion.div ref={ref} style={{ y, opacity }}>
      {children}
    </motion.div>
  );
}

function ProjectCard({ p, index }: { p: typeof mainProjects[0]; index: number }) {
  return (
    <motion.div
      whileHover={{ y: -6, transition: { duration: 0.22, ease: "easeOut" } }}
      style={{
        background: "rgba(10,10,14,0.8)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 16,
        padding: "36px 36px 32px",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
        transition: "box-shadow 0.3s, border-color 0.3s",
        height: "100%",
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
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${p.accent} 0%, transparent 60%)` }} />
      <div style={{ position: "absolute", top: -60, left: -40, width: 260, height: 260, borderRadius: "50%", background: `radial-gradient(circle, ${p.accent}0D 0%, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -16, right: 20, fontFamily: "var(--font-display, sans-serif)", fontSize: 140, fontWeight: 700, fontStyle: "italic", color: `${p.accent}09`, letterSpacing: "-0.06em", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>{p.num}</div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: `${p.accent}80`, letterSpacing: "0.14em", textTransform: "uppercase" }}>{p.cat}</span>
        <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "rgba(255,255,255,0.14)", letterSpacing: "0.1em" }}>{p.num}</span>
      </div>

      <h3 style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "clamp(26px, 2.8vw, 40px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#F0EEFF", marginBottom: 12, lineHeight: 1.0, position: "relative" }}>
        {p.name}
      </h3>
      <p style={{ fontSize: 13, color: p.accent, fontWeight: 500, marginBottom: 14, lineHeight: 1.6, fontFamily: "var(--font-body, sans-serif)", opacity: 0.85, position: "relative" }}>{p.hook}</p>
      <p style={{ fontSize: 13, color: "#4E5A6A", lineHeight: 1.8, marginBottom: 24, fontFamily: "var(--font-body, sans-serif)", position: "relative", flex: 1 }}>{p.approach}</p>

      <div style={{ display: "flex", gap: 0, marginBottom: 22, position: "relative", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "16px 0" }}>
        {[{ val: p.metric, label: p.metricLabel }, { val: p.metricB, label: p.metricBLabel }].map((m, i) => (
          <div key={m.label} style={{ flex: 1, paddingLeft: i === 1 ? 20 : 0, borderLeft: i === 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
            <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 22, fontWeight: 700, color: p.accent, marginBottom: 3, lineHeight: 1 }}>{m.val}</p>
            <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#333444", letterSpacing: "0.1em", textTransform: "uppercase" }}>{m.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20, position: "relative" }}>
        {p.tags.map(t => (
          <span key={t} style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: 3, border: `1px solid ${p.accent}22`, fontSize: 10, fontWeight: 500, color: `${p.accent}90`, fontFamily: "var(--font-mono, monospace)" }}>{t}</span>
        ))}
      </div>

      <div style={{ display: "flex", gap: 16, position: "relative" }}>
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.25)", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono, monospace)", letterSpacing: "0.08em", textTransform: "uppercase" }}
            onMouseEnter={e => (e.currentTarget.style.color = p.accent)}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}
          >
            <Github size={13} /> GitHub →
          </a>
        )}
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.25)", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono, monospace)", letterSpacing: "0.08em", textTransform: "uppercase" }}
            onMouseEnter={e => (e.currentTarget.style.color = p.accent)}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}
          >
            <ExternalLink size={13} /> Live →
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const smallRef = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.03 });
  const smallInView = useInView(smallRef, { once: true, amount: 0.05 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const headingY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <section className="section" id="projects" ref={ref} style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="container">
        <motion.div
          style={{ y: headingY }}
          transition={{ duration: 0.55 }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 8 }}>
            <span className="section-num">02</span>
            <h2 className="section-heading" style={{ fontSize: "clamp(32px,5vw,64px)" }}>
              Research &amp; Projects
            </h2>
          </div>
          <p style={{ fontSize: 16, color: "#888899", marginBottom: 48, lineHeight: 1.7 }}>
            Built, tested, and measured.
          </p>
        </motion.div>

        {/* Featured commercial project — full width */}
        <ScrollReveal index={0}>
          <div
            style={{
              background: "rgba(10,10,14,0.85)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(249,115,22,0.2)",
              borderRadius: 16,
              padding: "36px 40px",
              marginBottom: 16,
              position: "relative",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 48,
              alignItems: "start",
              transition: "box-shadow 0.3s, border-color 0.3s",
            }}
            className="agora-card"
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "0 24px 60px rgba(249,115,22,0.12), 0 0 0 1px rgba(249,115,22,0.3)";
              el.style.borderColor = "rgba(249,115,22,0.35)";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "none";
              el.style.borderColor = "rgba(249,115,22,0.2)";
            }}
          >
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, #F97316 0%, transparent 60%)" }} />
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at top left, rgba(249,115,22,0.07) 0%, transparent 55%)", pointerEvents: "none" }} />

            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "rgba(249,115,22,0.6)", letterSpacing: "0.14em", textTransform: "uppercase" }}>Full-Stack / AI Product</span>
                <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#1e1e2a", letterSpacing: "0.1em" }}>05</span>
              </div>
              <h3 style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "clamp(32px,4vw,52px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#F0EEFF", marginBottom: 12, lineHeight: 1.0 }}>
                Agora AI
              </h3>
              <p style={{ fontSize: 14, color: "#F97316", fontWeight: 500, marginBottom: 14, lineHeight: 1.6, fontFamily: "var(--font-body, sans-serif)", opacity: 0.85 }}>
                Plug & play AI sales marketplace with real-time inference dashboards and streaming endpoints.
              </p>
              <p style={{ fontSize: 13, color: "#4E5A6A", lineHeight: 1.8, fontFamily: "var(--font-body, sans-serif)" }}>
                React and TypeScript dashboards making dense AI output data readable. Node.js pipelines connect model inference to client apps via REST and streaming. Inference caching and audit layer integrated.
              </p>
            </div>

            <div style={{ position: "relative", paddingTop: 4 }}>
              <div style={{ display: "flex", gap: 0, marginBottom: 24, borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "16px 0" }}>
                {[{ val: "Live", label: "in production" }, { val: "React + Node", label: "full-stack" }].map((m, i) => (
                  <div key={m.label} style={{ flex: 1, paddingLeft: i === 1 ? 20 : 0, borderLeft: i === 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                    <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 20, fontWeight: 700, color: "#F97316", marginBottom: 3, lineHeight: 1 }}>{m.val}</p>
                    <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#333444", letterSpacing: "0.1em", textTransform: "uppercase" }}>{m.label}</p>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                {["React", "TypeScript", "Node.js", "FastAPI", "AI"].map(t => (
                  <span key={t} style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: 3, border: "1px solid rgba(249,115,22,0.22)", fontSize: 10, fontWeight: 500, color: "rgba(249,115,22,0.9)", fontFamily: "var(--font-mono, monospace)" }}>{t}</span>
                ))}
              </div>

              <a href="https://shraavanitople.github.io/agora/" target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.25)", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono, monospace)", letterSpacing: "0.08em", textTransform: "uppercase" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#F97316")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}
              >
                <ExternalLink size={13} /> Live Site →
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* 2×2 technical projects */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="proj-grid">
          {mainProjects.map((p, i) => (
            <ScrollReveal key={p.name} index={i + 1}>
              <ProjectCard p={p} index={i} />
            </ScrollReveal>
          ))}
        </div>

        {/* Archive: all small projects */}
        <div ref={smallRef} style={{ marginTop: 72 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={smallInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}
          >
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.05)" }} />
            <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#333444", letterSpacing: "0.16em", textTransform: "uppercase", whiteSpace: "nowrap" }}>Full Archive — {smallProjects.length} projects</p>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.05)" }} />
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }} className="small-proj-grid">
            {smallProjects.map((p, i) => {
              const catColor = catColors[p.cat] ?? "#555566";
              return (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={smallInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.04 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4, transition: { duration: 0.18 } }}
                  style={{
                    padding: "18px 16px",
                    background: "rgba(10,10,14,0.75)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    borderRadius: 10,
                    display: "flex", flexDirection: "column",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    cursor: "default",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = `${catColor}25`;
                    el.style.boxShadow = `0 8px 24px ${catColor}10`;
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(255,255,255,0.05)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 8, color: catColor, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.8 }}>{p.cat}</span>
                    <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#2A3240" }}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: 14, fontWeight: 700, color: "#F0EEFF", marginBottom: 7, lineHeight: 1.2, flex: 1 }}>{p.name}</p>
                  <p style={{ fontSize: 11, color: "#3E4A5A", lineHeight: 1.65, marginBottom: 12, fontFamily: "var(--font-body, sans-serif)" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 12 }}>
                    {p.tags.map(t => <span key={t} className="chip" style={{ fontSize: 9 }}>{t}</span>)}
                  </div>
                  <div style={{ display: "flex", gap: 14 }}>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer"
                        style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 600, color: "#2A3240", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono, monospace)" }}
                        onMouseEnter={e => (e.currentTarget.style.color = catColor)}
                        onMouseLeave={e => (e.currentTarget.style.color = "#2A3240")}
                      >
                        <Github size={11} /> GitHub
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer"
                        style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 600, color: "#2A3240", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono, monospace)" }}
                        onMouseEnter={e => (e.currentTarget.style.color = catColor)}
                        onMouseLeave={e => (e.currentTarget.style.color = "#2A3240")}
                      >
                        <ExternalLink size={11} /> Live
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={smallInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            style={{ marginTop: 32, textAlign: "center" }}
          >
            <a href="https://github.com/ShraavaniTople" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#333344", textDecoration: "none", transition: "color 0.15s", letterSpacing: "0.1em", textTransform: "uppercase" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#00B4D8")}
              onMouseLeave={e => (e.currentTarget.style.color = "#333344")}
            >
              <Github size={12} /> View all on GitHub →
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          .proj-grid { grid-template-columns: 1fr !important; }
          .small-proj-grid { grid-template-columns: repeat(2,1fr) !important; }
          .agora-card { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
        @media(max-width:480px){
          .small-proj-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
