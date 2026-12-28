"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform vec2  uPointer;

attribute float aScale;
attribute float aSpeed;
attribute float aPhase;

varying float vAlpha;

void main() {
  vec3 p = position;

  // Slow upward drift, wrapped so the field never empties
  float field = 30.0;
  p.y = mod(p.y + uTime * aSpeed + aPhase * field, field) - field * 0.5;

  // Lateral sway so it never reads as a regular grid
  p.x += sin(uTime * 0.24 + aPhase * 6.2831) * 0.7;
  p.z += cos(uTime * 0.18 + aPhase * 6.2831) * 0.5;

  // Cursor parallax — nearer motes move further
  float depth = clamp((p.z + 26.0) / 36.0, 0.0, 1.0);
  p.x += uPointer.x * 2.4 * depth;
  p.y += uPointer.y * 1.5 * depth;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  float dist = -mv.z;
  gl_PointSize = aScale * uPixelRatio * (95.0 / max(dist, 0.001));

  float fog = 1.0 - clamp((dist - 5.0) / 48.0, 0.0, 1.0);
  float twinkle = 0.55 + 0.45 * sin(uTime * 1.5 + aPhase * 14.0);
  vAlpha = fog * twinkle;
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(uColor, soft * soft * vAlpha * 0.95);
}
`;

type Props = {
  count?: number;
  reducedMotion?: boolean;
};

export default function ParticleField({
  count = 1400,
  reducedMotion = false,
}: Props) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const { positions, scales, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Wider than deep, so the field reads across the hero
      positions[i * 3] = (Math.random() - 0.5) * 46;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = -26 + Math.random() * 34;

      scales[i] = 0.5 + Math.random() * 2.1;
      speeds[i] = 0.18 + Math.random() * 0.5;
      phases[i] = Math.random();
    }

    return { positions, scales, speeds, phases };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Vector3(0.78, 0.96, 0.33) },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!material.current) return;
    const u = material.current.uniforms;

    if (!reducedMotion) u.uTime.value += delta;
    u.uPixelRatio.value = Math.min(state.viewport.dpr ?? 1, 2);

    // Damped pointer so the parallax glides instead of snapping
    pointer.current.x += (state.pointer.x - pointer.current.x) * 0.045;
    pointer.current.y += (state.pointer.y - pointer.current.y) * 0.045;
    (u.uPointer.value as THREE.Vector2).set(
      pointer.current.x,
      pointer.current.y,
    );
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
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
