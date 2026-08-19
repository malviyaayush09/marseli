"use client";

import React from "react";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import styles from "./DayNightShowcase.module.css";

export const DayNightShowcase: React.FC = () => {
  const { theme, toggleTheme } = useApp();

  return (
    <section className={`${styles.section} ${theme === "night" ? styles.night : ""}`}>
      <div className={`${styles.container} container`}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <span className={styles.tagline}>Experience the Atmosphere</span>
            <h2 className={styles.title}>Day & Night at Marseli</h2>
          </div>

          <div className={styles.toggleWrapper}>
            <span className={`${styles.toggleLabel} ${theme === "day" ? styles.activeLabel : ""}`}>
              Daytime
            </span>
            <button
              onClick={toggleTheme}
              className={`${styles.toggleButton} ${theme === "night" ? styles.toggled : ""}`}
              aria-label="Toggle Atmosphere"
            >
              <div className={styles.toggleKnob}>
                {theme === "day" ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                )}
              </div>
            </button>
            <span className={`${styles.toggleLabel} ${theme === "night" ? styles.activeLabel : ""}`}>
              Evening
            </span>
          </div>
        </div>

        {/* Grid: Images + Content */}
        <div className={styles.grid}>
          {/* Image Gallery */}
          <div className={styles.gallery}>
            {/* Large hero image */}
            <div className={styles.heroFrame}>
              <div className={`${styles.imgWrap} ${theme === "day" ? styles.visible : styles.hidden}`}>
                <Image src="/images/shop/main.webp" alt="Marseli Cafe Daytime" fill className={styles.img} sizes="(max-width:768px) 100vw, 55vw" priority quality={90} />
              </div>
              <div className={`${styles.imgWrap} ${theme === "night" ? styles.visible : styles.hidden}`}>
                <Image src="/images/shop/night/1.webp" alt="Marseli Cafe Night" fill className={styles.img} sizes="(max-width:768px) 100vw, 55vw" priority quality={90} />
              </div>
              <div className={styles.frameCorner} />
            </div>

            {/* Two smaller thumbnails */}
            <div className={styles.thumbRow}>
              <div className={styles.thumbFrame}>
                <div className={`${styles.imgWrap} ${theme === "day" ? styles.visible : styles.hidden}`}>
                  <Image src="/images/shop/day/2.webp" alt="Marseli interior day" fill className={styles.img} sizes="25vw" quality={90} />
                </div>
                <div className={`${styles.imgWrap} ${theme === "night" ? styles.visible : styles.hidden}`}>
                  <Image src="/images/shop/night/2.webp" alt="Marseli interior night" fill className={styles.img} sizes="25vw" quality={90} />
                </div>
              </div>
              <div className={styles.thumbFrame}>
                <div className={`${styles.imgWrap} ${theme === "day" ? styles.visible : styles.hidden}`}>
                  <Image src="/images/shop/day/3.webp" alt="Marseli counter day" fill className={styles.img} sizes="25vw" quality={90} />
                </div>
                <div className={`${styles.imgWrap} ${theme === "night" ? styles.visible : styles.hidden}`}>
                  <Image src="/images/shop/night/3.webp" alt="Marseli counter night" fill className={styles.img} sizes="25vw" quality={90} />
                </div>
              </div>
            </div>
          </div>

          {/* Content Panel */}
          <div className={styles.contentPanel}>
            <div className={`${styles.contentBlock} ${theme === "day" ? styles.activeContent : styles.inactiveContent}`}>
              <h3 className={styles.contentTitle}>Milan Mornings</h3>
              <span className={styles.timeTag}>8 AM – 12 PM · Breakfast</span>
              <p className={styles.description}>
                Inspired by the timeless café culture of Milan, mornings at Marseli unfold at a gentler pace. Freshly baked croissants, artisan breakfasts, wholesome bowls, seasonal favorites, and warm sourdough fill the tables, while specialty coffee is brewed with care. Bathed in natural light and unhurried charm, it's a space to pause, connect, and savor the simple pleasures of a beautiful morning.
              </p>
              <div className={styles.highlights}>
                <div className={styles.highlight}>
                  <strong>Fresh Sourdough</strong>
                  <span>Baked daily at 6 AM</span>
                </div>
                <div className={styles.highlight}>
                  <strong>Specialty Espresso</strong>
                  <span>Single-origin brews</span>
                </div>
              </div>
            </div>

            <div className={`${styles.contentBlock} ${theme === "night" ? styles.activeContent : styles.inactiveContent}`}>
              <h3 className={styles.contentTitle}>Florence After Hours</h3>
              <span className={styles.timeTag}>12:00 PM – 11:00 PM · Lunch · Dinner</span>
              <p className={styles.description}>
                Inspired by the vibrant piazzas and trattorias of Florence, this is where leisurely lunches become long conversations and evenings unfold without hurry. From handcrafted pastas, stone-baked pizzas, and toasted paninis to fresh focaccia, gourmet burgers, and signature quesadillas, every dish is made for sharing and savoring. Complete the experience with indulgent desserts and thoughtfully crafted beverages, served in a setting designed for connection, celebration, and lingering moments.
              </p>
              <div className={styles.highlights}>
                <div className={styles.highlight}>
                  <strong>Artisanal Pasta</strong>
                  <span>Handcrafted from scratch</span>
                </div>
                <div className={styles.highlight}>
                  <strong>Beverages</strong>
                  <span>Coffee · Brew · Juices · Other beverages (8:00 AM – 11:00 PM)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
