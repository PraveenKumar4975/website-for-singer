"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Mic2, Trophy, Radio } from "lucide-react";
import { FEATURED_PERFORMANCES } from "@/data/biography";

export default function PerformancesSection({ onOpenPhoto }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="performances" className="performances-section">
      <div className="container-editorial">
        <div className="section-header-centered is-dark">
          <span className="section-kicker is-gold">On Stage &amp; Screen</span>
          <h2 className="section-heading is-light">
            Featured Performances &amp;{" "}
            <span className="heading-italic">Live Collective</span>
          </h2>
          <p className="section-subhead is-light-muted">
            Relive the defining musical moments — from her Grand Finale classic{" "}
            <em>Harimuraleeravam</em> to live concerts with{" "}
            <strong>Devananda Collective</strong>.
          </p>
        </div>

        <div className="performances-grid">
          {FEATURED_PERFORMANCES.map((perf, idx) => {
            const isActive = hoveredId === perf.id;
            const Icon = idx === 0 ? Trophy : idx === 1 ? Mic2 : Radio;

            return (
              <motion.article
                key={perf.id}
                className="perf-card"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
                onHoverStart={() => setHoveredId(perf.id)}
                onHoverEnd={() => setHoveredId(null)}
              >
                <div
                  className="perf-image-wrap"
                  onClick={() => onOpenPhoto(perf.image)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenPhoto(perf.image);
                    }
                  }}
                >
                  <img src={perf.image} alt={perf.title} />
                  <div className="perf-image-overlay" />
                  <span className="perf-tag">
                    <Icon size={12} />
                    {perf.tag}
                  </span>

                  {/* Animated harmonic equalizer bars */}
                  <div
                    className={`perf-equalizer ${isActive ? "is-playing" : ""}`}
                    aria-hidden="true"
                  >
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="perf-body">
                  <div className="perf-context">{perf.context}</div>
                  <h3>{perf.title}</h3>
                  <p className="perf-judges">{perf.judges}</p>
                  <p className="perf-desc">{perf.description}</p>

                  <a
                    href={perf.youtubeQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="perf-link"
                  >
                    <span>
                      {idx === 2 ? "Follow Devananda Collective" : "Watch Performance"}
                    </span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
