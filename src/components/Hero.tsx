import { useParallax } from "@/hooks/useParallax";
import ParticleField from "./ParticleField";
import GlitchText from "./GlitchText";
import ScrambleText from "./ScrambleText";

const COMPANIES = ["Veritas AI", "Fieldwork Labs", "Meridian", "Synthos", "Orbix"];

export default function Hero() {
  const videoParallax = useParallax<HTMLDivElement>(0.15);
  const particleParallax = useParallax<HTMLDivElement>(0.2);
  const eyebrowParallax = useParallax<HTMLDivElement>(0.25);
  const headingParallax = useParallax<HTMLHeadingElement>(0.35);
  const subtextParallax = useParallax<HTMLParagraphElement>(0.45);
  const ctaParallax = useParallax<HTMLDivElement>(0.55);
  const proofParallax = useParallax<HTMLDivElement>(0.65);

  return (
    <section
      className="relative flex flex-col items-center text-center overflow-hidden"
      style={{ minHeight: "100vh", paddingTop: 120, paddingBottom: 90, paddingLeft: "1.5rem", paddingRight: "1.5rem" }}
    >
      {/* Layer 1: video background */}
      <div ref={videoParallax} className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwlXH07IWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.45)" }} />
      </div>

      {/* Layer 2: particle field */}
      <div ref={particleParallax} className="absolute inset-0 z-[1]">
        <ParticleField />
      </div>

      {/* Layer 3: content */}
      <div className="relative z-[2] flex flex-col items-center">
        <div ref={eyebrowParallax}>
          <span className="liquid-glass inline-block rounded-full px-4 py-2 text-xs uppercase tracking-widest text-primary">
            <ScrambleText triggerOnMount>Intelligent Infrastructure for the AI Era</ScrambleText>
          </span>
        </div>

        <h1
          ref={headingParallax}
          className="animate-fade-rise-delay font-display font-extrabold mt-8"
          style={{
            fontSize: "clamp(2.8rem, 8vw, 88px)",
            lineHeight: 0.92,
            letterSpacing: "-2.5px",
          }}
        >
          <span className="block">
            <GlitchText>Build what the</GlitchText>
          </span>
          <span
            className="block text-primary"
            style={{ textShadow: "0 0 40px rgba(0,210,255,0.35)" }}
          >
            <GlitchText>future runs on.</GlitchText>
          </span>
        </h1>

        <p
          ref={subtextParallax}
          className="animate-fade-rise-delay-2 mt-8 text-sm sm:text-base text-muted-foreground max-w-xl"
          style={{ lineHeight: 1.7 }}
        >
          We build the infrastructure layer that lets AI teams ship faster, scale smarter,
          and operate with full observability — from prototype to production.
        </p>

        <div ref={ctaParallax} className="animate-fade-rise-delay-3 mt-10 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#"
            className="liquid-glass rounded-full px-8 py-4 text-sm border border-primary/30 text-primary animate-glow-pulse cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
          >
            Start Building Free
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground hover:underline cursor-pointer transition-colors duration-200"
          >
            See how it works &rarr;
          </a>
        </div>

        <div ref={proofParallax} className="mt-14 flex flex-col items-center gap-4">
          <span className="text-xs text-muted-foreground">
            Trusted by 4,200+ engineering teams
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {COMPANIES.map((c) => (
              <span
                key={c}
                className="liquid-glass rounded-full px-4 py-1.5 text-xs text-muted-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
