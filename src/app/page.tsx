const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "APIs",
  "Testing",
  "Docker",
  "Git",
];

const projects = [
  {
    title: "API service",
    description:
      "REST backend with auth, validation, and structured logging—built for clarity and easy deployment.",
    href: "#contact",
  },
  {
    title: "Dashboard UI",
    description:
      "Responsive internal tools: tables, filters, and accessible components with a consistent design system.",
    href: "#contact",
  },
  {
    title: "Automation",
    description:
      "CI-friendly scripts and containers so environments stay repeatable from laptop to production.",
    href: "#contact",
  },
];

export default function Home() {
  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-10 border-b border-zinc-200/80 bg-zinc-50/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90">
        <nav
          className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4"
          aria-label="Primary"
        >
          <a
            href="#top"
            className="font-mono text-sm font-medium tracking-tight text-zinc-800 dark:text-zinc-200"
          >
            &lt;dev /&gt;
          </a>
          <ul className="flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              <a href="#about" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                About
              </a>
            </li>
            <li>
              <a href="#work" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Work
              </a>
            </li>
            <li>
              <a href="#contact" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-3xl px-6 pb-24 pt-16 sm:pt-20">
        <section className="mb-20 sm:mb-28" aria-labelledby="intro-heading">
          <p className="mb-3 font-mono text-sm text-emerald-700 dark:text-emerald-400">
            Hello, I&apos;m
          </p>
          <h1
            id="intro-heading"
            className="mb-4 text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            Your name
          </h1>
          <p className="mb-8 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            I build reliable web software—clear interfaces, solid backends, and deployments that are
            easy to operate.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
              View work
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:border-zinc-400 hover:bg-zinc-100/80 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
            >
              Get in touch
            </a>
          </div>
        </section>

        <section id="about" className="mb-20 scroll-mt-24 sm:mb-28" aria-labelledby="about-heading">
          <h2
            id="about-heading"
            className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-500"
          >
            About
          </h2>
          <p className="max-w-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
            I enjoy turning messy problems into small, testable pieces—whether that&apos;s a
            customer-facing feature, an internal tool, or the glue that keeps releases smooth.
            This site is a single page on purpose: one place to see who I am and how to reach me.
          </p>
        </section>

        <section className="mb-20 sm:mb-28" aria-labelledby="skills-heading">
          <h2
            id="skills-heading"
            className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-500"
          >
            Skills
          </h2>
          <ul className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <li key={s}>
                <span className="inline-block rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  {s}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="mb-20 scroll-mt-24 sm:mb-28" aria-labelledby="work-heading">
          <h2
            id="work-heading"
            className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-500"
          >
            Selected work
          </h2>
          <ul className="space-y-6">
            {projects.map((p) => (
              <li key={p.title}>
                <a
                  href={p.href}
                  className="block rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700"
                >
                  <h3 className="mb-2 font-medium text-zinc-900 dark:text-zinc-100">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {p.description}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="scroll-mt-24" aria-labelledby="contact-heading">
          <h2
            id="contact-heading"
            className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-500"
          >
            Contact
          </h2>
          <p className="mb-6 max-w-xl text-zinc-600 dark:text-zinc-400">
            Open to interesting roles and collaborations. Replace the links below with yours.
          </p>
          <ul className="space-y-2 font-mono text-sm">
            <li>
              <a
                href="mailto:you@example.com"
                className="text-emerald-700 underline decoration-emerald-700/30 underline-offset-4 transition hover:decoration-emerald-700 dark:text-emerald-400 dark:decoration-emerald-400/30 dark:hover:decoration-emerald-400"
              >
                you@example.com
              </a>
            </li>
            <li>
              <a
                href="https://github.com"
                className="text-zinc-700 underline decoration-zinc-400 underline-offset-4 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
                rel="noopener noreferrer"
                target="_blank"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com"
                className="text-zinc-700 underline decoration-zinc-400 underline-offset-4 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
                rel="noopener noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="border-t border-zinc-200 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        <p>© {new Date().getFullYear()} · Built with Next.js</p>
      </footer>
    </div>
  );
}
