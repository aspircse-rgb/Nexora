import { useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";

interface TiltOptions {
  max?: number;
  speed?: number;
  glare?: boolean;
  "max-glare"?: number;
  perspective?: number;
  scale?: number;
}

export function useTilt<T extends HTMLElement = HTMLDivElement>(options: TiltOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) return; // disable on mobile
    if (!ref.current) return;

    VanillaTilt.init(ref.current, {
      max: 8,
      speed: 400,
      glare: true,
      "max-glare": 0.08,
      perspective: 1000,
      scale: 1.02,
      ...options,
    });

    const el = ref.current as any;
    return () => {
      if (el?.vanillaTilt) el.vanillaTilt.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
