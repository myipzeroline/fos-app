"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Photo } from "./photo";
type Slide = {
  src: string;
  projectId: string;
  title: string;
  category: string;
  location: string;
};
export function HeroSlideshow({ slides }: { slides: Slide[] }) {
  const images = slides.map((slide) => slide.src);
  const [active, setActive] = useState(0),
    [paused, setPaused] = useState(false),
    [hover, setHover] = useState(false),
    [focused, setFocused] = useState(false),
    [hidden, setHidden] = useState(false),
    [reduced, setReduced] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const advance = (direction: number) =>
    setActive((i) => (i + direction + images.length) % images.length);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    const visibility = () => setHidden(document.hidden);
    update();
    visibility();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  useEffect(() => {
    if (paused || hover || focused || hidden || reduced || images.length < 2)
      return;
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % images.length),
      6000,
    );
    return () => clearTimeout(timer);
  }, [active, paused, hover, focused, hidden, reduced, images.length]);
  return (
    <section
      className="opening-project"
      aria-label="FOS featured architecture"
      aria-roledescription="carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className="opening-image slideshow"
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = e.changedTouches[0].clientX - start.x,
            dy = e.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
            setPaused(true);
            advance(dx < 0 ? 1 : -1);
          }
        }}
      >
        {images.map((src, i) => {
          const nearby =
            i === active ||
            i === (active + 1) % images.length ||
            i === (active + images.length - 1) % images.length;
          return nearby ? (
            <div
              key={src}
              className={"hero-slide" + (i === active ? " is-active" : "")}
              aria-hidden={i !== active}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${images.length}`}
            >
              <Photo
                src={src}
                sizes="100vw"
                loading="eager"
                fetchPriority={i === 0 ? "high" : "auto"}
                alt={`${slides[i].title} — ${slides[i].location}`}
              />
            </div>
          ) : null;
        })}
        <div className="opening-caption slideshow-caption">
          <div>
            <p className="eyebrow">
              {slides[active].category} / {slides[active].location}
            </p>
            <h1 id="home-title">{slides[active].title}</h1>
            <Link
              href={"/projects/" + slides[active].projectId}
              className="slide-explore"
            >
              Explore this project →
            </Link>
          </div>
        </div>
      </div>
      <div className="slide-controls">
        <span className="slide-count" aria-live={paused ? "polite" : "off"}>
          {String(active + 1).padStart(2, "0")}{" "}
          <span>/ {String(images.length).padStart(2, "0")}</span>
        </span>
        <button
          aria-label="Previous slide"
          onClick={() => {
            setPaused(true);
            advance(-1);
          }}
        >
          <ArrowLeft size={17} />
        </button>
        <button
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          aria-pressed={paused}
          disabled={reduced}
          title={
            reduced
              ? "Automatic playback disabled for reduced motion"
              : undefined
          }
          onClick={() => setPaused(!paused)}
        >
          {paused || reduced ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <button
          aria-label="Next slide"
          onClick={() => {
            setPaused(true);
            advance(1);
          }}
        >
          <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}
