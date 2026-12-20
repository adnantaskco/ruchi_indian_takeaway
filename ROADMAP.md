# Ruchi Indian Takeaway — Next Phase Roadmap

This file records the agreed future upgrade plan for **Ruchi Indian Takeaway** (`https://ruchionline.co.uk/`).

## Current Status (Frontend Complete)
- **Framework:** Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript, Tailwind CSS `4.3.3`
- **Real Data Loaded:** 9 menu categories, 115 items, sub-items & Value Meal Offer For 2 modifiers (`data/menu.json`), **Ruchi Blackpool** (`303-305 Squires Gate Lane, Blackpool, FY4 3RG`, phones `01253 400300` / `01253 400310`), delivery postcode (`FY4`), story, reviews, offers, and real gallery/logo assets (`public/images/ruchi/`)
- **Pages Built:** `/`, `/menu`, `/offers`, `/story`, `/reviews`, `/gallery`, `/contact`, `/checkout`, `/signin`, `/account`
- **Features:**
  - Official vector SVG logo (`public/images/ruchi/footer-logo.svg`) in Navbar & Footer
  - Day Mode (Warm Ivory) & Night Mode (Smoked Obsidian) toggle persisted in `localStorage`
  - Clean typography product cards (dish images removed per preference)
  - Full client-side cart, `10% off collection £20+`, `FREE onion bhajis £35+`, postcode validator
  - Preview Sign-In / Register / Account / Order History / Reorder flow (browser `localStorage`, demo: `demo@ruchionline.co.uk` / `ruchi123`)
  - Responsive audit & mobile/tablet/laptop fixes verified (`npm run lint` + `npm run build` passing)

## Planned Next Phase: Full-Stack Dynamic System
Goal: Make the entire website production-ready and 100% manageable without editing code.

### 1. Architecture Options (Confirm Before Starting)
- **Option A (Recommended — Single App):** Next.js Full-Stack (`/admin` dashboard + Route Handlers / Server Actions + PostgreSQL or MySQL with Prisma/Drizzle + secure Auth)
- **Option B (Laravel + Next.js):** Separate `backend/` folder with Laravel (PHP) API + MySQL + Filament or Inertia/React Admin Dashboard connected to this Next.js frontend via REST API

### 2. Core Features to Build
- **Live Order Received List (Admin / Kitchen Panel):**
  - Real-time incoming orders queue with sound alert
  - Accept / Reject + ETA selector (`25m` / `45m` / `60m`)
  - Status workflow: `New → Accepted → Preparing → Ready / Out for Delivery → Completed`
  - `80mm` thermal receipt print-friendly layout
- **Payment System (UK GBP `£`):**
  - **Stripe** (Visa, Mastercard, Apple Pay, Google Pay) with webhooks marking orders `Paid`
  - **Cash on Delivery / Collection**
- **Full Dynamic CMS:**
  - Edit every word, heading, paragraph, button label, and SEO metadata across all pages
  - Upload/replace Navbar/Footer logo, Hero photos, and Gallery photos
  - Show/hide/reorder sections and manage Navbar/Footer links or add new pages (Privacy, Terms, Catering, etc.)
- **Menu, Offers & Store Controls:**
  - Full CRUD for categories, dishes, prices, sub-items, modifiers, Set Meals, and stock availability (Available / Sold Out)
  - Opening hours editor, manual **Open / Closed / Holiday Pause** toggle
  - Postcode rules (`FY4` — confirm any extra Blackpool postcodes like `FY1–FY3`, `FY5`, `FY8`), real distance-based delivery fee calculation, minimum spend & promo codes
- **Secure Authentication & Roles:**
  - Proper password hashing (bcrypt/Argon2), email verification, password reset
  - Roles: `Admin`, `Staff/Kitchen`, `Customer`
- **Notifications, Inbox & Analytics:**
  - Email receipts/status updates (Resend / SMTP) & optional SMS (Twilio)
  - Contact form inbox & newsletter subscriber list (CSV export)
  - Daily/weekly/monthly sales reports and top-selling dishes

### 3. External Accounts Needed for Live Launch
- Database host (PostgreSQL / MySQL)
- Stripe UK merchant account
- Email provider (Resend / SMTP) and optional SMS (Twilio)
- Production hosting & domain (`ruchionline.co.uk`)
