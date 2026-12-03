# EquipGrid — Equipment Rental Platform (Client)

**Live Site URL:** `https://equipgrid-client.vercel.app`  
**Server Repository:** `https://github.com/codewarrior303/server`

## Purpose
EquipGrid is a responsive Next.js App Router frontend for renting and listing professional equipment across construction, photography, transportation, agriculture, electronics, and events.

## Key Features
- **Public Marketplace & Home:** Framer Motion animated hero banner, 6 featured equipment cards, 6 industry categories, How It Works, Why Choose Us, Owner CTA, and Customer Reviews.
- **Server-Side Search, Filter, Sort & Pagination:** Dynamic All Equipment catalog searching by name/location, filtering by category, rental type, price range, and availability.
- **Authentication & Role-Based Dashboards:** Email/password registration (with uppercase/lowercase/6+ char validation and imgbb upload), JWT session persistence across page reloads, Google social login, and dedicated dashboards for **Customer**, **Owner**, and **Admin**.
- **Stripe Checkout & Favorites:** Equipment details page with live rental cost calculator, favorites management, and Stripe Checkout redirect + payment verification.
- **Analytics & Dark Mode:** Interactive Recharts visualizations for Owners and Admins, plus persistent Light/Dark theme toggle.

## NPM Packages Used
- `next`, `react`, `react-dom` — Next.js App Router & React 19
- `framer-motion` — Smooth UI & section animations
- `lucide-react` — Clean SVG icons
- `recharts` — Dashboard analytics charts
- `react-hot-toast` — Toast notifications
- `sweetalert2` — Confirmation & auth modals
- `tailwindcss` — Utility-first styling with dark mode

## Environment Variables
Copy `.env.example` to `.env.local` and configure:
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_IMGBB_API_KEY`
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

## Scripts
- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm start` — Start production server

## Demo Admin Credentials
- **Email:** `admin@equipgrid.com`
- **Password:** `Admin@1234`
