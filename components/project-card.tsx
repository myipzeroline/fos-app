import Link from "next/link";
import { Photo } from "./photo";
import { classify, type Project } from "@/lib/portfolio";
export function ProjectCard({
  project: p,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const { type, discipline } = classify(p);
  const meta = [...new Set([discipline, type, p.location])]
    .filter(Boolean)
    .join(" / ");
  return (
    <Link className="project-card" href={"/projects/" + p.id}>
      <div className="frame">
        <Photo
          src={p.image}
          sizes={
            featured
              ? "(max-width: 700px) 92vw, 68vw"
              : "(max-width: 700px) 92vw, 33vw"
          }
          alt={p.title}
        />
      </div>
      <div className="caption">
        <h2>{p.title}</h2>
        <p>{featured ? [type, p.location].join(" / ") : meta}</p>
      </div>
    </Link>
  );
}
