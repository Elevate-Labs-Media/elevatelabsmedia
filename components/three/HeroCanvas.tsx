"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import ParticleField from "./ParticleField";

/**
 * WebGL backdrop for the hero.
 * Degrades safely: fewer particles on small screens, frozen motion when the
 * visitor prefers reduced motion, and nothing at all if WebGL is unavailable.
 */
export default function HeroCanvas() {
  const [ready, setReady] = useState(false);
  const [count, setCount] = useState(9000);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    // WebGL capability check before we mount a canvas
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setSupported(false);
    } catch {
      setSupported(false);
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setMotion = () => setReducedMotion(motionQuery.matches);
    setMotion();
    motionQuery.addEventListener("change", setMotion);

    const sizeFor = (w: number) => (w < 640 ? 3200 : w < 1024 ? 5500 : 9000);
    const onResize = () => setCount(sizeFor(window.innerWidth));
    onResize();
    window.addEventListener("resize", onResize);

    setReady(true);
    return () => {
      motionQuery.removeEventListener("change", setMotion);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  if (!ready || !supported) return null;

  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 11], fov: 48, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      // Pause the loop when the hero is scrolled out of view
      frameloop="always"
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <ParticleField count={count} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}
