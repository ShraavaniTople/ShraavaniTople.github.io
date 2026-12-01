"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "#444", marginBottom: 48 }}
        >
          Background
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4vw, 52px)",
            fontWeight: 400,
            lineHeight: 1.3,
            color: "#ffffff",
            marginBottom: 32,
          }}
        >
          I build systems that work across hardware and software — from real-time embedded controllers and robotic navigation to full-stack AI products.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4vw, 52px)",
            fontWeight: 400,
            lineHeight: 1.3,
            color: "#2e2e2e",
          }}
        >
          Whether it&apos;s a ROS2 navigation stack, a computer vision pipeline, or a React dashboard — I design and develop with a focus on accuracy, performance, and reliability.
        </motion.p>
      </div>
    </section>
  );
}
