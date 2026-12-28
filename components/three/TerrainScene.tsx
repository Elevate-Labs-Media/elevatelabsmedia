"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { journey, ACTS, smoothstep } from "@/lib/journey";
import * as THREE from "three";

/* Compact value-noise FBM — enough relief without a texture fetch. */
const NOISE = /* glsl */ `
  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash2(i + vec2(0.0,0.0)), f - vec2(0.0,0.0)),
          dot(hash2(i + vec2(1.0,0.0)), f - vec2(1.0,0.0)), u.x),
      mix(dot(hash2(i + vec2(0.0,1.0)), f - vec2(0.0,1.0)),
          dot(hash2(i + vec2(1.0,1.0)), f - vec2(1.0,1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }
`;

const terrainVert = /* glsl */ `
  uniform float uTime;
  uniform vec2  uMouse;
  varying float vHeight;
  varying float vFog;
  varying vec2  vUv;

  ${NOISE}

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Terrain scrolls toward the camera, so the world feels travelled through
    vec2 q = vec2(pos.x * 0.085, pos.y * 0.085 + uTime * 0.11);
    float h = fbm(q) * 4.4 + fbm(q * 2.7) * 1.3;

    // Flatten a corridor down the centre so headline text sits on calm ground
    float corridor = smoothstep(0.0, 9.0, abs(pos.x));
    h *= 0.18 + corridor * 0.82;

    // Cursor lifts the surface nearby
    float lift = smoothstep(7.0, 0.0, distance(pos.xy, uMouse)) * 0.9;
    h += lift;

    pos.z += h;
    vHeight = h;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vFog = clamp(-mv.z / 62.0, 0.0, 1.0);   // depth fade toward the horizon
    gl_Position = projectionMatrix * mv;
  }
`;

const terrainFrag = /* glsl */ `
  precision highp float;
  uniform vec3 uLow;
  uniform vec3 uHigh;
  uniform float uFade;
  varying float vHeight;
  varying float vFog;

  void main() {
    // Ridges glow, valleys recede — the only source of colour on the page
    float ridge = smoothstep(-0.2, 3.2, vHeight);
    vec3 color  = mix(uLow, uHigh, ridge);

    float alpha = (0.22 + ridge * 1.15) * (1.0 - vFog * vFog) * uFade;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color, alpha);
  }
`;

const dustVert = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  varying float vFade;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.25 + p.x * 0.5) * 0.35;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFade = 1.0 - clamp(-mv.z / 42.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * uPixelRatio * (9.0 / max(-mv.z, 0.001));
  }
`;

const dustFrag = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * 0.5 * vFade);
  }
`;

type Props = { segments?: number; dust?: number; reducedMotion?: boolean };

export default function TerrainScene({
  segments = 150,
  dust = 900,
  reducedMotion = false,
}: Props) {
  const terrainMat = useRef<THREE.ShaderMaterial>(null);
  const dustMat = useRef<THREE.ShaderMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const { viewport, camera } = useThree();

  const mouse = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));

  const terrainUniforms = useMemo(
    () => ({
      uFade: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      // Raw linear values: no colour-management round trip
      uLow: { value: new THREE.Vector3(0.16, 0.21, 0.07) },
      uHigh: { value: new THREE.Vector3(0.82, 1.0, 0.34) },
    }),
    [],
  );

  const dustGeo = useMemo(() => {
    const pos = new Float32Array(dust * 3);
    const scale = new Float32Array(dust);
    for (let i = 0; i < dust; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 48;
      pos[i * 3 + 1] = Math.random() * 9 + 0.6;
      pos[i * 3 + 2] = -Math.random() * 40;
      scale[i] = 0.5 + Math.random() * 1.8;
    }
    return { pos, scale };
  }, [dust]);

  const dustUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uColor: { value: new THREE.Vector3(0.74, 0.9, 0.3) },
    }),
    [],
  );

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const t = reducedMotion ? 0 : d;

    if (terrainMat.current) {
      terrainMat.current.uniforms.uTime.value += t;
      target.current.set(
        (state.pointer.x * viewport.width) / 2,
        (state.pointer.y * viewport.height) / 2,
      );
      mouse.current.lerp(target.current, 0.05);
      terrainMat.current.uniforms.uMouse.value.copy(mouse.current);
    }
    if (dustMat.current) {
      dustMat.current.uniforms.uTime.value += t;
      dustMat.current.uniforms.uPixelRatio.value = Math.min(state.gl.getPixelRatio(), 2);
    }

    // The ground only exists once we are through the window; the camera is
    // owned by FlightCamera now, so this scene no longer touches it.
    const p = journey.eased;
    const appear = smoothstep(ACTS.breakthrough[0] + 0.02, ACTS.cruise[0] + 0.06, p);
    const depart = 1 - smoothstep(ACTS.cruise[1] - 0.04, ACTS.globe[0] + 0.12, p);
    const fade = appear * depart;
    if (terrainMat.current) terrainMat.current.uniforms.uFade.value = fade;
    if (dustMat.current && "uFade" in dustMat.current.uniforms) {
      (dustMat.current.uniforms as Record<string, { value: number }>).uFade.value = fade;
    }
  });

  return (
    <group ref={group}>
      {/* Wireframe terrain receding into fog */}
      <mesh rotation={[-Math.PI / 2.08, 0, 0]} position={[0, -3.4, -30]}>
        <planeGeometry args={[96, 76, segments, Math.round(segments * 0.8)]} />
        <shaderMaterial
          ref={terrainMat}
          uniforms={terrainUniforms}
          vertexShader={terrainVert}
          fragmentShader={terrainFrag}
          wireframe
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Suspended dust for atmosphere between camera and horizon */}
      <points position={[0, 0, -10]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustGeo.pos, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[dustGeo.scale, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={dustMat}
          uniforms={dustUniforms}
          vertexShader={dustVert}
          fragmentShader={dustFrag}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
