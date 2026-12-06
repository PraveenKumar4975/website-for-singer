"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { Play, Sparkles, Music2, ArrowDownRight } from "lucide-react";
import { HERO_COLLAGE_CARDS } from "@/data/photos";
import { ARTIST_PROFILE } from "@/data/biography";
import { animateHeroCollage } from "@/animations/galleryAnimations";
import { attachHeroPointerParallax } from "@/animations/hoverAnimations";

export default function Hero({ onOpenPhoto, onOpenSpotlight }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);

  useGSAP(
    () => {
      const cleanupHero = animateHeroCollage(heroRef.current);
      const cleanupParallax = attachHeroPointerParallax(stageRef.current);
      return () => {
        if (cleanupHero) cleanupHero();
        if (cleanupParallax) cleanupParallax();
      };
    },
    { scope: heroRef }
  );

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" ref={heroRef} className="hero-section">
      {/* Luminous subtle harmonic wave mesh backdrop inspired by hero mockup */}
      <div className="hero-backdrop" aria-hidden="true">
        <svg
          className="hero-wave-svg hero-wave-top"
          viewBox="0 0 800 400"
          fill="none"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={i}
              d={`M -50 ${60 + i * 16} C 220 ${10 + i * 12}, 520 ${260 - i * 8}, 860 ${110 + i * 14}`}
              stroke="url(#waveGrad1)"
              strokeWidth="1"
              opacity={0.14 + i * 0.015}
            />
          ))}
          <defs>
            <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="hero-wave-svg hero-wave-bottom"
          viewBox="0 0 800 400"
          fill="none"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d={`M -40 ${240 - i * 12} C 260 ${320 - i * 14}, 540 ${80 + i * 10}, 850 ${220 - i * 10}`}
              stroke="url(#waveGrad2)"
              strokeWidth="1"
              opacity={0.12 + i * 0.015}
            />
          ))}
          <defs>
            <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
        </svg>

        <span className="hero-float-pill pill-1" />
        <span className="hero-float-pill pill-2" />
        <span className="hero-float-pill pill-3" />
        <span className="hero-float-pill pill-4" />
        <span className="hero-float-pill pill-5" />
        <span className="hero-float-pill pill-6" />
      </div>

      <div className="hero-inner">
        <div className="hero-header">
          <p className="hero-eyebrow">
            <Sparkles size={13} />
            <span>{ARTIST_PROFILE.tagline}</span>
          </p>
          <h1 className="hero-headline">
            {ARTIST_PROFILE.fullName}
          </h1>
          <p className="hero-subcopy">
            Affectionately called <strong>{ARTIST_PROFILE.affectionateName}</strong>{" "}
            — From Carnatic roots in Kozhikode to lifting the{" "}
            <span>Sa Re Ga Ma Pa Keralam Season 3</span> crown.
          </p>
        </div>

        {/* Layered 9-frame interactive collage */}
        <div ref={stageRef} className="hero-collage-stage">
          {HERO_COLLAGE_CARDS.map((card) => {
            const isCenter = Boolean(card.featured);
            return (
              <motion.article
                key={card.id}
                data-depth={card.depth}
                className={`hero-collage-card slot-${card.slot} ${
                  isCenter ? "hero-card-center" : "hero-card-orbit"
                }`}
                whileHover={{
                  y: isCenter ? -6 : -8,
                  scale: isCenter ? 1.02 : 1.035,
                  transition: { type: "spring", stiffness: 320, damping: 22 },
                }}
                onClick={() =>
                  isCenter ? onOpenSpotlight() : onOpenPhoto(card.src)
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    isCenter ? onOpenSpotlight() : onOpenPhoto(card.src);
                  }
                }}
                aria-label={
                  isCenter
                    ? `${card.title} — Open Grand Finale spotlight`
                    : `View ${card.title}`
                }
              >
                <div className="hero-card-frame">
                  <img src={card.src} alt={card.title} />
                  <div className="hero-card-scrim" />

                  {isCenter && (
                    <div className="hero-center-overlay">
                      <span className="hero-play-btn" aria-hidden="true">
                        <Play size={22} fill="currentColor" />
                      </span>
                      <div className="hero-center-badge">
                        <Music2 size={12} />
                        <span>Title Winner • Dec 7, 2025</span>
                      </div>
                    </div>
                  )}

                  {!isCenter && (
                    <div className="hero-card-label">
                      <span>{card.title}</span>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="hero-cta-row">
          <button
            type="button"
            className="btn-primary-glow"
            onClick={() => scrollToSection("#story")}
          >
            <span>Read Her Story</span>
            <ArrowDownRight size={16} />
          </button>
          <button
            type="button"
            className="btn-secondary-glass"
            onClick={() => scrollToSection("#gallery")}
          >
            <span>Explore 12-Frame Wall</span>
          </button>
        </div>
      </div>
    </section>
  );
}
