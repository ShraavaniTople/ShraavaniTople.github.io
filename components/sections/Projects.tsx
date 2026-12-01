"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const featured = [
  {
    num: "01", cat: "Full-Stack / AI Product", name: "Agora AI",
    hook: "Plug & play AI sales marketplace with real-time inference dashboards and streaming endpoints.",
    approach: "React and TypeScript dashboards making dense AI output data readable. Node.js pipelines connect model inference to client apps via REST and streaming. Inference caching and audit layer integrated.",
    metric: "Live", metricLabel: "in production",
    metricB: "React + Node", metricBLabel: "full-stack",
    tags: ["React", "TypeScript", "Node.js", "FastAPI", "AI"],
    github: null as string | null, live: "https://shraavanitople.github.io/agora/", accent: "#F97316",
  },
  {
    num: "02", cat: "Robotics / Control", name: "Origin Navigation",
    hook: "ROS2 framework for autonomous trajectory tracking with C2-continuous splines and adaptive lookahead.",
    approach: "Cubic spline interpolation enforcing C2 continuity. Pure Pursuit controller with curvature-adaptive lookahead — tighter curves shrink the radius. 38-case automated test suite.",
    metric: "91.9%", metricLabel: "tracking accuracy",
    metricB: "38", metricBLabel: "automated tests",
    tags: ["ROS2", "C++", "Gazebo", "TurtleBot3", "Pure Pursuit"],
    github: null as string | null, live: null as string | null, accent: "#00B4D8",
  },
  {
    num: "03", cat: "Robotics / Computer Vision", name: "StrikeBot",
    hook: "Autonomous marble-playing robot combining real-time vision with inverse kinematics actuation.",
    approach: "Raspberry Pi running live OpenCV detection at 15 FPS. Inverse kinematics drives mechanical arm. Tested across 50 match conditions.",
    metric: "92%", metricLabel: "localization accuracy",
    metricB: "15 FPS", metricBLabel: "on Raspberry Pi",
    tags: ["Python", "C++", "OpenCV", "Raspberry Pi", "IK"],
    github: "https://github.com/ShraavaniTople/StrikeBot-Autonomous-Marble-Playing-Robot",
    live: null as string | null, accent: "#F59E0B",
  },
  {
    num: "04", cat: "AI / Security", name: "InferenceCache",
    hook: "Tamper-proof AI inference proxy with cryptographic audit trails.",
    approach: "Proxy layer signing outputs with Ed25519 and committing to a Merkle tree. Tampering always detectable on subsequent queries.",
    metric: "Ed25519", metricLabel: "signature scheme",
    metricB: "Merkle", metricBLabel: "audit trail",
    tags: ["Python", "FastAPI", "SHA-256", "Merkle Trees"],
    github: "https://github.com/ShraavaniTople/inferencecache",
    live: null as string | null, accent: "#A78BFA",
  },
  {
    num: "05", cat: "Robotics / Deep RL", name: "GRASP-X",
    hook: "Deep RL pick-and-place for KUKA IIWA7 — no manual state engineering.",
    approach: "PPO agent trained on raw 84×84 RGB frames with domain randomization. Generalizes zero-shot to unseen object configurations without manual feature engineering.",
    metric: "80%+", metricLabel: "pick success rate",
    metricB: "60%+", metricBLabel: "zero-shot gen.",
    tags: ["PyTorch", "PPO", "PyBullet", "Python"],
    github: "https://github.com/ShraavaniTople/grasp-x",
    live: null as string | null, accent: "#34D399",
  },
  {
    num: "06", cat: "Web / Event Platform", name: "The Great Product Festival",
    hook: "Full conference website for India's premier product management festival — 2026 edition.",
    approach: "End-to-end conference platform with speaker profiles, session schedule, ticket registration, and event information. TypeScript and React, deployed on a custom domain.",
    metric: "Live", metricLabel: "thegreatproductfestival.com",
    metricB: "TypeScript", metricBLabel: "full-stack",
    tags: ["TypeScript", "React", "Vercel"],
    github: "https://github.com/ShraavaniTople/gpf-website",
    live: "https://www.thegreatproductfestival.com", accent: "#818CF8",
  },
];

