"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { JOURNEY_MILESTONES } from "@/data/biography";
import { initJourneyTimelineAnimations } from "@/animations/scrollAnimations";

export default function JourneyTimeline({ onOpenPhoto }) {
  const timelineRef = useRef(null);

  useGSAP(
    () => {
      return initJourneyTimelineAnimations(timelineRef.current);
    },
    { scope: timelineRef }
  );

  return (
    <section id="journey" ref={timelineRef} className="journey-section">
      <div className="container-editorial">
        <div className="section-header-centered">
          <span className="section-kicker">Musical Journey</span>
          <h2 className="section-heading">
            From Swara Lessons to the{" "}
            <span className="heading-italic">Grand Finale Crown</span>
          </h2>
          <p className="section-subhead">
            Every raga practiced since 2014 led to December 7, 2025 — and onto
            live concert stages across Kerala.
          </p>
        </div>

        <div className="timeline-track">
          <div className="timeline-line-bg" aria-hidden="true">
            <div className="timeline-progress-fill" />
          </div>

          <div className="milestones-list">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={item.year}
                  className={`milestone-card ${isReversed ? "is-reversed" : ""}`}
                >
                  <div className="milestone-node" aria-hidden="true">
                    <span>{idx + 1}</span>
                  </div>

                  <motion.div
                    className="milestone-media"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => onOpenPhoto(item.image)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onOpenPhoto(item.image);
                      }
                    }}
                  >
                    <img src={item.image} alt={item.title} />
                    <span className="milestone-pill">{item.accent}</span>
                  </motion.div>

                  <div className="milestone-body">
                    <span className="milestone-year">{item.year}</span>
                    <h3>{item.title}</h3>
                    <p className="milestone-subtitle">{item.subtitle}</p>
                    <p className="milestone-desc">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
