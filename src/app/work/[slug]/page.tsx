import type { Metadata } from "next";
import { clsx } from "clsx";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { getProject, projects, site } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: site.title };
  return {
    title: `${project.name} | ${site.name}`,
    description: project.statement,
  };
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <article className="project-page">
        <Link href="/#work" className="back-link">
          ← Back to work
        </Link>
        <Suspense fallback={<ProjectLoading />}>
          <ProjectContent params={params} />
        </Suspense>
      </article>
      <Footer />
    </>
  );
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <p className="section-label">{project.categories}</p>
      <h1>{project.name}</h1>
      <p className="project-page-summary">{project.summary}</p>

      <div className="project-actions">
        {project.live ? (
          <a className="btn btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">
            Live demo ↗
          </a>
        ) : null}
        {project.github ? (
          <a className="btn" href={project.github} target="_blank" rel="noopener noreferrer">
            Source ↗
          </a>
        ) : null}
      </div>

      <div className="project-page-cover" style={{ background: project.coverTone }}>
        <Image
          src={project.cover}
          alt={`${project.name} cover`}
          width={1600}
          height={900}
          className={clsx(
            "project-cover",
            project.coverFit === "contain" && "project-cover-contain",
          )}
          priority
        />
      </div>

      <div className="project-details">
        <div>
          <h2>Highlights</h2>
          <ul>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Stack</h2>
          <div className="chip-row">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function ProjectLoading() {
  return (
    <div role="status">
      <p className="project-page-summary">Loading project details…</p>
      <div className="project-page-cover project-loading-cover" aria-hidden="true" />
    </div>
  );
}
