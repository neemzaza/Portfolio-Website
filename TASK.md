# TASK.md — Sarut Portfolio Website

Status legend: `[ ]` to-do · `[~]` in progress · `[x]` done · `[?]` blocked / waiting on PM

> Current phase: **Phase 6 BUILT — Desktop (`xl:`), Tablet (`md:`), and Mobile (`sm:`) applied, waiting for PM review before Phase 7**.

## Decisions (from PM)

- Responsive: Desktop (1440 px first), Tablet and Mobile. PM will design Tablet and Mobile in Figma for **Phase 6**.
- Dark theme only.
- Popup shows one `IProject` from `IPortfolioArray`. Popup open/close uses **client state** (no URL change).
- Data is loaded through `getPortfolio()` so MongoDB can replace the test data later.
- Typos in the draft schema may be corrected (`demon_btn_label` → `demo_btn_label`).
- `Btn-Primary` uses `demo_link` + `demo_btn_label`. `Btn-Secondary` is GitHub (`github_link`).
- Footer now uses an "Icon Link Hub" (icons only, no text links).
- Folder is `app/components/` (plural).
- Project card: `Btn-Primary` ("See More") **opens the popup**. In the popup, `Btn-Primary` opens `demo_link` (label from `demo_btn_label`). `Btn-Secondary` opens `github_link`.
- Piano key labels (Mobile App Project / Game Project / Front End Project) are **fixed** for now (not generated from data).
- Footer icons are a mock-up (mail, LINE, mail).
- Project card `Btn-Primary` label is a fixed "See More" (hard-coded in the card, not from data).
- Pressing a piano key scrolls the page down to the matching project catalog. Which scroll target to use is still to be decided (see Later).
- `Navbar` and `Footer` live in `layout.tsx`; `Jumbotron` and `TechStackSection` live in `page.tsx`.
- Phase 1 base components take **props** (e.g. `label`, `variant`); the real text is passed in by the page.
- Any text hard-coded before Phase 3 must carry a comment (`// TODO(Phase 3): hard-coded, replace with getTechstack()`), so it is easy to find.

## Design tokens (from Figma, updated 2026-12-10)

### Colors
| Token | Value |
|---|---|
| Text/Primary-Light | `#eaeaea` |
| Text/Primary-Black | `#000000` |
| Text/Secondary-Light | `#b2b2b2` |
| Text/Secondary-Black | `#373737` |
| Background/Secondary | `#2c2c2c` |
| Tag/Background | `#353535` |
| PianoKey/White, WhiteKeyWood, Black, BlackKeyWood | `#d9d9d9`, `#d7ba89`, `#151515`, `#232323` |
| Btn/Secondary, Btn/Secondary-Bg, Btn/Secondary-Shadow | `#808080`, `#2d2d2d`, `#141414` |
| Secondary / Third / Accent | `#028090` / `#00a896` / `#f0f3bd` |
| Primary 50–950 | `50: #f0faff`, `100: #dff4ff`, `200: #b9eafe`, `300: #7bdcfe`, `400: #35cafb`, `500: #0ab4ed`, `600: #0092ca`, `700: #0074a4`, `800: #05668d`, `900: #0a5070`, `950: #07334a` |
| Radius: Circle, Card, Tag, PianoKey, NavLink | 999, 48, 16, 8, 4 |

### Text styles (named styles in Figma — 1440 × 1024 Desktop scale)
| Style | Font | Weight | Size | Line height |
|---|---|---|---|---|
| Header 1 | Playfair | Black 900 | 64 | 100% |
| Title 1 | Playfair | ExtraBold 800 | 48 | 100% |
| Title 2 | JetBrains Mono | Medium 500 | 24 | 100% |
| Navigation Text | JetBrains Mono | Regular 400 | 20 | 100% |
| Section Title | Playfair | Light Italic 300 | 18 | 100% |
| Header 2 | JetBrains Mono | Medium 500 | 32 | 100% |
| Piano Menu Text | JetBrains Mono | Medium 500 | 24 | 100% |
| Button Text | JetBrains Mono | Light 300 | 36 | 100% |
| Label | JetBrains Mono | Light 300 | 16 | 100% |
| Navigation Back | JetBrains Mono | ExtraLight 200 | 16 | 100% |
| Text Italic Small | JetBrains Mono | Light Italic 300 | 16 | 100% |
| Paragraph | JetBrains Mono | Regular 400 | 20 | 32px |

