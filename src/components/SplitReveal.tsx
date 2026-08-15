import type { CSSProperties } from "react";
import { useInView } from "@/hooks/useInView";

interface SplitRevealProps {
  children: string;
  className?: string;
  style?: CSSProperties;
  stagger?: number;
}

export default function SplitReveal({ children, className = "", style, stagger = 0.08 }: SplitRevealProps) {
  const { ref, inView } = useInView<HTMLHeadingElement>(0.3);
  const words = children.split(" ");

  return (
    <span ref={ref} className={className} style={{ ...style, display: "inline" }}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "top",
            marginRight: "0.28em",
          }}
        >
          <span
            style={{
              display: "inline-block",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(40px)",
              transition: `opacity 0.7s ease-out ${i * stagger}s, transform 0.7s ease-out ${i * stagger}s`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}
