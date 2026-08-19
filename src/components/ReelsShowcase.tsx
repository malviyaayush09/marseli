"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import styles from "./ReelsShowcase.module.css";

// Instagram reels living in /public/videos
const REELS = [
  "/videos/38a718c6-e580-4e44-8968-74ea82b5313f.MP4",
  "/videos/3d458e7e-4d28-4982-833d-899810c4046e.MP4",
  "/videos/8a83bc18-8a6d-49a9-b65e-06b192b10c73.MP4",
  "/videos/70aaf3e2-9d04-4acb-93da-50c2e73cb081.MP4",
  "/videos/f1ca1713-74e7-4943-9476-03430d8b7fd9.MP4",
  "/videos/964f1f53-2e92-4b7f-a83d-aac0bc8630df.MP4",
  "/videos/6791e1d7-2ef8-4456-b0ee-057f38471c68.MP4",
  "/videos/5c6162f7-282b-458b-a8d1-b40bf5738127.MP4",
  "/videos/4ab54bd7-ff86-4c82-9189-f38c57ed9937.MP4",
  "/videos/7a1be8c7-0456-4b9e-8fa8-60c7496a2a67.MP4",
  "/videos/b5611c6f-0a0d-4424-908b-739a888467f3.MP4",
  "/videos/85b37961-10e9-45d1-8200-60c48496be6a.MP4",
  "/videos/5020cd6e-5887-4826-8e21-95e0e04e83bd.MP4",
];

function ReelCard({ src, onOpen }: { src: string; onOpen: (src: string) => void }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  // Autoplay the preview only while it's on screen (saves CPU/bandwidth).
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onOpen(src)}
      aria-label="Play reel"
    >
      <video
        ref={ref}
        className={styles.cardVideo}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
      />
      <span className={styles.playBadge} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
}

export function ReelsShowcase() {
  const [active, setActive] = useState<string | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const open = useCallback((src: string) => setActive(src), []);
  const close = useCallback(() => setActive(null), []);

  // Lock body scroll + close on Escape while the modal is open.
  useEffect(() => {
    if (!active) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close]);

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tag}>From Our Kitchen</span>
          <h2 className={styles.title}>Meanwhile, at Marseli...</h2>
          <div className={styles.divider} />
          <a
            href="https://instagram.com/marselicafe"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.igTag}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            @marselicafe
          </a>
        </div>
      </div>

      <div className={styles.marquee}>
        <div className={styles.track}>
          {[...REELS, ...REELS].map((src, i) => (
            <ReelCard key={i} src={src} onOpen={open} />
          ))}
        </div>
      </div>

      {active && (
        <div className={styles.overlay} onClick={close} role="dialog" aria-modal="true">
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={close}
              aria-label="Close"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            </button>
            <video
              ref={modalVideoRef}
              className={styles.modalVideo}
              src={active}
              controls
              autoPlay
              loop
              playsInline
            />
          </div>
        </div>
      )}
    </section>
  );
}
