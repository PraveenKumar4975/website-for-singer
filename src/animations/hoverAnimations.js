import gsap from "gsap";

/**
 * Attaches lightweight, 60fps cursor-driven parallax to Hero collage cards
 * using gsap.quickTo so mouse movement feels silky smooth without layout thrash.
 */
export function attachHeroPointerParallax(containerEl) {
  if (!containerEl || typeof window === "undefined") return () => {};
  if (window.matchMedia("(max-width: 768px)").matches) return () => {};

  const cards = Array.from(containerEl.querySelectorAll("[data-depth]"));
  const movers = cards.map((card) => ({
    depth: parseFloat(card.getAttribute("data-depth") || "0.4"),
    xTo: gsap.quickTo(card, "x", { duration: 0.65, ease: "power3.out" }),
    yTo: gsap.quickTo(card, "y", { duration: 0.65, ease: "power3.out" }),
  }));

  const handleMove = (event) => {
    const rect = containerEl.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;

    movers.forEach(({ depth, xTo, yTo }) => {
      xTo(relX * depth * 36);
      yTo(relY * depth * 24);
    });
  };

  const handleLeave = () => {
    movers.forEach(({ xTo, yTo }) => {
      xTo(0);
      yTo(0);
    });
  };

  containerEl.addEventListener("pointermove", handleMove);
  containerEl.addEventListener("pointerleave", handleLeave);

  return () => {
    containerEl.removeEventListener("pointermove", handleMove);
    containerEl.removeEventListener("pointerleave", handleLeave);
  };
}