Both fonts (`Playfair`, `JetBrains Mono`) are in the `next/font/google` list, so there is no self-hosting. Plan: expose them as CSS variables, then define each text style as a Tailwind `@utility` (e.g. `text-h1`, `text-paragraph`) so components use the same names as Figma.

## Development Phases (designed by PM)

Each phase ends with a PM review before the next one starts.

### Phase 0 — Prep (Claude)
- [x] Read `node_modules/next/dist/docs/` for this Next.js version (per `AGENTS.md`) before writing code
- [x] Add dependencies: `react-markdown`, `remark-gfm`, `@tailwindcss/typography`
- [x] Load `Playfair` + `JetBrains Mono` with `next/font/google` (only the weights/styles in the table above)
- [x] Put the Figma colors, radii and the 9 text styles in `globals.css` (`@theme` + `@utility`), dark only (remove the light/dark media query)

### Phase 1 — Base components: HTML DOM + Tailwind structure only
Static markup, no state, no effects. Components take props. Focus on a clean DOM structure for the PM to review line by line.
- [x] `TagCompo.tsx` (Tags)
- [x] `TagGroup.tsx` (TechStack)
- [x] `BtnPrimary.tsx` (Btn-Primary)
- [x] `BtnSecondary.tsx` (Btn-Secondary)
- [x] `PianoWhiteKeyCompo.tsx` (PianoWhiteKey)
- [x] `PianoBlackKeyCompo.tsx` (PianoBlackKey)
- [x] `PianoNavigation.tsx` (Piano-Navbar)
- [x] **PM review of the HTML/Tailwind structure**

### Phase 2 — Page sections
Split the page into section components stored in `app/components/` and wire them into the layout/page.
- [x] `navbar/NavLink.tsx` & `navbar/Navbar.tsx` (floating pill navbar + glowing underline / hover fill links)
- [x] `page/Jumbotron.tsx` (I. Prelude, uses `PianoNavigation`)
- [x] `page/TechStackSection.tsx` (II. Tech Stack, uses `TagGroup`)
- [x] `page/Projects.tsx` — empty placeholder component created for Phase 3/4, wired into `page.tsx`
- [x] `footer/Footer.tsx` (`h-[256px]`, shifted staff/G-clef, centered `Fine`, Icon Link Hub, added `IContact` interface)
- [x] `layout.tsx`: render `Navbar` + `Footer` around `{children}`. `page.tsx`: render `Jumbotron` + `TechStackSection` + `Projects`
- [x] Mark every hard-coded text with `// TODO(Phase 3): hard-coded` (Jumbotron, Tech Stack, Navbar, Footer links)
- [x] **To-Do (PM will command later):** change the title and description in the `layout.tsx` metadata (`Sarut's Portfolio` / `This is website that show my projects.`)

### Phase 3 — Data layer
- [x] `app/test/dataGetter.ts`: async JSON readers fetching `public/data/{techstack,portfolio,contact}.json` (`ITechstackArray`, `IPortfolioArray`, `IContact[]`)
- [x] `getPortfolio()`, `getTechstack()`, and `getContacts()` in `app/lib/portfolio.ts` (async + `"use cache"`, backed by `dataGetter.ts`, same signature when MongoDB is added)
- [x] Placeholder images in `public/images/projects/<id>/` (`hearpiano/` and `classicalcmd/` 16:9 SVGs)
- [x] Feed the Tech Stack section from `getTechstack()` and remove every `TODO(Phase 3)` hard-coded comment

