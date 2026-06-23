# Vanilla Window — Luxury Patisserie

A production-ready luxury patisserie website built with **Next.js 15**, **TypeScript**, **TailwindCSS**, and **Framer Motion**. The website exhibits a sophisticated, fashion-house-inspired design system with editorial typography, cinematic animations, and arch-window motifs.

---

## Technical Stack & Libraries

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Fonts**:
  - `Cormorant Garamond` (Luxury Serif for Headings)
  - `Inter` (Clean Sans-serif for Body text)
  - `Playfair Display` (Elegant Accent text)

---

## Getting Started

### 1. Install Dependencies

First, ensure you install the required packages:

```bash
npm install
```

### 2. Run the Development Server

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Build for Production

Compile and build the optimized production package:

```bash
npm run build
```

Start the built production server locally:

```bash
npm start
```

---

## Project Structure

```
vanilla-window/
├── public/
│   └── images/                 # Editorial AI-generated images
├── src/
│   ├── app/                    # Routing & Pages (Home, About, Collections, Celebrations, Journal, Contact)
│   ├── components/
│   │   ├── layout/             # Header, Footer
│   │   ├── sections/           # Modular sections for the Home Page
│   │   └── ui/                 # Reusable premium elements (ArchWindow, SectionReveal, LuxuryButton, etc.)
│   ├── data/                   # Structured mock data (collections, journal articles, testimonials)
│   └── lib/                    # Shared Framer Motion animation configurations
```
