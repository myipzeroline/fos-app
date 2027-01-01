"use client";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, X, Plus } from "lucide-react";
import { Photo } from "./photo";
import { sections, classify, type Project } from "@/lib/portfolio";
import { ProjectCard } from "./project-card";

export function Menu() {
  const [open, set] = useState(false);
  const [scrolled, scroll] = useState(false);
  const path = usePathname();
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => scroll(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div
      className="navigation"
      data-scroll={scrolled}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <button
        ref={button}
        className="menu"
        aria-controls="main-menu"
        onClick={() => set(!open)}
        aria-expanded={open}
      >
        Menu {open ? "−" : "+"}
      </button>
      <nav aria-label="Main" id="main-menu" className={open ? "open" : ""}>
        {sections.map((x) => {
          const url = "/" + x.toLowerCase();
          return (
            <Link
              onClick={() => set(false)}
              key={x}
              href={url}
              aria-current={
                path.split("/")[1] === x.toLowerCase() ? "page" : undefined
              }
            >
              {x}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
export function Gallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, set] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const move = (step: number) =>
    set((i) => (i + step + images.length) % images.length);
  if (!images.length) return null;
  return (
    <>
      <div className="gallery">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => {
              set(i);
              dialog.current?.showModal();
            }}
            aria-label={`Enlarge ${title}, image ${i + 1}`}
          >
            <Photo
              sizes="100vw"
              src={src}
              alt={`${title} — ${i + 1}`}
              loading="lazy"
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={title}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
        }}
      >
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <Photo sizes="100vw" src={images[active]} alt={title} />
        <div className="viewer">
          <button aria-label="Previous image" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            {active + 1} / {images.length}
          </span>
          <button aria-label="Next image" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </>
  );
}
export function Projects({ projects }: { projects: Project[] }) {
  const [discipline, select] = useState(""),
    [type, choose] = useState(""),
    [query, search] = useState("");
  const reset = () => {
    select("");
    choose("");
    search("");
  };
  const filtered = projects.filter((p) => {
    const d = classify(p);
    return (
      (!discipline || d.discipline === discipline) &&
      (!type || d.type === type) &&
      [p.title, p.location, d.type, d.discipline]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    );
  });
  function choices(
    label: string,
    options: string[],
    value: string,
    set: (s: string) => void,
  ) {
    return (
      <div role="group" aria-label={label}>
        {options.map((x) => (
          <button
            key={x}
            aria-pressed={value === x}
            onClick={() => set(value === x ? "" : x)}
          >
            {x}
          </button>
        ))}
      </div>
    );
  }
  return (
    <>
      <div className="filters">
        <button onClick={reset} aria-pressed={!discipline && !type && !query}>
          All
        </button>
        <div>
          {choices(
            "Discipline",
            [...new Set(projects.map((p) => classify(p).discipline))],
            discipline,
            select,
          )}
          {choices(
            "Project type",
            [...new Set(projects.map((p) => classify(p).type))].sort(),
            type,
            choose,
          )}
        </div>
        <label>
          <input
            id="search"
            aria-label="Search projects"
            placeholder="Search projects"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <Plus size={18} />
        </label>
      </div>
      <div className="cards">
        {filtered.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
      {!filtered.length && (
        <p role="status">
          No projects found. <button onClick={reset}>Clear filters</button>
        </p>
      )}
    </>
  );
}
