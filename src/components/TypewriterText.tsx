import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface TypewriterTextProps {
  children: string;
  className?: string;
  speed?: number;
}

export default function TypewriterText({ children, className = "", speed = 60 }: TypewriterTextProps) {
  const [display, setDisplay] = useState("");
  const [complete, setComplete] = useState(false);
  const hasStarted = useRef(false);
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);

  useEffect(() => {
    if (!inView || hasStarted.current) return;
    hasStarted.current = true;

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplay(children.slice(0, i));
      if (i >= children.length) {
        clearInterval(interval);
        setComplete(true);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [inView, children, speed]);

  return (
    <span ref={ref} className={`${className} ${complete ? "cursor-blink-caret" : ""}`}>
      {display}
    </span>
  );
}
