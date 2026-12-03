import { ProjectCard } from "@/components/work/ProjectCard";
import { relatedProjects } from "@/lib/projects";

export function RelatedProjects({ slug }: { slug: string }) {
  return (
    <section className="border-t border-border bg-bg-subtle py-16">
      <div className="container-page">
        <h2 className="mb-8 text-2xl font-medium">Other case studies</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {relatedProjects(slug).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
