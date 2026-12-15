"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuDrawer } from "@/components/MenuDrawer";
import { DayNightShowcase } from "@/components/DayNightShowcase";
import { ReelsShowcase } from "@/components/ReelsShowcase";
import { FeatureCategoryModal, FEATURE_CATEGORIES } from "@/components/FeatureCategoryModal";
import { useApp } from "@/context/AppContext";
import styles from "./Home.module.css";

export default function Home() {
  const { theme } = useApp();
  const [isFeatureModalOpen, setFeatureModalOpen] = useState(false);
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const featureTrackRef = useRef<HTMLDivElement>(null);

  const scrollFeatures = (direction: "left" | "right") => {
    if (featureTrackRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      featureTrackRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const featured = [
    { src: "/images/scrolling/28ab98a3-8520-4ac4-8645-5b12160a82ad.webp", name: "A chocolate dessert slice with ice cream, plated at Marseli" },
    { src: "/images/scrolling/2b74e4af-e8d8-4ee6-a178-148cfef75c14.webp", name: "Chocolate ganache cake topped with chocolate pieces" },
    { src: "/images/scrolling/4cf6d649-4664-4e16-ab6a-ce1b08368d29.webp", name: "Chocolate truffle cake dusted with cocoa, beside a berry cake" },
    { src: "/images/scrolling/5f817468-3a1b-41ad-b293-d2bd522cbd0e.webp", name: "Blueberry cheesecake with cream swirls and a berry drip" },
    { src: "/images/scrolling/7d5e9f02-29dd-47bb-9ef8-01779fef6ff4.webp", name: "Mango cream gateau topped with fresh mango" },
    { src: "/images/scrolling/93a6195d-c836-4137-87f2-7a44ee82324e.webp", name: "Three tall milkshakes on a wooden serving board" },
    { src: "/images/scrolling/96d7a388-5d77-4143-bef2-a2aec1485707.webp", name: "Chocolate drip cake with hazelnuts and a cherry on top" },
    { src: "/images/scrolling/DSC03723.webp", name: "A cappuccino with latte art, served with a croissant and biscuits" },
    { src: "/images/scrolling/DSC04246.webp", name: "Breakfast plate of avocado toast, poached egg and baked beans" },
    { src: "/images/scrolling/DSC04303.webp", name: "Breakfast of poached eggs on avocado toast with beans and mushrooms" },
    { src: "/images/scrolling/DSC06145.webp", name: "A stack of pancakes with cream and fresh fruit" },
    { src: "/images/scrolling/DSC06215.webp", name: "Maple syrup poured over a stack of pancakes" },
    { src: "/images/scrolling/DSC06285.webp", name: "Breakfast spread with coffee, eggs, avocado toast and baked beans" },
    { src: "/images/scrolling/DSC06507.webp", name: "Loaded nachos with melted cheese and dips" },
    { src: "/images/scrolling/DSC06522.webp", name: "A plate of nachos served with a cold drink" },
    { src: "/images/scrolling/DSC06799.webp", name: "Two wood-fired pizzas on the table with garlic bread and dips" },
    { src: "/images/scrolling/DSC06805.webp", name: "Wood-fired pizza with chicken and red onion" },
    { src: "/images/scrolling/DSC07749.webp", name: "A slice of layered opera cake" },
    { src: "/images/scrolling/DSC07758.webp", name: "A small round dessert plated under warm light" },
    { src: "/images/scrolling/DSC07767.webp", name: "A mango-shaped mousse dessert on a white plate" },
    { src: "/images/scrolling/DSC07847.webp", name: "Danish pastries and swirl pastries on a wooden board" },
    { src: "/images/scrolling/DSC07905.webp", name: "Croissants on a board, including strawberry, almond and chocolate" },
    { src: "/images/scrolling/DSC07928.webp", name: "A cream-filled brioche bun on a wooden plate" },
    { src: "/images/scrolling/DSC07941.webp", name: "A cream bun finished with a nut topping" },
    { src: "/images/scrolling/IMG_3820.webp", name: "Chocolate cake with white chocolate shavings and truffles" },
    { src: "/images/scrolling/d957afa7-2fd6-48e5-b014-4b8a6382f752.webp", name: "An iced citrus cocktail served at the brew bar" },
  ];

  return (
    <>
      <Navbar />
      <MenuDrawer />
      <FeatureCategoryModal
        isOpen={isFeatureModalOpen}
        initialCategoryIndex={selectedCategoryIndex}
        onClose={() => setFeatureModalOpen(false)}
      />

      <main>
        {/* ─── Hero ─── */}
        <section className={styles.hero}>
          <div className={styles.heroBg}>
            <Image
              src="/images/shop/home-page-main-3.webp"
              alt="Marseli Cafe Storefront"
              fill
              className={styles.heroImage}
              priority
              quality={95}
              sizes="100vw"
            />
            <div className={styles.heroOverlay} />
          </div>

          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Authentic Italian, <br /> Made for You.
            </h1>

            <div className={styles.heroOrnament}>
              <span className={styles.ornamentLine} />
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <rect x="3.5" y="3.5" width="5" height="5" transform="rotate(45 6 6)" fill="var(--gold-color)" />
              </svg>
              <span className={styles.ornamentLine} />
            </div>

            <p className={styles.heroTagline}>
              From Milan mornings to Florentine evenings, discover a different corner of Europe for every mood.
            </p>

            <div className={styles.heroBtns}>
              <Link href="/menu" className="btn-primary">Explore The Menu &rsaquo;</Link>
            </div>
          </div>

          {/* Bottom feature carousel strip (compact & docked to hero background) */}
          <div className={styles.heroFeatures} ref={featureTrackRef}>
            {FEATURE_CATEGORIES.map((f, idx) => (
              <div
                key={f.id}
                className={styles.featureItem}
                onClick={() => {
                  setSelectedCategoryIndex(idx);
                  setFeatureModalOpen(true);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedCategoryIndex(idx);
                    setFeatureModalOpen(true);
                  }
                }}
              >
                <div className={styles.featureThumbWrap}>
                  <Image
                    src={f.coverImage}
                    alt={f.label}
                    fill
                    className={styles.featureThumbImg}
                    sizes="38px"
                  />
                  <div className={styles.featureIconBadge}>
                    {f.icon}
                  </div>
                </div>

                <div className={styles.featureText}>
                  <span className={styles.featureLabel}>{f.label}</span>
                  <span className={styles.featureSub}>{f.sub}</span>
                </div>

                <div className={styles.galleryIndicator}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Featured Food Gallery (Horizontal Scroll) ─── */}
        <section className={styles.gallerySection}>
          <div className={styles.galleryTrack}>
            {[...featured, ...featured].map((item, i) => (
              <div key={i} className={styles.galleryCard}>
                <Image src={item.src} alt={item.name} fill className={styles.galleryImg} sizes="280px" />
                {item.name && <span className={styles.galleryLabel}>{item.name}</span>}
              </div>
            ))}
          </div>
        </section>

        {/* ─── Story ─── */}
        <section className={styles.storySection}>
          <div className={`${styles.storyGrid} container`}>
            <div className={styles.storyContent}>
              <span className={styles.sectionTag}>Experience Fine Dining</span>
              <h2 className={styles.sectionTitle}>A Different Corner of Europe, Every Mood</h2>

              <p className={styles.storyText}>
                Where Every Mood Finds Its Place From Milan-inspired coffees to Parisian pastries and Florentine classics, every experience at Marseli is designed around how you want to feel. Europe, Served to Suit the Moment Whether you're here to work, celebrate, connect, or simply slow down, there's a European-inspired experience waiting at your table.
              </p>
              <p className={styles.storyText}>
                Not Every Escape Requires a Passport · Milan for slow mornings · Paris for creative afternoons · Florence for date nights · San Sebastián for shared moments.
              </p>
            </div>

            <div className={styles.storyVisual}>
              <div className={styles.storyImgFrame}>
                <Image
                  src="/images/shop/home-page-img-2.webp"
                  alt="Marseli interior collage"
                  fill
                  className={styles.storyImg}
                  sizes="(max-width:768px) 100vw, 50vw"
                  quality={90}
                />
              </div>
              <blockquote className={styles.pullQuote}>
                &ldquo;A destination where authentic Italian cuisine, refined craftsmanship, and contemporary elegance come together to inspire memorable moments.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        {/* ─── Day/Night Showcase ─── */}
        <DayNightShowcase />

        {/* ─── Specialties ─── */}
        <section className={styles.specialsSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Crafted from Scratch</span>
              <h2 className={styles.sectionTitle}>Show Stoppers!</h2>
              <div className={styles.sectionDivider} />
            </div>

            <div className={styles.specialsGrid}>
              {/* Card 1: Sourdough */}
              <div className={styles.specialCard}>
                <div className={styles.specialImgWrap}>
                  <Image src="/images/menu/home-page/dough.webp" alt="Sourdough Bread" fill className={styles.specialImg} sizes="(max-width:768px) 100vw, 33vw" quality={90} />
                </div>
                <div className={styles.specialBody}>
                  <h3>The House of Levain</h3>
                  <p>Slow-fermented, naturally leavened, and baked fresh each morning. A celebration of craftsmanship, patience, and the timeless beauty of artisan bread.</p>
                  <Link href="/menu" className={styles.specialLink}>Explore Sourdough Menu →</Link>
                </div>
              </div>

              {/* Card 2: Patisserie */}
              <div className={styles.specialCard}>
                <div className={styles.specialImgWrap}>
                  <Image src="/images/menu/home-page/pattesseri.webp" alt="Chocolate Feuillantine" fill className={styles.specialImg} sizes="(max-width:768px) 100vw, 33vw" quality={90} />
                </div>
                <div className={styles.specialBody}>
                  <h3>Dolce Galleria</h3>
                  <p>Where French technique meets Italian indulgence. Elegant pastries, refined desserts, and seasonal creations crafted to delight every sense.</p>
                  <Link href="/menu" className={styles.specialLink}>Explore Pâtisserie →</Link>
                </div>
              </div>

              {/* Card 3: Coffee */}
              <div className={styles.specialCard}>
                <div className={styles.specialImgWrap}>
                  <Image src="/images/menu/home-page/brew ritual.webp" alt="Cappuccino" fill className={styles.specialImg} sizes="(max-width:768px) 100vw, 33vw" quality={90} />
                </div>
                <div className={styles.specialBody}>
                  <h3>The Brew Ritual</h3>
                  <p>An immersive coffee experience featuring specialty beans, handcrafted brewing methods, and signature creations inspired by cafés across Europe.</p>
                  <Link href="/menu" className={styles.specialLink}>Explore Brew Bar →</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className={styles.ctaSection}>
          <div className={`${styles.ctaBox} container`}>
            <div className={styles.ctaContent}>
              <h2>Pull Up a Chair, Will You?</h2>
              <div className={styles.ctaText}>
                <p>
                  Life has a curious way of rushing us along. Coffee becomes a checklist, meals become appointments, and the people we love somehow end up waiting for &ldquo;someday.&rdquo; Here, I&rsquo;d rather you linger. Order the dessert. Say yes to the second coffee. Let the conversation wander a little longer than planned.
                </p>
                <p>
                  After all, the sweetest things in life were never meant to be hurried.
                </p>
                <p className={styles.ctaSignature}>
                  &mdash; Marseli
                </p>
              </div>
              <a href="tel:+917090779933" className="btn-primary">Call to Book &mdash; +91 70907 79933</a>
            </div>
          </div>
        </section>

        {/* ─── Reels (Horizontal Scroll) ─── */}
        <ReelsShowcase />
      </main>

      <Footer />
    </>
  );
}
