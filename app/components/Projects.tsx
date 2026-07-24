const projects = [
  {
    title: "SI Instalasi & Monitoring ISP PASSNET",
    role: "Modul Master Data — tim 3 orang",
    description:
      "Membangun modul Master Data (Area, POP, OLT, ODP, ONT) mulai dari relasi database, server action, hingga tampilan CRUD yang konsisten dengan standar UI tim.",
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "shadcn/ui"],
  },
  // tambahkan project lain di sini
];

export default function Projects() {
  return (
    <section id="projects" className="border-b border-ink-line py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="code-label mb-4">// projects.tsx</p>
        <h2 className="font-display text-4xl text-paper">Proyek</h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-ink-line bg-ink-soft p-6"
            >
              <h3 className="font-display text-xl text-paper">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-gold-soft">
                {project.role}
              </p>
              <p className="mt-4 font-body text-sm leading-relaxed text-paper-muted">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-ink-line px-3 py-1 font-mono text-xs text-paper-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}