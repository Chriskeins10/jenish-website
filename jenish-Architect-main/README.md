# Jenish Architect & Construction - Official Website & Digital Portfolio

A production-grade, responsive architectural portfolio and turnkey construction website designed with a refined editorial aesthetic. Built with React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, and React Router.

---

## 🏛️ Brand Identity & Design System

The visual identity is directly derived from the official **Jenish Architect & Construction** logo mark:
- **Matte Architectural Onyx / Jet Black** (`#0A0B0E`, `#111216`): Monolithic structural canvas and clean framing.
- **Architectural Warm Gold / Amber** (`#E5A910`, `#F59E0B`, `#D97706`): Extracted from the logo's roofline gable, 4-pane window grid, and accent strokes; utilized for interactive focal points, CTAs, and active progress indicators.
- **Pure White / Platinum** (`#FFFFFF`, `#F3F4F6`): High-contrast typography and readability.
- **Slate & Stone Gray Hairlines** (`#232733`, `#1E222D`): Subtle structural grid dividers.

---

## 📑 Pages & Architectural Modules

1. **Home (`/`)**:
   - Split-screen hero with photorealistic residential architecture photography and unboxed metadata.
   - 4-column metric strip below the hero split (`tabular-nums`).
   - Studio philosophy & manifesto (*Form, Precision & Endurance*).
   - 6 core architectural & construction service categories with deliverables and inquiry triggers.
   - Featured projects bento showcase with interactive typology filters (`All`, `Residential`, `Commercial`, `Institutional`).
   - Differentiators & engineering guarantees (seismic rigor, milestone contracts, zero markup BOQs, BIM LOD 350).
   - Live Ongoing Construction tracker preview with site progress percentage bars.
   - 4-step stage-gated delivery methodology.
   - Curated client testimonials with explicit illustrative sample badges for data integrity.
   - High-intent consultation CTA banner.

2. **About Us (`/about`)**:
   - Practice manifesto, leadership discipline, and design-build synergy.
   - Core civil standards (seismic compliance, material traceability, senior engagement).

3. **Services (`/services`)**:
   - Detailed deep-dive into all 6 disciplines:
     1. Architectural Design & Master Planning
     2. Structural & Civil Engineering
     3. Interior Architecture & Custom Fit-Out
     4. Turnkey Luxury Residential Construction
     5. Commercial & Institutional Development
     6. Renovation, Retrofit & Project Management
   - Deliverables list, engineering software stack, typical timelines, and direct WhatsApp / proposal inquiry triggers.

4. **Projects Portfolio (`/projects`)**:
   - Comprehensive architectural archive with typology filtering, real-time search, and grid/list view toggles.
   - Deep-linked individual case study routing.

5. **Project Case Study Details (`/projects/:slug`)**:
   - Reusable editorial template featuring project briefing, spatial concept, structural and geotechnical details, challenges & engineering solutions, technical specifications sheet, and full-screen image lightbox.

6. **Ongoing Projects & Live Tracker (`/ongoing`)**:
   - Real-time civil operations dashboard: percentage completion bars, active superstructure phase, site safety records, resident engineer dispatches, and step-by-step milestone roadmaps.

7. **Testimonials (`/testimonials`)**:
   - Comprehensive client reviews with project attribution, satisfaction ratings, and explicit data integrity disclosures.

8. **Contact Us (`/contact`)**:
   - Multi-field validated inquiry form (Name, Phone, Email, Project Typology, Plot Location, Budget, Timeline, Requirements).
   - Configurable backend API integration with reference ID generation and offline fallback.
   - Office location, studio hours, emergency site hotline, and interactive map embed.
   - Direct WhatsApp click-to-chat integration.

9. **Custom 404 Page (`*`)**:
   - Clean architectural not-found elevation with quick navigational links.

---

## 🛠️ Project Structure

