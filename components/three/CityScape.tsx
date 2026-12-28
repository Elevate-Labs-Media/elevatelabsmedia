"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { journey, ACTS, actProgress } from "@/lib/journey";

/**
 * Abu Dhabi at night, seen from altitude. Read as a field of window lights
 * on a ground plane with a few tower silhouettes — at night from a plane a
 * city is light, not geometry, so this is mostly points.
 */

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uFade;

attribute float aScale;
attribute float aFlicker;
attribute float aWarm;

varying float vAlpha;
varying float vWarm;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;

  float dist = -mv.z;
  gl_PointSize = aScale * uPixelRatio * (230.0 / max(dist, 0.001));

  // Lights nearer the horizon dim out into haze
  float haze = 1.0 - clamp((dist - 30.0) / 230.0, 0.0, 1.0);
  // Slow, irregular twinkle — city air, not disco
  float flick = 0.82 + 0.18 * sin(uTime * 0.9 + aFlicker * 30.0);

  vAlpha = haze * flick * uFade;
  vWarm = aWarm;
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uCool;
uniform vec3 uWarmColor;

varying float vAlpha;
varying float vWarm;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;

  // Soft core with a wide falloff so dense areas bloom together
  float core = smoothstep(0.5, 0.0, d);
  vec3 col = mix(uCool, uWarmColor, vWarm);
  gl_FragColor = vec4(col, core * core * vAlpha);
}
`;

type Props = { count?: number; reducedMotion?: boolean };

export default function CityScape({ count = 4000, reducedMotion = false }: Props) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);

  const { positions, scales, flickers, warms } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const flickers = new Float32Array(count);
    const warms = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Cluster toward the centre so it reads as a city, not noise:
      // two random numbers averaged biases toward the middle.
      const bias = () => (Math.random() + Math.random() + Math.random()) / 3 - 0.5;

      const x = bias() * 240;
      const z = bias() * 240;

      // Street-grid snapping on part of the field gives the eye structure
      const grid = Math.random() < 0.55;
      positions[i * 3] = grid ? Math.round(x / 6) * 6 + (Math.random() - 0.5) * 1.4 : x;
      positions[i * 3 + 1] = Math.random() < 0.08 ? Math.random() * 7 : 0; // a few towers
      positions[i * 3 + 2] = grid ? Math.round(z / 6) * 6 + (Math.random() - 0.5) * 1.4 : z;

      scales[i] = 0.35 + Math.random() * 1.5;
      flickers[i] = Math.random();
      // Mostly sodium-warm with a minority of cool lights, like a real skyline
      warms[i] = Math.random() < 0.72 ? 0.7 + Math.random() * 0.3 : Math.random() * 0.25;
    }
    return { positions, scales, flickers, warms };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uFade: { value: 1 },
      uCool: { value: new THREE.Vector3(0.65, 0.85, 0.42) }, // brand-leaning cool
      uWarmColor: { value: new THREE.Vector3(1.0, 0.76, 0.42) }, // sodium
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!material.current) return;
    const u = material.current.uniforms;
    if (!reducedMotion) u.uTime.value += delta;
    u.uPixelRatio.value = Math.min(state.viewport.dpr ?? 1, 2);

    // The city is only present for the cabin and breakthrough acts; once we
    // are through the glass it falls away beneath us.
    const p = journey.eased;
    const through = actProgress(p, ACTS.breakthrough);
    u.uFade.value = 1 - through * through;

    if (points.current) {
      // Sits well ahead of and below the camera, drifting past the window,
      // then dropping away beneath us as we climb through the glass.
      points.current.position.z = -78 + p * 60;
      points.current.position.y = -17 - through * 70;
      points.current.rotation.y = 0.12 + p * 0.12;
    }
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aFlicker" args={[flickers, 1]} />
        <bufferAttribute attach="attributes-aWarm" args={[warms, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