const smallProjects = [
{ name: "WowDrobe", desc: "Android fashion app — wardrobe management, outfit suggestions, sharing.", tags: ["Kotlin", "Android", "Firebase"], cat: "Mobile", github: "https://github.com/ShraavaniTople/Wow-Drobe", live: null as string | null },
  { name: "MedSegTumor", desc: "Deep learning pipeline for brain tumor segmentation from MRI scans using U-Net.", tags: ["Python", "TensorFlow", "U-Net"], cat: "ML / CV", github: "https://github.com/ShraavaniTople/MedSegTumor-Deep-Learning-for-Medical-Image-Segmentation", live: null as string | null },
  { name: "IPMV — YOLO", desc: "Real-time object detection using YOLO. Grid prediction and bounding boxes in a single forward pass.", tags: ["Python", "YOLO", "OpenCV"], cat: "ML / CV", github: "https://github.com/ShraavaniTople/IPMV", live: null as string | null },
  { name: "CropDoctor", desc: "Crop disease detection using CNN-based image classification for early agricultural diagnosis.", tags: ["Python", "CNN", "TensorFlow"], cat: "ML / CV", github: "https://github.com/ShraavaniTople/CropDoctor---Crop-Disease-Detection", live: null as string | null },
  { name: "DataStructureBooks", desc: "Curated open-access DSA resource library. 31 stars. Used by students across India.", tags: ["Open Source", "Education"], cat: "Community", github: "https://github.com/ShraavaniTople/DataStructureBooks", live: null as string | null },
  { name: "Miles of Memories", desc: "Cinematic friendship universe — 16 animated sections, parallax starfields.", tags: ["JavaScript", "Canvas", "CSS"], cat: "Creative", github: "https://github.com/ShraavaniTople/Miles-of-Memories", live: null as string | null },
  { name: "Hand Gesture Recognition", desc: "Real-time gesture detection using MediaPipe landmark tracking and CNN classification.", tags: ["Python", "MediaPipe", "TensorFlow"], cat: "ML / CV", github: "https://github.com/ShraavaniTople/Hand-Gesture-Recognition", live: null as string | null },
  { name: "Indian Sign Language", desc: "Real-time ISL gesture recognition using hand landmark detection and a CNN classifier.", tags: ["OpenCV", "TensorFlow", "MediaPipe"], cat: "ML / CV", github: null as string | null, live: null as string | null },
  { name: "16-bit Division", desc: "Hardware implementation of 16-bit integer divider via non-restoring algorithm on FPGA.", tags: ["VHDL", "FPGA", "Digital Design"], cat: "Hardware", github: null as string | null, live: null as string | null },
  { name: "PublicAI Pulse", desc: "Browser simulation exploring how AI governance affects public service outcomes.", tags: ["JavaScript", "HTML", "CSS"], cat: "Web", github: "https://github.com/ShraavaniTople/publicai-pulse", live: "https://shraavanitople.github.io/publicai-pulse" },
  { name: "Sakura Lanterns", desc: "Digital sky lantern app with animated visuals, themes, and shareable links.", tags: ["React", "JavaScript", "Tailwind"], cat: "Creative", github: "https://github.com/ShraavaniTople/sakura-lanterns", live: null as string | null },
  { name: "ResilienceOps", desc: "Desktop app simulating incident-to-impact orchestration with real-time tracking.", tags: ["Electron", "React", "TypeScript"], cat: "Product", github: "https://github.com/ShraavaniTople/resilienceops", live: null as string | null },
  { name: "AI Output Comparator", desc: "Side-by-side comparison tool for outputs from multiple AI models.", tags: ["React", "TypeScript"], cat: "AI Tools", github: null as string | null, live: null as string | null },
];

const catColors: Record<string, string> = {
  "Web": "#00B4D8", "Mobile": "#A78BFA", "ML / CV": "#34D399",
  "Hardware": "#F59E0B", "Creative": "#F472B6", "Community": "#FBBF24",
  "Product": "#F97316", "AI Tools": "#818CF8",
};

