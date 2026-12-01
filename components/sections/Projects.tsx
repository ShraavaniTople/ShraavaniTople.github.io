"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Github, ExternalLink } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const featured = [
  {
    num: "01", cat: "Full-Stack / AI Product", name: "Agora AI",
    hook: "Plug & play AI sales marketplace with real-time inference dashboards.",
    tags: ["React", "TypeScript", "Node.js", "FastAPI"],
    github: null as string | null, live: "https://shraavanitople.github.io/agora/",
    accent: "#F97316",
    grad: "linear-gradient(135deg, #F97316 0%, #EA580C 50%, #9A3412 100%)",
  },
  {
    num: "02", cat: "Robotics / Control", name: "Origin Navigation",
    hook: "ROS2 autonomous trajectory tracking with C2-continuous splines. 91.9% accuracy.",
    tags: ["ROS2", "C++", "Gazebo", "TurtleBot3"],
    github: null as string | null, live: null as string | null,
    accent: "#64748B",
    grad: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #475569 100%)",
  },
  {
    num: "03", cat: "Robotics / Computer Vision", name: "StrikeBot",
    hook: "Autonomous marble robot with real-time OpenCV at 15 FPS on Raspberry Pi. 92% accuracy.",
    tags: ["Python", "OpenCV", "Raspberry Pi", "IK"],
    github: "https://github.com/ShraavaniTople/StrikeBot-Autonomous-Marble-Playing-Robot",
    live: null as string | null,
    accent: "#F59E0B",
    grad: "linear-gradient(135deg, #92400E 0%, #B45309 50%, #F59E0B 100%)",
  },
  {
    num: "04", cat: "AI / Security", name: "InferenceCache",
    hook: "Tamper-proof AI proxy with Ed25519 signatures and Merkle audit trails.",
    tags: ["Python", "FastAPI", "Cryptography"],
    github: "https://github.com/ShraavaniTople/inferencecache",
    live: null as string | null,
    accent: "#A78BFA",
    grad: "linear-gradient(135deg, #4C1D95 0%, #6D28D9 50%, #A78BFA 100%)",
  },
  {
    num: "05", cat: "Robotics / Deep RL", name: "GRASP-X",
    hook: "PPO agent for KUKA IIWA7 pick-and-place. 80%+ success, 60%+ zero-shot generalisation.",
    tags: ["PyTorch", "PPO", "PyBullet"],
    github: "https://github.com/ShraavaniTople/grasp-x",
    live: null as string | null,
    accent: "#34D399",
    grad: "linear-gradient(135deg, #064E3B 0%, #047857 50%, #34D399 100%)",
  },
  {
    num: "06", cat: "Web / Event Platform", name: "The Great Product Festival",
    hook: "End-to-end conference platform for India's premier product management festival.",
    tags: ["TypeScript", "React", "Vercel"],
    github: "https://github.com/ShraavaniTople/gpf-website",
    live: "https://www.thegreatproductfestival.com",
    accent: "#818CF8",
    grad: "linear-gradient(135deg, #1E1B4B 0%, #3730A3 50%, #818CF8 100%)",
  },
];

const smallProjects = [
  { name: "WowDrobe", desc: "Android wardrobe management with outfit suggestions.", tags: ["Kotlin", "Android", "Firebase"], cat: "Mobile", github: "https://github.com/ShraavaniTople/Wow-Drobe", live: null as string | null },
  { name: "MedSegTumor", desc: "Brain tumor segmentation from MRI using U-Net.", tags: ["Python", "TensorFlow", "U-Net"], cat: "ML / CV", github: "https://github.com/ShraavaniTople/MedSegTumor-Deep-Learning-for-Medical-Image-Segmentation", live: null as string | null },
  { name: "IPMV: YOLO", desc: "Real-time object detection in a single forward pass.", tags: ["Python", "YOLO", "OpenCV"], cat: "ML / CV", github: "https://github.com/ShraavaniTople/IPMV", live: null as string | null },
  { name: "CropDoctor", desc: "CNN crop disease detection for early agricultural diagnosis.", tags: ["Python", "CNN", "TensorFlow"], cat: "ML / CV", github: "https://github.com/ShraavaniTople/CropDoctor---Crop-Disease-Detection", live: null as string | null },
  { name: "DataStructureBooks", desc: "Curated DSA resource library. 31 stars, used across India.", tags: ["Open Source"], cat: "Community", github: "https://github.com/ShraavaniTople/DataStructureBooks", live: null as string | null },
  { name: "Miles of Memories", desc: "Cinematic friendship universe with 16 animated sections.", tags: ["JavaScript", "Canvas", "CSS"], cat: "Creative", github: "https://github.com/ShraavaniTople/Miles-of-Memories", live: null as string | null },
  { name: "Hand Gesture Recognition", desc: "Real-time gesture detection via MediaPipe + CNN.", tags: ["Python", "MediaPipe", "TensorFlow"], cat: "ML / CV", github: "https://github.com/ShraavaniTople/Hand-Gesture-Recognition", live: null as string | null },
  { name: "Indian Sign Language", desc: "Real-time ISL recognition using hand landmarks + CNN.", tags: ["OpenCV", "TensorFlow", "MediaPipe"], cat: "ML / CV", github: null as string | null, live: null as string | null },
  { name: "16-bit Division", desc: "FPGA hardware divider via non-restoring algorithm.", tags: ["VHDL", "FPGA"], cat: "Hardware", github: null as string | null, live: null as string | null },
  { name: "PublicAI Pulse", desc: "Browser sim exploring AI governance in public services.", tags: ["JavaScript", "HTML", "CSS"], cat: "Web", github: "https://github.com/ShraavaniTople/publicai-pulse", live: "https://shraavanitople.github.io/publicai-pulse" },
  { name: "Sakura Lanterns", desc: "Animated sky lanterns with themes and shareable links.", tags: ["React", "JavaScript", "Tailwind"], cat: "Creative", github: "https://github.com/ShraavaniTople/sakura-lanterns", live: null as string | null },
  { name: "ResilienceOps", desc: "Desktop incident-to-impact orchestration with real-time tracking.", tags: ["Electron", "React", "TypeScript"], cat: "Product", github: "https://github.com/ShraavaniTople/resilienceops", live: null as string | null },
  { name: "AI Output Comparator", desc: "Side-by-side comparison tool for multiple AI models.", tags: ["React", "TypeScript"], cat: "AI Tools", github: null as string | null, live: null as string | null },
];

