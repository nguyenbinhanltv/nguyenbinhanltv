---
name: blog-qa-publisher
description: Pre-publish quality gate, Astro/Pagefind build verification, and git publishing workflow for Alan Nguyen's blog posts. Use before committing or publishing any new or updated article in src/content/posts/.
---

# Blog QA & Publisher — Pre-Publish Quality Gate

Run this workflow before committing any new or edited blog post to guarantee zero broken builds, clean SEO metadata, accurate Pagefind indexing, and visual consistency.

## 1. Content & Frontmatter Audit Checklist

Verify every modified `src/content/posts/<slug>/index.md`:

- [ ] **Title**: Specific, professional, non-clickbait, no placeholder words (`Draft`, `Example`, `Test`).
- [ ] **Dates**: `published` (and `updated` if edited) use valid unquoted `YYYY-MM-DD` format.
- [ ] **Description**: 120–160 characters, summarizes concrete technical value (no copy-pasted `"Draft blog post"` text).
- [ ] **Taxonomy**: `category` matches one of the 8 canonical categories in `AGENTS.md`; `tags` contains 3–5 clean, typo-free tags.
- [ ] **Cover Image**: `image: "./cover.jpg"` (or `.webp`/`.png`) exists at that exact relative path and is `< 1 MB`.
- [ ] **Heading Hierarchy**: Body starts at `##` (no duplicate `#` H1 headings) so Fuwari's right-side TOC renders cleanly.
- [ ] **Code & Links**: All fenced code blocks declare a language (and `title="..."` where helpful); all external links use `https://` and all local image links resolve to existing files in the post folder.
- [ ] **No Secrets**: Zero API keys, `.env` secrets, internal client credentials, or private URLs exposed.

## 2. Automated Verification Commands

Run from the repository root (`d:\nguyenbinhanltv`):

```powershell
pnpm check
pnpm build
```

Both commands MUST exit with code `0`:
- `pnpm check` (`astro check`): **0 errors, 0 warnings**.
- `pnpm build` (`astro build && pagefind --site dist`): confirm the new post route `/posts/<slug>/` appears in the build log, Sharp converts local images to `.webp`, and Pagefind indexes the updated page count.

## 3. Optional Local Visual Review

For major posts or new custom layouts:
1. Run `pnpm preview --port 4321 --host 127.0.0.1` as a background daemon.
2. Open `http://127.0.0.1:4321/nguyenbinhanltv/posts/<slug>/` and `/nguyenbinhanltv/archive/` in the browser.
3. Verify:
   - Cover image renders sharply on both `PostCard` (Home) and post detail header.
   - Right-side TOC tracks headings accurately.
   - Code blocks (Expressive Code copy button + language badge) and admonitions render cleanly in both Dark and Light modes.
   - Zero horizontal overflow at `375px` mobile viewport.
4. Stop the preview daemon once verified.

## 4. Git Commit & Publish Convention

Stage only the intended post files and commit using Conventional Commits:

```powershell
git status -s
git add src/content/posts/<slug>/
git commit -m "docs(blog): publish <slug>"
```

*(For updates to an existing post, use `docs(blog): update <slug>`.)*

Never run `git push` without explicit user confirmation since pushing to `main` triggers GitHub Pages production deployment (`.github/workflows/deploy.yml`).
