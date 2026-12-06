"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Trophy, ExternalLink, Sparkles, Music } from "lucide-react";

export default function SpotlightModal({ isOpen, onClose, onOpenGallery }) {
  useEffect(() => {
    if (!isOpen) return;
    if (window.__lenis) window.__lenis.stop();
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      if (window.__lenis) window.__lenis.start();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Devananda M. S. Grand Finale Spotlight"
        >
          <motion.div
            className="spotlight-dialog"
            initial={{ opacity: 0, scale: 0.92, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", stiffness: 270, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="spotlight-close"
              onClick={onClose}
              aria-label="Close spotlight"
            >
              <X size={20} />
            </button>

            <div className="spotlight-grid">
              <div className="spotlight-visual">
                <img
                  src="/images/devananda-saregama-winner.jpg"
                  alt="Devananda M. S. holding Sa Re Ga Ma Pa Keralam Winner trophy"
                />
                <div className="spotlight-bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className="spotlight-copy">
                <span className="spotlight-pill">
                  <Trophy size={13} />
                  December 7, 2025 • Grand Finale Winner
                </span>
                <h3>
                  Zee Keralam Sa Re Ga Ma Pa Season 3{" "}
                  <span>Title Winner</span>
                </h3>
                <p>
                  From her first Carnatic lessons in 2014 in Kozhikode to
                  delivering an unforgettable Grand Finale performance of{" "}
                  <strong>&ldquo;Harimuraleeravam&rdquo;</strong> before legends{" "}
                  <strong>Sujatha Mohan</strong>, <strong>Deepak Dev</strong>,
                  and <strong>Alphons Joseph</strong> — hosted by{" "}
                  <strong>Ranjini Haridas</strong>.
                </p>

                <div className="spotlight-actions">
                  <a
                    href="https://www.youtube.com/results?search_query=Devananda+MS+Harimuraleeravam+Sa+Re+Ga+Ma+Pa+Keralam"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-glow"
                  >
                    <Music size={15} />
                    <span>Watch &ldquo;Harimuraleeravam&rdquo;</span>
                    <ExternalLink size={14} />
                  </a>
                  <button
                    type="button"
                    className="btn-secondary-dark"
                    onClick={() => {
                      onClose();
                      onOpenGallery();
                    }}
                  >
                    <Sparkles size={15} />
                    <span>Open Emerald Portrait</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
