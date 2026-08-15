import { memo, useEffect, useState } from "react";

const NAV_LINKS = ["Platform", "Solutions", "Pricing", "Docs", "Company"];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled ? "liquid-glass border-b border-white/[0.06]" : ""
      }`}
    >
      <nav className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className="font-display font-extrabold text-foreground"
            style={{ fontSize: "1.35rem" }}
          >
            Nexora&trade;
          </span>
          <span className="liquid-glass rounded-full px-3 py-1 text-xs text-primary">
            AI-Powered
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden sm:inline text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Sign in
          </a>
          <a
            href="#"
            className="liquid-glass rounded-full px-5 py-2 text-sm border border-primary/30 text-primary animate-glow-pulse cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
          >
            Get Started Free
          </a>
        </div>
      </nav>
    </header>
  );
}

export default memo(Navbar);
