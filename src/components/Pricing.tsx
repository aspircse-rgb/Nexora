import { Check } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { useTilt } from "@/hooks/useTilt";
import GradientFlowText from "./GradientFlowText";
import SplitReveal from "./SplitReveal";

const TIERS = [
  {
    name: "Starter",
    badge: "Free forever",
    price: "$0",
    period: "/mo",
    features: ["1M API calls/mo", "3 model providers", "Community support", "Basic analytics"],
    cta: "Start Free",
    featured: false,
  },
  {
    name: "Growth",
    badge: "Most Popular",
    price: "$149",
    period: "/mo",
    features: [
      "Everything in Starter",
      "50M API calls/mo",
      "Unlimited providers",
      "Priority support",
      "Full observability",
      "Edge inference",
    ],
    cta: "Start 14-day Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    badge: null,
    price: "Custom",
    period: "",
    features: [
      "Unlimited everything",
      "Dedicated infra",
      "SLA guarantee",
      "HIPAA / SOC 2",
      "Onboarding engineer",
    ],
    cta: "Talk to Sales",
    featured: false,
  },
];

function PricingCard({ tier, index }: { tier: (typeof TIERS)[number]; index: number }) {
  const tiltRef = useTilt<HTMLDivElement>({ max: 6 });
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        animation: inView ? `float-up 0.8s ease-out ${index * 0.15}s both` : "none",
      }}
    >
      <div
        ref={tiltRef}
        className="liquid-glass rounded-lg p-8 flex flex-col h-full"
        style={
          tier.featured
            ? { border: "1px solid rgba(0,210,255,0.3)", boxShadow: "0 0 30px rgba(0,210,255,0.08)" }
            : undefined
        }
      >
        {tier.badge && (
          <span
            className={`self-start rounded-full px-3 py-1 text-xs mb-5 ${
              tier.featured
                ? "liquid-glass text-primary animate-glow-pulse"
                : "text-muted-foreground bg-white/[0.04]"
            }`}
          >
            {tier.badge}
          </span>
        )}

        <div className="flex items-end gap-1 mb-6">
          {tier.price.startsWith("$") ? (
            <span className="font-display font-extrabold text-4xl">
              <GradientFlowText>{tier.price}</GradientFlowText>
            </span>
          ) : (
            <span className="font-display font-extrabold text-4xl text-foreground">{tier.price}</span>
          )}
          {tier.period && <span className="text-sm text-muted-foreground mb-1">{tier.period}</span>}
        </div>

        <ul className="flex flex-col gap-3 flex-1">
          {tier.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <Check className="text-primary shrink-0 mt-0.5" size={16} />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <a
          href="#"
          className={`mt-8 text-center text-sm py-3 rounded-full cursor-pointer transition-transform duration-200 hover:scale-[1.03] ${
            tier.featured
              ? "bg-primary text-primary-foreground"
              : "border border-white/[0.14] text-foreground"
          }`}
        >
          {tier.cta}
        </a>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <section className="max-w-[60rem] mx-auto" style={{ padding: "6rem 1.5rem" }}>
      <h2
        className="font-display font-extrabold text-center"
        style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
      >
        <SplitReveal>Simple, transparent pricing</SplitReveal>
      </h2>
      <p className="text-center text-sm text-muted-foreground mt-4">
        Start free. Scale as you grow. No hidden fees, no vendor lock-in.
      </p>

      <div
        className="grid gap-5 mt-14 items-stretch"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}
      >
        {TIERS.map((t, i) => (
          <PricingCard key={t.name} tier={t} index={i} />
        ))}
      </div>
    </section>
  );
}
