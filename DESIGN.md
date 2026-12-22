# Tanah Origin — Editorial Trade House Design System & UI Audit

> Reference specification for refactoring Tanah Origin into a physical commodity trade house dossier and technical spec sheet—never a SaaS marketing page.

---

## 0. Current UI Audit: Five Worst Generic AI/SaaS Patterns

1. **Empty solid-navy hero & commodity image blocks**
   - Both the hero background (`hero-port.jpg` behind the 88% `.hero-scrim`) and the active commodity image (`div-agricultural.jpg` with `loading="lazy"` on a `#0D1E31` backdrop) read as dead navy rectangles.
   - *Codebase note:* `src/lib/i18n.ts` also assigns `div-agricultural.jpg` to both Vanilla Beans and Natural Rubber instead of using `div-rubber.jpg`.

2. **Orphan-wrapping commodity pill buttons**
   - In the Commodities header (`src/components/HomePageClient.tsx`), `flex-wrap gap-2` wraps the 4th tab (`Charcoal Briquettes`) onto a second row alone beneath the first 3 buttons, breaking horizontal alignment.

3. **Hand-coded geometric SVG archipelago map**
   - The origin map draws Indonesia as 6 crude polygon blobs with dashed Bezier curves and a translucent pulsing orange halo (`r="13"`). It reads as an AI-generated placeholder illustration rather than real trade cartography.

4. **Em-dash split headline with orange contrast tail**
   - `"We work where the product comes from — "` + terracotta `"not from a desk in between."` is a recognizable AI landing-page copy and styling tic.

5. **Card nesting + zebra-stripe band monotony**
   - The page alternates `dark navy → white → cream → dark navy → white → dark navy` across 6 sections and nests rounded cards inside containers everywhere: a rounded white card inside the cream Commodities band, two nested rounded navy cards (`#081320` and `#132942`) inside the dark Map band, a rounded cream PDF card inside the white Process band, and a nested `#132942` supplier card inside the dark Contact band.

---

## 1. Typography (Google Fonts via `next/font/google`)

Replace `Montserrat` + `Inter` with an editorial + industrial triad:

| Role | Font Family | Weights | Usage & Rules |
| :--- | :--- | :--- | :--- |
| **Display** | `Newsreader` | `400`, `500`, `600` (optical size) | H1, H2, H3 section & commodity titles. Tracking `-0.025em`, `line-height: 1.06–1.15`. Never color half a headline in accent orange. |
| **Body** | `IBM Plex Sans` | `400`, `500`, `600` | Navigation, narrative copy, descriptions, button labels. Crisp, industrial neo-grotesque legibility. |
| **Data / Spec** | `IBM Plex Mono` | `400`, `500` | HS codes, moisture/Brix/ash %, MOQ, container payloads, UN/LOCODE ports, step numbers (`01`–`04`), compliance document codes, and uppercase micro-labels (`11px`, `tracking: 0.08em`). Always pair with `font-variant-numeric: tabular-nums`. |

---

## 2. Surface, Color & Radius Tokens

Eliminate alternating `dark → white → cream → dark` stripe monotony.
Use **one dominant light editorial canvas** (`#F6F3EC`), **one secondary ledger surface** (`#FFFFFF`),
and restrict Deep Navy to **two intentional anchors only**: Hero and Closing Trade Desk / Footer.

```css
:root {
  /* Surfaces */
  --surface-canvas: #F6F3EC;      /* Warm Stone / Bone — dominant page canvas */
  --surface-paper: #FFFFFF;       /* Crisp Paper — spec ledgers, active rows */
  --surface-navy: #0D1E31;        /* Deep Navy — Hero & Closing Footer only */
  --surface-navy-deep: #081320;   /* Bottom telemetry strip & footer base */

  /* Ink */
  --ink-primary: #0D1E31;         /* Primary text on light */
  --ink-secondary: #485665;       /* Body copy & descriptions on light */
  --ink-muted: #6E7B88;           /* Micro-labels & metadata on light */
  --ink-on-dark: #F6F3EC;         /* Primary text on navy */
  --ink-on-dark-muted: #A9BACB;   /* Secondary text on navy */

  /* Accent (strictly functional: primary CTAs & active indicators only) */
  --accent: #C24D22;              /* Burnt Terracotta */
  --accent-hover: #A63E18;
  --accent-on-dark: #E07348;

  /* Hairlines */
  --rule-light: #DCD6CA;          /* 1px structural divider on canvas/paper */
  --rule-strong: #0D1E31;         /* 1px–2px active underline / table header rule */
  --rule-dark: rgba(246, 243, 236, 0.16);

  /* Geometry — Sharp, architectural, zero drop shadows */
  --radius-none: 0px;             /* Image frames, tables, panels, sections */
  --radius-control: 2px;          /* Buttons, inputs, HS code tags */
  --shadow-none: none;            /* Hard ban on box-shadow elevation */
}
```

