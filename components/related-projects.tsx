import Link from "next/link";
import data from "@/content/site.json";
import { ProjectCard } from "./project-card";
import { relatedProjects } from "@/lib/related-projects";
export function RelatedProjects({ projectId }: { projectId: string }) {
  const projects = relatedProjects(data.projects, projectId);
  return (
    <section className="block related-projects">
      <div className="row">
        <h2>Related projects</h2>
        <Link href="/projects">All projects →</Link>
      </div>
      <div className="cards news-grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
