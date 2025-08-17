# SimplerTechnologies ERP (React + Vite)

A professional, responsive ERP showcase built with React + TypeScript + Vite and Tailwind CSS. It includes a clean navigation, modular pages (Home, Dashboard, About, Profile, Contact), and a hero slideshow.

## Features
- Clean top navigation with brand and profile dropdown (desktop + mobile)
- Modular pages: Home, Dashboard, About, Profile, Contact
- Home hero with rotating slideshow (local + remote images with fallback)
- Dashboard with KPI cards, table, quick actions, and `lucide-react` icons
- About page with values, stats, roadmap, and CTA
- Tailwind CSS styling, responsive design, TypeScript + ESLint setup

## Getting Started
Prerequisites:
- Node.js 18+ and npm

Install dependencies:
```bash
npm install
```

Start the dev server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure
```
├─ src/
│  ├─ components/
│  │  ├─ Navigation.tsx
│  │  ├─ Home.tsx
│  │  ├─ Dashboard.tsx
│  │  ├─ About.tsx
│  │  ├─ Profile.tsx
│  │  └─ Contact.tsx
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ index.css
│  ├─ images/
│  │  └─ 1.png
│  └─ utils/
│     └─ auth.ts
├─ index.html
├─ package.json
└─ README.md
```

## Pages
- **Home**: Hero with dynamic slideshow, CTAs to Dashboard and Contact.
- **Dashboard**: KPIs (Inventory, Sales, Engagement, Compliance), Top Products table, Recent Activity, and sidebar.
- **About**: Mission, values with icons, platform stats, compliance-first and roadmap sections, CTA.
- **Profile**: User summary, preferences toggles, subscription card.
- **Contact**: Request a demo form with basic fields and consent.

## Tech Stack
- **React 18 + TypeScript**
- **Vite** for fast dev/build
- **Tailwind CSS** for styling
- **lucide-react** for icons
- **ESLint** with TypeScript rules

## Screenshots
Add screenshots in a `screenshots/` folder at the project root and reference them here:

- Home Hero: `screenshots/home-hero.png`
- Dashboard: `screenshots/dashboard.png`

Example markdown:
```md
![Dashboard](screenshots/dashboard.png)
```

## Notes
- No analytics/telemetry.
- Replace placeholders (e.g., chart areas) with real components as needed.
- Icons provided by `lucide-react`.

## Future Enhancements
- Add real charts (e.g., Recharts/Chart.js) to Dashboard
- Integrate Contact form submission
- Make Profile editable and persist settings
- Add React Router for URL-based navigation
