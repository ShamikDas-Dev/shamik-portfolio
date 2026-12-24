"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { clsx } from "clsx";
import { motion } from "framer-motion";
import { projects } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function SelectedWork() {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <section className="work-section" id="work" aria-labelledby="work-heading">
      <Reveal>
        <header className="work-header">
          <h2 id="work-heading" className="section-label">
            Selected Work
          </h2>
          <div className="view-toggle" role="group" aria-label="Project layout">
            <button
              type="button"
              className={clsx("view-btn", view === "grid" && "active")}
              aria-pressed={view === "grid"}
              aria-label="Grid view"
              onClick={() => setView("grid")}
            >
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <rect x="2" y="2" width="7" height="7" rx="1.5" />
                <rect x="11" y="2" width="7" height="7" rx="1.5" />
                <rect x="2" y="11" width="7" height="7" rx="1.5" />
                <rect x="11" y="11" width="7" height="7" rx="1.5" />
              </svg>
            </button>
            <button
              type="button"
              className={clsx("view-btn", view === "list" && "active")}
              aria-pressed={view === "list"}
              aria-label="List view"
              onClick={() => setView("list")}
            >
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <rect x="2" y="3" width="16" height="3.5" rx="1.25" />
                <rect x="2" y="8.25" width="16" height="3.5" rx="1.25" />
                <rect x="2" y="13.5" width="16" height="3.5" rx="1.25" />
              </svg>
            </button>
          </div>
        </header>
      </Reveal>

      <div className={clsx("project-list", view === "grid" ? "is-grid" : "is-list")} role="list">
        {projects.map((project, i) => (
          <div key={project.slug} role="listitem" className="project-item">
            <Reveal className="project-reveal" delay={i * 0.08} y={36}>
              <article
                className={clsx(
                  "project",
                  view === "grid" ? "project-grid" : "project-list-row",
                )}
              >
                <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="project-media"
                    aria-label={`Open ${project.name}`}
                    style={{ background: project.coverTone }}
                  >
                    <Image
                      src={project.cover}
                      alt={`${project.name} cover`}
                      width={1200}
                      height={900}
                      className={clsx(
                        "project-cover",
                        project.coverFit === "contain" && "project-cover-contain",
                      )}
                    />
                  </Link>
                </motion.div>
                <div className="project-content">
                  <div className="project-meta">
                    <span>{project.categories}</span>
                    <span className="project-status">{project.status}</span>
                  </div>
                  <h3 className="project-statement">
                    <Link href={`/work/${project.slug}`}>{project.statement}</Link>
                  </h3>
                  <Link href={`/work/${project.slug}`} className="project-view">
                    View Project <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
