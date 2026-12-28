"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { journey, ACTS, actProgress, smoothstep } from "@/lib/journey";

/**
 * Closing act: particles that have been scattered through the flight
 * converge into a globe. "Abu Dhabi is the departure gate" — the brand
 * leaves the city and resolves into the world.
 */

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uAssemble;   // 0 = scattered, 1 = fully formed sphere
uniform float uFade;

attribute vec3 aTarget;    // position on the sphere
attribute float aScale;
attribute float aPhase;

varying float vAlpha;
varying float vRim;

void main() {
  // Scattered start position drifts; target is the sphere surface
  vec3 scattered = position;
  scattered.x += sin(uTime * 0.3 + aPhase * 6.28) * 3.0;
  scattered.y += cos(uTime * 0.24 + aPhase * 6.28) * 2.4;

  // Particles arrive at staggered times so the globe knits together
  float stagger = clamp((uAssemble - aPhase * 0.35) / 0.65, 0.0, 1.0);
  float e = stagger * stagger * (3.0 - 2.0 * stagger);

  vec3 p = mix(scattered, aTarget, e);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  float dist = -mv.z;
  gl_PointSize = aScale * uPixelRatio * (120.0 / max(dist, 0.001));

  // Particles on the far side of the sphere dim, giving it volume
  vec3 n = normalize(aTarget);
  float facing = dot(n, vec3(0.0, 0.0, 1.0));
  vRim = smoothstep(-0.4, 0.9, facing);

  vAlpha = uFade * mix(0.45, 1.0, e);
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;
varying float vRim;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.0, d);
  float a = soft * soft * vAlpha * mix(0.18, 1.0, vRim);
  gl_FragColor = vec4(uColor, a);
}
`;

type Props = { count?: number; reducedMotion?: boolean };

export default function Globe({ count = 2600, reducedMotion = false }: Props) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);

  const { positions, targets, scales, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const R = 11.5;

    for (let i = 0; i < count; i++) {
      // Fibonacci sphere — even coverage, no polar clumping
      const t = i / count;
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = Math.PI * (1 + Math.sqrt(5)) * i;

      targets[i * 3] = R * Math.sin(inclination) * Math.cos(azimuth);
      targets[i * 3 + 1] = R * Math.cos(inclination);
      targets[i * 3 + 2] = R * Math.sin(inclination) * Math.sin(azimuth);

      // Start scattered in a wide, flat cloud — the dust of the flight
      positions[i * 3] = (Math.random() - 0.5) * 70;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      scales[i] = 0.5 + Math.random() * 1.3;
      phases[i] = Math.random();
    }
    return { positions, targets, scales, phases };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uAssemble: { value: 0 },
      uFade: { value: 0 },
      uColor: { value: new THREE.Vector3(0.72, 0.93, 0.3) },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!material.current) return;
    const u = material.current.uniforms;
    if (!reducedMotion) u.uTime.value += delta;
    u.uPixelRatio.value = Math.min(state.viewport.dpr ?? 1, 2);

    const p = journey.eased;
    const a = actProgress(p, ACTS.globe);
    u.uAssemble.value = a;
    // Fades in just before the act so particles are already drifting
    u.uFade.value = smoothstep(ACTS.cruise[1] - 0.08, ACTS.globe[0] + 0.1, p);

    if (group.current) {
      group.current.rotation.y += delta * (reducedMotion ? 0 : 0.055);
      group.current.position.z = -12 + a * 4;
      group.current.position.y = 0.5;
    }
  });

  return (
    <group ref={group}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aTarget" args={[targets, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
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
    </group>
  );
}
