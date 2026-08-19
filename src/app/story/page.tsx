"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuDrawer } from "@/components/MenuDrawer";
import { ReservationModal } from "@/components/ReservationModal";
import { useApp } from "@/context/AppContext";
import styles from "./Story.module.css";

export default function StoryPage() {
  const { theme, setReserveOpen } = useApp();

  return (
    <>
      <Navbar />
      <MenuDrawer />
      <ReservationModal />

      <main className={`${styles.storyMain} ${theme === "night" ? styles.night : ""}`}>
        {/* Banner Section */}
        <section className={styles.banner}>
          <div className={`${styles.bannerContent} container`}>
            <span className={styles.bannerTag}>The Mentorship & Mentee</span>
            <h1 className={styles.bannerTitle}>The Marseli Story</h1>
            <p className={styles.bannerSubtitle}>
              How a chaotic kitchen, tired tomatoes, and a patient mentor changed Chef Suresh Kumar M&rsquo;s vision of food forever.
            </p>
          </div>
        </section>

        {/* Story Intro */}
        <section className={styles.narrativeSection}>
          <div className="container">
            <div className={styles.introGrid}>
              <div className={styles.introImageFrame}>
                <Image
                  src="/images/shop/founder - Mr. Suresh Kumar Muppala.webp"
                  alt="Chef Suresh Muppala's Inspiration Site"
                  fill
                  className={styles.introImage}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  priority
                  quality={90}
                />
                <div className={styles.imageOverlay} />
                <div className={styles.goldBorder} />
              </div>

              <div className={styles.introText}>
                <h2>Where Taste Meets Elegance</h2>
                <p className={styles.leadText}>
                  &ldquo;Chef Suresh Muppala still blames Chef Marseli for ruining normal food forever. Because after watching Marseli cook, nothing tasted the same again.&rdquo;
                </p>
                <p>
                  Every chef has a mentor, and for Suresh, that inspiration was Chef Marseli. Marseli was the one who taught him to respect ingredients, stay patient, and cook with heart. The man was impossible &mdash; he would throw out a simmering sauce because the tomatoes &ldquo;sounded tired&rdquo; or stand silently near fresh bread like he was waiting for it to speak to him.
                </p>
                <p>
                  Marseli Cafe Patisserie was created as a tribute to that relentless philosophy. A space that celebrates slow food, authentic Italian flavors, and the soul of European dining culture.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Narrative Split / Philosophy */}
        <section className={styles.philosophySection}>
          <div className={`${styles.philosophyBg} container`}>
            <div className={styles.philosophyContent}>
              <span className={styles.goldTag}>The Culinary Philosophy</span>
              <h2 className={styles.philosophyTitle}>Consistency & Honesty</h2>
              <p className={styles.philosophyText}>
                Suresh Kumar M has spent years building consistency, first starting with the popular success of <strong>Leon&rsquo;s Burgers & Wings</strong>, which is defined by absolute honesty, hard work, and flavor consistency.
              </p>
              <p className={styles.philosophyText}>
                With Marseli, Suresh carries forward that same dedication and respect for food, but with a gentler, more refined, and deeply European soul. Here, sourdough pizza takes 24 hours, cheese is pressed by hand in-house, and coffee is treated as a science and an art form.
              </p>
              <div className={styles.philosophyGrid}>
                <div className={styles.philoCard}>
                  <h4>01. Respect for Ingredients</h4>
                  <p>Never rush, never mask. Allow the fresh tomato, artisanal flour, and organic cream to speak for themselves.</p>
                </div>
                <div className={styles.philoCard}>
                  <h4>02. The Magic of Slow Food</h4>
                  <p>In a world of fast food, Marseli is a tribute to taking time. Letting dough ferment, letting coffee brew, letting moments linger.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Timeline */}
        <section className={styles.timelineSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>The Journey</span>
              <h2 className={styles.sectionTitle}>Timeline of Obsession</h2>
              <div className={styles.sectionDivider} />
            </div>

            <div className={styles.timeline}>
              {/* Event 1 */}
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot} />
                <div className={styles.timelineContent}>
                  <span className={styles.timelineDate}>The Spark</span>
                  <h3>Mentorship Under Chef Marseli</h3>
                  <p>
                    Chef Suresh trains in a bustling kitchen. Here, he watches Chef Marseli casually create delicate pasta and warm sauces with a focus on patience that borders on obsessive. Suresh learns that great food is about feeling, not just technique.
                  </p>
                </div>
              </div>

              {/* Event 2 */}
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot} />
                <div className={styles.timelineContent}>
                  <span className={styles.timelineDate}>The Foundation</span>
                  <h3>Founding Leon&rsquo;s Burgers & Wings</h3>
                  <p>
                    Suresh applies these core principles of consistency and flavor honesty to create Leon&rsquo;s Burgers & Wings, creating a beloved local food staple defined by quality ingredients and hard work.
                  </p>
                </div>
              </div>

              {/* Event 3 */}
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot} />
                <div className={styles.timelineContent}>
                  <span className={styles.timelineDate}>The Tribute</span>
                  <h3>The Creation of Marseli</h3>
                  <p>
                    Suresh brings European café and pâtisserie culture to life with Marseli. Named to honor the mentor who taught him how to cook with soul. Complete with slow sourdoughs, house-made cheeses, and an array of sweet pâtisserie creations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className={styles.ctaSection}>
          <div className="container">
            <div className={styles.ctaCard}>
              <h2>Accidentally Stay for Three Hours</h2>
              <p>
                Come for the fresh sourdough smell, stay for the music and slow conversations. We would love to share our table with you.
              </p>
              <div className={styles.ctaButtons}>
                <button onClick={() => setReserveOpen(true)} className="btn-primary">
                  Book a Table
                </button>
                <Link href="/menu" className="btn-gold">
                  Explore Menu
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
