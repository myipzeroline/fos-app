import { Photo } from "./photo";
import Link from "next/link";
import data from "@/content/site.json";
import awards from "@/content/recognition.json";
import studio from "@/content/studio.json";

export function Details() {
  return (
    <p>
      <a href="mailto:office@fos.co.th">office@fos.co.th</a>
      <br />
      <a href="tel:+6626195656">{data.contact.phone}</a>
    </p>
  );
}
export function ProjectEnquiry() {
  return (
    <section className="block">
      <p className="eyebrow">Work with FOS</p>
      <div className="contact-row">
        <h2>Discuss your next project.</h2>
        <p>
          Share your location, project type, approximate scale and programme
          with our Bangkok office.
        </p>
        <Details />
      </div>
    </section>
  );
}
export function Join() {
  return (
    <section className="block">
      <p className="eyebrow">Join FOS team</p>
      <div className="join">
        <Photo
          src={data.practice.officeImages[3]}
          alt="Foundry of Space office in Ari"
        />
        <div>
          <h2>Make great works together.</h2>
          <p>
            We’re always looking for driven, talented architects and designers
            to join our team. If you care deeply about inspirational and joyful
            spaces, we’d love to see your portfolio.
          </p>
          <p>
            Please complete our application form and send it with your CV and
            portfolio [max 10 MB] to{" "}
            <a className="email" href="mailto:job@fos.co.th">
              job@fos.co.th
            </a>
            .
          </p>
          <a download href={data.contact.application}>
            Download application form ↓
          </a>
        </div>
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <>
      <ProjectEnquiry />
      <section className="block">
        <p className="eyebrow">Visit FOS office</p>
        <div className="contact-row">
          <h2>Welcome to our foundry.</h2>
          <p>
            We are located in one of the lushest, loveliest neighbourhoods in
            the capital.
          </p>
          <div>
            <strong>Foundry of Space Co., Ltd.</strong>
            <p>{data.contact.address}</p>
            <a href={data.contact.map}>View location map →</a>
          </div>
        </div>
      </section>
      <Join />
    </>
  );
}
export function Recognition() {
  return (
    <section className="block">
      <h2>Selected Awards</h2>
      {awards.map((a) => (
        <div className="award" key={a.title}>
          <span>{a.year}</span>
          <div>
            {a.title}
            <small>{a.distinction}</small>
          </div>
          <Link href={"/projects/" + a.projectId}>Mega Foodwalk</Link>
          <Link
            href={
              "/news/" +
              data.news.find((n) => n.slug.startsWith(a.newsPrefix))!.slug
            }
          >
            Read announcement →
          </Link>
        </div>
      ))}
    </section>
  );
}
export function Work({
  id,
  index = 0,
  caption = true,
}: {
  id: string;
  index?: number;
  caption?: boolean;
}) {
  const p = data.projects.find((p) => p.id === id)!;
  return (
    <Link className="work" href={"/projects/" + id}>
      <div className="frame">
        <Photo
          sizes="(max-width: 760px) 100vw, 70vw"
          src={index ? p.images[index - 1] || p.image : p.image}
          alt={p.title}
        />
      </div>
      {caption && <small>{p.title}</small>}
    </Link>
  );
}
export function Expertise({ menu = false }: { menu?: boolean }) {
  return (
    <div className="cards expertise">
      {studio.disciplines.sections.map((s) => {
        const p = data.projects.find((p) => p.id === s.ids[0])!;
        return (
          <Link
            key={s.name}
            href={(menu ? "" : "/disciplines") + "#" + s.name.toLowerCase()}
          >
            {!menu && <h3>{s.name}</h3>}
            <div className="frame">
              <Photo src={p.image} alt={p.title} />
            </div>
            {menu ? (
              <h3>{s.name}</h3>
            ) : (
              <>
                <h4>{p.title}</h4>
                <small>
                  {s.name === "Masterplan" ? "Masterplan" : "Retail"} /{" "}
                  {p.location}
                </small>
              </>
            )}
          </Link>
        );
      })}
    </div>
  );
}
export function NewsGrid({
  section = "news",
  limit,
}: {
  section?: "press" | "news";
  limit?: number;
}) {
  return (
    <div className="cards news-grid">
      {data[section].slice(0, limit).map((n) => (
        <Link key={n.slug} href={"/" + section + "/" + n.slug}>
          <div className="frame">
            <Photo src={n.images[0]} alt={n.title} />
          </div>
          <small>{n.date || "Publication"}</small>
          <h2>{n.title}</h2>
        </Link>
      ))}
    </div>
  );
}
