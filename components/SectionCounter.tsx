"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Persistent HUD counter. Reads every [data-section] on the page and reports
 * which one you are in — the device that makes a long page feel like a
 * sequence of scenes rather than a stack of blocks.
 */
export default function SectionCounter() {
  const [index, setIndex] = useState(0);
  const [labels, setLabels] = useState<string[]>([]);
  const [visible, setVisible] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]"),
    );
    if (!nodes.length) return;

    setLabels(nodes.map((n) => n.dataset.section ?? ""));

    const triggers = nodes.map((node, i) =>
      ScrollTrigger.create({
        trigger: node,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && setIndex(i),
      }),
    );

    // Hide the HUD over the hero and the footer, show it through the body
    const vis = ScrollTrigger.create({
      trigger: document.body,
      start: "top -40%",
      end: "bottom bottom",
      onToggle: (self) => setVisible(self.isActive),
    });

    const progress = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        if (bar.current) {
          bar.current.style.transform = `scaleY(${self.progress})`;
        }
      },
    });

    return () => {
      triggers.forEach((t) => t.kill());
      vis.kill();
      progress.kill();
    };
  }, []);

  if (!labels.length) return null;

  const total = String(labels.length).padStart(2, "0");
  const current = String(index + 1).padStart(2, "0");

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4
                  transition-opacity duration-500 2xl:flex
                  ${visible ? "opacity-100" : "opacity-0"}`}
    >
      {/* Vertical scroll progress rail */}
      <span className="relative block h-28 w-px bg-white/10">
        <span
          ref={bar}
          className="absolute inset-x-0 top-0 block h-full origin-top bg-primary"
          style={{ transform: "scaleY(0)" }}
        />
      </span>

      <span className="t-mono flex items-baseline gap-1 text-white">
        <span className="text-primary">{current}</span>
        <span className="text-faint">/</span>
        <span className="text-faint">{total}</span>
      </span>

      <span
        className="t-label max-w-[9rem] text-right text-faint transition-opacity duration-300"
        key={labels[index]}
      >
        {labels[index]}
      </span>
    </div>
  );
}
