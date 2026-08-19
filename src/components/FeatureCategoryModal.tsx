"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./FeatureCategoryModal.module.css";

export interface FeatureCategory {
  id: string;
  label: string;
  sub: string;
  coverImage: string;
  description: string;
  icon: React.ReactNode;
  images: {
    src: string;
    title: string;
    description: string;
  }[];
}

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    id: "artisan-ingredients",
    label: "Artisan Ingredients",
    sub: "Always Fresh",
    coverImage: "/images/menu/BurrataAvocadoGardenBowl.webp",
    description: "Every dish begins with farm-fresh organic produce, authentic Italian extra virgin olive oil, 36-hour slow-fermented sourdough, and hand-selected herbs.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Zm0 0a14 14 0 0 1 5-9" />
      </svg>
    ),
    images: [
      {
        src: "/images/menu/BurrataAvocadoGardenBowl.webp",
        title: "Burrata & Avocado Garden Bowl",
        description: "Fresh Italian burrata, creamy avocado, heirloom tomatoes & homemade basil pesto",
      },
      {
        src: "/images/menu/home-page/dough.webp",
        title: "The House of Levain Sourdough",
        description: "Slow-fermented 36-hour naturally leavened artisan sourdough loaf",
      },
      {
        src: "/images/menu/ClassicCapreseFocaccia.webp",
        title: "Classic Caprese Focaccia",
        description: "House-baked olive focaccia with fresh buffalo mozzarella & vine-ripened tomatoes",
      },
      {
        src: "/images/menu/WhippedFetaBruschetta.webp",
        title: "Whipped Feta Bruschetta",
        description: "Creamy whipped feta on toasted levain topped with garlic-infused tomatoes",
      },
      {
        src: "/images/menu/BeetrootFetaSourdough.webp",
        title: "Beetroot & Feta Tartine",
        description: "Roasted organic beetroot, creamy feta, toasted pine nuts & microgreens",
      },
      {
        src: "/images/menu/TruffleMushroomArancini.webp",
        title: "Truffle Mushroom Arancini",
        description: "Crispy arborio rice balls with wild mushrooms, mozzarella & truffle aioli",
      },
      {
        src: "/images/menu/PorciniTruffleFettuccine.webp",
        title: "Porcini & Truffle Fettuccine",
        description: "Hand-rolled fettuccine tossed in wild porcini mushroom and white truffle cream",
      },
      {
        src: "/images/menu/QuinoaAvocadoSala.webp",
        title: "Quinoa & Roasted Veggie Salad",
        description: "Organic quinoa, creamy avocado, roasted peppers & Mediterranean dressing",
      },
    ],
  },
  {
    id: "specialty-coffee",
    label: "Specialty Coffee",
    sub: "Perfectly Crafted",
    coverImage: "/images/menu/home-page/coffee-brew.webp",
    description: "Single-origin Arabica beans roasted with precision, prepared using artisanal extraction methods and silky microfoam.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
    images: [
      {
        src: "/images/menu/home-page/coffee-brew.webp",
        title: "The Brew Ritual Pour-Over",
        description: "Handcrafted pour-over coffee highlighting subtle fruit and chocolate notes",
      },
      {
        src: "/images/menu/Cappuccino.webp",
        title: "Signature Velvet Cappuccino",
        description: "Rich espresso topped with dense, silky steamed milk foam & cocoa dusting",
      },
      {
        src: "/images/menu/Flatwhite.webp",
        title: "Microfoam Flat White",
        description: "Double ristretto shot with seamless, velvety microfoam",
      },
      {
        src: "/images/menu/Pistachiolatte.webp",
        title: "Italian Pistachio Latte",
        description: "Espresso infused with sweet Sicilian pistachio paste and steamed milk",
      },
      {
        src: "/images/menu/CranberryColdBrew.webp",
        title: "Cranberry Tonic Cold Brew",
        description: "18-hour cold brew infused with tart cranberry juice & sparkling tonic",
      },
      {
        src: "/images/menu/Vietnamese.webp",
        title: "Vietnamese Slow-Drip Brew",
        description: "Dark roast coffee slow-dripped over sweetened condensed milk & ice",
      },
      {
        src: "/images/menu/Coconutmatcha.webp",
        title: "Iced Coconut Matcha Latte",
        description: "Uji ceremonial grade matcha with organic coconut water & oat milk",
      },
      {
        src: "/images/menu/RaspberryMatcha.webp",
        title: "Raspberry Matcha Layered Brew",
        description: "Layered fresh raspberry puree, creamy milk, and vibrant green matcha",
      },
    ],
  },
  {
    id: "handcrafted-pastries",
    label: "Handcrafted Pastries",
    sub: "Made Daily",
    coverImage: "/images/menu/home-page/pattesseri.webp",
    description: "Baked fresh every morning using traditional French technique, pure European butter, and seasonal fruit preserves.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11h18v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
        <path d="M3 11V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2" />
        <path d="M12 7V4M9 4h6" />
      </svg>
    ),
    images: [
      {
        src: "/images/menu/home-page/pattesseri.webp",
        title: "Dolce Galleria Selection",
        description: "Daily selection of French pastries, croissants, and fruit tartlets",
      },
      {
        src: "/images/menu/AlmondCroissant.webp",
        title: "Signature Almond Croissant",
        description: "Flaky butter croissant filled with rich almond frangipane & toasted almonds",
      },
      {
        src: "/images/menu/BlueberryDanish.webp",
        title: "Fresh Blueberry Cream Danish",
        description: "Laminated puff pastry with vanilla bean custard & fresh blueberries",
      },
      {
        src: "/images/menu/CrmeBrleDanish.webp",
        title: "Crème Brûlée Danish",
        description: "Torched vanilla bean custard center with caramelized sugar crust",
      },
      {
        src: "/images/menu/ChocolateEscargot.webp",
        title: "Chocolate & Pistachio Escargot",
        description: "Spiral pastry rolled with Belgian dark chocolate chips & pistachio",
      },
      {
        src: "/images/menu/PainSuisse.webp",
        title: "Custard Pain Suisse",
        description: "Crispy laminated dough layered with pastry cream & chocolate morsels",
      },
      {
        src: "/images/menu/RoseDiplomatBeignet.webp",
        title: "Rose Diplomat Beignet",
        description: "Soft pillow doughnut filled with delicate rose diplomat cream",
      },
      {
        src: "/images/menu/StrawberryDanish.webp",
        title: "Glazed Strawberry Danish",
        description: "Crispy Danish casing filled with ripe strawberries & berry glaze",
      },
    ],
  },
  {
    id: "made-with-love",
    label: "Made with Love",
    sub: "Served with Soul",
    coverImage: "/images/menu/BreakfastTreatsSharingfor2.webp",
    description: "Comforting Italian & European classics cooked with warmth, meant to be lingered over and shared with loved ones.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
    images: [
      {
        src: "/images/menu/BreakfastTreatsSharingfor2.webp",
        title: "Grand Breakfast Sharing Feast",
        description: "Warm croissants, artisan sourdough, poached eggs, preserves & fruit for two",
      },
      {
        src: "/images/menu/BerryliciousFrenchToast.webp",
        title: "Berrylicious Brioche French Toast",
        description: "Thick brioche toast topped with mixed berries, whipped cream & maple syrup",
      },
      {
        src: "/images/menu/NutellaBananaFrenchToast.webp",
        title: "Nutella & Caramelized Banana Toast",
        description: "Brioche toast layered with hazelnut Nutella & caramelized banana slices",
      },
      {
        src: "/images/menu/ItalianBerryPancakes.webp",
        title: "Fluffy Italian Berry Pancakes",
        description: "Stack of soufflé-style pancakes with mascarpone cream & wild berry compote",
      },
      {
        src: "/images/menu/ClassicEggsBenedict.webp",
        title: "Classic Poached Eggs Benedict",
        description: "Poached eggs on toasted English muffin with velvety warm hollandaise",
      },
      {
        src: "/images/menu/MarseliSignatureLasagnaChicken.webp",
        title: "Marseli Oven-Baked Signature Lasagna",
        description: "Fresh pasta sheets layered with slow-cooked ragù, béchamel & mozzarella",
      },
      {
        src: "/images/menu/SmoresHotChocolate.webp",
        title: "Campfire S'mores Hot Chocolate",
        description: "Decadent dark hot chocolate topped with toasted giant marshmallow & graham cracker",
      },
      {
        src: "/images/menu/TresLeches.webp",
        title: "Marseli Signature Tres Leches",
        description: "Moist sponge cake soaked in three specialty milks, topped with light cream",
      },
    ],
  },
];

