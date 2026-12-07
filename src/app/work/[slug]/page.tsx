import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectDiagram } from "@/components/project-diagram";
import { TechTags } from "@/components/tech-tags";
import { site } from "@/content";

import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return site.work.projects.map((project) => ({ slug: project.slug }));
}

function getProject(slug: string) {
  return site.work.projects.find((project) => project.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.name} — ${site.name}`,
    description: project.summary,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { detail } = site.work;
  const diagram = project.diagram;

  return (
    <main id="main" tabIndex={-1} className={`frame ${styles.main}`}>
      <Link href="/#work" className={styles.backLink}>
        <ArrowLeft size={15} aria-hidden="true" />
        {detail.back}
      </Link>

      <article className={styles.article} aria-labelledby="project-heading">
        <header className={styles.header}>
          <p className="eyebrow">
            <span className="project-number" aria-hidden="true">
              {project.number}
            </span>{" "}
            {project.category}
          </p>
          <div className={styles.titleRow}>
            <h1 id="project-heading" className={styles.title}>
              {project.name}
            </h1>
            {project.status ? (
              <span className={styles.status}>{project.status}</span>
            ) : null}
          </div>
          <p className={styles.summary}>{project.summary}</p>
        </header>

        <div className={styles.grid}>
          <div className={styles.body}>
            <section aria-labelledby="contribution-heading">
              <h2
                id="contribution-heading"
                className={`eyebrow ${styles.sectionLabel}`}
              >
                {detail.contribution}
              </h2>
              <p className={styles.sectionBody}>{project.contribution}</p>
            </section>

            <section aria-labelledby="note-heading">
              <h2 id="note-heading" className={`eyebrow ${styles.sectionLabel}`}>
                {detail.technicalNote}
              </h2>
              <p className={styles.sectionBody}>{project.notes}</p>
            </section>

            <section aria-labelledby="tags-heading">
              <h2
                id="tags-heading"
                className={`eyebrow ${styles.sectionLabel}`}
              >
                {detail.tags}
              </h2>
              <TechTags items={project.tags} />
            </section>

            {project.sources && project.sources.length > 0 ? (
              <section aria-labelledby="sources-heading">
                <h2
                  id="sources-heading"
                  className={`eyebrow ${styles.sectionLabel}`}
                >
                  {detail.sources}
                </h2>
                <ul className={styles.sources}>
                  {project.sources.map(({ label, href }) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {label}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {diagram ? (
            <ProjectDiagram diagram={diagram} number={project.number} />
          ) : null}
        </div>
      </article>
    </main>
  );
}
