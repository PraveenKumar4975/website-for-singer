"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import JourneyTimeline from "@/components/JourneyTimeline";
import PerformancesSection from "@/components/PerformancesSection";
import PhotoWall from "@/components/PhotoWall";
import BookingsAndTribute from "@/components/BookingsAndTribute";
import ImageViewer from "@/components/ImageViewer";
import SpotlightModal from "@/components/SpotlightModal";
import { PHOTO_WALL_ITEMS } from "@/data/photos";

export default function HomePage() {
  const [viewerIndex, setViewerIndex] = useState(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  const openPhotoBySrc = (src) => {
    const foundIndex = PHOTO_WALL_ITEMS.findIndex((item) => item.src === src);
    setViewerIndex(foundIndex >= 0 ? foundIndex : 0);
  };

  return (
    <main className="page-root">
      <Navbar />

      <Hero
        onOpenPhoto={openPhotoBySrc}
        onOpenSpotlight={() => setSpotlightOpen(true)}
      />

      <AboutSection onOpenPhoto={openPhotoBySrc} />

      <JourneyTimeline onOpenPhoto={openPhotoBySrc} />

      <PerformancesSection onOpenPhoto={openPhotoBySrc} />

      <PhotoWall onOpenPhoto={openPhotoBySrc} />

      <BookingsAndTribute onOpenPhoto={openPhotoBySrc} />

      <ImageViewer
        items={PHOTO_WALL_ITEMS}
        activeIndex={viewerIndex}
        onClose={() => setViewerIndex(null)}
        onSelectIndex={(idx) => setViewerIndex(idx)}
      />

      <SpotlightModal
        isOpen={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        onOpenGallery={() => openPhotoBySrc("/images/devananda-emerald-hero.jpg")}
      />
    </main>
  );
}
