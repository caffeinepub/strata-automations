# Strata Automations

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Full 6-page luxury-tech website for AI Infrastructure firm "Strata Automations"
- Page 1: Home (hero, math of loss calculator, system intro)
- Page 2: Strata Sync (AI reception layer)
- Page 3: Strata Sphere (reputation engine)
- Page 4: Strata Vault (retention infrastructure)
- Page 5: System Architecture (animated nervous system diagram)
- Page 6: Alpha Application (form with Motoko backend storage)
- Persistent navbar with logo, nav links, Instagram icon, "Apply for Alpha" CTA
- Footer on all pages
- Motoko backend canister: submitApplication(), getApplications()
- React Router for client-side navigation

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend
- Application record type: { name, clinicName, revenueRange, city, phone, missedCalls, referralSource, timestamp }
- submitApplication(data) → #ok or #err
- getApplications() → array of all applications

### Frontend
- React Router v6 for 6 pages
- Color tokens: bg #0A1E3C, text #A5B1C2, accent #00A3FF, cta #FFB800
- Font: Inter (Google Fonts)
- Navbar: logo + nav links + Instagram icon + Apply for Alpha button
- Footer: wordmark + nav + Instagram + tagline + copyright
- Home: hero with circuit SVG animation, loss calculator (React state), three layer cards
- Strata Sync: features list, animated waveform mockup, ROI callout
- Strata Sphere: features, outcome stat cards, orbit animation
- Strata Vault: features, outcome stats, vault door SVG animation
- System Architecture: animated flow diagram with glowing node connections
- Apply: premium form, Electric Blue focus states, success state, backend integration
- Global: Intersection Observer fade-in, hover glows, pulse animations via CSS keyframes
