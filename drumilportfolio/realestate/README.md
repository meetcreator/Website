# Aura Elegance & Estate — Vadodara, Gujarat

An ultra-luxury, mobile-first digital brochure web application for a premier real estate development in the **Sevasi-Bhayli corridor, Vadodara, Gujarat, India**.

---

## 🌟 Key Features

### 1. Interactive Master Plan & Geospatial Mapping
- **Dual Visual Engines:**
  - **High-Definition Architectural Vector CAD Plan:** Detailed site layout with central palm-lined boulevards, Clubhouse Lagoon, and 24 bespoke bungalow plots (`P-01` to `P-24`).
  - **Dark-Styled Geospatial Leaflet Map:** Centered at real Sevasi-Bhayli coordinates (`22.2982° N, 73.1255° E`) with custom dark vector tiles and interactive GeoJSON polygon plot layers.
- **Micro-Interactions & Hover Feedback:** Dynamic scale animation, glowing neon status outlines (Available, Reserved, Booked), and live tooltips.
- **Mobile Swipeable Bottom Sheet / Slide-Out Drawer:** Detailed dimensions, base consideration, statutory Gujarat stamp duty & registration cost breakdown, Vastu score, and downloadable official dossier.

### 2. Sky Residences (Towers Alpha & Beta)
- **3D Vertical Stacking Diagram:** 12-storey tower elevation selector (3 BHK Royal, 4 BHK Imperial, and Sky Villa Penthouses).
- **Interactive Floor Schematic & Room Hotspots:** Clickable hotspots on living salons, master imperial suites, gourmet chef kitchens, and spa sanctuaries with 3D render previews and technical interior specs.
- **360° Virtual Walkthrough Viewport:** Panoramic interactive tour preview.

### 3. Dynamic Authoring & CMS Editor ("Edit Mode")
- **Inline Attributes Editing:** Edit plot IDs, dimensions (width & depth), pricing, facing direction, and inventory status in real-time.
- **Interactive Hotspot Builder:** Click directly onto any architectural floor plan to place new hotspots with dimensions and specs.
- **Blueprint Management:**
  - Export full site configuration as `.json`.
  - Import external blueprint files.
  - One-click restore to authentic Vadodara master layout.
  - Automatic persistence in browser `localStorage`.

### 4. Advanced Visual & Analytical Engines
- **Interactive EMI & Payment Milestone Calculator:** Slider-based financial simulator with RERA Gujarat construction-linked milestone schedules.
- **Heliocentric Sunlight & Vastu Simulator:** 6 AM to 6 PM solar trajectory time slider with dynamic shadow vector shifts and Vedic daylighting assessments.
- **Engineering Milestones & Construction Live Log:** Progress timeline with phase completion gauges and photographic site audits.
- **Neighborhood Strategic Radar:** Concentric distance rings (2 km to 15 km) tracking proximity to Navrachana University, Bhayli Station, Sterling Hospital, and Vadodara International Airport (BDQ).

---

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + Custom Glassmorphism Theme Engine
- **Typography:** Cinzel, Playfair Display & Plus Jakarta Sans
- **Map:** Leaflet & React-Leaflet
- **State Management:** Zustand with LocalStorage Persistence
- **Icons:** Lucide-React

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle
npm run build
```