const catColors: Record<string, string> = {
  "Web": "#f97066", "Mobile": "#A78BFA", "ML / CV": "#34D399",
  "Hardware": "#F59E0B", "Creative": "#F472B6", "Community": "#FBBF24",
  "Product": "#F97316", "AI Tools": "#818CF8",
};

function ProjectCard({ p, index, inView }: { p: typeof featured[0]; index: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: "default" }}
    >
      {/* Thumbnail */}
      <div style={{
        position: "relative",
        width: "100%",
        paddingBottom: "100%",
        overflow: "hidden",
        borderRadius: 6,
        marginBottom: 16,
        background: p.grad,
      }}>
        {/* Number */}
        <span style={{
          position: "absolute", top: 16, left: 18, zIndex: 2,
          fontFamily: "var(--font-mono, monospace)", fontSize: 10,
          color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", fontWeight: 700,
        }}>{p.num}</span>

        {/* Hover overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                position: "absolute", inset: 0, zIndex: 3,
                background: "rgba(0,0,0,0.75)",
                display: "flex", flexDirection: "column",
                justifyContent: "flex-end", padding: 20,
                backdropFilter: "blur(4px)",
              }}
            >
              <p style={{
                fontSize: 12, color: "rgba(255,255,255,0.75)", lineHeight: 1.65,
                marginBottom: 16, fontFamily: "var(--font-body, sans-serif)",
              }}>{p.hook}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
                {p.tags.map(t => (
                  <span key={t} style={{
                    display: "inline-flex", alignItems: "center", padding: "2px 8px",
                    borderRadius: 3, border: `1px solid ${p.accent}40`,
                    fontSize: 9, color: `${p.accent}CC`,
                    fontFamily: "var(--font-mono, monospace)", fontWeight: 500,
                  }}>{t}</span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 14 }}>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono, monospace)", letterSpacing: "0.06em" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                  >
                    <Github size={11} /> GitHub →
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono, monospace)", letterSpacing: "0.06em" }}
                    onMouseEnter={e => (e.currentTarget.style.color = p.accent)}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                  >
                    <ExternalLink size={11} /> Live →
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info below card */}
      <p style={{
        fontFamily: "var(--font-mono, monospace)", fontSize: 9,
        color: p.accent, letterSpacing: "0.1em", textTransform: "uppercase",
        marginBottom: 5, fontWeight: 700,
      }}>{p.cat}</p>
      <h3 style={{
        fontFamily: "var(--font-display, sans-serif)", fontSize: "clamp(16px,1.8vw,22px)",
        fontWeight: 700, letterSpacing: "-0.02em",
        color: hovered ? "#EDEDED" : "rgba(237,237,237,0.78)",
        transition: "color 0.2s", margin: 0, lineHeight: 1.2,
      }}>{p.name}</h3>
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
          style={{ fontSize: 14, color: "#555566", marginBottom: 56, fontFamily: "var(--font-mono, monospace)", letterSpacing: "0.06em" }}
        >
          Hover any card to explore.
        </motion.p>

        {/* Featured 3-column visual grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="proj-grid">
          {featured.map((p, i) => (
            <ProjectCard key={p.name} p={p} index={i} inView={inView} />
          ))}
        </div>

        {/* Archive */}
        <div ref={archiveRef} style={{ marginTop: 96 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={archiveInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}
          >
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.05)" }} />
            <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "#2A2A3A", letterSpacing: "0.16em", textTransform: "uppercase", whiteSpace: "nowrap" }}>Archive · {smallProjects.length} more projects</p>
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
              onMouseEnter={e => (e.currentTarget.style.color = "#f97066")}
              onMouseLeave={e => (e.currentTarget.style.color = "#2A2A3A")}
            >
              <Github size={12} /> View all on GitHub →
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          .proj-grid{grid-template-columns:repeat(2,1fr)!important;}
          .small-proj-grid{grid-template-columns:repeat(2,1fr)!important;}
        }
        @media(max-width:480px){
          .proj-grid{grid-template-columns:1fr!important;}
          .small-proj-grid{grid-template-columns:1fr!important;}
        }
      `}</style>
    </section>
  );
}
