"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import TerrainScene from "./TerrainScene";
import ParticleField from "./ParticleField";
import CityScape from "./CityScape";
import Globe from "./Globe";
import { journey, ACTS, actProgress, smoothstep, lerp } from "@/lib/journey";

/** Drives the camera along the flight path from scroll progress. */
function FlightCamera({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera } = useThree();
  const look = useRef({ x: 0, y: -0.8, z: -26 });

  useFrame(() => {
    // Damp the raw scroll value so the camera glides instead of snapping
    journey.eased += (journey.progress - journey.eased) * 0.08;
    const p = journey.eased;

    const cabin = actProgress(p, ACTS.cabin);
    const through = actProgress(p, ACTS.breakthrough);
    const cruise = actProgress(p, ACTS.cruise);
    const globe = actProgress(p, ACTS.globe);

    // --- position -------------------------------------------------------
    // Cabin: nearly still, a slow drift as if the aircraft is cruising.
    // Breakthrough: accelerate forward through the glass.
    // Cruise: level out above the terrain.
    // Globe: pull back and settle facing the sphere.
    let y = lerp(1.4, 2.2, cabin);
    let z = lerp(11.5, 10.6, cabin);

    y = lerp(y, 5.2, smoothstep(0, 1, through));
    z = lerp(z, 2.0, smoothstep(0, 1, through));

    y = lerp(y, 3.0, cruise);
    z = lerp(z, 7.5, cruise);

    y = lerp(y, 1.0, globe);
    z = lerp(z, 17.0, globe);

    const px = reducedMotion ? 0 : journey.pointerX;
    const py = reducedMotion ? 0 : journey.pointerY;

    camera.position.x += (px * 1.5 - camera.position.x) * 0.05;
    camera.position.y += (y + py * 0.5 - camera.position.y) * 0.07;
    camera.position.z += (z - camera.position.z) * 0.07;

    // --- aim ------------------------------------------------------------
    // Looking down at the city, then level, then at the globe.
    const ty = lerp(-6.5, -2.0, smoothstep(0, 1, through));
    const tz = lerp(-30, -26, cruise);
    look.current.y += (lerp(ty, globe > 0 ? 1.5 : -0.8, globe) - look.current.y) * 0.06;
    look.current.z += (tz - look.current.z) * 0.06;
    camera.lookAt(0, look.current.y, look.current.z);
  });

  return null;
}

export default function JourneyCanvas() {
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tier, setTier] = useState({ segments: 150, dust: 900, motes: 1400, city: 4000, globe: 2600 });

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) setSupported(false);
    } catch {
      setSupported(false);
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setMotion = () => setReducedMotion(mq.matches);
    setMotion();
    mq.addEventListener("change", setMotion);

    // Phones get a genuinely lighter scene, not just a smaller canvas
    const onResize = () => {
      const w = window.innerWidth;
      if (w < 640) setTier({ segments: 64, dust: 260, motes: 420, city: 1300, globe: 900 });
      else if (w < 1024) setTier({ segments: 104, dust: 520, motes: 850, city: 2400, globe: 1700 });
      else setTier({ segments: 150, dust: 900, motes: 1400, city: 4000, globe: 2600 });
    };
    onResize();
    window.addEventListener("resize", onResize);

    const onPointer = (e: PointerEvent) => {
      journey.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      journey.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    setReady(true);
    return () => {
      mq.removeEventListener("change", setMotion);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  if (!ready || !supported) return null;

  return (
    <Canvas
      className="!fixed inset-0"
      camera={{ position: [0, 1.4, 11.5], fov: 58, near: 0.1, far: 400 }}
      dpr={[1, typeof window !== "undefined" && window.innerWidth < 640 ? 1.5 : 2]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <FlightCamera reducedMotion={reducedMotion} />
        <CityScape count={tier.city} reducedMotion={reducedMotion} />
        <TerrainScene segments={tier.segments} dust={tier.dust} reducedMotion={reducedMotion} />
        <ParticleField count={tier.motes} reducedMotion={reducedMotion} />
        <Globe count={tier.globe} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}
