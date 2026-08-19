# Marseli Cafe Patisserie

Welcome to the frontend repository for **Marseli Cafe Patisserie**. This project is a premium, production-grade web application built to showcase the Marseli brand, handle menu exploration, and manage table reservations. 

It is designed with performance, accessibility, and modern aesthetics in mind, featuring a custom Day/Night thematic atmosphere.

## 🚀 Tech Stack

- **Framework**: [Next.js 14+ (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS Modules (Custom Design System with CSS Variables)
- **State Management**: React Context API
- **Tooling**: ESLint, Turbopack

## 📂 Project Structure

```text
marseli/
├── public/               # Static assets (images, logos, fonts)
├── src/
│   ├── app/              # Next.js App Router (pages, layouts, globals.css)
│   ├── components/       # Reusable UI components (Navbar, Footer, Modals)
│   ├── context/          # React Context (Global state for Cart, Theme, Modals)
│   └── data/             # Local JSON data (to be replaced by CMS/Backend APIs)
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18.17 or newer)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/nikkvd/marseli.git
   cd marseli
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the app for production.
- `npm run start`: Runs the built app in production mode.
- `npm run lint`: Runs ESLint to check for code quality.

## 🤝 Developer Handover & Integration

If you are a backend engineer or developer taking over this project to integrate a CMS, POS system, or reservation backend, please refer to the comprehensive handover guide:

👉 **[View the Handover & Integration Guide](./HANDOVER.md)**

---

*Designed and engineered for the ultimate digital cafe experience.*
