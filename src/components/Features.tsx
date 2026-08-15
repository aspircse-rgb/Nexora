import { useInView } from "@/hooks/useInView";
import { useTilt } from "@/hooks/useTilt";
import ScrambleText from "./ScrambleText";
import SplitReveal from "./SplitReveal";

const ICONS: Record<string, React.ReactElement> = {
  hex: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M16 3l11.3 6.5v13L16 29 4.7 22.5v-13L16 3z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="16" r="4.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  trend: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M4 24l7-8 6 5 11-14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 6h7v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  lock: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect x="7" y="14" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 14v-3a5 5 0 0110 0v3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="20" r="1.6" fill="currentColor" />
    </svg>
  ),
  circles: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="7" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  edge: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M4 20l7-11 6 7 4-6 7 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 26h24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  code: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M11 9L4 16l7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 9l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const FEATURES = [
  {
    icon: "hex",
    title: "Realtime Observability",
    desc: "Monitor every model call, latency spike, and cost event as it happens — with zero instrumentation overhead.",
  },
  {
    icon: "trend",
    title: "Intelligent Routing",
    desc: "Dynamically route requests to the best-performing model based on cost, speed, and task complexity.",
  },
  {
    icon: "lock",
    title: "Zero-Trust Security",
    desc: "End-to-end encryption, RBAC, SOC 2 Type II, and audit logs baked into every API call.",
  },
  {
    icon: "circles",
    title: "Model Versioning",
    desc: "Deploy, rollback, and A/B test model versions without touching your application code.",
  },
  {
    icon: "edge",
    title: "Edge Inference",
    desc: "Run inference at the network edge in 40+ regions with <20ms p99 latency worldwide.",
  },
  {
    icon: "code",
    title: "Unified SDK",
    desc: "One SDK. Every major language. OpenAI-compatible API — drop-in for existing projects.",
  },
];

function FeatureCard({ icon, title, desc, index }: { icon: string; title: string; desc: string; index: number }) {
  const tiltRef = useTilt<HTMLDivElement>({ max: 8, glare: true, "max-glare": 0.08 });
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        animation: inView ? `float-up 0.8s ease-out ${index * 0.1}s both` : "none",
      }}
    >
      <div
        ref={tiltRef}
        className="liquid-glass rounded-lg p-7 h-full border border-transparent hover:border-primary/20 transition-colors duration-300"
      >
        <div className="text-primary mb-5">{ICONS[icon]}</div>
        <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.6 }}>
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section
      className="relative"
      style={{ background: "rgba(9,11,15,0.8)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          opacity: 0.03,
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-[72rem] mx-auto" style={{ padding: "6rem 1.5rem" }}>
        <span className="text-xs uppercase tracking-widest text-primary">
          <ScrambleText>Platform</ScrambleText>
        </span>
        <h2 className="font-display font-extrabold mt-4" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
          <SplitReveal>Everything your AI stack needs</SplitReveal>
        </h2>

        <div
          className="grid gap-5 mt-14"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}
        >
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} index={i} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
