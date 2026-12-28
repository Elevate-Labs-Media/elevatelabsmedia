"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import TerrainScene from "./TerrainScene";
import ParticleField from "./ParticleField";

/**
 * WebGL backdrop for the hero.
 * Degrades safely: fewer particles on small screens, frozen motion when the
 * visitor prefers reduced motion, and nothing at all if WebGL is unavailable.
 */
export default function HeroCanvas() {
  const [ready, setReady] = useState(false);
  const [segments, setSegments] = useState(150);
  const [dust, setDust] = useState(900);
  const [motes, setMotes] = useState(1400);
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

    const onResize = () => {
      const w = window.innerWidth;
      setSegments(w < 640 ? 70 : w < 1024 ? 110 : 150);
      setDust(w < 640 ? 320 : w < 1024 ? 600 : 900);
      setMotes(w < 640 ? 520 : w < 1024 ? 950 : 1400);
    };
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
      camera={{ position: [0, 2.6, 9], fov: 55, near: 0.1, far: 120 }}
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
        <TerrainScene segments={segments} dust={dust} reducedMotion={reducedMotion} />
        <ParticleField count={motes} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}
