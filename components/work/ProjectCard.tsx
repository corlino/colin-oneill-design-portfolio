import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block h-full overflow-hidden rounded-card border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="aspect-[25/18] overflow-hidden bg-bg-muted">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="space-y-2 p-6">
        <h3 className="text-xl font-medium">{project.title}</h3>
        <p className="text-fg-muted">{project.summary}</p>
        <p className="text-sm text-fg-subtle">
          {project.company} · {project.year}
        </p>
      </div>
    </Link>
  );
}
