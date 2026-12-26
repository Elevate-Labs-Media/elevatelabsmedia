"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2  uMouse;
  uniform float uMouseStrength;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aRandom;

  varying float vInfluence;
  varying float vRandom;

  void main() {
    vec3 pos = position;

    // Two crossing waves give the field an organic, liquid drift
    float wave1 = sin(pos.x * 0.34 + uTime * 0.52) * 0.55;
    float wave2 = cos(pos.y * 0.27 + uTime * 0.38) * 0.45;
    float wave3 = sin((pos.x + pos.y) * 0.16 + uTime * 0.24) * 0.35;
    pos.z += wave1 + wave2 + wave3;

    // Cursor pushes the field outward and lifts it toward the camera
    vec2  toMouse  = pos.xy - uMouse;
    float dist     = length(toMouse);
    float influence = smoothstep(3.6, 0.0, dist) * uMouseStrength;

    pos.z  += influence * 2.1;
    pos.xy += normalize(toMouse + vec2(0.0001)) * influence * 0.55;

    vInfluence = influence;
    vRandom    = aRandom;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position  = projectionMatrix * mvPosition;
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / max(-mvPosition.z, 0.001));
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorCore;
  uniform vec3 uColorEdge;

  varying float vInfluence;
  varying float vRandom;

  void main() {
    // Soft round sprite, no texture needed
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float alpha = smoothstep(0.5, 0.05, d);
    alpha *= 0.28 + vRandom * 0.45;
    alpha += vInfluence * 0.45;

    vec3 color = mix(uColorEdge, uColorCore, clamp(vInfluence + vRandom * 0.35, 0.0, 1.0));
    color += vInfluence * 0.55;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;

type Props = { count?: number; reducedMotion?: boolean };

export default function ParticleField({ count = 9000, reducedMotion = false }: Props) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  // Smoothed pointer so the ripple glides instead of snapping
  const mouse = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));
  const strength = useRef(0);

  const { positions, scales, randoms } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const randoms = new Float32Array(count);

    // Grid with jitter reads as engineered rather than random noise
    const cols = Math.ceil(Math.sqrt(count * 1.6));
    const rows = Math.ceil(count / cols);
    const spacingX = 26 / cols;
    const spacingY = 16 / rows;

    let i = 0;
    for (let y = 0; y < rows && i < count; y++) {
      for (let x = 0; x < cols && i < count; x++) {
        const i3 = i * 3;
        positions[i3] = (x - cols / 2) * spacingX + (Math.random() - 0.5) * spacingX * 0.8;
        positions[i3 + 1] = (y - rows / 2) * spacingY + (Math.random() - 0.5) * spacingY * 0.8;
        positions[i3 + 2] = (Math.random() - 0.5) * 1.6;

        scales[i] = 0.4 + Math.random() * 1.5;
        randoms[i] = Math.random();
        i++;
      }
    }
    return { positions, scales, randoms };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseStrength: { value: 0 },
      uSize: { value: 26 },
      uPixelRatio: { value: 1 },
      // Raw linear values on purpose: no colour-management round trip
      uColorCore: { value: new THREE.Vector3(0.78, 0.92, 0.32) }, // bright Elevate Green
      uColorEdge: { value: new THREE.Vector3(0.36, 0.45, 0.14) }, // deep green falloff
    }),
    [],
  );

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const d = Math.min(delta, 0.05); // clamp so tab-switches don't jump

    mat.uniforms.uTime.value += reducedMotion ? d * 0.15 : d;
    mat.uniforms.uPixelRatio.value = Math.min(state.gl.getPixelRatio(), 2);

    // Map normalised pointer onto the field's world units
    target.current.set(
      (state.pointer.x * viewport.width) / 2,
      (state.pointer.y * viewport.height) / 2,
    );
    mouse.current.lerp(target.current, 0.08);
    mat.uniforms.uMouse.value.copy(mouse.current);

    const wanted = reducedMotion ? 0 : 1;
    strength.current += (wanted - strength.current) * 0.05;
    mat.uniforms.uMouseStrength.value = strength.current;

    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.z += d * 0.012;
    }
  });

  return (
    <points ref={pointsRef} rotation={[-0.42, 0, 0]} position={[0, -0.6, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
