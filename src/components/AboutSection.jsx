"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { MapPin, Music, GraduationCap, Users, Award } from "lucide-react";
import { ARTIST_PROFILE, PERSONAL_BIO } from "@/data/biography";
import { initStoryScrollAnimations } from "@/animations/scrollAnimations";

const PROFILE_FACTS = [
  {
    icon: MapPin,
    label: "Hometown",
    value: ARTIST_PROFILE.hometown,
  },
  {
    icon: Users,
    label: "Family",
    value: `${ARTIST_PROFILE.parents} • Brother: ${ARTIST_PROFILE.sibling}`,
  },
  {
    icon: Music,
    label: "Carnatic Training (Since 2014)",
    value: `Gurus ${ARTIST_PROFILE.gurus}`,
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: ARTIST_PROFILE.education,
  },
  {
    icon: Award,
    label: "Honors & Band",
    value: `Sa Re Ga Ma Pa S3 Winner • Flowers Top Singer S2 Finalist • ${ARTIST_PROFILE.bandName}`,
  },
];

export default function AboutSection({ onOpenPhoto }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      return initStoryScrollAnimations(sectionRef.current);
    },
    { scope: sectionRef }
  );

  return (
    <section id="story" ref={sectionRef} className="story-section">
      <div className="container-editorial story-grid">
        <div className="story-visual-col">
          <div
            className="story-portrait-card parallax-portrait"
            onClick={() => onOpenPhoto("/images/devananda-kasavu-red.jpg")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenPhoto("/images/devananda-kasavu-red.jpg");
              }
            }}
          >
            <img
              src="/images/devananda-kasavu-red.jpg"
              alt="Devananda M. S. in traditional cream and crimson Kerala attire"
            />
            <div className="story-portrait-caption">
              <span>Devootty • Kozhikode, Kerala</span>
            </div>
          </div>
          <div className="story-accent-card reveal-up">
            <p className="accent-quote">
              &ldquo;Stepping onto that Grand Finale stage and singing{" "}
              <em>Harimuraleeravam</em> in front of legends was a moment I will
              cherish forever.&rdquo;
            </p>
            <span className="accent-author">— Devananda M. S.</span>
          </div>
        </div>

        <div className="story-content-col">
          <span className="section-kicker reveal-up">In Her Own Words</span>
          <h2 className="section-heading reveal-up">
            A Voice Born in Kozhikode,{" "}
            <span className="heading-italic">Nurtured by Classics</span>
          </h2>

          <div className="story-paragraphs">
            {PERSONAL_BIO.map((para, idx) => (
              <p key={idx} className="reveal-up">
                {para}
              </p>
            ))}
          </div>

          <div className="profile-facts-grid reveal-up">
            {PROFILE_FACTS.map((fact) => {
              const Icon = fact.icon;
              return (
                <div key={fact.label} className="fact-card">
                  <div className="fact-icon">
                    <Icon size={16} />
                  </div>
                  <div>
                    <div className="fact-label">{fact.label}</div>
                    <div className="fact-value">{fact.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
