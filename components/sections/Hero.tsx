"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const socials = [
  { icon: Github, href: "https://github.com/ShraavaniTople", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/shraavani-tople/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:shraavanitople@gmail.com", label: "Email" },
];

const MARQUEE = [
  "ROS2", "Trajectory Planning", "OpenCV", "Embedded Systems",
  "MATLAB", "PyTorch", "TurtleBot3", "Gazebo", "C++",
  "Raspberry Pi", "FPGA", "TypeScript", "React", "Node.js", "FastAPI",
];

function CharReveal({ text, startDelay = 0 }: { text: string; startDelay?: number }) {
  return (
    <>
      {text.split("").map((char, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", lineHeight: 0.88 }}>
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "108%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.78, delay: startDelay + i * 0.038, ease }}
          >
            {char}
          </motion.span>
        </span>
      ))}
    </>
  );
}

function MagBtn({ children, onClick, primary }: { children: React.ReactNode; onClick?: () => void; primary?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 24 });
  const sy = useSpring(y, { stiffness: 280, damping: 24 });
  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.26);
    y.set((e.clientY - r.top - r.height / 2) * 0.26);
  };
  const onLeave = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy, display: "inline-block" }} onMouseMove={onMove} onMouseLeave={onLeave}>
      <button
        onClick={onClick}
        style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          border: primary ? "none" : "1px solid rgba(255,255,255,0.14)",
          borderRadius: 4, padding: "13px 24px",
          fontSize: 11, fontWeight: 700, cursor: "none",
          fontFamily: "var(--font-mono, monospace)",
          letterSpacing: "0.08em", textTransform: "uppercase",
          background: primary ? "#00B4D8" : "transparent",
          color: primary ? "#111111" : "rgba(237,237,237,0.55)",
          transition: "opacity 0.15s, border-color 0.15s, color 0.15s",
        }}
        onMouseEnter={e => {
          if (primary) e.currentTarget.style.opacity = "0.85";
          else { e.currentTarget.style.borderColor = "rgba(0,180,216,0.5)"; e.currentTarget.style.color = "#00B4D8"; }
        }}
        onMouseLeave={e => {
          e.currentTarget.style.opacity = "1";
          if (!primary) { e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"; e.currentTarget.style.color = "rgba(237,237,237,0.55)"; }
        }}
      >
        {children}
      </button>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      display: "grid",
      gridTemplateRows: "1fr auto",
      gridTemplateColumns: "1fr",
      background: "#111111",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Main grid: left text + right photo */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "55% 45%",
        minHeight: "calc(100vh - 48px)",
      }} className="hero-split">

        {/* Left — text */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "120px clamp(24px, 5vw, 72px) 56px",
          position: "relative",
          zIndex: 2,
        }}>

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 20, flexWrap: "wrap" }}
          >
            {["Mumbai, India", "M.Tech VJTI"].map((item, i) => (
              <span key={item} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {i > 0 && <span style={{ display: "inline-block", width: 1, height: 10, background: "rgba(255,255,255,0.1)", margin: "0 14px" }} />}
                <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#333333", letterSpacing: "0.14em", textTransform: "uppercase" }}>{item}</span>
              </span>
            ))}
            <span style={{ display: "inline-block", width: 1, height: 10, background: "rgba(255,255,255,0.1)", margin: "0 14px" }} />
            <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                style={{ width: 5, height: 5, borderRadius: "50%", background: "#22C55E", display: "block" }}
              />
              <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#22C55E55", letterSpacing: "0.1em", textTransform: "uppercase" }}>Open to work</span>
            </span>
          </motion.div>

          {/* Name */}
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ margin: 0 }}>
              <div style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "clamp(64px, 10vw, 160px)", fontWeight: 700, lineHeight: 0.88, letterSpacing: "-0.04em", color: "#EDEDED" }}>
                <CharReveal text="Shraavani" startDelay={0.14} />
              </div>
              <div style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "clamp(64px, 10vw, 160px)", fontWeight: 700, lineHeight: 0.88, letterSpacing: "-0.04em", color: "#EDEDED" }}>
                <CharReveal text="Tople" startDelay={0.44} />
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.72, duration: 0.3 }} style={{ color: "#00B4D8", display: "inline-block" }}>.</motion.span>
              </div>
            </h1>
          </div>

          {/* Rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.85, ease }}
            style={{ height: 1, background: "rgba(255,255,255,0.08)", transformOrigin: "left", marginBottom: 28 }}
          />

          {/* Tagline + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease }}
          >
            <p style={{ fontFamily: "var(--font-body, sans-serif)", fontSize: 15, color: "rgba(237,237,237,0.4)", lineHeight: 1.75, marginBottom: 28, maxWidth: 400 }}>
              Engineer, developer, builder. I work across hardware and software —
              from embedded systems to full-stack products that ship.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <MagBtn primary onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}>
                View work <ArrowRight size={12} />
              </MagBtn>
              <MagBtn onClick={() => window.location.href = "mailto:shraavanitople@gmail.com"}>
                Say hello
              </MagBtn>
            </div>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.05 }}
            style={{ display: "flex", gap: 22, marginTop: 28 }}
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 500, color: "rgba(255,255,255,0.18)", textDecoration: "none", transition: "color 0.15s", fontFamily: "var(--font-body, sans-serif)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#00B4D8")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.18)")}
              >
                <Icon size={14} /> {label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right — photo, full bleed */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.2 }}
          style={{ position: "relative", overflow: "hidden" }}
          className="hero-photo-panel"
        >
          {/* Left fade to blend with text panel */}
          <div style={{
            position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
            background: "linear-gradient(to right, #111111 0%, rgba(17,17,17,0.0) 22%)",
          }} />
          {/* Bottom fade */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: "25%", zIndex: 1, pointerEvents: "none",
            background: "linear-gradient(to top, #111111 0%, transparent 100%)",
          }} />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/shraavani-google.jpg"
            alt="Shraavani Tople at Google"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 15%",
              display: "block",
              filter: "brightness(0.9)",
            }}
          />
        </motion.div>
      </div>

      {/* Marquee — full width */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "12px 0",
          overflow: "hidden",
          background: "#111111",
        }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
          style={{ display: "flex", width: "max-content" }}
        >
          {[...MARQUEE, ...MARQUEE].map((k, i) => (
            <span key={i} style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 9, color: "rgba(0,180,216,0.2)",
              letterSpacing: "0.18em", textTransform: "uppercase",
              padding: "0 28px", whiteSpace: "nowrap",
            }}>
              {k}
            </span>
          ))}
        </motion.div>
      </motion.div>

      <style>{`
        @media(max-width:860px){
          .hero-split { grid-template-columns: 1fr !important; }
          .hero-photo-panel { display: none !important; }
        }
      `}</style>
    </section>
  );
}
