## Doc 4: `AGENTS.md`

```markdown
# AGENTS.md — BioDex Engineering & Execution Rules

Before writing any code, read `docs/PRD.md`, `docs/DESIGN_SYSTEM.md`, and `docs/DATA_CONTRACT.md` completely. Treat them as binding specifications.

## 1. Core Engineering Rules
- **Tech Stack:** Next.js (App Router), TypeScript (strict), Tailwind CSS, Framer Motion, Lucide React, Dexie (`dexie`, `dexie-react-hooks`), and Zod.
- **No Unnecessary Dependencies:** Do not install heavy UI kits (MUI, Chakra, AntD) or complex PWA webpack plugins that break Next.js builds. Use Next.js native `app/manifest.ts` and a clean custom `public/sw.js`.
- **Provider-Agnostic AI Calls:** In `app/api/identify/route.ts`, use standard `fetch` against an OpenAI-compatible Chat Completions endpoint (`${process.env.VISION_API_BASE_URL}/chat/completions`) with `Authorization: Bearer ${process.env.VISION_API_KEY}` and `model: process.env.VISION_MODEL`. Never expose API keys in client components.
- **Strict Validation:** Validate every LLM response with a Zod schema in `lib/schemas.ts`. Strip accidental markdown code fences (` ```json `) before `JSON.parse`. Return clean, helpful error messages if env vars are missing (and prompt the user to test with the built-in Starter Specimens).
- **Client-Side Image Compression:** Always compress captured/uploaded images in the browser (`lib/imageCompress.ts`, max width 800px, JPEG quality 0.75) before uploading or storing in IndexedDB.
- **Clean Modularity:** Keep components focused and under ~220 lines. Separate pure UI components (`components/dex/*`) from data/API logic (`lib/*`).
- **Aesthetic Fidelity:** Strictly obey the `docs/DESIGN_SYSTEM.md` banlist. No purple gradients, no glassmorphism, no dark-mode default, no SaaS hero page, no Inter font.

## 2. Mandatory Vertical Build Order
Build and verify in **4 explicit slices**—do not skip straight to wiring APIs before the UI feels great:

1. **Slice 1 — The Tactile Toy UI (Mock Data Only):**
   - Scaffold Next.js + Tailwind + Google Fonts (`Space Grotesk`, `JetBrains Mono`, `Plus Jakarta Sans`) + Design System CSS tokens.
   - Create `data/starterSpecimens.ts` with 5 rich, scientifically accurate real-world entries conforming to `BioDexEntry`:
     1. *Bengal Tiger* (`Panthera tigris`) — Fauna / relatives
     2. *Tropical Pitcher Plant* (`Nepenthes alata`) — Flora / lifecycle
     3. *Monarch Butterfly* (`Danaus plexippus`) — Fauna / lifecycle
     4. *Indian Banyan* (`Ficus benghalensis`) — Flora / relatives
     5. *Indian Cobra* (`Naja naja`) — Fauna / high danger + safety warning
   - Build the full BioDex Entry Card (with segmented animated stat bars, tag pills, evolution/lifecycle strip, habitats, translations, name origin, and working live Language Switcher), the Handheld Top Bezel, Bottom Nav, and My BioDex Grid.
2. **Slice 2 — Local Collection (Dexie.js) + PWA + Retro SFX:**
   - Wire `lib/db.ts` (`Dexie.js`) so starter specimens can be browsed and any newly scanned/searched entry is persisted locally with an auto-incremented `dexNumber` and "NEW ENTRY!" spring stamp.
   - Add `app/manifest.ts`, crisp SVG/PNG app icons, and lightweight `public/sw.js` registration.
   - Add `lib/sfx.ts` (Web Audio API scan/discovery beeps with mute toggle).
3. **Slice 3 — Camera / Upload + Text Search + `/api/identify`:**
   - Build the Scan View with HTML5 camera capture (`<input accept="image/*" capture="environment">` + optional live webcam/getUserMedia viewfinder with fallback), image compression, scanning laser animation, and quick text search bar.
   - Implement `POST /api/identify` calling the OpenAI-compatible Vision LLM endpoint with strict JSON + Zod validation + graceful non-organism handling.
4. **Slice 4 — iNaturalist Grounding + Polish:**
   - Implement `lib/inaturalist.ts` to enrich identified entries with verified photos, photo credits, and IUCN conservation status (3s timeout, silent fallback).
   - Add a clear graceful state if `.env.local` keys are not set yet (allowing the user to still explore all 5 Starter Specimens and UI features seamlessly).

## 3. Verification Checklist (Run Before Finishing)
- Run `npx tsc --noEmit` and `npm run build` and fix all TypeScript, ESLint, and Next.js build errors.
- Start the dev server and inspect the app in the browser at **mobile (`390×844`)** and **desktop (`1280×800`)** viewports:
  - Verify zero horizontal overflow on mobile.
  - Verify segmented stat bars, language switcher, specimen detail view, and collection filter tabs all work smoothly.
  - Verify `docs/DESIGN_SYSTEM.md` rules are respected (warm cream background, crisp 2px charcoal borders, crimson bezel, zero generic AI gradients).