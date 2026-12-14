import Link from "next/link";
import { cacheLife } from "next/cache";

const projects = [
  {
    id: "01",
    name: "InsightFlow",
    category: "Quantitative Analysis + AI",
    description:
      "An AI-assisted sales & performance dashboard that turns raw business data into clear forecasts and actionable insights for small businesses.",
  },
  {
    id: "02",
    name: "ClipForge",
    category: "Video Editing + AI Automation",
    description:
      "An automated system that takes long-form videos and generates short, captioned clips optimized for Instagram, TikTok, and YouTube Shorts.",
  },
  {
    id: "03",
    name: "AutoOps",
    category: "AI Automation",
    description:
      "A low-code automation suite that connects Google Sheets, email, and messaging apps to handle repetitive business tasks without manual work.",
  },
  {
    id: "04",
    name: "PulseTrack",
    category: "Quantitative Analysis",
    description:
      "A data analysis system that tracks and visualizes key performance metrics for content creators and small brands, revealing what actually drives growth.",
  },
];

const services = [
  {
    number: "01",
    title: "Quantitative Analysis",
    description:
      "Turning raw numbers into clear decisions. Data cleaning, modeling, forecasting, and insight generation that businesses can actually act on.",
  },
  {
    number: "02",
    title: "Video Editing",
    description:
      "Clean, purposeful storytelling through video. From long-form content to short-form clips optimized for modern platforms.",
  },
  {
    number: "03",
    title: "AI Automation",
    description:
      "Building practical AI-assisted workflows that remove repetitive work and free up time for higher-value tasks.",
  },
];

async function CurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Home() {
  return (
    <div className="min-h-screen bg-[#0b1220] text-slate-100">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/60 bg-[#0b1220]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            <span className="text-blue-400">Elmahary</span> Lab
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-white transition">
              About
            </a>
            <a href="#work" className="hover:text-white transition">
              Work
            </a>
            <a href="#services" className="hover:text-white transition">
              Services
            </a>
            <a
              href="#contact"
              className="rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-500 transition"
            >
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center px-6 pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-blue-400">
            Lagos, Nigeria
          </p>
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Elmahary{" "}
            <span className="bg-gradient-to-r from-blue-400 to-blue-200 bg-clip-text text-transparent">
              Lab
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 sm:text-xl leading-relaxed">
            Multidisciplinary digital professional combining analytical thinking,
            creative production, and AI-assisted workflows to solve practical
            problems.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#work"
              className="rounded-full bg-blue-600 px-8 py-3.5 text-sm font-medium text-white hover:bg-blue-500 transition"
            >
              View selected work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-slate-600 px-8 py-3.5 text-sm font-medium text-slate-200 hover:border-slate-400 hover:text-white transition"
            >
              Let&apos;s talk
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-slate-800/60 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-400">
                About
              </p>
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Hi, I&apos;m Abdulmalik Abduljeleel
              </h2>
              <p className="text-slate-300 leading-relaxed">
                I work at the intersection of data, content, and automation. My
                approach is practical: understand the problem, apply the right
                mix of analysis, creative production, and AI tools, then deliver
                something that actually moves the needle.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <p className="mb-2 text-sm text-slate-400">Focus</p>
                <p className="font-medium">
                  Quantitative Analysis · Video Editing · AI Automation
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <p className="mb-2 text-sm text-slate-400">Base</p>
                <p className="font-medium">Lagos, Nigeria — working worldwide</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:col-span-2">
                <p className="mb-2 text-sm text-slate-400">Approach</p>
                <p className="font-medium">
                  Analytical thinking + Creative production + AI-assisted
                  workflows
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="border-t border-slate-800/60 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-400">
              Selected Work
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Concept projects
            </h2>
            <p className="mt-3 max-w-xl text-slate-400">
              A selection of practical systems and tools designed to demonstrate
              real-world problem solving across analysis, video, and automation.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group rounded-2xl border border-slate-800 bg-slate-900/30 p-8 transition hover:border-blue-500/40 hover:bg-slate-900/50"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-400">
                    {project.id} / 04
                  </span>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                    {project.category}
                  </span>
                </div>
                <h3 className="mb-3 text-2xl font-semibold tracking-tight group-hover:text-blue-300 transition">
                  {project.name}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-slate-800/60 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-400">
              Services
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              What I do
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <div key={service.number} className="relative">
                <span className="mb-4 block text-4xl font-bold text-slate-800">
                  {service.number}
                </span>
                <h3 className="mb-3 text-xl font-semibold">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-slate-800/60 px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-400">
            Get in touch
          </p>
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Got a problem to solve?
          </h2>
          <p className="mb-10 text-lg text-slate-300">
            Whether it&apos;s data that needs clarity, content that needs
            production, or processes that need automation — let&apos;s talk.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:elmaharyalmaliky15@gmail.com"
              className="rounded-full bg-blue-600 px-8 py-3.5 text-sm font-medium text-white hover:bg-blue-500 transition"
            >
              Email me
            </a>
            <a
              href="https://www.linkedin.com/in/abduljeleel-akintomiwa-abdulmalik-38286a3a5"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-600 px-8 py-3.5 text-sm font-medium text-slate-200 hover:border-slate-400 hover:text-white transition"
            >
              LinkedIn
            </a>
          </div>

          <p className="mt-12 text-sm text-slate-500">
            elmaharyalmaliky15@gmail.com
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© {await CurrentYear()} Elmahary Lab. All rights reserved.</p>
          <p>Built with care in Lagos, Nigeria.</p>
        </div>
      </footer>
    </div>
  );
}
