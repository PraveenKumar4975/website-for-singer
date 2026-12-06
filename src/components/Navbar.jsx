"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Instagram, Sparkles } from "lucide-react";
import { FAN_CREDITS } from "@/data/biography";

const NAV_LINKS = [
  { label: "Portfolio", href: "#hero" },
  { label: "Story", href: "#story" },
  { label: "Journey", href: "#journey" },
  { label: "Performances", href: "#performances" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -68 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`site-navbar ${scrolled ? "is-scrolled" : ""}`}
    >
      <div className="navbar-inner">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="brand-mark"
        >
          <Sparkles size={14} className="brand-icon" />
          <span>Devananda M. S.</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item, idx) => (
            <span key={item.href} className="nav-item-wrap">
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="nav-link"
              >
                {item.label}
              </a>
              {idx < NAV_LINKS.length - 1 && (
                <span className="nav-sep" aria-hidden="true">
                  |
                </span>
              )}
            </span>
          ))}
        </nav>

        <a
          href={FAN_CREDITS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="fan-pill-nav"
          title="Crafted by fan Praveen (@praveen.vision)"
        >
          <Instagram size={13} />
          <span>By {FAN_CREDITS.instagramHandle}</span>
        </a>
      </div>
    </motion.header>
  );
}
