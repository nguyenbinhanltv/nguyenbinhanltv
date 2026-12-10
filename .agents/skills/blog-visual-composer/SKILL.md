---
name: blog-visual-composer
description: Design and optimize cohesive Moonlit Ink-Wash (Thủy Mặc Huyền Nguyệt) cover images and visual assets for Alan Nguyen's Astro blog posts. Use whenever generating or preparing ./cover.jpg or supporting visuals inside src/content/posts/<slug>/.
---

# Blog Visual Composer — Thủy Mặc Huyền Nguyệt Art Direction

Use this skill to keep every blog post cover and visual asset visually unified with the site's **Thủy Mặc Huyền Nguyệt (*Moonlit Ink-Wash IT Tu Tiên*)** identity.

## 1. Visual Palette & Art Direction Guardrails

| Role | Hex / Tone | Usage |
| :--- | :--- | :--- |
| **Huyền Mặc (Deep Ink)** | `#080C12` – `#101722` | Night sky, mirror lake, deep background |
| **Lam Sương Khói (Mist Slate)** | `#2C4257` – `#5B7A99` | Swirling clouds, ink mountains, atmosphere |
| **Nguyệt Bạch (Moonlight Silver)** | `#E6EEF6` – `#93C5FD` | Luminous moon, constellation network nodes, light beams, key focal object |
| **Chu Sa Ấn (Vermilion Seal)** | `#C2414B` | Tiny poetic focal accent (≤ 2% of canvas, e.g., lantern glow, seal motif, status spark) |

**Strict Avoid List**:
- NO loud neon green/magenta gaming cyberpunk clutter.
- NO legible text, titles, or watermarks baked into generated cover images (titles are rendered in crisp HTML by Astro).
- NO messy cluttered collages — keep a single clear focal silhouette that reads well even as a small 28%-width `PostCard` thumbnail.

## 2. Format, Safe-Zone & Size Budget

- **Aspect Ratio**: `16:9` widescreen (`1280×720` or `1600×900`).
- **Safe Zone**: Keep the core visual subject centered horizontally and vertically within the middle **70%** of the frame because `PostCard.astro` crops covers with `object-cover` on desktop and mobile.
- **File Naming**: Save directly into the post folder as `src/content/posts/<slug>/cover.jpg` (or `.webp`), referenced in frontmatter as `image: "./cover.jpg"`.
- **Size Budget**: Keep source images lean (target `< 800 KB`; Astro's Sharp pipeline converts them to ~40–120 KB `.webp` at build time). Never commit raw 5–17 MB uncompressed PNGs.

## 3. Cover Prompt Formula by Category

When calling the `image-generator` subagent, combine the **Base Style** with a **Domain Motif**:

- **Base Style**:
  > *"16:9 atmospheric Guofeng ink-wash xianxia meets minimalist modern systems art. Deep obsidian night sky (#080C12), misty slate-blue clouds, radiant moonlight silver-white highlights (#E6EEF6, #93C5FD), subtle dark mirror water reflections, whisper-thin constellation light threads, tiny vermilion-red accent spark. Crisp cinematic lighting, centered focal composition for clean cropping, NO text, NO letters, NO watermarks."*

- **Domain Motifs**:
  - `Architecture` / `Backend & Systems`: Floating jade-slate geometric monoliths connected by glowing silver constellation threads above a calm mirror lake under a pale moon.
  - `DevOps & Security`: Translucent moonlight shield / glowing Bagua-inspired geometric barrier protecting luminous ink-wash server pagodas from misty storm clouds.
  - `Frontend & UI`: Ethereal translucent silver glass UI planes and drifting white plum blossoms floating gracefully above still dark water.
  - `Web3 & AI`: Interlocking luminous moon-silver crystalline nodes orbiting a serene ancient white-blossom tree in misty indigo clouds.
  - `Engineering Leadership`: Lone calm white-robed cultivator standing on a mist-shrouded peak overlooking illuminated distant pavilions connected by silver bridges.

## 4. Verification Step

After generating any cover image:
1. Inspect the generated image via `read_file` to verify zero garbled text, high visual polish, and clean framing.
2. Copy it into `src/content/posts/<slug>/cover.jpg` and confirm `image: "./cover.jpg"` in `index.md`.
3. Verify `pnpm build` optimizes it cleanly into `dist/_astro/*.webp`.
