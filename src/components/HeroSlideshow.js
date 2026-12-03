"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const slides = [
  {
    img: "/images/home page photo.jpg",
    position: "center center",
  },
  {
    img: "/images/khuwaaish-model.jpeg",
    position: "center 30%",
  },
  {
    img: "/images/sabr-model.png",
    position: "center 20%",
  },
  {
    img: "/images/both-products-night.jpeg",
    position: "center center",
  },
  {
    img: "/images/campaign-gallery.jpeg",
    position: "center center",
  },
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, 5500);
    return () => clearInterval(timer);
  }, [current]);

  function goTo(index) {
    if (transitioning || index === current) return;
    setTransitioning(true);
    setPrev(current);
    setCurrent(index);
    setTimeout(() => {
      setPrev(null);
      setTransitioning(false);
    }, 800);
  }

  function goToNext() {
    goTo((current + 1) % slides.length);
  }

  function goToPrev() {
    goTo(current === 0 ? slides.length - 1 : current - 1);
  }

  return (
    <section className="hero-full">

      {/* Slides */}
      {slides.map((slide, i) => (
        <img
          key={slide.img}
          src={slide.img}
          alt="VOID THEORY collection"
          className="hero-full-img"
          style={{
            objectPosition: slide.position,
            opacity: i === current ? 1 : 0,
            transition: "opacity 0.9s ease",
            zIndex: i === current ? 2 : (i === prev ? 1 : 0),
          }}
        />
      ))}

      {/* Overlay */}
      <div className="hero-full-overlay" />

      {/* Content */}
      <div className="hero-full-content">
        <p className="hero-eyebrow">THE URDU SERIES · CHAPTER 01</p>

        <h1 className="hero-headline" style={{ color: "var(--cream)" }}>
          Beyond<br />the <em style={{ color: "var(--gold)" }}>ordinary.</em>
        </h1>

        <p className="hero-desc" style={{ color: "rgba(251,248,243,0.75)" }}>
          Stories, culture and expression. Discover clothing that carries meaning.
        </p>

        <span className="hero-urdu">وہ لباس پہنو جو تم ہو</span>

        <div className="hero-cta-group">
          <Link
            href="/t-shirts"
            className="btn-primary"
            style={{ background: "var(--cream)", color: "var(--burgundy-dark)", borderColor: "var(--cream)" }}
          >
            <span>Explore Collection</span>
            <ChevronRight size={14} />
          </Link>
          <Link href="/about" className="btn-ghost" style={{ color: "var(--cream)" }}>
            Our Story
          </Link>
        </div>

        <div className="hero-scroll-indicator" style={{ color: "rgba(251,248,243,0.45)" }}>
          <span>SCROLL TO EXPLORE</span>
          <span className="hero-scroll-line" style={{ background: "rgba(251,248,243,0.4)" }} />
        </div>
      </div>

      {/* Slide counter + dot nav */}
      <div className="hero-slideshow-nav">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className="hero-slide-dot"
            style={{
              width: i === current ? "28px" : "6px",
              opacity: i === current ? 1 : 0.4,
            }}
          />
        ))}
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={goToPrev}
        aria-label="Previous slide"
        className="hero-arrow hero-arrow-left"
      >
        ←
      </button>
      <button
        onClick={goToNext}
        aria-label="Next slide"
        className="hero-arrow hero-arrow-right"
      >
        →
      </button>

    </section>
  );
}
