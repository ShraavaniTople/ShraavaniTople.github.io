"use client";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const socials = [
  { icon: Github, href: "https://github.com/ShraavaniTople", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/shraavani-tople/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:shraavanitople@gmail.com", label: "Email" },
];

const MARQUEE = [
  "ROS2", "Pure Pursuit", "Trajectory Planning", "OpenCV",
  "Embedded Systems", "MATLAB", "PyTorch", "TurtleBot3",
  "Gazebo", "C++", "Raspberry Pi", "Inverse Kinematics", "FPGA",
  "TypeScript", "React", "Node.js", "FastAPI", "Docker",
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

function MagneticButton({
  children, onClick, href, primary,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  primary?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 25 });
  const sy = useSpring(y, { stiffness: 300, damping: 25 });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.28);
    y.set((e.clientY - r.top - r.height / 2) * 0.28);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  const sharedStyle: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: 8,
    borderRadius: 6, padding: "13px 26px",
    fontSize: 11, fontWeight: 700, cursor: "none",
    fontFamily: "var(--font-mono, monospace)",
    letterSpacing: "0.08em", textTransform: "uppercase",
    textDecoration: "none", transition: "opacity 0.15s, border-color 0.15s, color 0.15s",
    ...(primary
      ? { background: "#00B4D8", color: "#060608", border: "none" }
      : { background: "rgba(255,255,255,0.04)", color: "rgba(240,238,255,0.6)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }),
  };

  const inner = href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" style={sharedStyle}
      onMouseEnter={e => { if (primary) e.currentTarget.style.opacity = "0.85"; else { e.currentTarget.style.borderColor = "rgba(0,180,216,0.4)"; e.currentTarget.style.color = "#00B4D8"; } }}
      onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(240,238,255,0.6)"; }}
    >{children}</a>
  ) : (
    <button onClick={onClick} style={sharedStyle}
      onMouseEnter={e => { if (primary) e.currentTarget.style.opacity = "0.85"; else { e.currentTarget.style.borderColor = "rgba(0,180,216,0.4)"; e.currentTarget.style.color = "#00B4D8"; } }}
      onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(240,238,255,0.6)"; }}
    >{children}</button>
  );

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy, display: "inline-block" }} onMouseMove={onMove} onMouseLeave={onLeave}>
      {inner}
    </motion.div>
  );
}

function PhotoCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.0, delay: 0.25, ease }}
    >
      <div style={{
        width: 230,
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.09)",
        boxShadow: "0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)",
        position: "relative",
        background: "#111",
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/shraavani.png"
          alt="Shraavani Tople"
          style={{ width: "100%", display: "block", objectFit: "cover", objectPosition: "top" }}
        />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "35%",
          background: "linear-gradient(to top, rgba(12,12,16,0.85) 0%, transparent 100%)",
        }} />
        {/* Badge */}
        <div style={{
          position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)",
          display: "flex", alignItems: "center", gap: 7,
          background: "rgba(10,10,14,0.9)", backdropFilter: "blur(16px)",
          border: "1px solid rgba(34,197,94,0.25)", borderRadius: 100,
          padding: "7px 14px", whiteSpace: "nowrap",
        }}>
          <motion.span
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", display: "block", flexShrink: 0 }}
          />
          <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "rgba(240,238,255,0.8)", fontWeight: 600, letterSpacing: "0.03em" }}>
            Open to work
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      background: "#0C0C10",
    }}>
      {/* Dot grid background */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }} />

      {/* Accent glow — top right */}
      <div style={{
        position: "absolute", top: -280, right: -180,
        width: 680, height: 680, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,180,216,0.08) 0%, transparent 65%)",
        zIndex: 0, pointerEvents: "none",
      }} />

      {/* Photo — absolute top-right */}
      <div style={{ position: "absolute", top: 76, right: "clamp(24px, 5vw, 72px)", zIndex: 3 }} className="hero-photo-abs">
        <PhotoCard />
      </div>

      {/* Main content — bottom anchored */}
      <div style={{
        position: "relative", zIndex: 2,
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "120px clamp(24px, 5vw, 72px) 48px",
      }}>

        {/* Meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          style={{ display: "flex", gap: 0, alignItems: "center", marginBottom: 22, flexWrap: "wrap" }}
        >
          {["MUMBAI, INDIA", "M.TECH VJTI", "2026"].map((item, i) => (
            <span key={item} style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {i > 0 && <span style={{ display: "inline-block", width: 1, height: 10, background: "rgba(255,255,255,0.1)", margin: "0 16px" }} />}
              <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#3A3A4A", letterSpacing: "0.14em" }}>{item}</span>
            </span>
          ))}
          <span style={{ display: "inline-block", width: 1, height: 10, background: "rgba(255,255,255,0.1)", margin: "0 16px" }} />
          <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2.2, repeat: Infinity }}
              style={{ width: 5, height: 5, borderRadius: "50%", background: "#22C55E", display: "block" }} />
            <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#22C55E55", letterSpacing: "0.1em" }}>OPEN TO WORK</span>
          </span>
        </motion.div>

        {/* Name — char reveal */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ margin: 0 }}>
            <div style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "clamp(72px, 11.5vw, 176px)", fontWeight: 700, lineHeight: 0.88, letterSpacing: "-0.04em", color: "#F0EEFF" }}>
              <CharReveal text="Shraavani" startDelay={0.14} />
            </div>
            <div style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "clamp(72px, 11.5vw, 176px)", fontWeight: 700, lineHeight: 0.88, letterSpacing: "-0.04em", color: "#F0EEFF" }}>
              <CharReveal text="Tople" startDelay={0.44} />
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.72 }} style={{ color: "#00B4D8", display: "inline-block" }}>.</motion.span>
            </div>
          </h1>
        </div>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.85, ease }}
          style={{ height: 1, background: "rgba(255,255,255,0.07)", transformOrigin: "left", marginBottom: 32 }}
        />

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease }}
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 28 }}
        >
          <div style={{ maxWidth: 460 }}>
            <p style={{ fontFamily: "var(--font-body, sans-serif)", fontSize: 15, color: "rgba(240,238,255,0.42)", lineHeight: 1.75, marginBottom: 28 }}>
              Engineer, developer, builder. I work across hardware and software —
              from embedded systems to full-stack products that ship.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <MagneticButton primary onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}>
                View work <ArrowRight size={12} />
              </MagneticButton>
              <MagneticButton onClick={() => window.location.href = "mailto:shraavanitople@gmail.com"}>
                Say hello
              </MagneticButton>
            </div>
          </div>

          <div style={{ display: "flex", gap: 24, alignItems: "center", paddingBottom: 2 }}>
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
          </div>
        </motion.div>
      </div>

      {/* Keyword marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        style={{
          position: "relative", zIndex: 2,
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "12px 0", overflow: "hidden",
          background: "rgba(12,12,16,0.85)", backdropFilter: "blur(8px)",
        }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ display: "flex", width: "max-content" }}
        >
          {[...MARQUEE, ...MARQUEE].map((k, i) => (
            <span key={i} style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "rgba(0,180,216,0.2)", letterSpacing: "0.18em", textTransform: "uppercase", padding: "0 28px", whiteSpace: "nowrap" }}>
              {k}
            </span>
          ))}
        </motion.div>
      </motion.div>

      <style>{`@media(max-width:860px){.hero-photo-abs{display:none!important;}}`}</style>
    </section>
  );
}