### Phase 4 — Composite components
- [x] `app/components/cards/ProjectCard.tsx` (Project Card / EachProject) — built with `IProject` props
- [x] `app/components/popup/ProjectPopup.tsx` (Popup Section — built from Figma `17:911`, live preview on `/demo`):
  - [x] Backdrop blur (`bg-black/50 backdrop-blur-[4px]`), Esc/backdrop/back-button close + body scroll lock, sticky `← back to home` pill, `Grid Summary` (`Tech stack` with `TagGroup gradient`, `Catalogs`, `Built in`)
  - [x] Markdown rendering for `overview` / `role` / `learned` with gradient `Header 1` section titles
  - [x] Horizontal 16:9 image carousel with Prev/Next buttons and `currentPage` state (Figma `2088:518`)
  - [x] Sticky right-aligned button bar (`Watch Demo` + `GitHub`) and bottom fade overlay
- [x] `app/components/page/Projects.tsx` (III. Projects) grouped into catalog sections matching Figma `10:517` (`Mobile App Project`, etc.) with single top-level `ProjectPopup` — wired on `/` and `/demo`

### Phase 5 — Make it functional (state / effects)
- [x] Popup open/close with client state (which project is selected)
- [x] Popup: Esc and backdrop close, body scroll lock
- [x] Scroll Reveal (Fade In Up): `app/components/animation/ScrollReveal.tsx` using `IntersectionObserver` + Tailwind (`opacity` + `translate-y`, `motion-reduce` safe)
- [x] Piano keys press behavior (wired to `#<catalog-slug>` catalog section anchors)

### Phase 6 — Responsive Design (Tablet & Mobile)
- [x] **PM designs Tablet & Mobile layouts in Figma** (Tablet `834px` + `MobileNew` `402px`)
- [x] Review Figma Tablet & Mobile designs and map breakpoints (base Mobile `< 640px`, `sm:` `>= 640px`, `md:` Tablet `>= 768px`, `xl:` Desktop `>= 1280px`)
- [x] Apply responsive layouts to page sections (`Navbar` expandable mobile menu, `Jumbotron` + `PianoNavigation`, `TechStackSection`, `Projects`, `Footer`)
- [x] Apply responsive layouts to composite components (`ProjectCard` `isLandscape` + mobile vertical `BtnGroup`, `ProjectPopup`)

### Phase 7 — Verify
- [x] Fix: pressing a piano key does not scroll/navigate again when `#id` is already in the URL path (fixed in `PianoWhiteKeyCompo.tsx` & `NavLink.tsx`)
- [x] Fix: too large for Watch Demo and GitHub buttons in popup
- [x] Fix: weird animation when opening navbar menu (mobile)
- [x] Fix: weird text wrapping in `ProjectCard` (solved by reduced font size by using header 1 small in figma)
- [ ] `npm run lint` and `npm run build`
- [ ] Compare with the Figma screenshots at Desktop (1440 px), Tablet, and Mobile viewports

### Phase 8 — Clean up
- [ ] Navbar left side changes variant based on page scrolling
- [ ] Implement real projects into JSON for launch (written manually by Sarut, no AI writing helper)

### Later / waiting on PM
- [x] **Decide which contact icons and links go in the footer Icon Link Hub** (Email, GitHub, LINE, LinkedIn via `IContact` in `Footer.tsx`)
- [x] **Decide the piano key scroll target** (Option B selected & designed in Figma `10:517` — dedicated catalog sections with `#<catalog-slug>` anchors):
  - **A:** scroll to the first card that matches the catalog. Cards stay in one ordered list, with no gap or separator between catalogs.
  - **B (Selected):** scroll to a dedicated catalog section with its own title or visual, so the reader can see "this is section X". Designed in Figma `10:517` and implemented.
