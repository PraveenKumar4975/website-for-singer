"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, Sparkles } from "lucide-react";

export default function ImageViewer({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && items[activeIndex];
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    if (window.__lenis) {
      window.__lenis.stop();
    }

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <motion.div
            className="lightbox-panel"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={onClose}
              aria-label="Close photo viewer"
            >
              <X size={20} />
            </button>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-nav prev"
                onClick={() =>
                  onSelectIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous photograph"
              >
                <ChevronLeft size={24} />
              </button>

              <motion.div
                key={current.id || current.src}
                className="lightbox-image-wrap"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <img
                  src={current.src}
                  alt={current.title}
                  className="lightbox-img"
                />
              </motion.div>

              <button
                type="button"
                className="lightbox-nav next"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                aria-label="Next photograph"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="lightbox-meta">
              <div className="lightbox-meta-left">
                <span className="lightbox-tag">
                  <Sparkles size={12} />
                  {current.tag || "Portrait"}
                </span>
                <h3>{current.title}</h3>
                {current.caption && <p>{current.caption}</p>}
              </div>
              <div className="lightbox-counter">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
