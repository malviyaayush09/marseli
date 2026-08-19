"use client";

import React, { useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import styles from "./MenuDrawer.module.css";

export const MenuDrawer: React.FC = () => {
  const {
    isCartOpen,
    setCartOpen,
    selectedItems,
    updateQuantity,
    removeItem,
    clearSelection,
    theme,
  } = useApp();

  const drawerRef = useRef<HTMLDivElement>(null);

  // Close drawer on clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        isCartOpen &&
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node)
      ) {
        setCartOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isCartOpen, setCartOpen]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  const subtotal = selectedItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const gstRate = 0.05; // 5% GST for cafes in India
  const serviceChargeRate = 0.10; // 10% Service Charge
  const gst = subtotal * gstRate;
  const serviceCharge = subtotal * serviceChargeRate;
  const total = subtotal + gst + serviceCharge;

  // Handle download receipt
  const handleExportReceipt = () => {
    let receiptText = `============= MARSELI RECEIPT =============\n`;
    receiptText += `Cafe Patisserie & Brew Bar\n`;
    receiptText += `Date: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}\n`;
    receiptText += `--------------------------------------------\n`;
    
    selectedItems.forEach((item) => {
      receiptText += `${item.name.padEnd(25)} x ${item.quantity}  Rs. ${item.price * item.quantity}\n`;
    });
    
    receiptText += `--------------------------------------------\n`;
    receiptText += `Subtotal:`.padEnd(30) + `Rs. ${subtotal.toFixed(2)}\n`;
    receiptText += `GST (5%):`.padEnd(30) + `Rs. ${gst.toFixed(2)}\n`;
    receiptText += `Service Charge (10%):`.padEnd(30) + `Rs. ${serviceCharge.toFixed(2)}\n`;
    receiptText += `============================================\n`;
    receiptText += `Grand Total:`.padEnd(30) + `Rs. ${total.toFixed(2)}\n`;
    receiptText += `============================================\n`;
    receiptText += `Thank you for choosing Marseli.\n`;
    receiptText += `Show this selection to your waiter to place your order!\n`;

    const blob = new Blob([receiptText], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `marseli_selection_${Date.now()}.txt`;
    link.click();
  };

  return (
    <>
      {/* Overlay Backdrop */}
      <div className={`${styles.overlay} ${isCartOpen ? styles.overlayVisible : ""}`} />

      {/* Drawer Container */}
      <div
        ref={drawerRef}
        className={`${styles.drawer} ${isCartOpen ? styles.drawerOpen : ""} ${
          theme === "night" ? styles.night : ""
        }`}
        aria-hidden={!isCartOpen}
      >
        {/* Header */}
        <div className={styles.drawerHeader}>
          <div className={styles.headerTitleWrap}>
            <h3 className={styles.title}>My Selection</h3>
            <span className={styles.countBadge}>
              {selectedItems.reduce((acc, i) => acc + i.quantity, 0)} items
            </span>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className={styles.closeBtn}
            aria-label="Close Selection Drawer"
            suppressHydrationWarning
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Selected Items Content */}
        <div className={styles.drawerBody}>
          {selectedItems.length === 0 ? (
            <div className={styles.emptyState}>
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={styles.emptyIcon}>
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                <line x1="9" x2="9.01" y1="9" y2="9"/>
                <line x1="15" x2="15.01" y1="9" y2="9"/>
              </svg>
              <p className={styles.emptyText}>Your menu selection is empty.</p>
              <p className={styles.emptyHint}>
                Explore the menu and select your favorite dishes to estimate prices.
              </p>
            </div>
          ) : (
            <div className={styles.itemsList}>
              <div className={styles.listHeader}>
                <span>Item</span>
                <span>Qty</span>
                <span className={styles.alignRight}>Price</span>
              </div>
              
              {selectedItems.map((item) => (
                <div key={item.name} className={styles.itemRow}>
                  <div className={styles.itemMeta}>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.itemCat}>{item.category}</span>
                  </div>
                  
                  {/* Quantity controls */}
                  <div className={styles.qtyControls}>
                    <button
                      onClick={() => updateQuantity(item.name, item.quantity - 1)}
                      className={styles.qtyBtn}
                      suppressHydrationWarning
                    >
                      &minus;
                    </button>
                    <span className={styles.qtyVal}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.name, item.quantity + 1)}
                      className={styles.qtyBtn}
                      suppressHydrationWarning
                    >
                      +
                    </button>
                  </div>
                  
                  {/* Price */}
                  <div className={styles.itemPriceCol}>
                    <span className={styles.itemPrice}>
                      Rs. {item.price * item.quantity}
                    </span>
                    <button
                      onClick={() => removeItem(item.name)}
                      className={styles.removeLink}
                      suppressHydrationWarning
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <button onClick={clearSelection} className={styles.clearBtn} suppressHydrationWarning>
                Clear Selection
              </button>
            </div>
          )}
        </div>

        {/* Footer Billing calculations */}
        {selectedItems.length > 0 && (
          <div className={styles.drawerFooter}>
            <div className={styles.billRow}>
              <span>Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            <div className={styles.billRow}>
              <span>GST (5%)</span>
              <span>Rs. {gst.toFixed(2)}</span>
            </div>
            <div className={styles.billRow}>
              <span>Service Charge (10%)</span>
              <span>Rs. {serviceCharge.toFixed(2)}</span>
            </div>
            
            <div className={`${styles.billRow} ${styles.totalRow}`}>
              <span>Grand Total</span>
              <span>Rs. {total.toFixed(2)}</span>
            </div>

            <button onClick={handleExportReceipt} className={styles.checkoutBtn} suppressHydrationWarning>
              Save Selection Summary
            </button>
            <p className={styles.footerNote}>
              Save summary to show at the cafe counter. Taxes & charges are estimated.
            </p>
          </div>
        )}
      </div>
    </>
  );
};
