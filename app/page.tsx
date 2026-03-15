import Link from "next/link";

const projects = [
  {
    title: "AI Chat App",
    description: "A real-time chat application powered by Claude API with Flutter frontend.",
    tech: ["Flutter", "FastAPI", "Claude API"],
    link: "#",
  },
  {
    title: "Task Manager",
    description: "Full-stack task management tool with authentication and real-time sync.",
    tech: ["Next.js", "Supabase", "Tailwind CSS"],
    link: "#",
  },
  {
    title: "Portfolio Website",
    description: "This very site! Built with Next.js and deployed on Vercel.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    link: "#",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="mb-4 inline-block rounded-full bg-blue-500/10 px-4 py-1.5 text-sm text-blue-400">
          Available for work
        </div>
        <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            Akash
          </span>
        </h1>
        <p className="mb-8 max-w-xl text-lg text-gray-400">
          Software Developer building AI-powered products with Flutter, Python &amp; Claude.
          Passionate about turning ideas into production-ready apps.
        </p>
        <div className="flex gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-gray-700 px-6 py-3 font-medium transition hover:border-gray-500"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* Skills Section */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">What I Work With</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {[
            "Flutter",
            "Python",
            "FastAPI",
            "Next.js",
            "Claude API",
            "LangGraph",
            "Supabase",
            "Tailwind CSS",
          ].map((skill) => (
            <div
              key={skill}
              className="rounded-lg border border-gray-800 bg-gray-900 px-4 py-3 text-center text-sm font-medium transition hover:border-blue-500/50"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Projects</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              className="group rounded-xl border border-gray-800 bg-gray-900 p-6 transition hover:border-blue-500/50"
            >
              <h3 className="mb-2 text-xl font-semibold group-hover:text-blue-400">
                {project.title}
              </h3>
              <p className="mb-4 text-sm text-gray-400">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-gray-800 px-2.5 py-1 text-xs text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-xl px-6 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold">Get In Touch</h2>
        <p className="mb-8 text-gray-400">
          Interested in working together? Feel free to reach out.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="mailto:your.email@example.com"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500"
          >
            Send Email
          </a>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-700 px-6 py-3 font-medium transition hover:border-gray-500"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-700 px-6 py-3 font-medium transition hover:border-gray-500"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Akash. Built with Next.js & Tailwind CSS. Deployed on Vercel.
      </footer>
    </main>
  );
}