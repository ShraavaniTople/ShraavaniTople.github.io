"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Circuit trace grid
function CircuitTraces({ isMobile }: { isMobile: boolean }) {
  const geo = useMemo(() => {
    const cols = isMobile ? 9 : 17;
    const rows = isMobile ? 6 : 10;
    const sx = isMobile ? 0.85 : 0.72;
    const sy = isMobile ? 0.85 : 0.72;
    const positions: number[] = [];

    const pts: [number, number, number][] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        pts.push([
          (c - (cols - 1) / 2) * sx + (Math.random() - 0.5) * 0.07,
          (r - (rows - 1) / 2) * sy + (Math.random() - 0.5) * 0.07,
          (Math.random() - 0.5) * 0.6,
        ]);
      }
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const [x1, y1, z1] = pts[i];
        if (c < cols - 1 && Math.random() > 0.32) {
          const [x2, y2, z2] = pts[i + 1];
          positions.push(x1, y1, z1, x2, y2, z2);
        }
        if (r < rows - 1 && Math.random() > 0.32) {
          const [x2, y2, z2] = pts[i + cols];
          positions.push(x1, y1, z1, x2, y2, z2);
        }
        if (c < cols - 2 && r < rows - 1 && Math.random() > 0.88) {
          const [x2, y2, z2] = pts[i + cols + 2];
          positions.push(x1, y1, z1, x2, y2, z2);
        }
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return g;
  }, [isMobile]);

  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color="#00B4D8" transparent opacity={0.13} />
    </lineSegments>
  );
}

// Glowing particle nodes
function CircuitNodes({ isMobile, reduced }: { isMobile: boolean; reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);

  const geo = useMemo(() => {
    const count = isMobile ? 45 : 110;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, [isMobile]);

  useFrame(({ clock }) => {
    if (reduced || !ref.current) return;
    const t = clock.getElapsedTime();
    (ref.current.material as THREE.PointsMaterial).opacity = 0.26 + Math.sin(t * 1.3) * 0.11;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#00B4D8" size={0.05} transparent opacity={0.32} sizeAttenuation />
    </points>
  );
}

// Expanding RF signal ring
function RFRing({ phase }: { phase: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = ((clock.getElapsedTime() * 0.26 + phase) % 1);
    ref.current.scale.setScalar(0.4 + t * 4.5);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - t) * 0.21);
  });

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.97, 1.0, 72]} />
      <meshBasicMaterial color="#f97066" transparent opacity={0.21} side={THREE.DoubleSide} />
    </mesh>
  );
}

// Group with mouse parallax
function SceneGroup({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const fn = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, [reduced]);

  useFrame(() => {
    if (reduced || !groupRef.current) return;
    groupRef.current.rotation.y += (target.current.x * 0.07 - groupRef.current.rotation.y) * 0.025;
    groupRef.current.rotation.x += (target.current.y * 0.045 - groupRef.current.rotation.x) * 0.025;
  });

  return <group ref={groupRef}>{children}</group>;
}

function Scene({ isMobile, reduced }: { isMobile: boolean; reduced: boolean }) {
  return (
    <SceneGroup reduced={reduced}>
      <CircuitTraces isMobile={isMobile} />
      <CircuitNodes isMobile={isMobile} reduced={reduced} />
      {!isMobile && !reduced && (
        <>
          <RFRing phase={0} />
          <RFRing phase={0.333} />
          <RFRing phase={0.666} />
        </>
      )}
    </SceneGroup>
  );
}

export default function HeroScene() {
  const [state, setState] = useState({ isMobile: false, reduced: false, ready: false });
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setState({
      isMobile: window.innerWidth < 768,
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
    <div ref={containerRef} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <Canvas
        camera={{ position: [0, 1.5, 7.5], fov: state.isMobile ? 72 : 60 }}
        dpr={[1, state.isMobile ? 1.5 : 2]}
        frameloop={isVisible ? "always" : "demand"}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Scene isMobile={state.isMobile} reduced={state.reduced} />
      </Canvas>
    </div>
  );
}
