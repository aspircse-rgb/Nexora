import { useInView } from "@/hooks/useInView";
import ScrambleText from "./ScrambleText";
import SplitReveal from "./SplitReveal";

const STEPS = [
  {
    num: "01",
    icon: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=48&h=48&fit=crop",
    title: "Connect your models",
    desc: "Add any LLM provider via our unified API. OpenAI, Anthropic, Gemini, Mistral, or self-hosted.",
  },
  {
    num: "02",
    icon: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=48&h=48&fit=crop",
    title: "Define your routing rules",
    desc: "Set fallback chains, cost caps, and latency thresholds in a single config file.",
  },
  {
    num: "03",
    icon: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=48&h=48&fit=crop",
    title: "Deploy to the edge",
    desc: "Push to 40+ global regions with one CLI command. Zero downtime deploys.",
  },
  {
    num: "04",
    icon: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=48&h=48&fit=crop",
    title: "Monitor & optimize",
    desc: "Real-time dashboards, automated alerts, and weekly AI health reports in your inbox.",
  },
];

function StepRow({ step, index }: { step: (typeof STEPS)[number]; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      className="flex gap-6 py-8"
      style={{
        borderTop: index === 0 ? "none" : "1px dashed hsl(220, 14%, 18%)",
        opacity: inView ? 1 : 0,
        animation: inView ? `slide-in-left 0.7s ease-out ${index * 0.15}s both` : "none",
      }}
    >
      <div className="flex flex-col items-center gap-3" style={{ width: 80, flexShrink: 0 }}>
        <span
          className="font-display font-extrabold text-primary"
          style={{ fontSize: "3.5rem", opacity: 0.2, lineHeight: 1 }}
        >
          {step.num}
        </span>
        <img
          src={step.icon}
          alt=""
          width={48}
          height={48}
          loading="lazy"
          className="rounded-lg"
          style={{ filter: "grayscale(1) opacity(0.6)" }}
        />
      </div>
      <div>
        <h3 className="font-display font-bold" style={{ fontSize: "1.2rem" }}>
          {step.title}
        </h3>
        <p className="text-sm text-muted-foreground mt-2" style={{ lineHeight: 1.65 }}>
          {step.desc}
        </p>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="max-w-[48rem] mx-auto" style={{ padding: "6rem 1.5rem" }}>
      <span className="text-xs uppercase tracking-widest text-primary">
        <ScrambleText>Workflow</ScrambleText>
      </span>
      <h2 className="font-display font-extrabold mt-4" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
        <SplitReveal>From zero to production in minutes</SplitReveal>
      </h2>

      <div className="mt-10">
        {STEPS.map((s, i) => (
          <StepRow key={s.num} step={s} index={i} />
        ))}
      </div>
    </section>
  );
}
