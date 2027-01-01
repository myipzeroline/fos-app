import slides from "@/content/hero-slides.json";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { ProjectCard } from "@/components/project-card";
import { Photo } from "@/components/photo";
import Link from "next/link";
import { Expertise, NewsGrid, ProjectEnquiry } from "@/components/company";
import data from "@/content/site.json";
import { home, office } from "@/content/studio.json";
export default function Home() {
  return (
    <>
      <HeroSlideshow slides={slides} />
      <div className="wrap">
        <section className="intro">
          <h2>{home.headline}</h2>
          <p>{home.intro}</p>
          <Link href="/about">About FOS →</Link>
        </section>
        <section className="block">
          <div className="row">
            <h2>Featured Projects</h2>
            <Link href="/projects">View all projects →</Link>
          </div>
          <div className="featured">
            {home.featured.map((id) => (
              <ProjectCard
                featured
                key={id}
                project={data.projects.find((p) => p.id === id)!}
              />
            ))}
          </div>
        </section>
        <section className="block">
          <div className="row">
            <h2>
              <Link href="/disciplines">Disciplines</Link>
            </h2>
            <p>{home.expertise}</p>
          </div>
          <Expertise />
        </section>
        <section className="block">
          <h2>
            <Link href="/about">About</Link>
          </h2>
          <div className="about-summary">
            <h3>
              Inventive spaces.
              <br />
              Meaningful experiences.
            </h3>
            <p>{home.about}</p>
          </div>
          <div className="office-pair">
            {office.images.slice(0, 2).map((src) => (
              <Link href="/people#office" key={src} className="frame">
                <Photo src={src} alt="Visit the FOS office" />
              </Link>
            ))}
          </div>
        </section>
        <section className="block">
          <div className="row">
            <h2>News</h2>
            <Link href="/news">View all news →</Link>
          </div>
          <NewsGrid limit={3} />
        </section>
        <ProjectEnquiry />
      </div>
    </>
  );
}