---

## 3. Section-by-Section Layout Blueprint

No two adjacent sections share the same 2-column card template.

### Header (`SiteHeader`)
- Sticky `64px` bar on `--surface-navy` (over Hero) transitioning to `--surface-canvas` with `border-b border-[var(--rule-light)]`.
- Left: Wordmark. Center: 4 plain links (`Commodities`, `Corridors`, `Process`, `Suppliers`). Right: Minimal `EN / ID` text toggle (no pill) + sharp `2px` terracotta `Request Quote` button.

### Band 1 — Hero (Dark Anchor · Asymmetric Split / Full-Bleed)
- **Surface:** `--surface-navy-deep` with full-bleed port photograph (`hero-port-tanjung-priok.jpg`).
- **Scrim fix:** Reduce scrim opacity to `0.62 → 0.25` (left-to-right gradient) so the cranes, containers, and dawn water are unmistakably visible.
- **Layout:** 12-col grid. Left 7 cols: `Newsreader` H1 (`56–68px`), tight 2-line subhead, 2 sharp `2px` buttons (`Request Quote` terracotta + `Company Profile PDF` 1px hairline outline).
- **Bottom Telemetry Strip:** Full-width `1px` top border, 4 columns in `IBM Plex Mono` (`DIRECT ORIGIN DESK · JAKARTA` | `4 EXPORT LINES` | `FOB · CIF · CFR` | `BATCH COA / SGS`).

### Band 2 — Trade Manifesto (Warm Bone `#F6F3EC` · Editorial Statement + Documentary Strip)
- **Layout:** No em-dash color split. Full-width 12-col grid:
  - Row 1: 8-col single-ink `Newsreader` headline (`"We work where the product comes from, not from a desk in between."`) + 4-col body copy aligned to baseline.
  - Row 2: Full-width `21:9` unrounded documentary photograph (`qc-origin-inspection.jpg`) with a `1px` bottom caption bar in `IBM Plex Mono` (location + QC note).
  - Row 3: 3-column proof ledger (`Verified in person`, `Tested per batch`, `Single export desk`) separated by `1px` vertical rules (`md:divide-x`) and top/bottom hairlines—zero cards.

### Band 3 — Commodities Dossier (Crisp Paper `#FFFFFF` · Single-Row Underline Tabs + Full-Width Spec Sheet)
- **Tabs:** Single-row `border-b border-[var(--rule-light)]` horizontal tab bar (scrollable on mobile, `whitespace-nowrap`, **zero wrapping**). Active tab uses a `2px` bottom terracotta rule (`border-b-2 border-[var(--accent)]`) and `--ink-primary` text.
- **Dossier Body (No nested rounded card):** Full-width 12-col split bounded by top/bottom hairlines:
  - Left 7 cols: Sharp `0px` `4:3` macro commodity photograph (`loading="eager"` for active tab, explicit `object-cover`).
  - Right 5 cols: Top metadata line in `IBM Plex Mono` (`AGRICULTURAL COMMODITIES` · `HS 0905.10`), `Newsreader` title, concise summary, hairline-divided `<dl>` spec table (`tabular-nums` values in `IBM Plex Mono`), and left-aligned `2px` terracotta `Request Quote` CTA.

### Band 4 — Origin & Export Corridors (Warm Bone `#F6F3EC` · Light Editorial Cartography / Port Index)
- **Surface shift:** Moves **off** dark navy onto `--surface-canvas` to break the dark/light zebra pattern.
- **Layout:** Full-width 12-col composition separated by `1px` rules (no nested boxes):
  - Top: Section title + concise 1-line subtitle.
  - Main: 7-col light-mode TopoJSON map (or full-width 12-col interactive Port & Corridor Index Table—see Section 5 below) paired with a 5-col hairline-bordered Corridor Readout panel showing UN/LOCODE (`IDBLW`, `IDJKT`, `IDSUB`, `IDMKS`), active commodities, packing/vessel modes, and a `4`-item horizontal underline switcher.

### Band 5 — Shipment Process & Compliance Ledger (Crisp Paper `#FFFFFF` · Horizontal 4-Step Track + Split Ledger)
- Breaks the repeated 2-col sticky layout:
  - **Top half (Process):** 4-column horizontal grid (`01`–`04` in `IBM Plex Mono` terracotta) separated by vertical `1px` hairlines (`lg:divide-x`) above a hairline-framed `16:9` warehouse/lab QC photo (`qc-lab-sampling.jpg`) + caption.
  - **Bottom half (Compliance & Dossier):** 12-col split with `border-t`:
    - Left 4 cols: Hairline-ruled Company Profile PDF block (`0px` corners, `--surface-canvas` tint, `2px` navy download button).
    - Right 8 cols: Monospaced Export Compliance Ledger (`Phytosanitary`, `COA`, `COO`, `MSDS / SHT`, `Bill of Lading`) with `tabular-nums` document codes and issuer/scope column.

