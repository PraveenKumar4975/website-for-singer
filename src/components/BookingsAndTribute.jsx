"use client";

import { motion } from "motion/react";
import { Mail, Instagram, Facebook, Music2, Heart, ArrowUpRight } from "lucide-react";
import { ARTIST_PROFILE, FAN_CREDITS } from "@/data/biography";

export default function BookingsAndTribute({ onOpenPhoto }) {
  return (
    <section id="contact" className="contact-tribute-section">
      <div className="container-editorial">
        <div className="contact-tribute-grid">
          {/* Official Bookings & Artist Socials */}
          <motion.div
            className="bookings-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-kicker">Bookings &amp; Official Links</span>
            <h2 className="section-heading">
              Invite <span className="heading-italic">Devananda</span> to Your Stage
            </h2>
            <p className="bookings-lead">
              For playback projects, concert bookings with{" "}
              <strong>{ARTIST_PROFILE.bandName}</strong>, cultural shows, and
              official collaborations, connect directly with her management.
            </p>

            <div className="contact-links-list">
              <a
                href={`mailto:${ARTIST_PROFILE.email}`}
                className="contact-row"
              >
                <span className="contact-icon">
                  <Mail size={18} />
                </span>
                <span className="contact-text">
                  <small>Management &amp; Bookings</small>
                  <strong>{ARTIST_PROFILE.email}</strong>
                </span>
                <ArrowUpRight size={16} className="contact-arrow" />
              </a>

              <a
                href={ARTIST_PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <span className="contact-icon">
                  <Instagram size={18} />
                </span>
                <span className="contact-text">
                  <small>Official Instagram</small>
                  <strong>{ARTIST_PROFILE.instagramHandle}</strong>
                </span>
                <ArrowUpRight size={16} className="contact-arrow" />
              </a>

              <a
                href={ARTIST_PROFILE.bandInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <span className="contact-icon">
                  <Music2 size={18} />
                </span>
                <span className="contact-text">
                  <small>Live Musical Band</small>
                  <strong>
                    {ARTIST_PROFILE.bandName} ({ARTIST_PROFILE.bandHandle})
                  </strong>
                </span>
                <ArrowUpRight size={16} className="contact-arrow" />
              </a>

              <a
                href={ARTIST_PROFILE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <span className="contact-icon">
                  <Facebook size={18} />
                </span>
                <span className="contact-text">
                  <small>Official Facebook</small>
                  <strong>{ARTIST_PROFILE.facebookLabel}</strong>
                </span>
                <ArrowUpRight size={16} className="contact-arrow" />
              </a>
            </div>
          </motion.div>

          {/* Fan Tribute Card by Praveen (@praveen.vision) */}
          <motion.div
            className="tribute-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <div
              className="tribute-photo-wrap"
              onClick={() => onOpenPhoto("/images/devananda-candlelight-smile.jpg")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpenPhoto("/images/devananda-candlelight-smile.jpg");
                }
              }}
            >
              <img
                src="/images/devananda-candlelight-smile.jpg"
                alt="Devananda M. S. smiling in warm candlelight"
              />
              <div className="tribute-photo-scrim" />
              <span className="tribute-badge">
                <Heart size={13} fill="currentColor" />
                Fan Dedication
              </span>
            </div>

            <div className="tribute-body">
              <h3>{FAN_CREDITS.dedicationTitle}</h3>
              <p>{FAN_CREDITS.dedicationMessage}</p>

              <div className="tribute-creator-bar">
                <div>
                  <span className="creator-label">Designed &amp; Built By</span>
                  <div className="creator-name">
                    {FAN_CREDITS.creatorName} •{" "}
                    <span>Your Admirer &amp; Fan</span>
                  </div>
                </div>
                <a
                  href={FAN_CREDITS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="creator-ig-btn"
                >
                  <Instagram size={15} />
                  <span>{FAN_CREDITS.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <footer className="site-footer">
          <div className="footer-left">
            <strong>{ARTIST_PROFILE.fullName}</strong> ({ARTIST_PROFILE.affectionateName}) —
            Sa Re Ga Ma Pa Keralam Season 3 Title Winner
          </div>
          <div className="footer-right">
            Done with admiration by your fan{" "}
            <strong>{FAN_CREDITS.creatorName}</strong> (
            <a
              href={FAN_CREDITS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {FAN_CREDITS.instagramHandle}
            </a>
            )
          </div>
        </footer>
      </div>
    </section>
  );
}
