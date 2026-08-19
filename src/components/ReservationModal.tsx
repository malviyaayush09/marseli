"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import styles from "./ReservationModal.module.css";

export const ReservationModal: React.FC = () => {
  const { isReserveOpen, setReserveOpen, theme } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "19:00",
    guests: "2",
    diet: "none",
    requests: "",
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Reset form when modal opens
  useEffect(() => {
    if (isReserveOpen) {
      setSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        email: "",
        date: new Date(Date.now() + 86400000).toISOString().split("T")[0], // Tomorrow's date
        time: "19:00",
        guests: "2",
        diet: "none",
        requests: "",
      });
      setErrors({});
    }
  }, [isReserveOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isReserveOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isReserveOpen]);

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

  if (!isReserveOpen) return null;

  return (
    <div className={`${styles.modalOverlay} ${theme === "night" ? styles.night : ""}`}>
      <div className={styles.modalContent} role="dialog" aria-modal="true">
        {/* Close Button */}
        <button
          onClick={() => setReserveOpen(false)}
          className={styles.closeBtn}
          aria-label="Close Reservation Modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.header}>
              <h2 className={styles.title}>Reserve a Table</h2>
              <p className={styles.subtitle}>
                Experience Marseli’s signature culinary showcase. Book your table below.
              </p>
              <div className={styles.divider} />
            </div>

            <div className={styles.formGrid}>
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

              {/* Special Requests */}
              <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                <label htmlFor="requests">Special Requests (Optional)</label>
                <textarea
                  id="requests"
                  name="requests"
                  value={formData.requests}
                  onChange={handleChange}
                  placeholder="e.g. Birthday celebration, window table preference, baby seat required, etc."
                  rows={3}
                />
              </div>
            </div>

            <button type="submit" className={styles.submitBtn}>
              Confirm Booking Request
            </button>
          </form>
        ) : (
          /* Confirmation State */
          <div className={styles.successState}>
            <div className={styles.successIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#FAF9F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <h2 className={styles.successTitle}>Reservation Requested</h2>
            <p className={styles.successSubtitle}>
              Thank you, {formData.name}. We have received your table booking request.
            </p>
            
            <div className={styles.bookingDetails}>
              <div className={styles.detailRow}>
                <span>Guests:</span>
                <strong>{formData.guests} Guests</strong>
              </div>
              <div className={styles.detailRow}>
                <span>Date:</span>
                <strong>{new Date(formData.date).toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong>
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
              A confirmation text message and email has been sent to {formData.phone} and {formData.email}.
            </p>

            <button onClick={() => setReserveOpen(false)} className={styles.doneBtn}>
              Back to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
