"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import styles from "./Navbar.module.css";

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, selectedItems, setCartOpen } = useApp();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isMenu = pathname === "/menu";
  const [scrolled, setScrolled] = useState(false);
  // While the hero/banner is behind the navbar force the dark
  // "night" treatment so it reads on the hero image, regardless of theme.
  const [overHero, setOverHero] = useState(isHome || isMenu);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll to apply solid background transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      if (isHome) {
        // Hero is 100vh (min 700px); switch once it scrolls past the navbar.
        const heroHeight = Math.max(window.innerHeight, 700);
        setOverHero(window.scrollY < heroHeight - 72);
      } else if (isMenu) {
        // Menu banner is min 340px height
        setOverHero(window.scrollY < 340 - 72);
      } else {
        setOverHero(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHome, isMenu]);

  // Effective dark appearance: real night theme, or sitting over the hero.
  const showNight = theme === "night" || overHero;

  const totalSelectedQty = selectedItems.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Our Story", href: "/story" }
  ];

  const isStoryPage = pathname === "/story";

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""} ${showNight ? styles.night : ""} ${isStoryPage ? styles.storyNav : ""}`}>
      <div className={`${styles.container} container`}>
        {/* Brand Logo */}
        <Link href="/" className={styles.logoContainer}>
          <Image
            src={showNight ? "/images/logos/logo-main-v2.webp" : "/images/logos/logo-light-v2.webp"}
            alt="Marseli Logo"
            width={showNight ? 831 : 327}
            height={showNight ? 196 : 76}
            className={styles.logoImage}
            priority
          />
        </Link>

        {/* Desktop Links */}
        <div className={styles.desktopNav}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${pathname === link.href ? styles.activeLink : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          {/* Day/Night Theme Switcher */}
          <button 
            onClick={toggleTheme} 
            className={styles.themeToggle} 
            title={`Switch to ${theme === "day" ? "Night" : "Day"} Mode`}
            aria-label="Toggle Theme"
            suppressHydrationWarning
          >
            {theme === "day" ? (
              // Sun Icon
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
            ) : (
              // Moon Icon with golden glow
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EADCB9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            )}
          </button>

          {/* Cart Icon / Selector Indicator */}
          <button onClick={() => setCartOpen(true)} className={styles.cartBtn} aria-label="Open Cart" suppressHydrationWarning>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
              <line x1="3" x2="21" y1="6" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {totalSelectedQty > 0 && (
              <span className={styles.cartBadge}>{totalSelectedQty}</span>
            )}
          </button>

          {/* Hamburger Menu Icon (Mobile) */}
          <button 
            className={`${styles.hamburger} ${mobileMenuOpen ? styles.activeHamburger : ""}`} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            suppressHydrationWarning
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.mobileMenuVisible : ""}`}>
        <div className={styles.mobileLinks}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.mobileLink} ${pathname === link.href ? styles.activeMobileLink : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};
