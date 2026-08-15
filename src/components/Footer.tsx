import { memo } from "react";

const COLUMNS = [
  {
    title: "Product",
    links: ["Platform", "Edge Inference", "Observability", "Routing", "SDK", "Pricing"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Press", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "GDPR", "Status"],
  },
];

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div
        className="max-w-[80rem] mx-auto grid gap-12"
        style={{
          padding: "3rem 1.5rem 2.5rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
        }}
      >
        <div>
          <span className="font-display font-extrabold text-lg">Nexora&trade;</span>
          <img
            src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=120&h=40&fit=crop"
            alt=""
            loading="lazy"
            className="mt-3"
            style={{ mixBlendMode: "screen", opacity: 0.4 }}
          />
          <p className="text-xs text-muted-foreground mt-3">
            AI infrastructure that scales with your ambition.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="font-display font-bold text-sm mb-4">{col.title}</h4>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        className="max-w-[80rem] mx-auto flex flex-col sm:flex-row justify-between gap-4"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "1.5rem 1.5rem 0",
          marginBottom: "1.5rem",
        }}
      >
        <span className="text-xs text-muted-foreground">
          &copy; 2026 Nexora, Inc. All rights reserved.
        </span>
        <div className="flex gap-5">
          {["Status", "Privacy", "Terms"].map((l) => (
            <a
              key={l}
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
