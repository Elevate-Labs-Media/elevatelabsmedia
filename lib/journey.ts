/**
 * Scroll progress for the homepage journey.
 *
 * Deliberately a mutable module-level signal rather than React state: the
 * value changes every frame while scrolling, and putting that through
 * useState would re-render the whole tree 60 times a second. ScrollTrigger
 * writes here, useFrame reads here, React never sees it.
 */
export const journey = {
  /** 0 at the top of the page, 1 at the end of the narrative. */
  progress: 0,
  /** Smoothed value the scene actually renders, so scroll jitter is damped. */
  eased: 0,
  /** Pointer in normalised device coords, for parallax. */
  pointerX: 0,
  pointerY: 0,
};

/** The four acts, as fractions of total journey progress. */
export const ACTS = {
  /** Inside the cabin, city through the window. */
  cabin: [0.0, 0.14] as const,
  /** Window dilates, camera pushes through the glass. */
  breakthrough: [0.14, 0.3] as const,
  /** Cruising over terrain. */
  cruise: [0.3, 0.62] as const,
  /** Flight path arcs out to the globe. */
  globe: [0.62, 1.0] as const,
};

/** Map a global progress value into 0..1 across one act. */
export function actProgress(p: number, act: readonly [number, number]) {
  const [start, end] = act;
  return Math.min(1, Math.max(0, (p - start) / (end - start)));
}

/** Smoothstep, for easing act transitions without a library. */
export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
