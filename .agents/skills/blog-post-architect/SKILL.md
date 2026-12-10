---
name: blog-post-architect
description: Research, structure, scaffold, and write Senior/Tech Lead quality technical blog posts for Alan Nguyen's Astro Fuwari blog (nguyenbinhanltv). Use whenever creating a new blog post, outlining a technical article, or upgrading an existing post in src/content/posts/.
---

# Blog Post Architect — Senior Engineering Article Workflow

Use this skill to author publication-grade technical articles tailored to **Alan Nguyen (`@nguyenbinhanltv`)** — Technical Manager, Tech Lead & Co-Founder/CTO.

## 1. Author Voice & Quality Bar

- **Voice**: Pragmatic, battle-tested Technical Manager / Staff+ engineer who operates real production systems (AWS EKS, GCP GKE, ArgoCD, NestJS CQRS, Spring Boot, Go, Rust, Flutter, React/Next.js, Web3, AI).
- **Tone**: Crisp, direct, architecture-aware, zero fluff. Share concrete trade-offs, production pitfalls, and copy-pasteable configs/code rather than textbook definitions.
- **Language**: English (default for international reach) or Vietnamese (`lang: "vi"`) when requested by the user.

## 2. Canonical Taxonomy (Strict)

Select **exactly one** `category` from this approved list:

| Category | Scope |
| :--- | :--- |
| `Architecture` | Distributed systems, CQRS, event-driven design, ERP/CRM patterns, system blueprints |
| `DevOps & Security` | Kubernetes (EKS/GKE/Self-Hosted), ArgoCD GitOps, Nginx, TLS/SSL, Observability (Grafana/CloudWatch) |
| `DevOps & Tooling` | Developer productivity, terminals, CLI workflows, CI/CD pipelines, Docker |
| `Backend & Systems` | NestJS, Java Spring Boot, Go, Rust, PostgreSQL tuning, Redis/BullMQ, MQTT/RabbitMQ |
| `Frontend & UI` | React, Next.js, Angular, Astro, Svelte 5, Tailwind CSS, Design Systems, UI/UX |
| `Web3 & AI` | Multi-chain Smart Contracts (ETH/Solana/Polygon), GenAI/LLM engineering, AI-OCR |
| `Engineering Leadership` | Tech management, Japanese enterprise QA standards, scaling squads, CTO venture lessons |
| `Product Guides` | End-user or client operational manuals (e.g., CMS guides) |

**Tags rules**:
- Use **3 to 5** clean, TitleCase or canonical tags (e.g., `["Kubernetes", "ArgoCD", "GitOps", "AWS"]`).
- Never use placeholder tags (`Demo`, `Example`, `Blogging`, `Test`).

## 3. Scaffolding a New Post

Always create posts as a **folder bundle** so cover images and diagrams stay co-located:

```bash
pnpm new-post <kebab-case-slug>
```

Target structure:
```text
src/content/posts/<slug>/
├── index.md
├── cover.jpg        # 16:9 Moonlit Ink-Wash cover (see blog-visual-composer)
└── diagram-*.png    # Optional supporting visuals
```

## 4. Required Frontmatter Contract

```yaml
---
title: "Clear, Specific, High-Signal Title (50–70 chars)"
published: YYYY-MM-DD
updated: YYYY-MM-DD
description: "120–160 character SEO summary stating the concrete problem solved and takeaway."
image: "./cover.jpg"
tags: ["Tag1", "Tag2", "Tag3", "Tag4"]
category: "DevOps & Security"
draft: false
---
```

Checklist:
- `published` and `updated` MUST be unquoted ISO dates (`YYYY-MM-DD`) so Astro's `z.date()` schema parses them cleanly.
- `description` MUST NEVER be empty or placeholder text.
- Set `draft: true` while iterating if the user asks for an unpublished draft; set `draft: false` when ready to publish.

## 5. Recommended Article Blueprint

1. **Opening Hook (2–3 sentences)**: Frame the real production problem or decision—no H1 heading (Fuwari renders `title` as `<h1>`).
2. **Context / Why It Matters (`##`)**: Clarify constraints, scale, or failure modes.
3. **Architecture / Implementation (`##` + `###`)**:
   - Use **Expressive Code** fenced blocks with explicit language and `title="..."` (e.g., ```` ```ts title="src/orders/order.handler.ts" ```` or ```` ```yaml title="argocd/application.yaml" ````).
   - Use `shellsession` when showing interactive terminal sessions without line numbers.
   - Use Fuwari **Admonitions** strategically:
     - `:::tip[Production Tip]`
     - `:::warning[Watch Out]`
     - `:::note[Trade-Off]`
     - `:::important[Key Constraint]`
   - Use `::github{repo="owner/repo"}` when referencing an open-source repository.
4. **Production Trade-Offs & Pitfalls (`##`)**: Include a compact Markdown comparison table or hard-won lessons.
5. **Key Takeaways / Checklist (`##`)**: 3–5 actionable bullets readers can apply immediately.

## 6. Next Steps After Drafting

1. Invoke **`blog-visual-composer`** to create `./cover.jpg` matching the *Thủy Mặc Huyền Nguyệt* aesthetic.
2. Invoke **`blog-qa-publisher`** to audit frontmatter, run `pnpm check` + `pnpm build`, and verify Pagefind indexing.
