# Wanderlust Labs — Project Context & Specification (`context.md`)

## 📌 Project Overview
**Wanderlust Labs** is a travel-tech startup building a platform for users to discover and save unique experiences worldwide—ranging from street food tours in Bangkok to sailing routes along the Adriatic coast. 

This document serves as the project context and technical specification for building the **Wanderlust Experience Explorer MVP** using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## 🎯 Objectives & Mission
- Build a multi-page web application allowing users to search, filter, and discover travel experiences dynamically without full page reloads.
- Persist search query and filter states directly in the URL query parameters (e.g., `/experiences?search=vela&category=adventure&destination=Croatia`) for shareable, deep-linkable views.
- Implement an intuitive, clean, and responsive visual design inspired by top-tier travel and discovery interfaces.

---

## 👤 Stakeholders & Communication
- **Product Manager**: Lea Moreau
- **Role**: Frontend Developer (Portfolio-grade MVP construction)

---

## 🏗️ Technical Stack & Setup

### Core Technologies
- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons / UI components**: Lucide React / Native SVG icons
- **State Management**: React Native `useState`, `useContext` / Custom Hooks, and Next.js URL Search Params (`useSearchParams`, `usePathname`, `useRouter`). *No external state libraries like Redux or Zustand are allowed.*

### Project Initialization Command
```bash
npx create-next-app@latest nextjs-wanderlust-explorer --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### Git Repository Setup
```bash
git remote add origin https://github.com/TU_USUARIO/nextjs-wanderlust-explorer.git
git push -u origin main
```

---

## 📄 Page Architecture & Routing

| Route | Description | Key Features |
|---|---|---|
| `/` | **Home** | Hero section with high-impact visual design and CTA button navigating to `/experiences`. |
| `/experiences` | **Explorer** | Grid of experience cards, full search bar, category dropdown/buttons, destination filter, URL state synchronization. |
| `/experiences/[id]` | **Detail** | Comprehensive detail view for a single experience read from local dataset by ID. Dynamic document title updates. |
| `/favorites` | **Favorites** | Dedicated view showing experiences bookmarked/favorited by the user. |
| `/profile` | **Profile** | Simulated user profile page showcasing user bio, stats, and total count of saved favorites. |

---

## 📊 Data Schema (`src/data/experiences.ts`)

The dataset consists of an array of 100 AI-generated experience objects.

```typescript
export interface Experience {
  id: string;
  title: string;
  description: string;
  category: 'Adventure' | 'Culture' | 'Food' | 'Wellness' | 'Nature';
  destination: string; // e.g. "Split, Croatia"
  price: number;
  rating: number; // e.g. 4.8
  imageUrl: string;
}
```

---

## 🔍 Functional Requirements & Specifications

### 1. URL-Driven Search & Filters (`/experiences`)
- **Title Search**: Case-insensitive regular expression search (`new RegExp(term, 'i').test(experience.title)`).
- **Category Filter**: Selectable filter for `Adventure`, `Culture`, `Food`, `Wellness`, `Nature`.
- **Destination Filter**: Search or select dropdown for matching city/country.
- **URL Parameter Sync**:
  - Filter state reflects in query string: `?search=...&category=...&destination=...`.
  - On page load, initial inputs prefill based on current URL query parameters using `useSearchParams`.
- **Empty State**: Display a user-friendly *"No se encontraron resultados"* message when filters return 0 items.

### 2. Favorites System
- Toggleable heart icon on every `ExperienceCard`.
- Lifted state (`useState`) passed down via props or shared app layout/context.
- Dynamic count reflected on the Profile page (`/profile`) and Navigation bar badge.

### 3. Components & Hooks Structure
- **Components**:
  - `Navbar`: Present on all pages with active link styles using `usePathname`.
  - `ExperienceCard`: Visual card with image, title, rating, price, destination badge, category tag, and heart favorite toggle.
  - `SearchBar`: Controlled input component synced with URL search params.
  - `FilterBar`: Category and Destination selection controls.
- **Hooks & Effects**:
  - `useEffect`: Sync filtered results on URL change / update document titles on detail pages.
  - Custom Hook (e.g., `useExperiences` or `useFilters`): Encapsulates URL parsing, filtering logic, and state updates.

---

## 🎨 Design References & Aesthetic
*(Documented in `README.md` under `## Design References`)*
1. **Airbnb Experiences**: Clean grid alignment, badge overlays on imagery, prominent pricing and rating display.
2. **GetYourGuide / Klook**: Robust, clear filter bar with search-in-header pattern and dynamic URL parameter refinement.
3. **Tripadvisor / Viator**: Clean typography hierarchy and card design emphasis on destination context.

---

## ✅ Delivery Checklist

- [ ] Project initialized with Next.js App Router, TypeScript, and Tailwind CSS.
- [ ] Local dataset `src/data/experiences.ts` created with 100 typed items.
- [ ] Section `## Design References` added to `README.md`.
- [ ] Pages implemented: `/`, `/experiences`, `/experiences/[id]`, `/favorites`, `/profile`.
- [ ] Navigation bar active tab styles using `usePathname`.
- [ ] Case-insensitive Regex search working on titles.
- [ ] Category & Destination filters working independently and combined.
- [ ] Query params synced bidirectionally with search/filter inputs via `useSearchParams` and `usePathname`.
- [ ] Heart toggle updating favorites count across screens without external state management libraries.
- [ ] Custom hook (`useFilters` / `useExperiences`) and `useEffect` implemented.
- [ ] Fully responsive UI design across desktop, tablet, and mobile.
