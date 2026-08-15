import { useTilt } from "@/hooks/useTilt";
import SplitReveal from "./SplitReveal";
import TypewriterText from "./TypewriterText";

export default function FinalCTA() {
  const tiltRef = useTilt<HTMLDivElement>({ max: 3, glare: true, "max-glare": 0.04 });

  return (
    <section className="text-center" style={{ padding: "7rem 1.5rem" }}>
      <div
        ref={tiltRef}
        className="liquid-glass mx-auto rounded-[1.5rem]"
        style={{ maxWidth: "48rem", padding: "clamp(3rem, 6vw, 5rem)" }}
      >
        <span className="block text-xs uppercase tracking-widest text-primary mb-6">
          <TypewriterText>Get started today</TypewriterText>
        </span>
        <h2
          className="font-display font-extrabold"
          style={{ fontSize: "clamp(2rem, 5vw, 3rem)", letterSpacing: "-1.5px" }}
        >
          <SplitReveal>Your AI infrastructure ready in 5 minutes.</SplitReveal>
        </h2>
        <a
          href="#"
          className="inline-block liquid-glass rounded-full border border-primary/30 text-primary animate-glow-pulse cursor-pointer transition-transform duration-200 hover:scale-[1.03] mt-10"
          style={{ padding: "1rem 2.5rem" }}
        >
          Start Building Free
        </a>
      </div>
    </section>
  );
}