- [ ] **Do more with black key** — PM to define (currently the black keys are decorative)
- [ ] **Piano key sound** — PM will think later. If keys play sound, use the Web Audio API clock (`AudioContext.currentTime`), not frame-delta timing
- [ ] MongoDB: replace the body of `getPortfolio()` / `getTechstack()`
  
## Known Issue
- [ ] between viewport width: 640px - 800px **black key is overlapped with content in white key.**

### Upcoming
- [ ] **Back to top Menu** fixed at bottom. and added gimmic as repeat symbol in music.
- [ ] **Contact Me dedicated page** — add a new page specifically for contact info, linked from the `Contact Me` menu.
- [ ] **Split portfolio summary vs. detail fetching on demand** — currently keeping Option A (fetch full `IPortfolioArray` including `details` once on initial load via `getPortfolio()` for 0 ms popup latency). Revisit splitting `details` into a separate fetch on `"See more"` click if the project list grows large (30+ heavy case studies) or moves to dedicated detail routes.


## Proposed data shape (draft, needs PM approval)

```ts
export interface ITechstackArray {
  allData: { catalog: string; members: string[] }[];
}

export interface IProjectDetails {
  demo_link?: string;         // Btn-Primary (Popup)
  demo_btn_label?: string;    // Btn-Primary label (Popup), e.g. "Watch Demo"
  overview: string; // Markdown
  role: string;     // Markdown
  learned: string;  // Markdown
}

export interface IProject {
  id: string;                 // slug, e.g. "hearpiano"
  catalog: string;            // "Mobile App Project" (matches a piano key)
  name: string;
  year: number;               // card shows "2025" at the top right
  short_description: string;  // card shows one line under the tags
  tech_stack: string[];
  github_link?: string;       // Btn-Secondary
  image_file_name: string[];
  details: IProjectDetails;
}

export interface IPortfolioArray {
  allData: IProject[];
}
```

## Open Questions

None right now.

## Difference between Figma Design and Web

- Piano White Key hover and active animation adjusted further by Sarut (`PianoWhiteKeyCompo.tsx`: `overflow-y-hidden` and `group-active:-rotate-2` on the wooden underbody so the ivory surface and wood body tilt together).
- Added a subtle CSS `bg-grid` background (`4rem × 4rem` grid via `@utility bg-grid` in `globals.css`, applied to `<body>` in `layout.tsx`) not present in the Figma canvas.
- Mobile `ProjectCard` `Btn-Group` (`ProjectCard.tsx`): stacked vertically (`flex-col`) with reduced `16px` gap (`gap-4`) below `sm:` instead of Figma's horizontal `32px` row so `"See more"` and `"GitHub"` do not clip horizontally on mobile viewports.
- `ProjectPopup.tsx` sticky action bar (`Watch Demo` & `GitHub`): adjusted by Sarut so `sticky` positioning only applies on `md:`+ viewports (`> md`), avoiding overlap on smaller screens.
- `Navbar.tsx` mobile toggle icon (`bi-list` / `bi-x-lg`, around line 133): adjusted by Sarut to add extra click animation.

## Equation for UI Calculating

### Carousal

Used in `app/components/popup/ProjectPopup.tsx` to keep the active 16:9 slide (`activePage = k`, zero-indexed) horizontally centered inside the popup viewport with a leading `Fake Image Dummy` slide (`slideOffset = k + 1`):

```text
Δx(k) = (50% - W / 2) - (k + 1) × (W + gap)
```

Where:
- `50%` — half of the carousel viewport width (e.g. `557px` at `1114px` Figma width)
- `W = min(960px, 100%)` — slide width
- `gap = 4rem` (`64px`, Tailwind `gap-16`) — spacing between slides
- `k + 1` (`slideOffset = activePage + 1`) — skips the leading `Fake Image Dummy` at track index `0`

CSS expression applied on the track:
```css
transform: translateX(calc(50% - min(960px, 100%) / 2 - ${slideOffset} * (min(960px, 100%) + 4rem)));
```

