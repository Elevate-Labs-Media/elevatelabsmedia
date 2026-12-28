"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { journey } from "@/lib/journey";

gsap.registerPlugin(ScrollTrigger);

/**
 * Maps page scroll onto journey.progress (0..1). Renders nothing — it is
 * purely the bridge between the document scroll and the WebGL scene.
 */
export default function JourneyScroll() {
  const marker = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        journey.progress = self.progress;
      },
    });
    // set an initial value in case the page loads part-scrolled
    journey.progress = st.progress;
    return () => st.kill();
  });

  return <div ref={marker} aria-hidden="true" className="hidden" />;
}
