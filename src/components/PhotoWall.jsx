"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/Flip";
import { Eye } from "lucide-react";
import { PHOTO_WALL_ITEMS, GALLERY_CATEGORIES } from "@/data/photos";
import {
  animatePhotoWallEntrance,
  runPhotoWallFlip,
} from "@/animations/galleryAnimations";

export default function PhotoWall({ onOpenPhoto }) {
  const wallRef = useRef(null);
  const flipStateRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("all");

  useGSAP(
    () => {
      return animatePhotoWallEntrance(wallRef.current);
    },
    { scope: wallRef }
  );

  const visiblePhotos =
    activeCategory === "all"
      ? PHOTO_WALL_ITEMS
      : PHOTO_WALL_ITEMS.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (nextCategory) => {
    if (nextCategory === activeCategory) return;
    if (wallRef.current) {
      flipStateRef.current = Flip.getState(
        wallRef.current.querySelectorAll(".photo-tile")
      );
    }
    setActiveCategory(nextCategory);
  };

  useLayoutEffect(() => {
    if (flipStateRef.current) {
      runPhotoWallFlip(flipStateRef.current);
      flipStateRef.current = null;
    }
  }, [activeCategory]);

  return (
    <section id="gallery" className="gallery-section">
      <div className="container-editorial">
        <div className="gallery-header">
          <div>
            <span className="section-kicker">Curated Collage</span>
            <h2 className="section-heading">
              12 Frames of{" "}
              <span className="heading-italic">Devananda M. S.</span>
            </h2>
          </div>

          <div className="gallery-filters" role="tablist" aria-label="Filter photo wall">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-pill ${
                  activeCategory === cat.id ? "is-active" : ""
                }`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="photo-wall" ref={wallRef}>
          {visiblePhotos.map((photo) => (
            <div
              key={photo.id}
              data-flip-id={photo.id}
              className={`photo-tile ${
                activeCategory === "all" ? photo.gridClass : "tile-filtered"
              }`}
              onClick={() => onOpenPhoto(photo.src)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpenPhoto(photo.src);
                }
              }}
              aria-label={`Open ${photo.title}`}
            >
              <img src={photo.src} alt={photo.title} loading="lazy" />
              <div className="photo-tile-overlay">
                <div className="photo-tile-top">
                  <span className="photo-tile-tag">{photo.tag}</span>
                  <span className="photo-tile-eye" aria-hidden="true">
                    <Eye size={14} />
                  </span>
                </div>
                <div className="photo-tile-caption">
                  <h3>{photo.title}</h3>
                  <p>{photo.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
