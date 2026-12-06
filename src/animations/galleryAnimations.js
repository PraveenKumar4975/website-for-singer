import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, Flip);

/**
 * Coordinates the staggered Hero collage entrance using a GSAP Timeline
 * and responsive gsap.matchMedia() rules.
 */
export function animateHeroCollage(heroElement) {
  if (!heroElement) return;

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)",
    },
    (context) => {
      const { isDesktop } = context.conditions;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.from(".hero-eyebrow", {
        y: 22,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".hero-headline",
          {
            y: 34,
            opacity: 0,
            duration: 0.85,
          },
          "-=0.45"
        )
        .from(
          ".hero-subcopy",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5"
        )
        .from(
          ".hero-card-center",
          {
            scale: 0.86,
            y: 44,
            opacity: 0,
            duration: 0.95,
            ease: "expo.out",
          },
          "-=0.45"
        )
        .from(
          ".hero-card-orbit",
          {
            scale: 0.84,
            y: isDesktop ? 55 : 32,
            opacity: 0,
            duration: 0.85,
            stagger: {
              amount: 0.5,
              from: "center",
            },
            ease: "power3.out",
          },
          "-=0.65"
        )
        .from(
          ".hero-float-pill, .hero-cta-row",
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
          },
          "-=0.45"
        );
    },
    heroElement
  );

  return () => mm.revert();
}

/**
 * Staggered ScrollTrigger entrance for the 12-photo editorial wall,
 * with subtle scroll-driven parallax differences on desktop.
 */
export function animatePhotoWallEntrance(wallElement) {
  if (!wallElement) return;

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)",
    },
    (context) => {
      const { isDesktop } = context.conditions;

      gsap.from(".photo-tile", {
        opacity: 0,
        y: isDesktop ? 64 : 36,
        scale: 0.94,
        duration: 0.9,
        stagger: {
          each: 0.09,
          from: "start",
        },
        ease: "power3.out",
        scrollTrigger: {
          trigger: wallElement,
          start: "top 82%",
          once: true,
        },
      });

      if (isDesktop) {
        gsap.utils.toArray(".photo-tile").forEach((tile, index) => {
          const speed = index % 3 === 0 ? -18 : index % 3 === 1 ? 14 : -8;
          gsap.to(tile, {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: tile,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        });
      }
    },
    wallElement
  );

  return () => mm.revert();
}

/**
 * Smoothly animates PhotoWall layout changes using GSAP Flip
 * when switching between gallery categories.
 */
export function runPhotoWallFlip(state) {
  if (!state) return;

  Flip.from(state, {
    duration: 0.65,
    ease: "power3.inOut",
    stagger: 0.035,
    absolute: true,
    onEnter: (elements) =>
      gsap.fromTo(
        elements,
        { opacity: 0, scale: 0.88 },
        { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
      ),
    onLeave: (elements) =>
      gsap.to(elements, {
        opacity: 0,
        scale: 0.88,
        duration: 0.3,
        ease: "power2.in",
      }),
  });
}