interface FeatureCategoryModalProps {
  isOpen: boolean;
  initialCategoryIndex?: number;
  onClose: () => void;
}

export const FeatureCategoryModal: React.FC<FeatureCategoryModalProps> = ({
  isOpen,
  initialCategoryIndex = 0,
  onClose,
}) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(initialCategoryIndex);
  const [lightboxImageIndex, setLightboxImageIndex] = useState<number | null>(null);

  // Sync initial index when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveCategoryIndex(initialCategoryIndex);
      setLightboxImageIndex(null);
    }
  }, [isOpen, initialCategoryIndex]);

  // Handle escape key to close modal or lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxImageIndex !== null) {
          setLightboxImageIndex(null);
        } else if (isOpen) {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, lightboxImageIndex, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const currentCategory = FEATURE_CATEGORIES[activeCategoryIndex] || FEATURE_CATEGORIES[0];
  const activeImage = lightboxImageIndex !== null ? currentCategory.images[lightboxImageIndex] : null;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxImageIndex !== null) {
      setLightboxImageIndex((prev) =>
        prev === 0 ? currentCategory.images.length - 1 : (prev as number) - 1
      );
    }
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxImageIndex !== null) {
      setLightboxImageIndex((prev) =>
        prev === currentCategory.images.length - 1 ? 0 : (prev as number) + 1
      );
    }
  };

  return (
    <>
      <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
        <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <div className={styles.modalHeader}>
            <div className={styles.headerTitleGroup}>
              <div className={styles.categoryIconBadge}>{currentCategory.icon}</div>
              <div>
                <h2 className={styles.headerTitle}>{currentCategory.label}</h2>
                <span className={styles.headerSubtitle}>{currentCategory.sub}</span>
              </div>
            </div>
            <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Category Tabs */}
          <div className={styles.tabsContainer}>
            {FEATURE_CATEGORIES.map((cat, idx) => {
              const isActive = idx === activeCategoryIndex;
              return (
                <button
                  key={cat.id}
                  className={`${styles.tabButton} ${isActive ? styles.tabButtonActive : ""}`}
                  onClick={() => {
                    setActiveCategoryIndex(idx);
                    setLightboxImageIndex(null);
                  }}
                >
                  <span className={styles.tabIcon}>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Category Meta Description */}
          <div className={styles.categoryMetaBar}>
            <p className={styles.categoryDesc}>{currentCategory.description}</p>
            <Link href="/menu" className={styles.viewMenuBtn} onClick={onClose}>
              <span>Explore Menu</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Gallery Grid */}
          <div className={styles.modalBody}>
            <div className={styles.galleryGrid}>
              {currentCategory.images.map((item, imgIdx) => (
                <div
                  key={imgIdx}
                  className={styles.imageCard}
                  onClick={() => setLightboxImageIndex(imgIdx)}
                >
                  <div className={styles.imageWrapper}>
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className={styles.cardImg}
                      sizes="(max-width: 768px) 50vw, (max-width: 992px) 33vw, 25vw"
                      quality={85}
                    />
                    <div className={styles.cardOverlay}>
                      <div className={styles.expandBadge}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="15 3 21 3 21 9" />
                          <polyline points="9 21 3 21 3 15" />
                          <line x1="21" y1="3" x2="14" y2="10" />
                          <line x1="3" y1="21" x2="10" y2="14" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <p className={styles.cardDesc}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Full View */}
      {activeImage && lightboxImageIndex !== null && (
        <div className={styles.lightboxOverlay} onClick={() => setLightboxImageIndex(null)}>
          <button
            className={styles.lightboxClose}
            onClick={() => setLightboxImageIndex(null)}
            aria-label="Close Lightbox"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <button
            className={styles.lightboxNavPrev}
            onClick={handlePrevImage}
            aria-label="Previous Image"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            className={styles.lightboxNavNext}
            onClick={handleNextImage}
            aria-label="Next Image"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.lightboxImageFrame}>
              <Image
                src={activeImage.src}
                alt={activeImage.title}
                fill
                className={styles.lightboxImg}
                quality={95}
                priority
              />
            </div>
            <div className={styles.lightboxCaption}>
              <h3 className={styles.lightboxTitle}>{activeImage.title}</h3>
              <p className={styles.lightboxDesc}>{activeImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
