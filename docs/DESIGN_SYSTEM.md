# BioDex — Design System ("Retro Handheld × Field Notebook")

## 1. Visual Philosophy
BioDex blends the crisp, collectible joy of a **classic handheld Pokédex** with the warmth and legibility of a **naturalist's pocket field guide**. Every UI element should feel physical, snappy, and joyful—like pressing real buttons on a well-made gadget.

## 2. Hard Visual Banlist (NEVER DO THESE)
- **NO** dark-mode-by-default SaaS dashboards.
- **NO** purple, violet, or neon blue-to-pink gradients anywhere.
- **NO** glassmorphism (`backdrop-blur`, translucent frosted cards).
- **NO** soft blurry drop shadows (`shadow-lg`, `shadow-xl`, `shadow-2xl`).
- **NO** generic hero landing page with "Unlock Nature with AI" marketing copy.
- **NO** `Inter`, `Roboto`, or default system-sans as the headline font.
- **NO** wall-of-text paragraphs. Every fact must be scannable in under 2 seconds.

## 3. Color Palette
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-paper` | `#F5F1E8` | Primary app canvas (warm field-notebook paper) |
| `--bg-card` | `#FFFDF8` | Elevated specimen cards and data panels |
| `--bg-muted` | `#EAE3D2` | Subtle panel fills, stat bar empty slots, table headers |
| `--ink-primary` | `#1C1F1D` | Primary text, all `2px` borders, hard offset shadows |
| `--ink-secondary` | `#5A625E` | Labels, metadata, captions |
| `--dex-crimson` | `#E53935` | Top handheld bezel accent, primary Capture/Scan button, "NEW!" stamp |
| `--dex-teal` | `#00A896` | Primary stat bar fill, secondary interactive highlights |
| `--dex-amber` | `#F4A261` | Warning banners, rare highlights, active indicators |
| `--dex-forest` | `#2E7D32` | Flora accents, safe/logged confirmation states |

### Ecological Tag Pill Colors (Flat Fill + 2px `#1C1F1D` Border)
- `Flora` / `Plant` / `Tree` → `#4CAF50` (text `#1C1F1D`)
- `Mammal` / `Fauna` → `#F4A261` (text `#1C1F1D`)
- `Bird` / `Flying` → `#64B5F6` (text `#1C1F1D`)
- `Aquatic` / `Marine` → `#29B6F6` (text `#1C1F1D`)
- `Insect` / `Pollinator` → `#AED581` (text `#1C1F1D`)
- `Reptile` / `Amphibian` → `#26A69A` (text `#FFFFFF`)
- `Fungi` → `#8D6E63` (text `#FFFFFF`)
- `Venomous` / `Toxic` → `#AB47BC` (text `#FFFFFF`)
- `Carnivorous` / `Predator` → `#EF5350` (text `#FFFFFF`)
- `Nocturnal` → `#37474F` (text `#FFFFFF`)
- `Medicinal` / `Edible` → `#66BB6A` (text `#1C1F1D`)
- `Endangered` / `Rare` → `#D84315` (text `#FFFFFF`)
- Fallback tag → `#CFD8DC` (text `#1C1F1D`)

## 4. Typography (Loaded via `next/font/google`)
- **Display & Headings:** `Space Grotesk` (weights 600, 700) — bold, friendly, geometric.
- **Technical / Dex Data:** `JetBrains Mono` (weights 500, 700) — used for Dex numbers (`#0012`), Latin scientific names (italicized or uppercase), measurements, IUCN codes, and stat values.
- **Body & Field Notes:** `Plus Jakarta Sans` (weights 400, 500, 600) — crisp readability at compact sizes.

## 5. Tactile Component Primitives (Tailwind Patterns)
- **Standard Card:** `bg-[#FFFDF8] border-2 border-[#1C1F1D] rounded-xl shadow-[4px_4px_0px_#1C1F1D]`
- **Tactile Button:** `border-2 border-[#1C1F1D] rounded-lg font-bold shadow-[3px_3px_0px_#1C1F1D] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`
- **Tag Pill:** `inline-flex items-center px-2.5 py-0.5 text-xs font-mono font-bold uppercase tracking-wide border-2 border-[#1C1F1D] rounded-md`
- **Dot-Grid Specimen Backdrop:** CSS `radial-gradient(#1C1F1D20 1.25px, transparent 1.25px)` with `background-size: 14px 14px` behind the main specimen photo frame.

## 6. Signature UI Elements
1. **Handheld Top Bezel:** Slim `#E53935` crimson header bar with a glowing teal "sensor lens" circle on the left, three tiny status LED dots (red/amber/green), app wordmark `BIODEX`, and a quick mute/language button on the right.
2. **Segmented Stat Bars:** Do NOT use smooth CSS progress bars. Render 10 discrete rectangular blocks per stat (e.g., score `74` fills 7 blocks + subtle highlight) that animate left-to-right sequentially using Framer Motion on card mount. Color-code fills by tier (`0–35`: `#F4A261`, `36–70`: `#00A896`, `71–100`: `#2E7D32`; except `Danger` where high values shift toward `#E53935`).
3. **Life-Cycle / Relatives Strip:** Dark slate card (`#2B302D` with diagonal subtle stripes) containing 3 circular framed nodes connected by crisp `→` arrows, mirroring classic evolution charts.
4. **NEW ENTRY! Stamp:** When a species is newly discovered, slam a slightly tilted (`-rotate-6`) crimson outline stamp badge onto the card corner with spring physics.
5. **Mobile-First Layout:** Primary design target is `390px` viewport width with thumb-friendly bottom navigation (`h-16`, 3 clear tabs). On desktop (`>= 768px`), center the handheld frame cleanly (`max-w-4xl`) with a 2-column card layout (Image + Stats on left; Specs, Tags, Field Notes, Languages on right).
