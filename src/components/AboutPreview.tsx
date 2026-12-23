"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function AboutPreview() {
  return (
    <section className="about-preview" aria-labelledby="about-preview-heading">
      <Reveal className="about-preview-inner">
        <h2 id="about-preview-heading" className="section-label">
          About
        </h2>
        <p className="about-intro">
          Computer Science &amp; Technology student at {site.university} exploring how software
          meets AI, vision, and human interaction — by shipping small systems that people can
          actually use.
        </p>
        <p className="about-role">
          {site.role} · Based in {site.location}
        </p>
        <Link className="about-more" href="/about">
          <span>More About Me</span>
          <span aria-hidden="true">→</span>
        </Link>
      </Reveal>
    </section>
  );
}
