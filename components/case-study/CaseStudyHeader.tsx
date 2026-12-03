import Image from "next/image";
import type { Project } from "@/lib/projects";

export function CaseStudyHeader({ project }: { project: Project }) {
  const meta = [
    { label: "Duration", value: project.duration },
    { label: "Role", value: project.role },
    { label: "Tools", value: project.tools.join(", ") },
    ...(project.team ? [{ label: "Team", value: project.team }] : []),
  ];

  return (
    <header>
      <Image
        src={project.hero.src}
        alt={project.hero.alt}
        width={project.hero.width}
        height={project.hero.height}
        sizes="100vw"
        priority
        className="h-auto w-full"
      />
      <div className="container-page py-16">
        <p className="mb-4 text-lg text-fg-subtle">
          {project.company} · {project.year}
        </p>
        <h1 className="mb-6 text-4xl font-semibold leading-tight md:text-5xl">{project.title}</h1>
        <p className="container-prose mb-10 text-xl font-medium text-fg-muted">{project.tagline}</p>
        <dl className="grid gap-x-10 gap-y-4 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="text-sm font-semibold uppercase tracking-widest text-fg-subtle">{m.label}</dt>
              <dd className="mt-1 text-lg">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
