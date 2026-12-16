"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Orb({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (reduced || !ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.08;
    ref.current.rotation.x = t * 0.055;
    ref.current.rotation.z = t * 0.028;
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[2.4, 1]} />
      <meshBasicMaterial wireframe color="#00B4D8" transparent opacity={0.09} />
    </mesh>
  );
}

export default function SkillsOrb() {
  const [state, setState] = useState({ reduced: false, ready: false });
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setState({
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      ready: true,
    });

    const obs = new IntersectionObserver(
      ([e]) => setIsVisible(e.isIntersecting),
      { threshold: 0.01 }
    );
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  if (!state.ready || state.reduced) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        width: "clamp(280px, 45%, 520px)",
        height: "clamp(280px, 45%, 520px)",
        pointerEvents: "none",
        opacity: 0.7,
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        frameloop={isVisible ? "always" : "demand"}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Orb reduced={state.reduced} />
      </Canvas>
    </div>
  );
}
