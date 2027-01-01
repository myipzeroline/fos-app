import Link from "next/link";
import { Photo } from "./photo";
import { Recognition, ProjectEnquiry, Join, Work, Expertise } from "./company";
import { about, office, people, disciplines, jay } from "@/content/studio.json";
import data from "@/content/site.json";

export function About() {
  return (
    <>
      <div id="anchor1" className="about-cover">
        <Work id="103" caption={false} />
      </div>
      <div className="editorial">
        <p className="lead">{about.lead}</p>
        <div className="half">
          <Work id="76" />
        </div>
        <div className="copy">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="pair">
          <Work id="104" />
          <Work id="102" />
        </div>
        <p className="quote">{about.belief}</p>
        <Work id="101" />
        <p className="quote">{about.aspire}</p>
        {about.principles.map(([title, copy, id]) => {
          const p = data.projects.find((p) => p.id === id)!;
          return (
            <section key={title} className="principle">
              <h2>{title}</h2>
              <p>{copy}</p>
              <Photo src={p.images[1] || p.image} alt={p.title} />
            </section>
          );
        })}
      </div>
      <Recognition />
      <section className="block">
        <h2>Clients</h2>
        <p>{about.clientsIntro}</p>
        <ul className="clients">
          {about.clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
      <ProjectEnquiry />
    </>
  );
}
export function Disciplines() {
  return (
    <>
      <p className="summary">{disciplines.summary}</p>
      <Expertise menu />
      {disciplines.sections.map(({ name, copy, ids }, i) => (
        <section
          className={"discipline block " + (i === 1 ? "reverse" : "")}
          key={name}
          id={name.toLowerCase()}
        >
          <div className="description">
            <div>
              <h2>{name}</h2>
              {copy.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Work id={ids[0]} />
          </div>
          <div className="pair">
            <Work id={ids[1]} index={i === 2 ? 1 : 0} />
            <Work id={ids[2]} index={i === 2 ? 2 : 0} />
          </div>
        </section>
      ))}
      <ProjectEnquiry />
    </>
  );
}
export function People() {
  return (
    <>
      <div className="team" id="anchor3">
        {people.map((p) => {
          const portrait = (
            <>
              <div className="frame">
                <Photo
                  src={p.image}
                  sizes="(max-width:700px) 45vw, 25vw"
                  alt={p.name}
                />
              </div>
              <h2>
                {p.name}
                {p.profile ? " →" : ""}
              </h2>
              <small>{p.role}</small>
            </>
          );
          return p.profile ? (
            <Link href={"/people/" + p.slug} key={p.slug}>
              {portrait}
            </Link>
          ) : (
            <div key={p.slug}>{portrait}</div>
          );
        })}
      </div>
      <div id="office" className="office">
        {office.images.map((src, i) => (
          <div key={src}>
            <Photo
              src={src}
              alt={
                [
                  "FOS office in Ari",
                  "Reception",
                  "Studio entrance",
                  "Design studio",
                  "Team workspace",
                  "Studio staircase",
                  "Backyard",
                ][i]
              }
            />
            {[0, 1, 3].includes(i) && (
              <p>{office.copy[[0, 1, 3].indexOf(i)]}</p>
            )}
          </div>
        ))}
      </div>
      <Join />
    </>
  );
}
export function Profile({ slug }: { slug: string }) {
  const person = data.practice.people.find((p) => p.slug === slug)!;
  const p = people.find((p) => p.slug === slug);
  return (
    <>
      <div className="profile">
        <Photo src={p?.image || person.image} alt={p?.name || person.title} />
        <div>
          <h1>{p?.name || person.title}</h1>
          {slug === "makakrai" ? (
            <>
              <p>Founder and Principal Architect</p>
              <p className="degree">{jay.degree}</p>
              {jay.bio.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </>
          ) : (
            <>
              {p && <p>{p.role}</p>}
              <div
                className="prose"
                dangerouslySetInnerHTML={{
                  __html: p
                    ? person.html.replace(/^<p>.*?<\/p>/, "")
                    : person.html,
                }}
              />
            </>
          )}
        </div>
      </div>
      <Link className="back" href="/people">
        ← Back to People
      </Link>
    </>
  );
}
