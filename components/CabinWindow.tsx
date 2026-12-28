"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { journey, ACTS, actProgress } from "@/lib/journey";

gsap.registerPlugin(ScrollTrigger);

/**
 * The cabin interior, drawn in the DOM rather than WebGL.
 *
 * A full-screen dark plate with an aircraft-window-shaped hole punched
 * through it, so the 3D scene behind is only visible through the glass.
 * As you scroll the hole dilates past the edges of the screen and the
 * cabin is gone — you are outside. Doing this as an SVG mask keeps the
 * window edge perfectly crisp at any resolution and costs almost nothing,
 * which modelling a cabin in shaders would not.
 */
export default function CabinWindow() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<SVGGElement>(null);
  const hole = useRef<SVGRectElement>(null);

  useGSAP(
    () => {
      const scaleTo = 4.2; // enough to clear the viewport on any aspect

      const tick = () => {
        const p = journey.eased;
        const open = actProgress(p, ACTS.breakthrough);
        // easeInOut so the glass "gives" slowly then rushes
        const e = open < 0.5 ? 2 * open * open : 1 - Math.pow(-2 * open + 2, 2) / 2;
        const s = 1 + e * (scaleTo - 1);

        if (hole.current) hole.current.setAttribute("transform", `scale(${s})`);
        if (frame.current) {
          frame.current.style.opacity = String(Math.max(0, 1 - open * 2.2));
          frame.current.style.transform = `scale(${s})`;
        }
        if (root.current) {
          root.current.style.opacity = String(Math.max(0, 1 - Math.max(0, (open - 0.75) / 0.25)));
          if (open >= 1) root.current.style.visibility = "hidden";
          else root.current.style.visibility = "visible";
        }
      };

      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    >
      <svg
        className="h-full w-full"
        viewBox="-50 -50 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <mask id="cabin-window-mask">
            {/* white = cabin wall is drawn, black = hole we see through */}
            <rect x="-50" y="-50" width="100" height="100" fill="white" />
            <rect
              ref={hole}
              x="-33"
              y="-31"
              width="66"
              height="62"
              rx="21"
              fill="black"
            />
          </mask>

          <radialGradient id="cabin-shade" cx="50%" cy="42%" r="62%">
            <stop offset="0%" stopColor="#0e0e0e" />
            <stop offset="70%" stopColor="#0a0a0a" />
            <stop offset="100%" stopColor="#060606" />
          </radialGradient>
        </defs>

        {/* The cabin wall itself */}
        <rect
          x="-50"
          y="-50"
          width="100"
          height="100"
          fill="url(#cabin-shade)"
          mask="url(#cabin-window-mask)"
        />

        {/* Window reveal: the inner lip and a faint light catch on the glass */}
        <g ref={frame} style={{ transformOrigin: "center" }}>
          <rect
            x="-33"
            y="-31"
            width="66"
            height="62"
            rx="21"
            fill="none"
            stroke="rgba(255,255,255,0.11)"
            strokeWidth="0.4"
          />
          <rect
            x="-34.2"
            y="-32.2"
            width="68.4"
            height="64.4"
            rx="22.2"
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1.8"
          />
          {/* light catch along the top-left of the glass */}
          <path
            d="M -31 -14 A 20 20 0 0 1 -17 -29.5"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="0.35"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
