import { RelatedProjects } from "@/components/related-projects";
import { pageMetadata } from "@/lib/page-metadata";
import { Photo } from "@/components/photo";
import { Contact, NewsGrid } from "@/components/company";
import { About, Disciplines, People, Profile } from "@/components/studio";
import data from "@/content/site.json";
import studio from "@/content/studio.json";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { Gallery, Projects } from "@/components/interactive";
import { classify } from "@/lib/portfolio";
import { routes } from "@/lib/routes";

export function generateStaticParams() {
  return routes.map((p) => ({ path: p.split("/") }));
}
export const dynamicParams = false;
type Props = { params: Promise<{ path: string[] }> };
export async function generateMetadata({ params }: Props) {
  const { path } = await params;
  return pageMetadata(path);
}

function Narrative({ html }: { html: string }) {
  const clean = html
    .replace(/^(\s*<br\s*\/?>)+/i, "")
    .replace(/(<br\s*\/?>\s*)+$/i, "")
    .trim()
    .replace(/<\/p>(?:\s*<br\s*\/?>)*\s*<p>/gi, "</p><p>")
    .replace(/(<br\s*\/?>\s*){2,}/gi, "</p><p>");
  if (!clean.replace(/<[^>]*>|[.\s]/g, "")) return null;
  const end = clean.indexOf("</p>") + 4;
  const more =
    end > 3 &&
    clean
      .slice(end)
      .replace(/<[^>]*>/g, "")
      .trim();
  return (
    <div className="prose">
      <h2 className="eyebrow">Design narrative</h2>
      <div
        dangerouslySetInnerHTML={{ __html: more ? clean.slice(0, end) : clean }}
      />
      {more && (
        <details>
          <summary>
            <span>Read more +</span>
            <span>Read less −</span>
          </summary>
          <div
            dangerouslySetInnerHTML={{
              __html: clean.slice(end).replace(/^(\s*<br\s*\/?>)+/i, ""),
            }}
          />
        </details>
      )}
    </div>
  );
}
function ProjectDetail({ id }: { id: string }) {
  const p = data.projects.find((p) => p.id === id)!;
  const { discipline, type } = classify(p);
  const title = p.title || "Project " + id;
  return (
    <>
      <h1 className="project-title">{title}</h1>
      <p className="subtitle">
        {[discipline, type, p.location].filter(Boolean).join(" / ")}
      </p>
      <Photo
        className="detail-hero"
        sizes="100vw"
        loading="eager"
        src={p.images[0] || p.image}
        alt={title}
      />
      <nav className="case-nav" aria-label="Project sections">
        {!!p.facts.length && <a href="#overview">Overview</a>}
        <a href="#gallery">Gallery</a>
      </nav>
      {!!p.facts.length && (
        <section className="detail-copy block" id="overview">
          <div>
            <h2 className="eyebrow">Project overview</h2>
            <dl>
              {p.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Narrative html={p.html} />
        </section>
      )}
      <section id="gallery">
        <h2>Gallery</h2>
        <Gallery images={p.images} title={title} />
      </section>
      <RelatedProjects projectId={p.id} />
    </>
  );
}
export default async function Page({ params }: Props) {
  const { path } = await params;
  let [section, id] = path;
  if (!routes.includes(path.join("/"))) notFound();
  if (section === "practice") {
    if (!id) permanentRedirect("/about");
    if (id === "services") permanentRedirect("/disciplines");
    if (studio.people.some((p) => p.slug === id && p.profile))
      permanentRedirect("/people/" + id);
    section = "people";
  }
  let title = "",
    body;
  if (section === "projects") {
    if (id) body = <ProjectDetail id={id} />;
    else {
      title = "Spaces for inspiration and meaningful experiences";
      body = (
        <Projects
          projects={data.projects
            .filter((p) => p.listed && p.title)
            .map(({ id, title, category, image, location }) => ({
              id,
              title,
              category,
              image,
              location,
            }))}
        />
      );
    }
  } else if (section === "news" || section === "press") {
    if (id) {
      const n = data[section].find((n) => n.slug === id)!;
      title = n.title;
      body = (
        <>
          <p className="eyebrow">{n.date}</p>
          <div className="prose" dangerouslySetInnerHTML={{ __html: n.html }} />
          <Gallery images={n.images} title={title} />
          <Link href={"/" + section} className="back">
            ← All {section}
          </Link>
        </>
      );
    } else {
      title =
        section === "news"
          ? "Notes from our foundry"
          : "In print. In conversation.";
      body = <NewsGrid section={section} />;
    }
  } else if (section === "about") {
    title = studio.about.aboutTitle;
    body = <About />;
  } else if (section === "disciplines") {
    title = studio.disciplines.intro;
    body = <Disciplines />;
  } else if (section === "people") {
    if (id) body = <Profile slug={id} />;
    else {
      title = studio.peopleTitle;
      body = <People />;
    }
  } else {
    title = "Let's bring your vision to life, together.";
    body = <Contact />;
  }
  return (
    <article className={"wrap page " + section}>
      <p className="label">
        <Link href={"/" + section}>{section}</Link>
      </p>
      {title && <h1>{title}</h1>}
      {body}
    </article>
  );
}
