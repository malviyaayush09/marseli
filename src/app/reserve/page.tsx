"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuDrawer } from "@/components/MenuDrawer";
import { ReservationModal } from "@/components/ReservationModal";
import { useApp } from "@/context/AppContext";
import styles from "./Reserve.module.css";

export default function ReservePage() {
  const { theme } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    time: "19:00",
    guests: "2",
    diet: "none",
    requests: "",
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name) tempErrors.name = "Name is required";
    if (!formData.phone) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9]{10,14}$/.test(formData.phone.replace(/\s/g, ""))) {
      tempErrors.phone = "Invalid phone number format";
    }
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }
    if (!formData.date) tempErrors.date = "Date is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <>
      <Navbar />
      <MenuDrawer />
      <ReservationModal />

      <main className={`${styles.reserveMain} ${theme === "night" ? styles.night : ""}`}>
        {/* Banner Section */}
        <section className={styles.banner}>
          <div className={`${styles.bannerContent} container`}>
            <span className={styles.bannerTag}>Join Our Table</span>
            <h1 className={styles.bannerTitle}>Reservations</h1>
            <p className={styles.bannerSubtitle}>
              Experience slow-food dining and curated European hospitality in Bangalore.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className={styles.contentSection}>
          <div className="container">
            <div className={styles.reserveGrid}>
              
              {/* Left Column: Form */}
              <div className={styles.formContainer}>
                {!submitted ? (
                  <form onSubmit={handleSubmit} className={styles.form}>
                    <h3 className={styles.formTitle}>Book a Table</h3>
                    <p className={styles.formSubtitle}>Please complete the details below to request your booking.</p>
                    <div className={styles.divider} />

                    <div className={styles.formFields}>
                      {/* Name */}
                      <div className={styles.inputGroup}>
                        <label htmlFor="name">Full Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. John Doe"
                          className={errors.name ? styles.inputError : ""}
                        />
                        {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
                      </div>

                      {/* Phone */}
                      <div className={styles.inputGroup}>
                        <label htmlFor="phone">Phone Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. +91 98765 43210"
                          className={errors.phone ? styles.inputError : ""}
                        />
                        {errors.phone && <span className={styles.errorMsg}>{errors.phone}</span>}
                      </div>

                      {/* Email */}
                      <div className={styles.inputGroup}>
                        <label htmlFor="email">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. john@example.com"
                          className={errors.email ? styles.inputError : ""}
                        />
                        {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
                      </div>

                      {/* Guests */}
                      <div className={styles.inputGroup}>
                        <label htmlFor="guests">Number of Guests</label>
                        <select id="guests" name="guests" value={formData.guests} onChange={handleChange}>
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="5">5 Guests</option>
                          <option value="6">6 Guests</option>
                          <option value="7">7 Guests</option>
                          <option value="8">8+ Guests (Call Cafe)</option>
                        </select>
                      </div>

                      {/* Date */}
                      <div className={styles.inputGroup}>
                        <label htmlFor="date">Date *</label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className={errors.date ? styles.inputError : ""}
                        />
                        {errors.date && <span className={styles.errorMsg}>{errors.date}</span>}
                      </div>

                      {/* Time */}
                      <div className={styles.inputGroup}>
                        <label htmlFor="time">Preferred Time</label>
                        <select id="time" name="time" value={formData.time} onChange={handleChange}>
                          <option value="08:00">08:00 AM (Breakfast)</option>
                          <option value="09:30">09:30 AM (Breakfast)</option>
                          <option value="11:00">11:00 AM (Breakfast)</option>
                          <option value="12:30">12:30 PM (Lunch)</option>
                          <option value="14:00">02:00 PM (Lunch)</option>
                          <option value="15:30">03:30 PM (High Tea)</option>
                          <option value="17:00">05:00 PM (High Tea)</option>
                          <option value="19:00">07:00 PM (Dinner)</option>
                          <option value="20:30">08:30 PM (Dinner)</option>
                          <option value="21:30">09:30 PM (Dinner)</option>
                        </select>
                      </div>

                      {/* Dietary Preferences */}
                      <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                        <label htmlFor="diet">Dietary Preferences</label>
                        <select id="diet" name="diet" value={formData.diet} onChange={handleChange}>
                          <option value="none">No Specific Preference</option>
                          <option value="veg">Vegetarian</option>
                          <option value="eggitarian">Egg-vegetarian</option>
                          <option value="vegan">Vegan</option>
                          <option value="gluten-free">Gluten Free</option>
                          <option value="pork-free">No Pork / Halal</option>
                        </select>
                      </div>

                      {/* Requests */}
                      <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                        <label htmlFor="requests">Special Requests (Optional)</label>
                        <textarea
                          id="requests"
                          name="requests"
                          value={formData.requests}
                          onChange={handleChange}
                          placeholder="e.g. Birthday, window table, child seat, etc."
                          rows={3}
                        />
                      </div>
                    </div>

                    <button type="submit" className={styles.submitBtn}>
                      Request Table Booking
                    </button>
                  </form>
                ) : (
                  /* Success Frame */
                  <div className={styles.successState}>
                    <div className={styles.successIcon}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FAF9F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    </div>
                    <h2 className={styles.successTitle}>Booking Requested</h2>
                    <p className={styles.successSubtitle}>
                      Thank you, {formData.name}. Your booking request has been registered under:
                    </p>
                    
                    <div className={styles.bookingDetails}>
                      <div className={styles.detailRow}>
                        <span>Guests:</span>
                        <strong>{formData.guests} Guests</strong>
                      </div>
                      <div className={styles.detailRow}>
                        <span>Date:</span>
                        <strong>{formData.date}</strong>
                      </div>
                      <div className={styles.detailRow}>
                        <span>Time:</span>
                        <strong>{formData.time}</strong>
                      </div>
                      <div className={styles.detailRow}>
                        <span>Confirmation ID:</span>
                        <strong className={styles.confId}>MSL-{Math.floor(100000 + Math.random() * 900000)}</strong>
                      </div>
                    </div>

                    <p className={styles.successNote}>
                      Our hospitality team will review and confirm your table assignment via email/text message.
                    </p>

                    <button onClick={() => setSubmitted(false)} className={styles.resetBtn}>
                      Book Another Table
                    </button>
                  </div>
                )}
              </div>

              {/* Right Column: Policies & Address Info */}
              <div className={styles.infoContainer}>
                <div className="gold-border-box">
                  <div className={styles.infoCard}>
                    <h3 className={styles.infoTitle}>Booking Policies</h3>
                    <ul className={styles.policyList}>
                      <li>
                        <strong>Grace Period:</strong> Tables are held for a maximum of 15 minutes from the reserved time slot. Please notify us if you are running late.
                      </li>
                      <li>
                        <strong>Large Gatherings:</strong> For reservations of more than 8 guests, please dial our booking desk directly at +91 70907 79933.
                      </li>
                      <li>
                        <strong>Special Themes:</strong> Custom cake orders require a minimum 24-hour advance notice.
                      </li>
                    </ul>

                    <h3 className={styles.infoTitle} style={{ marginTop: "40px" }}>Visit Marseli</h3>
                    <div className={styles.addressBlock}>
                      <p>
                        <strong>Address:</strong>
                        <br />
                        24th Main Road, 1st Sector, HSR Layout,
                        <br />
                        Bengaluru, Karnataka 560102
                      </p>
                      <p style={{ marginTop: "16px" }}>
                        <strong>Opening Hours:</strong>
                        <br />
                        Mon &ndash; Sun: 8:00 AM &ndash; 11:00 PM
                      </p>
                    </div>

                    {/* Styled Maps Mockup Frame */}
                    <div className={styles.mapMockup}>
                      <div className={styles.mapPin}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#C5A880" stroke="#1A3322" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                      </div>
                      <span>Marseli Patisserie & Cafe</span>
                      <small>24th Main Road, HSR Layout</small>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
