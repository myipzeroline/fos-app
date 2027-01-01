import type { Metadata } from "next";
import data from "@/content/site.json";
export function pageMetadata(path: string[]): Metadata {
  const [section, id] = path;
  const project =
    section === "projects" ? data.projects.find((p) => p.id === id) : undefined;
  const article =
    section === "news" || section === "press"
      ? data[section].find((p) => p.slug === id)
      : undefined;
  const person =
    section === "practice" || section === "people"
      ? data.practice.people.find((p) => p.slug === id)
      : undefined;
  const item = project || article || person;
  const title =
    item?.title ||
    (id === "services"
      ? "Our disciplines"
      : section.charAt(0).toUpperCase() + section.slice(1));
  const text = item?.html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const description = project
    ? `${project.title} — ${project.category}. ${project.location}. ${project.facts.find((f) => f.label === "Status")?.value || ""} Architecture by Foundry of Space.`
    : text?.slice(0, 180) ||
      `Explore ${title.toLowerCase()} at Foundry of Space, a Bangkok-based architecture, interior and master planning practice.`;
  const image = project
    ? `/social/project-${project.id}.jpg`
    : article
      ? `/social/${section}-${article.slug}.jpg`
      : "/social/home.jpg";
  const url = "/" + path.join("/");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "Foundry of Space",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
