import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About | ${site.name}`,
  description: `About ${site.name} — ${site.role} at ${site.university}.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <p className="section-label">About</p>
        <h1>Learning systems by building them.</h1>
        <p>
          I like turning ideas into working interfaces, small systems, and applied experiments —
          especially where software meets AI, vision, and human interaction.
        </p>
      </section>

      <div className="about-grid">
        <div className="about-body">
          <p>
            I&apos;m {site.name}, a {site.role.toLowerCase()} at {site.university}. My current
            focus sits across AI / ML, computer vision, and web engineering — shipping things I can
            put in front of people, then refining them.
          </p>
          <p>
            Recent work includes Rigor (pose-based fitness feedback), SmartHR (an authenticated HR
            dashboard), and DemenCure (cognitive training with progress tracking). The through-line
            is simple: prototype, test, refine.
          </p>
          <p>
            Outside coursework I keep a tight loop between research and implementation — reading
            just enough to unblock the next build, then learning the rest from the product under my
            fingers.
          </p>
          <p>
            <Link href={`mailto:${site.email}`}>Email me</Link>
            {" · "}
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            {" · "}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
        </div>

        <aside>
          <div className="photo-frame" style={{ marginBottom: "1.25rem", maxWidth: 420 }}>
            <Image
              src="/images/profile.jpg"
              alt={site.name}
              width={640}
              height={800}
              className="photo"
            />
          </div>
          <div className="about-facts">
            <dl>
              <div>
                <dt>Name</dt>
                <dd>{site.name}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{site.role}</dd>
              </div>
              <div>
                <dt>University</dt>
                <dd>{site.university}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{site.location}</dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={site.github} target="_blank" rel="noopener noreferrer">
                    {site.githubHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <Footer />
    </>
  );
}
