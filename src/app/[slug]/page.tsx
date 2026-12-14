import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectArtwork } from "@/components/project-artwork";
import { projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found | Elmahary Lab" };
  }

  return {
    title: `${project.name} — Concept Study`,
    description: project.description,
    openGraph: {
      title: `${project.name} — Elmahary Lab`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  if (!project) notFound();

  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="case-study">
      <section className="case-intro">
        <div className="page-shell">
          <Link className="back-link" href="/#work">
            <span aria-hidden="true">←</span> All projects
          </Link>
          <div className="case-heading">
            <p className="eyebrow"><span className="eyebrow-dot" />Concept study / {project.number}</p>
            <h1>{project.name}<span className="title-period">.</span></h1>
            <p className="case-lede">{project.description}</p>
            <p className="case-category">{project.category}</p>
          </div>
          <ProjectArtwork variant={project.visual} className="case-art" />
          <p className="visual-caption">An original visual interpretation of a project concept.</p>
        </div>
      </section>

      <section className="case-content page-shell">
        <div className="case-note">
          <span className="note-mark" aria-hidden="true">i</span>
          <p>
            This is a <strong>concept project</strong>. The page describes a proposed direction,
            not a shipped product, verified implementation, or measured result.
          </p>
        </div>
        <div className="case-overview">
          <p className="eyebrow">01 / The overview</p>
          <div>
            <h2>A practical idea,<br />thought through.</h2>
            <p>{project.overview}</p>
          </div>
        </div>
        <div className="case-columns">
          <article>
            <p className="eyebrow">02 / The opportunity</p>
            <h3>A problem worth making clearer.</h3>
            <p>{project.opportunity}</p>
          </article>
          <article>
            <p className="eyebrow">03 / The approach</p>
            <h3>Useful by design.</h3>
            <p>{project.approach}</p>
          </article>
        </div>
        <div className="case-features">
          <div>
            <p className="eyebrow">04 / In the concept</p>
            <h2>Considered<br />from the start.</h2>
          </div>
          <ul>
            {project.features.map((feature, index) => (
              <li key={feature}>
                <span>0{index + 1}</span>{feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="next-project">
          <p className="eyebrow">Continue exploring</p>
          <Link href={`/${nextProject.slug}`} className="next-project-link">
            <span>{nextProject.name}</span><span aria-hidden="true">↗</span>
          </Link>
          <Link className="all-projects-link" href="/#work">Back to selected concepts</Link>
        </div>
      </section>
    </main>
  );
}
