# BioDex — Product Requirements Document (v1 MVP)

## 1. Vision
BioDex is a fast, lightweight, installable **Progressive Web App (PWA)** that acts as a real-life Pokédex for flora, fauna, and fungi. Users snap a photo (or type a species name), and BioDex transforms real biological data into a compact, scannable, collectible field card—complete with segmented trait stats, ecological tags, life-cycle/relative chains, name etymology, and instant translations in the user's chosen language.

BioDex must feel like a **tactile pocket field console**, never like a dry encyclopedia or a generic AI SaaS site.

## 2. Core User Flow
1. **Open App:** Loads directly into the app workspace (no marketing landing page). Bottom navigation bar on mobile / compact side-or-top bezel on desktop switches between **Scan**, **My BioDex**, and **Languages/Settings**.
2. **Capture or Search:**
   - **Camera / Photo Upload:** User takes a photo or uploads an image from gallery. Client compresses image (max 800px wide, JPEG 0.75 quality) via HTML5 Canvas before upload.
   - **Quick Text Search:** User can also type any plant/animal/fungus name (e.g., "Pitcher plant", "Peacock", "Neem tree") to look up and generate its BioDex card without a photo.
   - **Non-Organism Handling:** If the photo is not a living organism (e.g., a chair, laptop, or person), display a playful retro scanner error ("No biological specimen detected — point at flora, fauna, or fungi!") without crashing or logging an entry.
3. **Scanning State:** Viewfinder frame with animated scanning sweep and rotating fun status messages ("Analyzing morphology...", "Checking taxonomy...", "Translating vernacular names...").
4. **BioDex Entry Card:** Displays compact, structured biological info modeled on classic Pokédex cards:
   - Header bezel with Dex `#0001`, Common Name, Localized Name (in selected language), Scientific Name, and Kingdom badge.
   - Specimen image toggle (User's snapped photo ↔ Clean reference photo from iNaturalist).
   - Quick Specs box: Height/Length, Weight/Spread, Lifespan, Category, IUCN Conservation Status badge.
   - **Ecological Tags** (like Pokédex Types) and **Threats / Predators** (like Weaknesses).
   - **6 Segmented Trait Bars** (Size, Speed/Growth, Defense, Danger, Lifespan, Rarity — scored 0–100 visually in discrete segments).
   - **Life Cycle / Close Relatives Chain** (horizontal 3-stage visual strip like an Evolution Chart).
   - **Field Notes** (2–3 punchy, 1–2 sentence Pokédex-style entries: Overview, Behavior/Trait, Ecology).
   - **Where to Find** (compact table of Biomes & Native Regions).
   - **Other Languages & Name Origin** (compact table of translations + breakdown of the Latin scientific name).
   - **Safety Notice Banner** (shown automatically when `danger >= 50` or `kingdom === "Fungi"`): *"Educational tool only — never eat wild flora/fungi or handle wildlife based on app ID."*
5. **Log / Collect:** Tapping **"LOG TO BIODEX"** (or auto-logging on scan with a **"NEW ENTRY!"** stamp animation) saves the entry locally in IndexedDB (`Dexie.js`) so it works offline and appears in **My BioDex**.

## 3. Screens (Strictly 3 Core Views for v1)
1. **Scan / Lookup View (`/`)**: Camera viewfinder + gallery upload button + quick text search bar + "Try a Starter Specimen" quick-chips so first-time users can test immediately.
2. **Entry Detail View (`/dex/[id]`)**: The full interactive BioDex card with a live **Language Switcher pill** at the top that swaps the displayed local name immediately, plus a "Share Card" (copy summary) and "Delete Entry" action.
3. **My BioDex Grid (`/collection`)**: Filterable, searchable grid of discovered entries (`All`, `Fauna`, `Flora`, `Fungi`), completion counter (e.g., `05 LOGGED`), and silhouettes/starter previews for quick exploration.

## 4. Technical Architecture
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons.
- **PWA & Offline:** Native Next.js `app/manifest.ts` + lightweight `public/sw.js` for installability and static asset caching + `Dexie.js` (IndexedDB) for local user collection & thumbnails.
- **Identification Pipeline (`/api/identify`):**
  1. Accepts either `{ imageBase64, targetLanguages }` OR `{ queryName, targetLanguages }`.
  2. Calls an **OpenAI-compatible Vision/Chat LLM endpoint** configured via `.env.local` (`VISION_API_BASE_URL`, `VISION_API_KEY`, `VISION_MODEL`) requesting strict JSON matching `BioDexIdentificationSchema` (validated with `Zod`).
  3. Enriches the identified `scientificName` with a non-blocking server-side call to the free **iNaturalist API v1** (`https://api.inaturalist.org/v1/taxa?q=...`) to fetch a verified reference photo URL, IUCN conservation status, and verified vernacular names when available. If iNaturalist fails or times out (>3s), gracefully fall back to the LLM payload without failing the request.
- **Sound Effects (Optional Juice):** Tiny pure Web Audio API synthesizer (`lib/sfx.ts`) producing subtle retro scan beeps and discovery chimes, with a mute toggle saved in `localStorage`. Zero audio files.

## 5. Out of Scope for v1 (Do NOT Build Yet)
- User authentication, login screens, or passwords.
- Cloud database sync (Supabase/Firebase) or social feeds/leaderboards.
- Interactive world maps or GPS heatmaps.
- AR overlays or real-time continuous video-stream object detection.
- Payments, subscriptions, or marketing landing pages.