At `1114px` viewport width and `k = 0`: `Δx(0) = (557 - 480) - 1 × (960 + 64) = -947px`, placing the dummy at `-947px`, slide `0` centered at `+77px`, and slide `1` peeking on the right at `+1101px`.

## File Architecture

```text
sarut-portfolio/
├── AGENTS.md                         # Project & Sarut (PM) coding conventions
├── TASK.md                           # Phase tracking, tokens, architecture & notes
├── eslint.config.mjs                 # ESLint configuration
├── next.config.ts                    # Next.js 16 config (Cache Components + Turbopack)
├── package.json                      # Dependencies & scripts
├── tsconfig.json                     # TypeScript configuration
├── app/
│   ├── globals.css                   # Theme tokens, radii, @utility text styles & bg-grid
│   ├── layout.tsx                    # RootLayout (fonts, metadata, Navbar, Footer)
│   ├── page.tsx                      # Home page (Jumbotron, TechStackSection, Projects)
│   ├── favicon.ico
│   ├── components/
│   │   ├── animation/
│   │   │   └── ScrollReveal.tsx      # Fade-in-up wrapper (IntersectionObserver + motion-reduce)
│   │   ├── button/
│   │   │   ├── BtnPrimary.tsx        # 3D primary keycap CTA button
│   │   │   └── BtnSecondary.tsx      # 3D secondary keycap button
│   │   ├── cards/
│   │   │   └── ProjectCard.tsx       # Project summary card
│   │   ├── footer/
│   │   │   └── Footer.tsx            # Musical staff footer & IContact Icon Link Hub
│   │   ├── navbar/
│   │   │   ├── NavLink.tsx           # Glowing underline -> pill fill nav link
│   │   │   └── Navbar.tsx            # Floating pill sticky navbar
│   │   ├── page/
│   │   │   ├── Jumbotron.tsx         # I. Prelude section with PianoNavigation
│   │   │   ├── Projects.tsx          # III. Projects list & top-level ProjectPopup state
│   │   │   └── TechStackSection.tsx  # II. Tech Stack 3x2 grid section
│   │   ├── piano/
│   │   │   ├── PianoBlackKeyCompo.tsx
│   │   │   ├── PianoNavigation.tsx   # Interactive 3 white + 2 black key menu
│   │   │   └── PianoWhiteKeyCompo.tsx
│   │   ├── popup/
│   │   │   └── ProjectPopup.tsx      # Project detail modal (slider + Markdown sections)
│   │   └── tags/
│   │       ├── TagCompo.tsx          # Single pill tag
│   │       └── TagGroup.tsx          # Tag list (wrap or horizontal gradient fade)
│   ├── demo/
│   │   └── page.tsx                  # Component & interaction preview route (/demo)
│   ├── lib/
│   │   ├── catalog.ts                # Catalog order, slug & project grouping helpers
│   │   └── portfolio.ts              # Async cached data getters (getTechstack, getPortfolio, getContacts)
│   ├── test/
│   │   └── dataGetter.ts             # Async readers for public/data/*.json
│   └── types/
│       └── portfolio.ts              # ITechstackArray, IPortfolioArray, IProject, IProjectDetails, IContact
└── public/
    ├── data/
    │   ├── contact.json              # Footer contact links (IContact[])
    │   ├── portfolio.json            # Portfolio projects & Markdown details (IPortfolioArray)
    │   └── techstack.json            # Tech stack categories & members (ITechstackArray)
    └── images/
        ├── footer/
        │   └── g-clef.svg            # Custom SVG G-clef artwork for Footer
        └── projects/
            ├── classicalcmd/
            │   ├── cover.svg
            │   ├── slide-2.svg
            │   └── slide-3.svg
            └── hearpiano/
                ├── cover.svg
                ├── slide-2.svg
                └── slide-3.svg
```