```text
├── index.html                   # HTML entry point with fonts & metadata
├── metadata.json                # AI Studio application metadata
├── package.json                 # Dependencies & scripts
├── tsconfig.json                # TypeScript configuration
├── vite.config.ts               # Vite configuration with /api/contact dev middleware
├── .env.example                 # Configurable integration keys
├── src/
│   ├── assets/
│   │   └── images/              # Photorealistic architectural & construction imagery
│   ├── config/
│   │   ├── company.ts           # Centralized company details & contact endpoints
│   │   └── theme.ts             # Palette configuration extracted from the logo
│   ├── data/
│   │   ├── services.ts          # 6 core disciplines with deliverables & tech stack
│   │   ├── projects.ts          # Completed portfolio & active construction projects
│   │   └── testimonials.ts      # Client endorsements with illustrative badges
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces & models
│   ├── utils/
│   │   └── whatsapp.ts          # WhatsApp click-to-chat URL generator
│   ├── components/
│   │   ├── common/
│   │   │   ├── JenishLogo.tsx   # Vector SVG logo matching the original brand mark
│   │   │   ├── Header.tsx       # 3-Zone Top Bar Contract
│   │   │   ├── Footer.tsx       # Architectural footer with hours, links, disclaimer
│   │   │   ├── LightboxModal.tsx# Fullscreen image viewer with keyboard navigation
│   │   │   └── ConsultationModal.tsx # Fast inquiry booking dialog
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── PhilosophySection.tsx
│   │   │   ├── ServicesGrid.tsx
│   │   │   ├── FeaturedProjects.tsx
│   │   │   ├── DifferentiatorsSection.tsx
│   │   │   ├── OngoingTrackerSection.tsx
│   │   │   ├── ProcessSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   └── ContactCtaSection.tsx
│   │   └── contact/
│   │       ├── ContactForm.tsx  # Validated inquiry form with reference ID
│   │       └── OfficeMap.tsx    # Studio address & embedded map
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   ├── OngoingProjectsPage.tsx
│   │   ├── TestimonialsPage.tsx
│   │   ├── ContactPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── App.tsx                  # Root router & layout provider
│   ├── main.tsx                 # React entry mount point
│   └── index.css                # Tailwind CSS v4 imports & base layer
```

---

## 🚀 Installation & Local Development

### Prerequisites
- Node.js 18+ or 20+
- npm or pnpm

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Key configuration parameters:
- `VITE_WHATSAPP_PHONE`: WhatsApp inquiry phone number without special characters (e.g. `919876543210`).
- `VITE_COMPANY_PHONE`: Display phone number (e.g. `+91 98765 43210`).
- `VITE_COMPANY_EMAIL`: Official inquiry recipient email (e.g. `inquiry@jenisharchitect.com`).
- `VITE_CONTACT_API_ENDPOINT`: Form submission endpoint (defaults to internal `/api/contact`).

### 3. Run Development Server
```bash
npm run dev
```
The application will launch on `http://localhost:3000`.

### 4. Build for Production
```bash
npm run build
```
Creates an optimized static bundle in the `dist` directory.

### 5. Type Checking & Linting
```bash
npm run lint
```

---

## 🔒 External Integrations & Backend Endpoints

1. **Contact Form Endpoint (`/api/contact`)**:
   - The Vite development server provides a built-in middleware handling `POST /api/contact`, validating payloads, and generating unique reference IDs (`JAC-XXXXXX-XXX`).
   - In production, set `VITE_CONTACT_API_ENDPOINT` to your CRM webhook (e.g. Zapier, Make, HubSpot, or custom Express/Cloud Function).

2. **WhatsApp Direct Chat**:
   - Direct click-to-chat links are configured in `src/utils/whatsapp.ts`. Update the phone number in `src/config/company.ts` or via `VITE_WHATSAPP_PHONE`.

3. **Custom Logo Replacement**:
   - `<JenishLogo />` renders an SVG reproduction of the uploaded brand mark. If you wish to use an external PNG/WebP file, pass `customLogoSrc="/path/to/logo.png"` to the `<JenishLogo />` component or update `src/components/common/JenishLogo.tsx`.