function FeaturedRow({ p, index, inView }: { p: typeof featured[0]; index: number; inView: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease }}
      style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      {/* Row header */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "52px 1fr max-content max-content",
        gap: "0 24px",
        padding: "28px 0",
        alignItems: "center",
        cursor: "default",
      }} className="feat-row-inner">
        <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 11, color: p.accent, letterSpacing: "0.1em", fontWeight: 700 }}>
          {p.num}
        </span>
        <h3 style={{
          fontFamily: "var(--font-display, sans-serif)",
          fontSize: "clamp(28px, 3.5vw, 52px)",
          fontWeight: 700,
          letterSpacing: "-0.025em",
          color: expanded ? "#F0EEFF" : "rgba(240,238,255,0.78)",
          transition: "color 0.2s",
          lineHeight: 1.0,
          margin: 0,
        }}>
          {p.name}
        </h3>
        <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#3A3A4A", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
          {p.cat}
        </span>
        <ArrowUpRight
          size={16}
          style={{ color: expanded ? p.accent : "rgba(255,255,255,0.12)", transition: "color 0.2s, transform 0.2s", transform: expanded ? "rotate(0deg)" : "rotate(0deg)" }}
        />
      </div>

      {/* Expandable detail */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ padding: "0 0 32px 76px" }} className="feat-expand">
              <p style={{ fontSize: 13, color: "#666677", lineHeight: 1.8, marginBottom: 16, maxWidth: 560, fontFamily: "var(--font-body, sans-serif)" }}>
                {p.approach}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                {p.tags.map(t => (
                  <span key={t} style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: 3, border: `1px solid ${p.accent}22`, fontSize: 10, fontWeight: 500, color: `${p.accent}80`, fontFamily: "var(--font-mono, monospace)" }}>{t}</span>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                <div style={{ display: "flex", gap: 20 }}>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 11, color: "#444455", textDecoration: "none", transition: "color 0.15s", display: "flex", alignItems: "center", gap: 5, fontWeight: 600 }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#F0EEFF")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#444455")}
                    >
                      <Github size={12} /> GitHub →
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 11, color: "#444455", textDecoration: "none", transition: "color 0.15s", display: "flex", alignItems: "center", gap: 5, fontWeight: 600 }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#F0EEFF")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#444455")}
                    >
                      <ExternalLink size={12} /> Live →
                    </a>
                  )}
                </div>
                <div style={{ display: "flex", gap: 24, marginLeft: 8 }}>
                  {[{ val: p.metric, label: p.metricLabel }, { val: p.metricB, label: p.metricBLabel }].map(m => (
                    <div key={m.label}>
                      <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 18, fontWeight: 700, color: p.accent, lineHeight: 1 }}>{m.val}</p>
                      <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#2A2A3A", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 3 }}>{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const archiveRef = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.03 });
  const archiveInView = useInView(archiveRef, { once: true, amount: 0.05 });

  return (
    <section className="section" id="projects" ref={ref} style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease }}
          style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 8 }}
        >
          <span className="section-num">02</span>
          <h2 className="section-heading" style={{ fontSize: "clamp(32px,5vw,64px)" }}>Selected Work</h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1, ease }}
          style={{ fontSize: 14, color: "#555566", marginBottom: 48, fontFamily: "var(--font-mono, monospace)", letterSpacing: "0.06em" }}
        >
          Hover any row to expand.
        </motion.p>

        {/* Featured numbered list */}
        <div>
          {featured.map((p, i) => (
            <FeaturedRow key={p.name} p={p} index={i} inView={inView} />
          ))}
          {/* Closing rule */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} />
        </div>

        {/* Archive */}
        <div ref={archiveRef} style={{ marginTop: 72 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={archiveInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}
          >
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.05)" }} />
            <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#2A2A3A", letterSpacing: "0.16em", textTransform: "uppercase", whiteSpace: "nowrap" }}>Archive — {smallProjects.length} more projects</p>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.05)" }} />
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }} className="small-proj-grid">
            {smallProjects.map((p, i) => {
              const col = catColors[p.cat] ?? "#555566";
              return (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={archiveInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.04 + i * 0.03, ease }}
                  whileHover={{ y: -4, transition: { duration: 0.18 } }}
                  style={{ padding: "16px 14px", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 10, display: "flex", flexDirection: "column", transition: "border-color 0.2s, box-shadow 0.2s", cursor: "default" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = `${col}25`; el.style.boxShadow = `0 8px 24px ${col}0A`; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(255,255,255,0.05)"; el.style.boxShadow = "none"; }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9 }}>
                    <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 8, color: col, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.75 }}>{p.cat}</span>
                    <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#1E1E2A" }}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: 13, fontWeight: 700, color: "#F0EEFF", marginBottom: 7, lineHeight: 1.2, flex: 1 }}>{p.name}</p>
                  <p style={{ fontSize: 11, color: "#3A3A4A", lineHeight: 1.65, marginBottom: 11, fontFamily: "var(--font-body, sans-serif)" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 11 }}>
                    {p.tags.map(t => <span key={t} className="chip" style={{ fontSize: 9 }}>{t}</span>)}
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer"
                        style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 600, color: "#2A2A3A", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono, monospace)" }}
                        onMouseEnter={e => (e.currentTarget.style.color = col)}
                        onMouseLeave={e => (e.currentTarget.style.color = "#2A2A3A")}
                      >
                        <Github size={11} /> GitHub
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer"
                        style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 600, color: "#2A2A3A", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono, monospace)" }}
                        onMouseEnter={e => (e.currentTarget.style.color = col)}
                        onMouseLeave={e => (e.currentTarget.style.color = "#2A2A3A")}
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
            animate={archiveInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            style={{ marginTop: 32, textAlign: "center" }}
          >
            <a href="https://github.com/ShraavaniTople" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#2A2A3A", textDecoration: "none", transition: "color 0.15s", letterSpacing: "0.1em", textTransform: "uppercase" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#00B4D8")}
              onMouseLeave={e => (e.currentTarget.style.color = "#2A2A3A")}
            >
              <Github size={12} /> View all on GitHub →
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          .feat-row-inner{grid-template-columns:40px 1fr!important;gap:0 16px!important;}
          .feat-row-inner > :nth-child(3),.feat-row-inner > :nth-child(4){display:none!important;}
          .feat-expand{padding-left:56px!important;}
          .small-proj-grid{grid-template-columns:repeat(2,1fr)!important;}
        }
        @media(max-width:480px){
          .small-proj-grid{grid-template-columns:1fr!important;}
        }
      `}</style>
    </section>
  );
}
