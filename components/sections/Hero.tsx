"use client";
import dynamic from "next/dynamic";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";

const OscilloscopeDisplay = dynamic(
  () => import("@/components/effects/OscilloscopeDisplay"),
  { ssr: false }
);

const socials = [
  { icon: Github, href: "https://github.com/ShraavaniTople", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/shraavani-tople/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:shraavanitople@gmail.com", label: "Email" },
];

const ease = [0.16, 1, 0.3, 1] as const;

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
        <span key={i} style={{ display: "inline-block", overflow: "hidden", lineHeight: 0.9 }}>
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
  children,
  onClick,
  primary,
  style,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  primary?: boolean;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 25 });
  const sy = useSpring(y, { stiffness: 300, damping: 25 });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.28);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.28);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy, display: "inline-block" }} onMouseMove={onMove} onMouseLeave={onLeave}>
      <button
        onClick={onClick}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          border: primary ? "none" : "1px solid rgba(255,255,255,0.12)",
          borderRadius: 6,
          padding: "13px 26px",
          fontSize: 11,
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: "var(--font-mono, monospace)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          background: primary ? "#00B4D8" : "rgba(255,255,255,0.04)",
          color: primary ? "#060608" : "rgba(240,238,255,0.65)",
          backdropFilter: primary ? "none" : "blur(8px)",
          transition: "opacity 0.15s, border-color 0.15s, color 0.15s",
          ...style,
        }}
        onMouseEnter={e => {
          if (!primary) {
            e.currentTarget.style.borderColor = "rgba(0,180,216,0.4)";
            e.currentTarget.style.color = "#00B4D8";
          } else {
            e.currentTarget.style.opacity = "0.85";
          }
        }}
        onMouseLeave={e => {
          e.currentTarget.style.opacity = "1";
          if (!primary) {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
            e.currentTarget.style.color = "rgba(240,238,255,0.65)";
          }
        }}
      >
        {children}
      </button>
    </motion.div>
  );
}

function PhotoCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 48, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.4, ease }}
      style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      {/* Rotation wrapper (static) */}
      <div
        style={{
          transform: "rotate(-2.5deg)",
          position: "relative",
          borderRadius: 20,
          overflow: "hidden",
          width: 270,
          border: "1px solid rgba(0,180,216,0.22)",
          boxShadow: "0 0 80px rgba(0,180,216,0.1), 0 40px 100px rgba(0,0,0,0.6)",
        }}
      >
        {/* Float wrapper */}
        <motion.div
          animate={{ y: [-10, 10] }}
          transition={{ duration: 5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        >
          {/* Top shimmer line */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 1, zIndex: 2,
            background: "linear-gradient(90deg, transparent 10%, rgba(0,180,216,0.6) 50%, transparent 90%)",
          }} />

          {/* Photo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/shraavani.png"
            alt="Shraavani Tople"
            style={{ width: "100%", height: 350, objectFit: "cover", objectPosition: "top center", display: "block" }}
          />

          {/* Bottom gradient */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: "45%",
            background: "linear-gradient(to top, rgba(6,6,8,0.92) 0%, transparent 100%)",
            zIndex: 1,
          }} />

          {/* Status badge */}
          <div style={{
            position: "absolute", bottom: 18, left: "50%", transform: "translateX(-50%)",
            display: "flex", alignItems: "center", gap: 7,
            background: "rgba(6,6,8,0.88)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(34,197,94,0.3)",
            borderRadius: 100,
            padding: "7px 16px",
            whiteSpace: "nowrap",
            zIndex: 2,
          }}>
            <motion.span
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E", display: "block", flexShrink: 0 }}
            />
            <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "rgba(240,238,255,0.85)", fontWeight: 600, letterSpacing: "0.04em" }}>
              Open to opportunities
            </span>
          </div>
        </motion.div>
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
    }}>
      {/* Oscilloscope background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <OscilloscopeDisplay />
      </div>

      {/* Gradient overlays */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
        background: `linear-gradient(to bottom,
          rgba(6,6,8,0.80) 0%,
          rgba(6,6,8,0.38) 40%,
          rgba(6,6,8,0.52) 70%,
          rgba(6,6,8,0.94) 100%)`,
      }} />
      <div style={{
        position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
        background: "linear-gradient(to right, rgba(6,6,8,0.75) 0%, transparent 50%)",
      }} />

      {/* Main content — split layout */}
      <div style={{
        position: "relative", zIndex: 2,
        flex: 1,
        display: "flex",
        alignItems: "center",
        padding: "120px clamp(24px, 5vw, 72px) 40px",
        gap: 48,
      }} className="hero-inner">

        {/* Left: text */}
        <div style={{ flex: "0 0 58%", minWidth: 0 }} className="hero-text">

          {/* Category tag */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 10, color: "rgba(0,180,216,0.65)",
              letterSpacing: "0.22em", textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            Engineer &nbsp;·&nbsp; Builder &nbsp;·&nbsp; Researcher
          </motion.p>

          {/* Name — char by char */}
          <div style={{ marginBottom: 28, lineHeight: 1 }}>
            <h1 style={{
              fontFamily: "var(--font-display, sans-serif)",
              fontSize: "clamp(68px, 11vw, 172px)",
              fontWeight: 700,
              lineHeight: 0.88,
              letterSpacing: "-0.04em",
              color: "#F0EEFF",
              margin: 0,
            }}>
              <div>
                <CharReveal text="Shraavani" startDelay={0.14} />
              </div>
              <div>
                <CharReveal text="Tople" startDelay={0.44} />
                <span style={{ color: "#00B4D8" }}>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.72 }}
                    style={{ display: "inline-block" }}
                  >.</motion.span>
                </span>
              </div>
            </h1>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.78, ease }}
            style={{
              fontFamily: "var(--font-body, sans-serif)",
              fontSize: 15,
              color: "rgba(240,238,255,0.5)",
              lineHeight: 1.7,
              marginBottom: 32,
              maxWidth: 420,
            }}
          >
            I build systems that work — hardware, software, and everything in between.
            I care about getting them right in the real world.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease }}
            style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 36 }}
          >
            <MagneticButton
              primary
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View work <ArrowRight size={12} />
            </MagneticButton>
            <MagneticButton
              onClick={() => window.location.href = "mailto:shraavanitople@gmail.com"}
            >
              Get in touch
            </MagneticButton>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.05 }}
            style={{ display: "flex", gap: 22 }}
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: 11, fontWeight: 500,
                  color: "rgba(255,255,255,0.2)",
                  textDecoration: "none", transition: "color 0.15s",
                  fontFamily: "var(--font-body, sans-serif)",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#00B4D8")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.2)")}
              >
                <Icon size={14} />
                {label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: photo */}
        <div style={{ flex: "0 0 42%", display: "flex", justifyContent: "center" }} className="hero-photo">
          <PhotoCard />
        </div>
      </div>

      {/* Keyword marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        style={{
          position: "relative", zIndex: 2,
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "12px 0",
          overflow: "hidden",
          background: "rgba(6,6,8,0.65)",
          backdropFilter: "blur(8px)",
        }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ display: "flex", width: "max-content" }}
        >
          {[...MARQUEE, ...MARQUEE].map((k, i) => (
            <span key={i} style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 9, color: "rgba(0,180,216,0.25)",
              letterSpacing: "0.18em", textTransform: "uppercase",
              padding: "0 28px", whiteSpace: "nowrap",
            }}>
              {k}
            </span>
          ))}
        </motion.div>
      </motion.div>

      <style>{`
        @media (max-width: 860px) {
          .hero-inner { flex-direction: column !important; align-items: flex-start !important; padding-top: 100px !important; }
          .hero-photo { display: none !important; }
          .hero-text { flex: 1 !important; }
        }
      `}</style>
    </section>
  );
}
