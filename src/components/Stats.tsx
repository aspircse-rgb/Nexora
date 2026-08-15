import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/hooks/useCountUp";
import GradientFlowText from "./GradientFlowText";
import SplitReveal from "./SplitReveal";

interface Stat {
  target: number;
  format: (v: number) => string;
  label: string;
}

const STATS: Stat[] = [
  { target: 4.2, format: (v) => `${v.toFixed(1)}B+`, label: "API calls monthly" },
  { target: 99.99, format: (v) => `${v.toFixed(2)}%`, label: "Uptime SLA" },
  { target: 18, format: (v) => `<${Math.round(v)}ms`, label: "Median latency" },
  { target: 4200, format: (v) => `${Math.round(v).toLocaleString()}+`, label: "Teams worldwide" },
];

function StatItem({ stat, start }: { stat: Stat; start: boolean }) {
  const { value, done } = useCountUp(stat.target, start);
  const [bounced, setBounced] = useState(false);

  useEffect(() => {
    if (done && !bounced) setBounced(true);
  }, [done, bounced]);

  return (
    <div className="text-center">
      <div
        className={`font-display font-extrabold ${bounced ? "animate-counter-bounce" : ""}`}
        style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", letterSpacing: "-1.5px" }}
      >
        <GradientFlowText>{stat.format(value)}</GradientFlowText>
      </div>
      <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
    </div>
  );
}

export default function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);

  return (
    <section
      ref={ref}
      className="relative"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    >
      <div className="max-w-[72rem] mx-auto text-center" style={{ padding: "5rem 1.5rem" }}>
        <h2 className="font-display font-extrabold" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
          <SplitReveal>Numbers that matter</SplitReveal>
        </h2>

        <style>{`@media (min-width: 768px) { .stats-grid { grid-template-columns: repeat(4, 1fr) !important; } }`}</style>
        <div
          className="stats-grid grid gap-x-8 gap-y-12 mt-14"
          style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
        >
          {STATS.map((s) => (
            <StatItem key={s.label} stat={s} start={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
