"use client";

import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

const groups = [
  { label: "Programming", items: site.stack.programming },
  { label: "AI and ML", items: site.stack.aiAndMl },
  { label: "Databases", items: site.stack.databases },
  { label: "Web development", items: site.stack.webDevelopment },
  { label: "Backend development", items: site.stack.backendDevelopment },
  { label: "Development tools", items: site.stack.developmentTools },
] as const;

export function StackSection() {
  return (
    <section className="stack-section" id="stack" aria-labelledby="stack-heading">
      <Reveal>
        <header className="stack-header">
          <h2 id="stack-heading" className="section-label">
            Working Toolset
          </h2>
        </header>
      </Reveal>

      <div className="stack-grid">
        {groups.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.05} className="stack-card">
            <div className="stack-card-top">
              <span className="stack-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{group.label}</h3>
            </div>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
