import { useEffect, useRef } from "react";

/**
 * Applies a translateY(scrollY * speed) transform to the returned ref's
 * element as the user scrolls. Disabled on mobile viewports.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(speed: number) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) return; // disabled on mobile
    if (!ref.current) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      if (!ref.current) return;
      const y = window.scrollY * speed;
      ref.current.style.transform = `translateY(${y}px)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return ref;
}
