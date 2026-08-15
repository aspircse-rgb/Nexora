import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface ScrambleTextProps {
  children: string;
  className?: string;
  triggerOnMount?: boolean;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$";
const DURATION = 800;
const FRAME_MS = 30;

export default function ScrambleText({ children, className = "", triggerOnMount = false }: ScrambleTextProps) {
  const [display, setDisplay] = useState(children);
  const hasRun = useRef(false);
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);

  const shouldRun = triggerOnMount || inView;

  useEffect(() => {
    if (!shouldRun || hasRun.current) return;
    hasRun.current = true;

    const original = children;
    const totalFrames = Math.ceil(DURATION / FRAME_MS);
    let frame = 0;

    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const revealCount = Math.floor(progress * original.length);

      const next = original
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i < revealCount) return original[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplay(next);

      if (frame >= totalFrames) {
        setDisplay(original);
        clearInterval(interval);
      }
    }, FRAME_MS);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldRun]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