### Band 6 — Closing Trade Desk & Footer (Deep Navy `#081320` · Unified Dark Anchor)
- **Layout:** Single dark section with **no nested `#132942` card**.
  - Left 7 cols: Buyer RFQ Desk (`Request Quote` terracotta CTA, `mailto:` hairline button, WhatsApp hairline button if configured, legal entity & Jakarta hours in `IBM Plex Mono`).
  - Right 5 cols: Separated by a single vertical `1px` hairline (`lg:border-l border-[var(--rule-dark)] lg:pl-10`) for the Supplier / Producer Desk with direct `/supplier-registration` link.
- **Footer:** Hairline `border-t border-[var(--rule-dark)]` inside the same `#081320` surface—no separate band break.

---

## 4. Media Asset Checklist (`/public/images/`)

Replace dark/reused placeholders with real, well-lit, color-accurate editorial photography.
*(Until final photos are supplied, render a dev-only hairline placeholder displaying filename, aspect ratio, and shot brief.)*

| Filename | Aspect Ratio | Min Resolution | Section | Shot Brief |
| :--- | :--- | :--- | :--- | :--- |
| `hero-port-tanjung-priok.jpg` | `16:9` | `2400×1350` | Hero | Dawn/golden-hour wide shot of Indonesian container terminal (gantry cranes, stacked containers, calm water). Keep left 45% calmer/darker for headline contrast. |
| `commodity-vanilla-beans.jpg` | `4:3` | `1600×1200` | Commodities (Tab 1) | Macro overhead/45° shot of oily, dark cured Indonesian Planifolia vanilla pods bundled with natural twine on warm stone or linen. Natural side-light. |
| `commodity-natural-rubber.jpg` | `4:3` | `1600×1200` | Commodities (Tab 2) | Crisp industrial shot of stacked SIR 20 crumb-rubber bales or freshly pressed natural rubber sheets in a clean processing warehouse. |
| `commodity-cane-molasses.jpg` | `4:3` | `1600×1200` | Commodities (Tab 3) | Studio/lab shot of dark, glossy cane molasses in a graduated glass beaker beside a sealed export sample jar on a neutral lab bench. |
| `commodity-charcoal-briquettes.jpg` | `4:3` | `1600×1200` | Commodities (Tab 4) | Sharp macro shot of uniform 25mm matte-black cube coconut shell charcoal briquettes neatly arranged on pale stone/concrete (avoid dark-on-dark muddiness). |
| `qc-origin-inspection.jpg` | `21:9` | `2400×1028` | Manifesto Strip | Wide documentary shot of field sourcing/curing inspection (e.g., grading vanilla pods or inspecting rubber bales at a cooperative/mill). |
| `qc-lab-sampling.jpg` | `16:9` | `1800×1012` | Process & Compliance | Documentary shot of batch moisture/Brix testing, container stuffing supervision, or palletized export cartons with shipping marks. |

---

## 5. Map Replacement Strategy

### Option A (Recommended): Real TopoJSON + `d3-geo` Light Cartography
- **Dependencies:** `d3-geo`, `topojson-client` (+ `@types/d3-geo`, `@types/topojson-client`), and a lightweight static Indonesia TopoJSON file (~25–40 KB, Natural Earth 50m/110m simplified) stored in `src/data/indonesia-topo.json`.
- **Rendering:** Pre-project with `geoMercator().center([118, -2.5]).scale(...)` into clean SVG paths on `--surface-canvas` (`#F6F3EC`):
  - Landmass fill: `#E6E0D4`, coastline stroke: `#B8B0A0` (`0.75px`).
  - Graticule: `rgba(13, 30, 49, 0.06)` (`0.5px`).
  - Real lat/lng port markers:
    - Belawan (`3.7833° N, 98.6833° E`, `IDBLW`)
    - Tanjung Priok (`-6.1045° S, 106.8861° E`, `IDJKT`)
    - Tanjung Perak (`-7.2000° S, 112.7333° E`, `IDSUB`)
    - Makassar / Sulawesi (`-5.1219° S, 119.4061° E`, `IDMKS`)
  - Sharp square or crisp `4px` circular port pins (no glowing halo), `IBM Plex Mono` port code labels, and fine `1px` solid/hairline shipping corridors.

### Option B (Zero-Dependency Immediate Option): Interactive Port & Corridor Index Table
- If you prefer zero new packages right now, replace the SVG entirely with a **structured 4-row Port & Corridor Index Table** (matching `editorial-trade-ui` hard bans):
  - Columns (`IBM Plex Mono` headers, hairline `border-b` rows): `UN/LOCODE` | `Corridor / Hub` | `Active Commodities` | `Export Mode` | `Role`.
  - Clicking a row expands or highlights the full corridor operational brief right beside/below the table with zero fake geography.
