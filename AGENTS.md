# Project Rules — Alan Nguyen (`nguyenbinhanltv`)

This repository serves **two purposes simultaneously**:
1. **GitHub Profile Repository** (`README.md` renders at `https://github.com/nguyenbinhanltv`).
2. **Personal Flagship Portfolio & Technical Blog** built with **Astro v5 + Svelte 5 + Tailwind CSS v3 + Expressive Code + Pagefind**, deployed to GitHub Pages (`https://nguyenbinhanltv.github.io/nguyenbinhanltv/`).

---

## Visual Identity — Thủy Mặc Huyền Nguyệt (*Moonlit Ink-Wash IT Tu Tiên*)

- **Default Mode**: Dark Mode (*Huyền Mặc*) with high-contrast Light Mode (*Bạch Ngọc*) support (minimum WCAG AA 4.5:1 contrast).
- **Color System**:
  - Primary Theme Hue: `--hue: 210` (Mist Slate Blue / Lam Sương Khói)
  - Dark Surfaces: Obsidian `#080C12` (`--page-bg`), Jade Slip Card `#101722` (`--card-bg`) with hairline moonlight borders (`--card-border`)
  - Highlights: Moonlight Silver `#E6EEF6` / `#93C5FD`
  - Accent (≤ 1% area): Vermilion Seal (`#C2414B` — Chu Sa Ấn)
- **Typography**: `Be Vietnam Pro` (sans, crisp Vietnamese diacritics) + `JetBrains Mono Variable` (code, badges, metadata).
- **Avoid**: Loud neon cyberpunk clutter, template placeholder posts (`Examples`, `Demo`), or heavy blocking WebGL on initial page load.

---

## Single Source of Truth

- Career timeline, 9 flagship production systems, tech stack pillars, and certifications live in **`src/data/cultivation-cv.ts`**.
- Whenever updating CV/career info, update `src/data/cultivation-cv.ts` first, then keep `src/config.ts`, `src/content/spec/about.md`, and `README.md` synchronized.

---

## Blog Content & Taxonomy Standards

- Every blog post MUST live in its own folder bundle: `src/content/posts/<kebab-case-slug>/index.md` with co-located cover image (`./cover.jpg` or `./cover.webp`) and media.
- **Canonical Categories** (choose ONE only):
  - `Architecture`
  - `DevOps & Security`
  - `DevOps & Tooling`
  - `Backend & Systems`
  - `Frontend & UI`
  - `Web3 & AI`
  - `Engineering Leadership`
  - `Product Guides`
- **Forbidden Junk**: Never create or publish `Examples`, `Demo`, `Test`, `Draft Example`, or misspelled tags.
- **Headings**: Start post body headings at `##` (H2). Never repeat `#` (H1) inside the body because Fuwari renders `frontmatter.title` as the page's H1 and builds the right-side TOC from `##`/`###`.

---

## Engineering & Framework Guardrails

- **Package Manager**: Always use `pnpm` (enforced by `preinstall`).
- **Svelte 5 + Astro 5**:
  - Use Svelte 5 runes (`$state`, `$derived`, `$props`).
  - Any Svelte 5 component mounted in `.astro` via `client:load` / `client:idle` / `client:only="svelte"` with no required props MUST declare `const _props: Record<string, unknown> = $props();` (or typed optional props) so `astro check` never fails with `Record<string, never>`.
  - Full-screen modals rendered inside `<main>` (Swup transformed container) MUST portal to `document.body` (`use:portal`).
- **CSS**: Keep `src/styles/markdown.css` free of cross-file `@apply` references to custom classes from `main.css` so Vite CSS bundling stays deterministic.
- **Accessibility**: Respect `prefers-reduced-motion: reduce`, include `cursor-pointer` and `focus-visible` rings on interactive controls, and keep mobile (`375px`) free of horizontal overflow.

---

## Required Verification Before Commit

```bash
pnpm check   # Must pass with 0 errors, 0 warnings
pnpm build   # Must build all pages and generate dist/pagefind index
```

---

## Workspace Skills Available

- **`.agents/skills/blog-post-architect/SKILL.md`**: Research, outline, scaffold, and write Senior/Tech Lead blog posts.
- **`.agents/skills/blog-visual-composer/SKILL.md`**: Design cohesive Moonlit Ink-Wash cover images & technical diagrams.
- **`.agents/skills/blog-qa-publisher/SKILL.md`**: Pre-publish audit, build verification, and git publishing workflow.
