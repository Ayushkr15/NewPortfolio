import { ArrowRight, ArrowUpRight, Clock3, Mail } from "lucide-react";
import Link from "next/link";
import { IstClock } from "@/components/ist-clock";
import { ProjectDiagram } from "@/components/project-diagram";
import { TechTags } from "@/components/tech-tags";
import { Button } from "@/components/ui/button";
import { site, type Project } from "@/content";

function Hero() {
  const { hero, pitch, links } = site;
  return (
    <section className="hero" aria-labelledby="name">
      <div>
        <p className="eyebrow hero-kicker">{hero.kicker}</p>
        <h1 id="name" className="hero-title">
          <span>{hero.nameFirstLine}</span>{" "}
          <span>
            {hero.nameLastLine}
            <span className="hero-stop" aria-hidden="true">
              .
            </span>
          </span>
        </h1>
        <p className="hero-pitch">{pitch}</p>
        <div className="hero-links">
          <Button asChild className="hero-email">
            <a href={links.email.href}>
              <Mail size={16} aria-hidden="true" />
              {links.email.label}
            </a>
          </Button>
          {[links.linkedin, links.github].map(({ label, href }) => (
            <Button
              key={href}
              asChild
              variant="outline"
              className="hero-social"
            >
              <a href={href}>
                {label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </Button>
          ))}
        </div>
      </div>
      <div className="hero-index">
        <p className="eyebrow">{hero.indexLabel}</p>
        <dl>
          {hero.index.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function RoleStrip() {
  const { role, links } = site;
  return (
    <div className="role-strip">
      <div className="role-description">
        <span className="role-dot" aria-hidden="true" />
        <div>
          <p className="eyebrow">{role.label}</p>
          <p className="role-title">{role.title}</p>
        </div>
      </div>
      <div className="role-location">
        <span>{role.location}</span>
        <span className="clock-pair">
          <Clock3 size={14} aria-hidden="true" />
          <IstClock label={role.clockLabel} fallback={role.timezone} />
        </span>
      </div>
      <a className="role-contact" href={links.email.href}>
        {role.contact}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const { slug, diagram, status } = project;
  const overview = (
    <div>
      <p className="project-summary">{project.summary}</p>
      <p className="project-role">{project.contribution}</p>
      <TechTags items={project.tags} />
    </div>
  );
  return (
    <article
      className={`project ${diagram ? "project-featured" : "project-compact"}`}
      id={slug}
      aria-labelledby={`${slug}-title`}
    >
      <div className="project-info">
        <div className="project-meta">
          <p className="eyebrow">
            <span className="project-number" aria-hidden="true">
              {project.number}
            </span>{" "}
            {project.category}
          </p>
          {status && <span className="project-status">{status}</span>}
        </div>
        <h3 id={`${slug}-title`}>
          <Link href={`/work/${slug}`} className="project-link">
            {project.name}
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </h3>
        {diagram && overview}
      </div>
      {diagram ? (
        <ProjectDiagram diagram={diagram} number={project.number} />
      ) : (
        overview
      )}
    </article>
  );
}

function SelectedWork() {
  const { work } = site;
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <p className="eyebrow section-kicker">{work.kicker}</p>
      <h2 id="work-title" className="section-title">
        {work.title}
      </h2>
      <div className="project-index">
        {work.projects.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
      <div className="more-work">
        <h3>{work.more.title}</h3>
        <ul className="more-grid" role="list">
          {work.more.projects.map(({ name, summary, tags, href }) => (
            <li key={href}>
              <a className="more-link" href={href}>
                {name}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <p>{summary}</p>
              <TechTags items={tags} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Publications() {
  const { research } = site;
  return (
    <section
      id="publications"
      className="publications"
      aria-labelledby="publications-title"
    >
      <h2 id="publications-title" className="section-title">
        {research.title}
      </h2>
      <ul className="publication-list" role="list">
        {research.papers.map(({ title, authors, citation, summary, href }) => (
          <li key={href}>
            <p className="eyebrow section-kicker">{citation}</p>
            <h3>
              <a href={href} className="more-link">
                {title}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </h3>
            <p className="publication-authors">{authors.join(", ")}</p>
            <p>{summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function About() {
  const { background } = site;
  const { experience, education, skills } = background;
  return (
    <section id="about" className="background" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title">
        {background.title}
      </h2>
      <p className="background-intro">{background.intro}</p>
      <div className="background-grid">
        <div>
          <h3 className="eyebrow section-kicker">{experience.label}</h3>
          <p className="background-name">{experience.title}</p>
          <ul className="experience-points">
            {experience.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow section-kicker">{education.label}</h3>
          <p className="background-name">{education.school}</p>
          <p>{education.degree}</p>
          <p>{education.coursework}</p>
          <a className="more-link" href={education.certification.href}>
            {education.certification.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="background-skills">
        <h3 className="eyebrow section-kicker">{skills.label}</h3>
        <dl className="skills-grid">
          {skills.groups.map(({ label, items }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <TechTags items={items} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="frame">
      <Hero />
      <RoleStrip />
      <SelectedWork />
      <Publications />
      <About />
    </main>
  );
}
