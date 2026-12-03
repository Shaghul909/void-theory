"use client";

import { useEffect, useRef } from "react";

export default function ParallaxHero({ src, alt, style = {} }) {
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    function onScroll() {
      const scrollY = window.scrollY;
      // Move the image up at 40% the scroll speed — creates depth
      img.style.transform = `translateY(${scrollY * 0.4}px)`;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className="hero-full-img"
      loading="eager"
      style={{
        ...style,
        willChange: "transform",
        // Start slightly higher so parallax doesn't expose bottom gap
        top: "-10%",
        height: "120%",
      }}
    />
  );
}
