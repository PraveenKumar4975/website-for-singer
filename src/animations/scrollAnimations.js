import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates editorial reveal sections, parallax portraits, and the
 * scrubbed musical journey timeline progress bar.
 */
export function initStoryScrollAnimations(sectionEl) {
  if (!sectionEl) return;

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)",
    },
    (context) => {
      const { isDesktop } = context.conditions;

      gsap.from(sectionEl.querySelectorAll(".reveal-up"), {
        y: isDesktop ? 42 : 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 78%",
          once: true,
        },
      });

      const parallaxFrame = sectionEl.querySelector(".parallax-portrait");
      if (parallaxFrame && isDesktop) {
        gsap.fromTo(
          parallaxFrame,
          { y: 28 },
          {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      }
    },
    sectionEl
  );

  return () => mm.revert();
}

export function initJourneyTimelineAnimations(timelineEl) {
  if (!timelineEl) return;

  const ctx = gsap.context(() => {
    const progressLine = timelineEl.querySelector(".timeline-progress-fill");
    if (progressLine) {
      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: timelineEl,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }

    gsap.utils.toArray(".milestone-card", timelineEl).forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 44,
        scale: 0.97,
        duration: 0.85,
        delay: i === 0 ? 0 : 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 84%",
          once: true,
        },
      });
    });
  }, timelineEl);

  return () => ctx.revert();
}
