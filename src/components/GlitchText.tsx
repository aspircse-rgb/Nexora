import { useEffect, useRef, useState } from "react";

interface GlitchTextProps {
  children: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

export default function GlitchText({ children, className = "", as = "span" }: GlitchTextProps) {
  const [glitching, setGlitching] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setGlitching(true);
      timeoutRef.current = setTimeout(() => setGlitching(false), 850);
    }, 600);

    return () => {
      clearTimeout(startTimer);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const trigger = () => {
    setGlitching(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setGlitching(false), 850);
  };

  const Tag = as as any;

  return (
    <Tag
      data-text={children}
      onMouseEnter={trigger}
      className={`glitch-text ${glitching ? "glitching" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
