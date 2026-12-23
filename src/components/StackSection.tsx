"use client";

import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

const groups = [
  { label: "Languages", items: site.stack.languages },
  { label: "Frontend", items: site.stack.frontend },
  { label: "Tools", items: site.stack.tools },
] as const;

export function StackSection() {
  return (
    <section className="stack-section" id="stack" aria-labelledby="stack-heading">
      <Reveal>
        <header className="stack-header">
          <h2 id="stack-heading" className="section-label">
            Working Toolset
          </h2>
          <p className="stack-note">No inflated percentages. Just what is in the workflow right now.</p>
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

      <Reveal delay={0.12} className="focus-row">
        <p className="section-label">Current Focus</p>
        <div className="focus-chips">
          {site.focus.map((item, i) => (
            <span key={item} className="focus-chip">
              <span className="focus-num">{String(i + 1).padStart(2, "0")}</span>
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
