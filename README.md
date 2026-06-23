# OpoFinance — World Cup 2026 Landing Page (Arabic / RTL)

A production-ready React implementation of an Arabic-language, RTL landing
page for OpoFinance's World Cup 2026 trading psychology course promotion.
Built from a Figma design with pixel-accurate spacing, typography, and
color tokens.

## Stack

- React 18
- Vite
- Plain CSS with CSS custom properties (design tokens in `src/styles/variables.css`)
- Noto Kufi Arabic (Google Fonts)

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx                  # Assembles all sections
  assets.js                # Centralized image asset URLs
  styles/variables.css     # Design tokens (colors, type, spacing, gradients)
  components/
    Navbar.jsx
    Hero.jsx
    RegulationsBar.jsx
    WhyRegisterSection.jsx
    HowItWorksSection.jsx
    BenefitsSection.jsx
    OfferSection.jsx
    AwardsBar.jsx
    ReviewsSection.jsx
    FAQSection.jsx
    FinalCTASection.jsx
    Button.jsx              # Shared CTA button
    FeatureCard.jsx          # Shared card used in Why Register / Benefits
    SectionHeading.jsx       # Shared section title/subtitle
```

Each component pairs a `.jsx` file with a co-located `.css` file.

## Notes

- **Image assets**: `src/assets.js` currently points to temporary
  `figma.com/api/mcp/asset/...` URLs exported from the Figma MCP server.
  These expire after about 7 days. Before deploying, download the assets
  and host them yourself (e.g. in `public/images/`), then update the
  paths in `assets.js`.
- **RTL**: `dir="rtl"` and `lang="ar"` are set on the root `<html>` and
  `<div className="app">`. All layout is written RTL-first.
- **Responsive**: Each component has breakpoints for desktop, tablet
  (≤1024px), and mobile (≤600px).
