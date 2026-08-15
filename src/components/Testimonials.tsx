import { useInView } from "@/hooks/useInView";
import { useTilt } from "@/hooks/useTilt";
import SplitReveal from "./SplitReveal";

const TESTIMONIALS = [
  {
    quote:
      "We replaced three separate tools with Nexora and cut our infra bill by 40%. The observability alone is worth it.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face",
    name: "Sarah Chen",
    role: "Staff ML Engineer · Veritas AI",
  },
  {
    quote:
      "The routing intelligence is genuinely magic. It picked the right model for each task before we even knew which one to pick.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    name: "Marcus Webb",
    role: "CTO · Fieldwork Labs",
  },
  {
    quote:
      "SOC 2, HIPAA, sub-20ms latency — Nexora was the only platform that checked every box for our enterprise clients.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face",
    name: "Priya Nair",
    role: "Head of Platform · Meridian Health",
  },
];

function TestimonialCard({ t, index }: { t: (typeof TESTIMONIALS)[number]; index: number }) {
  const tiltRef = useTilt<HTMLDivElement>({ max: 5, "max-glare": 0.05 });
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        animation: inView ? `float-up 0.8s ease-out ${index * 0.15}s both` : "none",
      }}
    >
      <div ref={tiltRef} className="liquid-glass rounded-lg p-7 flex flex-col h-full">
        <span
          className="font-display font-extrabold text-primary"
          style={{ fontSize: "4rem", opacity: 0.3, lineHeight: 1 }}
        >
          &ldquo;
        </span>
        <p className="italic text-sm flex-1" style={{ lineHeight: 1.7 }}>
          {t.quote}
        </p>
        <div className="flex items-center gap-3 mt-6">
          <img
            src={t.avatar}
            alt={t.name}
            width={40}
            height={40}
            loading="lazy"
            className="rounded-full"
          />
          <div>
            <div className="font-display font-semibold" style={{ fontSize: "0.875rem" }}>
              {t.name}
            </div>
            <div className="text-xs text-muted-foreground">{t.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section style={{ background: "rgba(220,220,220,0.02)" }}>
      <div className="max-w-[72rem] mx-auto" style={{ padding: "5rem 1.5rem" }}>
        <h2
          className="font-display font-extrabold text-center"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
        >
          <SplitReveal>What teams are saying</SplitReveal>
        </h2>

        <div
          className="grid gap-5 mt-14"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
