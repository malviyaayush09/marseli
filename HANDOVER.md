# Marseli Cafe Patisserie - Frontend Handover & Backend Integration Guide

This document is intended for backend engineers, CMS developers, and full-stack developers inheriting the Marseli Cafe Patisserie frontend codebase. It outlines the architecture, state management, and the **exact integration points** required to connect this UI to a production backend (e.g., Node.js/Python/Go API, Headless CMS, POS System, or Reservation Engine).

---

## 1. Architecture Overview

The frontend is built with **Next.js 14+ (App Router)** and **TypeScript**. 
Key structural principles:
- **Server vs Client Components**: Most interactive UI elements (like the Navbar, Modals, Menu filtering) are marked with `"use client"`. Static wrapping is handled by Server Components.
- **Styling**: Vanilla CSS Modules with CSS Variables (`src/app/globals.css`). The entire Day/Night thematic shift is handled by toggling a `data-theme` attribute on the `<html>` tag.
- **Global State**: Managed via a React Context (`src/context/AppContext.tsx`). It holds the current theme, shopping cart items (`selectedItems`), and modal visibility states.

---

## 2. API Integration Points

Currently, the frontend uses mock data stored in local JSON files and simulates actions like checkout and table reservations. Below are the steps to replace these with real backend APIs.

### 2.1. Menu & Catalog Data (Headless CMS / DB)
**Current State**: Menu items are loaded statically from `src/data/menu.json`.
**Target State**: Fetch menu data dynamically from an API (e.g., `GET /api/menu`).

**Integration Step**:
1. Open `src/app/menu/page.tsx`.
2. Locate the static import:
   ```typescript
   import menuData from "@/data/menu.json";
   ```
3. Refactor the page to fetch data inside a `useEffect` or convert it to a Server Component to fetch data before rendering:
   ```typescript
   // Example inside a Server Component or Client useEffect:
   const response = await fetch('https://api.marseli.com/v1/menu');
   const menuData = await response.json();
   ```
4. **Data Schema Required from Backend**:
   The backend should return an object grouped by tabs (e.g., `breakfast`, `lunch`, `drinks`). Each tab contains an array of category objects:
   ```json
   {
     "breakfast": [
       {
         "category": "Classic Plates",
         "subtitle": "Served until 12 PM",
         "items": [
           {
             "name": "English Breakfast",
             "description": "Bacon, eggs, hash browns...",
             "price": 450, // Or an object: { "chicken": 450, "pork": 470 }
             "tags": ["non-veg", "popular"]
           }
         ]
       }
     ]
   }
   ```

### 2.2. Order / Checkout Submission (POS Integration)
**Current State**: The `MenuDrawer` (Cart) allows users to select items, adjust quantities, and then click "Export Receipt", which currently just generates a `.txt` file locally.
**Target State**: Send the cart payload to the backend to create an order (e.g., `POST /api/orders`).

**Integration Step**:
1. Open `src/components/MenuDrawer.tsx`.
2. Locate the `handleExportReceipt` function.
3. Replace the `.txt` generation with an API call:
   ```typescript
   const handleCheckout = async () => {
     try {
       const orderPayload = {
         items: selectedItems.map(i => ({
           name: i.item.name,
           category: i.category,
           quantity: i.quantity,
           price: i.item.price // Handle variants if necessary
         })),
         totals: { subtotal, gst, serviceCharge, total }
       };

       const res = await fetch('https://api.marseli.com/v1/orders/checkout', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(orderPayload)
       });

       const data = await res.json();
       // Handle success (clear cart, show confirmation, redirect to payment)
     } catch (err) {
       // Handle error
     }
   };
   ```

### 2.3. Table Reservations
**Current State**: The `ReservationModal` component has a fully validated form. Upon submission, it simulates a successful booking and displays a local confirmation UI.
**Target State**: Submit booking data to the backend (e.g., `POST /api/reservations`).

**Integration Step**:
1. Open `src/components/ReservationModal.tsx` (and `src/app/reserve/page.tsx` if standalone).
2. Locate the `handleSubmit` function.
3. Inject the API call inside the `if (validate())` block:
   ```typescript
   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     if (validate()) {
       try {
         setIsLoading(true);
         const res = await fetch('https://api.marseli.com/v1/reservations', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(formData)
         });
         
         if (res.ok) {
           const { bookingId } = await res.json();
           // Update UI to show confirmation using bookingId
           setSubmitted(true);
         }
       } catch (error) {
         // Show error notification
       } finally {
         setIsLoading(false);
       }
     }
   };
   ```

### 2.4. Image Management & CDN Integration
Currently, images are stored locally in the `public/images/` directory. 
- The `src/data/menuImages.ts` utility maps item names to their respective local file paths.
- **For Production**: You should migrate images to a CDN (like AWS S3, Cloudinary, or Vercel Blob). Update the backend menu API to return absolute `imageUrl` strings for each item, and update `next.config.ts` to allow `images.remotePatterns` for your chosen CDN domains.

---

## 3. Theming & Global State

If you need to trigger modals from anywhere in the app, or change the theme dynamically, use the context:

```typescript
import { useApp } from "@/context/AppContext";

const MyComponent = () => {
  const { theme, toggleTheme, setCartOpen, setReserveOpen } = useApp();
  
  return (
    <button onClick={() => setReserveOpen(true)}>Book Now</button>
  );
}
```

## 4. Final Deployment Checklist
Before going live, ensure:
- [ ] Next.js `Image` component domains are configured in `next.config.ts`.
- [ ] Environment variables (e.g., `NEXT_PUBLIC_API_URL`) are set in your deployment platform.
- [ ] Unused local mock JSON files and scripts (like `check_images.js` or `fix_menu.js`) are removed.

---
*For further architectural questions or UI modifications, refer to standard Next.js documentation and the local CSS module schemas.*
