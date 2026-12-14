import { cacheLife } from "next/cache";
import Link from "next/link";
import { ProjectArtwork } from "@/components/project-artwork";
import { SiteNav } from "@/components/site-nav";
import { projects } from "@/lib/projects";

async function CurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const capabilities = [
  {
    number: "01",
    title: "Quantitative analysis",
    detail: "Data cleaning, modeling, forecasting, and insight generation that supports clearer decisions.",
  },
  {
    number: "02",
    title: "Video editing",
    detail: "Purposeful video storytelling, from long-form content to short-form clips for modern platforms.",
  },
  {
    number: "03",
    title: "AI automation",
    detail: "Practical AI-assisted workflows that reduce repetitive work and make room for higher-value tasks.",
  },
];

export default async function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteNav />
      <main id="main">
        <section className="hero-section">
          <div className="hero-grid page-shell">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" />Independent digital practice <span className="eyebrow-divider">/</span> Lagos, Nigeria</p>
              <h1>Good ideas,<br />made <span className="accent-word">useful<span className="title-period">.</span></span></h1>
              <p className="hero-description">
                I bring analytical thinking, creative production, and AI-assisted workflows together to solve practical problems.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">Explore selected work <span aria-hidden="true">↘</span></a>
                <a className="text-link" href="mailto:elmaharyalmaliky15@gmail.com">Have a project in mind? <span aria-hidden="true">↗</span></a>
              </div>
              <p className="hero-caption">Independent by nature. Thoughtful by design.</p>
            </div>
            <div className="hero-visual">
              <ProjectArtwork variant="hero" />
              <span className="visual-index">EL / 01</span>
            </div>
          </div>
          <div className="hero-bottom page-shell">
            <span>Strategy <span aria-hidden="true">·</span> Making <span aria-hidden="true">·</span> Useful things</span>
            <a href="#about">Scroll to explore <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="work-section section-shell" id="work">
          <div className="section-heading page-shell">
            <div>
              <p className="eyebrow"><span className="eyebrow-dot" />A few ideas, in focus</p>
              <h2>Selected <span className="serif-word">concepts.</span></h2>
            </div>
            <p className="section-intro">
              Four practical starting points exploring data, video, and automation. Each is a concept—not a claim of shipped work.
            </p>
          </div>
          <div className="project-list page-shell">
            {projects.map((project, index) => (
              <Link className={`project-card project-card-${index + 1}`} href={`/${project.slug}`} key={project.slug}>
                <div className="project-image-wrap">
                  <ProjectArtwork variant={project.visual} />
                  <span className="project-open" aria-hidden="true">↗</span>
                </div>
                <div className="project-info">
                  <div className="project-title-line">
                    <span className="project-number">{project.number} / 04</span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <div className="project-name-line">
                    <h3>{project.name}<span className="title-period">.</span></h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="project-status">Concept study</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="manifesto-section section-shell" id="about">
          <div className="manifesto-inner page-shell">
            <p className="eyebrow"><span className="eyebrow-dot" />A little about the practice</p>
            <div className="manifesto-content">
              <h2>Technology is only interesting when it makes <span>something better.</span></h2>
              <div className="manifesto-aside">
                <p>
                  I&apos;m Abdulmalik Abduljeleel. I work where data, content, and automation meet—starting with the real problem, choosing the right tools, and keeping the outcome useful.
                </p>
                <p>
                  No noise for noise&apos;s sake. Just thoughtful digital solutions, shaped with care and a practical point of view.
                </p>
                <a className="text-link" href="mailto:elmaharyalmaliky15@gmail.com">Ask me about my approach <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className="manifesto-foot">
              <span>01 — Understand the problem</span>
              <span>02 — Make the right thing</span>
              <span>03 — Keep it useful</span>
            </div>
          </div>
        </section>

        <section className="capabilities-section section-shell" id="services">
          <div className="capabilities-layout page-shell">
            <div className="capabilities-heading">
              <p className="eyebrow"><span className="eyebrow-dot" />What I bring to the table</p>
              <h2>Different tools.<br /><span className="serif-word">One purpose.</span></h2>
              <p>Practical capabilities, brought together around the problem at hand.</p>
            </div>
            <div className="capability-list">
              {capabilities.map((capability) => (
                <article className="capability-item" key={capability.number}>
                  <span className="capability-number">{capability.number}</span>
                  <div>
                    <h3>{capability.title}</h3>
                    <p>{capability.detail}</p>
                  </div>
                  <span className="capability-mark" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-inner page-shell">
            <p className="eyebrow"><span className="eyebrow-dot" />Have something worth making?</p>
            <h2>Let&apos;s make<br /><span className="serif-word">it matter.</span></h2>
            <div className="contact-bottom">
              <p>Have a challenge, a question, or an idea you want to explore? I&apos;d like to hear about it.</p>
              <div className="contact-actions">
                <a className="button button-primary" href="mailto:elmaharyalmaliky15@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="https://www.linkedin.com/in/abduljeleel-akintomiwa-abdulmalik-38286a3a5" target="_blank" rel="noopener noreferrer">Find me on LinkedIn <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <span className="contact-orbit orbit-one" aria-hidden="true" />
            <span className="contact-orbit orbit-two" aria-hidden="true" />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner page-shell">
          <Link className="wordmark" href="/" aria-label="Elmahary Lab home">
            <span className="wordmark-mark" aria-hidden="true">E</span>
            <span>Elmahary <span className="wordmark-light">Lab</span></span>
          </Link>
          <p>Independent digital practice <span aria-hidden="true">·</span> Lagos, Nigeria</p>
          <p>© {await CurrentYear()} Elmahary Lab</p>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
