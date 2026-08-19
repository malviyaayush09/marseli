"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuDrawer } from "@/components/MenuDrawer";
import { ReservationModal } from "@/components/ReservationModal";
import { useApp } from "@/context/AppContext";
import menuData from "@/data/menu.json";
import { getMenuImage } from "@/data/menuImages";
import styles from "./Menu.module.css";

type TabType = "breakfast" | "lunch" | "drinks";

type MenuItem = {
  name: string;
  description: string;
  price: number | { [key: string]: number };
  tags: string[];
};

type SelectedItem = {
  item: MenuItem;
  category: string;
  imgSrc: string | null;
};

export default function MenuPage() {
  const { theme } = useApp();
  const [activeTab, setActiveTab] = useState<TabType>("breakfast");
  const [searchQuery, setSearchQuery] = useState("");
  const [dietFilter, setDietFilter] = useState<string>("all");
  const [selected, setSelected] = useState<SelectedItem | null>(null);

  // Close the detail popup on Escape and lock body scroll while it is open
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const tagLabels: { [key: string]: string } = {
    "veg": "Vegetarian",
    "eggitarian": "Eggitarian",
    "non-veg": "Non-Veg",
    "chicken": "Chicken",
    "pork": "Pork",
    "fish": "Seafood",
    "spicy": "Spicy",
    "popular": "Chef's Pick",
    "sweet": "Sweet",
    "healthy": "Healthy",
    "premium": "Premium",
    "classic": "Classic",
  };

  const categories = useMemo(() => {
    return menuData[activeTab] || [];
  }, [activeTab]);

  const filteredCategories = useMemo(() => {
    return categories
      .map((cat) => {
        const filteredItems = cat.items.filter((item) => {
          const matchesSearch =
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase());

          let matchesDiet = true;
          if (dietFilter !== "all") {
            if (dietFilter === "veg") {
              matchesDiet = item.tags.includes("veg") || item.tags.includes("veg-option");
            } else if (dietFilter === "non-veg") {
              matchesDiet =
                item.tags.includes("non-veg") ||
                item.tags.includes("chicken") ||
                item.tags.includes("pork") ||
                item.tags.includes("fish");
            } else if (dietFilter === "spicy") {
              matchesDiet = item.tags.includes("spicy");
            } else if (dietFilter === "popular") {
              matchesDiet = item.tags.includes("popular");
            } else {
              matchesDiet = item.tags.includes(dietFilter);
            }
          }

          return matchesSearch && matchesDiet;
        });

        return { ...cat, items: filteredItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [categories, searchQuery, dietFilter]);

  return (
    <>
      <Navbar />
      <MenuDrawer />
      <ReservationModal />

      <main className={`${styles.menuMain} ${theme === "night" ? styles.night : ""}`}>
        {/* Banner */}
        <section className={styles.headerBanner}>
          <div className={styles.bannerBg}>
            <Image
              src="/images/shop/menu-page.webp"
              alt="Marseli dining"
              fill
              className={styles.bannerImage}
              priority
              quality={100}
              sizes="100vw"
            />
            <div className={styles.bannerOverlay} />
          </div>
          <div className={`${styles.bannerContent} container`}>
            <span className={styles.bannerTag}>Savor the Artistry</span>
            <h1 className={styles.bannerTitle}>Worth Lingering Over</h1>
            <p className={styles.bannerSubtitle}>
              From artisan breakfasts and handcrafted pastas to specialty brews and indulgent desserts.
            </p>
          </div>
        </section>

        {/* Menu Content */}
        <section className={styles.menuContainerSection}>
          <div className="container">
            {/* Tab Navigation */}
            <div className={styles.tabNavigation}>
              {([
                { key: "breakfast", label: "Breakfast", time: "8 AM – 12 PM" },
                { key: "lunch", label: "Lunch & Dinner", time: "12 PM – 11 PM" },
                { key: "drinks", label: "Drinks & Brews", time: "8 AM – 11 PM" },
              ] as const).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => { setActiveTab(tab.key); setDietFilter("all"); }}
                  className={`${styles.tabBtn} ${activeTab === tab.key ? styles.activeTab : ""}`}
                  suppressHydrationWarning
                >
                  <span>{tab.label}</span>
                  <small>{tab.time}</small>
                </button>
              ))}
            </div>

            {/* Filters */}
            <div className={styles.filterControls}>
              <div className={styles.searchBox}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/></svg>
                <input
                  type="text"
                  placeholder="Search dishes, ingredients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  suppressHydrationWarning
                />
              </div>

              <div className={styles.tagsFilterWrap}>
                {["all", "veg", "non-veg", "popular", ...(activeTab === "drinks" ? ["hot"] : [])].map((f) => (
                  <button
                    key={f}
                    onClick={() => setDietFilter(f)}
                    className={`${styles.filterTagBtn} ${dietFilter === f ? styles.activeTagBtn : ""}`}
                    suppressHydrationWarning
                  >
                    {{ all: "All", veg: "Vegetarian", "non-veg": "Non-Veg", popular: "Popular", hot: "Hot Brews" }[f]}
                  </button>
                ))}
              </div>
            </div>

            {/* Timing notice */}
            {activeTab === "breakfast" && (
              <div className={styles.timingNotice}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
                <span><strong>Breakfast hours:</strong> Freshly crafted from 8:00 AM to 12:00 PM daily.</span>
              </div>
            )}

            {/* Items */}
            <div className={styles.menuGridContainer}>
              {filteredCategories.length === 0 ? (
                <div className={styles.noResults}>
                  <h3>No items found</h3>
                  <p>Try resetting your filters or typing another keyword.</p>
                  <button onClick={() => { setSearchQuery(""); setDietFilter("all"); }} className="btn-gold" suppressHydrationWarning>
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredCategories.map((category, catIndex) => (
                  <div key={category.category} className={styles.menuSection}>
                    <div className={styles.categoryHeader}>
                      <h2 className={styles.categoryTitle}>{category.category}</h2>
                      {category.subtitle && <p className={styles.categorySubtitle}>{category.subtitle}</p>}
                      <div className={styles.categoryDivider} />
                    </div>

                    <div className={styles.itemsGrid}>
                      {category.items.map((item, itemIndex) => {
                        const imgSrc = getMenuImage(item.name);
                        const isEager = catIndex === 0 && itemIndex < 12;

                        return (
                          <div
                            key={item.name}
                            className={`${styles.menuCard} ${imgSrc ? styles.hasImage : ""}`}
                            role="button"
                            tabIndex={0}
                            onClick={() => setSelected({ item, category: category.category, imgSrc: imgSrc ?? null })}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelected({ item, category: category.category, imgSrc: imgSrc ?? null });
                              }
                            }}
                          >
                            {/* Food Image */}
                            {imgSrc && (
                              <div className={styles.cardImageWrap}>
                                <Image
                                  src={imgSrc}
                                  alt={item.name}
                                  fill
                                  className={styles.cardImage}
                                  sizes="(max-width:600px) 100vw, (max-width:900px) 50vw, 350px"
                                  quality={85}
                                  priority={isEager}
                                />
                              </div>
                            )}

                            {/* Card Content */}
                            <div className={styles.cardContent}>
                              {/* Tags Row */}
                              <div className={styles.cardHeader}>
                                <div className={styles.dietIndicator}>
                                  {item.tags.includes("veg") ? (
                                    <span className={`${styles.dot} ${styles.vegDot}`} title="Vegetarian" />
                                  ) : item.tags.includes("eggitarian") ? (
                                    <span className={`${styles.dot} ${styles.eggDot}`} title="Eggitarian" />
                                  ) : (
                                    <span className={`${styles.dot} ${styles.nonVegDot}`} title="Non-Vegetarian" />
                                  )}
                                </div>
                                <div className={styles.itemTags}>
                                  {item.tags
                                    .filter((t) => !["veg", "non-veg", "eggitarian", "veg-option", "chicken-option", "fish-option"].includes(t))
                                    .slice(0, 2)
                                    .map((tag) => (
                                      <span key={tag} className={styles.badge}>
                                        {tagLabels[tag] || tag}
                                      </span>
                                    ))}
                                </div>
                              </div>

                              <div className={styles.cardBody}>
                                <h3 className={styles.itemName}>{item.name}</h3>
                                <p className={styles.itemDesc}>{item.description}</p>
                              </div>

                              <div className={styles.cardFooter}>
                                <div className={styles.priceContainer}>
                                  {typeof item.price === "number" ? (
                                    <span className={styles.itemPrice}>₹{item.price}</span>
                                  ) : (
                                    <div className={styles.priceVariants}>
                                      {Object.entries(item.price).map(([key, val]) => (
                                        <div key={key} className={styles.variantPriceRow}>
                                          <span className={styles.variantKey}>{key.replace("_", " ")}:</span>
                                          <span className={styles.variantPrice}>₹{val}</span>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Item Detail Popup */}
      {selected && (
        <div
          className={styles.detailOverlay}
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.item.name} details`}
        >
          <div className={styles.detailModal} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.detailClose}
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            {selected.imgSrc && (
              <div className={styles.detailImageWrap}>
                <Image
                  src={selected.imgSrc}
                  alt={selected.item.name}
                  fill
                  className={styles.detailImage}
                  sizes="(max-width:600px) 100vw, 480px"
                  quality={90}
                />
              </div>
            )}

            <div className={styles.detailBody}>
              <span className={styles.detailCategory}>{selected.category}</span>
              <h2 className={styles.detailName}>{selected.item.name}</h2>

              <div className={styles.detailTags}>
                {selected.item.tags.includes("veg") ? (
                  <span className={`${styles.dot} ${styles.vegDot}`} title="Vegetarian" />
                ) : selected.item.tags.includes("eggitarian") ? (
                  <span className={`${styles.dot} ${styles.eggDot}`} title="Eggitarian" />
                ) : (
                  <span className={`${styles.dot} ${styles.nonVegDot}`} title="Non-Vegetarian" />
                )}
                {selected.item.tags
                  .filter((t) => !["veg", "non-veg", "eggitarian", "veg-option", "chicken-option", "fish-option"].includes(t))
                  .map((tag) => (
                    <span key={tag} className={styles.badge}>
                      {tagLabels[tag] || tag}
                    </span>
                  ))}
              </div>

              <p className={styles.detailDesc}>{selected.item.description}</p>

              <div className={styles.detailPrice}>
                {typeof selected.item.price === "number" ? (
                  <span className={styles.itemPrice}>₹{selected.item.price}</span>
                ) : (
                  <div className={styles.priceVariants}>
                    {Object.entries(selected.item.price).map(([key, val]) => (
                      <div key={key} className={styles.variantPriceRow}>
                        <span className={styles.variantKey}>{key.replace("_", " ")}:</span>
                        <span className={styles.variantPrice}>₹{val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
