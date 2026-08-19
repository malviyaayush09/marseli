"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import styles from "./Footer.module.css";

export const Footer: React.FC = () => {
  const { theme, setReserveOpen } = useApp();

  return (
    <footer className={`${styles.footer} ${theme === "night" ? styles.night : ""}`}>
      <div className={`${styles.container} container`}>
        {/* Brand Column */}
        <div className={styles.brandCol}>
          <Image
            src="/images/logos/logo.webp"
            alt="Marseli Emblem"
            width={80}
            height={80}
            className={`${styles.emblem}`}
          />
          <h3 className={styles.brandTitle}>MARSELI</h3>
          <p className={styles.brandTagline}>CAFÉ &bull; PATISSERIE</p>
          <p className={styles.brandDesc}>
            A tribute to slow food, European sensibilities, and the obsession with raw, beautiful ingredients.
          </p>
        </div>

        {/* Operating Hours Column */}
        <div className={styles.hoursCol}>
          <h4 className={styles.colTitle}>Hours & Timings</h4>
          <ul className={styles.hoursList}>
            <li>
              <span className={styles.day}>Breakfast Menu</span>
              <span className={styles.time}>8:00 AM &ndash; 12:00 PM</span>
            </li>
            <li>
              <span className={styles.day}>Lunch & Mains</span>
              <span className={styles.time}>12:00 PM &ndash; 11:00 PM</span>
            </li>
            <li>
              <span className={styles.day}>Brew Bar & Desserts</span>
              <span className={styles.time}>8:00 AM &ndash; 11:00 PM</span>
            </li>
            <li className={styles.note}>
              * Open 7 days a week for dine-in & takeaway.
            </li>
          </ul>
        </div>

        {/* Navigation & Address Column */}
        <div className={styles.navCol}>
          <h4 className={styles.colTitle}>Visit Us</h4>
          <p className={styles.address}>
            24th Main Rd, 1st Sector, HSR Layout, 
            <br />
            Bengaluru, Karnataka 
            <br />
            560102
          </p>
          <p className={styles.contact}>
            <strong>Reservations:</strong>{" "}
            <a href="tel:+917090779933" className={styles.contactLink}>
              +91 70907 79933
            </a>
            <br />
            <strong>Email:</strong>{" "}
            <a href="mailto:hsrmarseli@breadandbeanstudio.com" className={styles.contactLink}>
              hsrmarseli@breadandbeanstudio.com
            </a>
          </p>
          <div className={styles.footerLinks}>
            <button onClick={() => setReserveOpen(true)} className={styles.footerLinkBtn} suppressHydrationWarning>
              Reserve Table
            </button>
            &bull;
            <Link href="/menu" className={styles.footerLink}>
              View Menu
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`${styles.bottomContainer} container`}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Marseli Cafe. All rights reserved.
          </p>
          <div className={styles.socials}>
            <a href="https://instagram.com/marselicafe" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/></svg>
            </a>
            <a href="https://facebook.com/marselicafe" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
