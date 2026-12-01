"use client";
import { motion } from "framer-motion";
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

export default function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      display: "grid",
      gridTemplateRows: "1fr auto",
      background: "#111111",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "120px clamp(24px, 5vw, 72px) 56px",
        maxWidth: 1296,
        margin: "0 auto",
        width: "100%",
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
              <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#444", letterSpacing: "0.14em", textTransform: "uppercase" }}>{item}</span>
            </span>
          ))}
          <span style={{ display: "inline-block", width: 1, height: 10, background: "rgba(255,255,255,0.1)", margin: "0 14px" }} />
          <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              style={{ width: 5, height: 5, borderRadius: "50%", background: "#22C55E", display: "block" }}
            />
            <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "rgba(34,197,94,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Open to work</span>
          </span>
        </motion.div>

        {/* Name */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ margin: 0 }}>
            <div style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "clamp(64px, 10vw, 160px)", fontWeight: 700, lineHeight: 0.88, letterSpacing: "-0.04em", color: "#ffffff" }}>
              <CharReveal text="Shraavani" startDelay={0.14} />
            </div>
            <div style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "clamp(64px, 10vw, 160px)", fontWeight: 700, lineHeight: 0.88, letterSpacing: "-0.04em", color: "#ffffff" }}>
              <CharReveal text="Tople" startDelay={0.44} />
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.72, duration: 0.3 }} style={{ color: "#f97066", display: "inline-block" }}>.</motion.span>
            </div>
          </h1>
        </div>

        {/* Rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.85, ease }}
          style={{ height: 1, background: "rgba(255,255,255,0.07)", transformOrigin: "left", marginBottom: 28 }}
        />

        {/* Tagline + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease }}
          style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}
        >
          <p style={{ fontFamily: "var(--font-body, sans-serif)", fontSize: 15, color: "rgba(255,255,255,0.35)", lineHeight: 1.75, maxWidth: 400, margin: 0 }}>
            Engineer, developer, builder. Working across hardware and software —
            from embedded systems to full-stack products that ship.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "#ffffff", color: "#111111",
                borderRadius: 999, padding: "12px 24px",
                fontSize: 13, fontWeight: 600, textDecoration: "none",
                transition: "opacity 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
            >
              View work <ArrowRight size={14} />
            </a>
            <a
              href="mailto:shraavanitople@gmail.com"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: 999, padding: "12px 24px",
                fontSize: 13, fontWeight: 500, textDecoration: "none",
                color: "rgba(255,255,255,0.5)",
                transition: "border-color 0.15s, color 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(249,112,102,0.5)"; e.currentTarget.style.color = "#f97066"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
            >
              Say hello
            </a>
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
              onMouseEnter={e => (e.currentTarget.style.color = "#f97066")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.18)")}
            >
              <Icon size={14} /> {label}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Marquee */}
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
              fontSize: 9, color: "rgba(249,112,102,0.2)",
              letterSpacing: "0.18em", textTransform: "uppercase",
              padding: "0 28px", whiteSpace: "nowrap",
            }}>
              {k}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
