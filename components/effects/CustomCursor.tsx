"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  const dotX = useSpring(mx, { stiffness: 800, damping: 40 });
  const dotY = useSpring(my, { stiffness: 800, damping: 40 });
  const ringX = useSpring(mx, { stiffness: 120, damping: 22 });
  const ringY = useSpring(my, { stiffness: 120, damping: 22 });

  useEffect(() => {
    setMounted(true);

    const move = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const el = e.target as Element;
      setHovered(!!el.closest("a, button, [data-cursor]"));
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
    };
  }, [mx, my]);

  if (!mounted) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        style={{
          position: "fixed",
          top: -4,
          left: -4,
          x: dotX,
          y: dotY,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#00B4D8",
          pointerEvents: "none",
          zIndex: 99999,
          mixBlendMode: "screen",
        }}
        animate={{ scale: hovered ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
      {/* Ring */}
      <motion.div
        style={{
          position: "fixed",
          top: -20,
          left: -20,
          x: ringX,
          y: ringY,
          borderRadius: "50%",
          border: "1px solid rgba(0,180,216,0.5)",
          pointerEvents: "none",
          zIndex: 99998,
        }}
        animate={{
          width: hovered ? 56 : 40,
          height: hovered ? 56 : 40,
          top: hovered ? -28 : -20,
          left: hovered ? -28 : -20,
          background: hovered ? "rgba(0,180,216,0.08)" : "transparent",
          borderColor: hovered ? "rgba(0,180,216,0.8)" : "rgba(0,180,216,0.5)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
    </>
  );
}
