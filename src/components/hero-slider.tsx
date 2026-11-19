import { useEffect, useState } from "react";

export type HeroSlide = {
  url: string;
  alt: string;
  label: string;
};

const SLIDE_MS = 5000;

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const current = slides[index] ?? slides[0];
  if (!current) return null;

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <img
          key={slide.url}
          className={i === index ? "hero-photo hero-photo-active" : "hero-photo"}
          src={slide.url}
          alt={i === index ? slide.alt : ""}
          aria-hidden={i !== index}
          loading={i === 0 ? undefined : "lazy"}
          fetchPriority={i === 0 ? "high" : undefined}
        />
      ))}
      <span className="stock-label" aria-live="polite">
        {current.label}
      </span>
      <div className="hero-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.url}
            type="button"
            className={i === index ? "hero-dot hero-dot-active" : "hero-dot"}
            aria-label={`Show hero photo ${i + 1} of ${slides.length}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
