"use client";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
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

function ProjectCard({ p, index, inView }: { p: typeof featured[0]; index: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(true);
  const [shimmerKey, setShimmerKey] = useState(0);

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 320, damping: 32 });
  const springY = useSpring(rotY, { stiffness: 320, damping: 32 });

  useEffect(() => {
    setIsTouch(!window.matchMedia("(hover: hover)").matches);
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    rotX.set(-ny * 9);
    rotY.set(nx * 9);
  };

  const onLeave = () => {
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07, ease }}
      onMouseEnter={() => { setHovered(true); setShimmerKey(k => k + 1); }}
      onMouseLeave={() => { setHovered(false); onLeave(); }}
      onMouseMove={onMove}
      style={{
        transformPerspective: 800,
        rotateX: springX,
        rotateY: springY,
      }}
    >
      {/* Card */}
      <div style={{
        position: "relative",
        width: "100%",
        paddingBottom: "100%",
        overflow: "hidden",
        borderRadius: 4,
        marginBottom: 14,
        background: "#181818",
        border: "1px solid rgba(255,255,255,0.05)",
        transition: "border-color 0.2s",
        ...(hovered && { borderColor: "rgba(255,255,255,0.1)" }),
      }}>
        {/* Shimmer sweep on hover enter */}
        <motion.div
          key={shimmerKey}
          initial={{ x: "-110%" }}
          animate={shimmerKey > 0 ? { x: "110%" } : {}}
          transition={{ duration: 0.52, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: "absolute", inset: 0, zIndex: 10,
            background: "linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.055) 50%, transparent 75%)",
            pointerEvents: "none",
          }}
        />

        {/* Faint large number watermark */}
        <span style={{
          position: "absolute", bottom: -8, right: 12, zIndex: 1,
          fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: "clamp(72px,10vw,120px)",
          color: "rgba(255,255,255,0.03)",
          lineHeight: 1, letterSpacing: "-0.04em",
          userSelect: "none", pointerEvents: "none",
        }}>{p.num}</span>

        {/* Default state */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 2,
          display: "flex", flexDirection: "column",
          justifyContent: "flex-end", padding: 22,
          transition: "opacity 0.2s",
          opacity: hovered ? 0 : 1,
        }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "#555", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>{p.cat}</p>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(18px,2.2vw,26px)", fontWeight: 700, letterSpacing: "-0.025em", color: "rgba(255,255,255,0.82)", lineHeight: 1.1, margin: 0 }}>{p.name}</h3>
        </div>

        {/* Hover state */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 3,
          background: "#1f1f1f",
          display: "flex", flexDirection: "column",
          justifyContent: "flex-end", padding: 22,
          transition: "opacity 0.2s",
          opacity: hovered ? 1 : 0,
        }}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 18 }}>{p.hook}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.35)", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
              >
                <Github size={11} /> GitHub
              </a>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.35)", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#f97066")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
              >
                <ExternalLink size={11} /> Live
              </a>
            )}
          </div>
        </div>
      </div>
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
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 8 }}>
          <motion.span
            className="section-num"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.22 }}
          >02</motion.span>
          <div style={{ overflow: "hidden" }}>
            <motion.h2
              className="section-heading"
              style={{ fontSize: "clamp(32px,5vw,64px)", display: "block" }}
              initial={{ y: "108%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.72, ease }}
            >Selected Work</motion.h2>
          </div>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1, ease }}
          style={{ fontSize: 14, color: "#555566", marginBottom: 56, fontFamily: "var(--font-mono, monospace)", letterSpacing: "0.06em" }}
        >
          Hover any card to explore.
        </motion.p>

        {/* Featured 3-column grid */}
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

          <div>
            {smallProjects.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0 }}
                animate={archiveInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.03 + i * 0.025 }}
                style={{
                  display: "grid", gridTemplateColumns: "1fr 100px 80px",
                  alignItems: "center", gap: 24,
                  padding: "14px 0",
                  borderTop: "1px solid rgba(255,255,255,0.04)",
                }}
                className="archive-row"
              >
                <div>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "rgba(255,255,255,0.65)", fontWeight: 500 }}>{p.name}</span>
                  <span className="archive-desc" style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "#3a3a3a", marginLeft: 12 }}>{p.desc}</span>
                </div>
                <span className="archive-cat" style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#3a3a3a", letterSpacing: "0.08em" }}>{p.cat}</span>
                <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#3a3a3a", textDecoration: "none", transition: "color 0.15s", minHeight: 44, display: "flex", alignItems: "center" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#3a3a3a")}
                    >GitHub</a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#3a3a3a", textDecoration: "none", transition: "color 0.15s", minHeight: 44, display: "flex", alignItems: "center" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#f97066")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#3a3a3a")}
                    >Live</a>
                  )}
                </div>
              </motion.div>
            ))}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }} />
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
        }
        @media(max-width:480px){
          .proj-grid{grid-template-columns:1fr!important;}
        }
        @media(max-width:640px){
          .archive-row{
            display:flex!important;
            flex-direction:column!important;
            gap:6px!important;
            padding:16px 0!important;
            align-items:flex-start!important;
          }
          .archive-row > div:last-child{justify-content:flex-start!important;}
          .archive-desc{display:block!important;margin-left:0!important;margin-top:4px!important;}
          .archive-cat{display:none!important;}
        }
      `}</style>
    </section>
  );
}
