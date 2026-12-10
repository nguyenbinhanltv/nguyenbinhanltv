/* Scaffold a new folder-bundled blog post with canonical frontmatter */

import fs from "node:fs";
import path from "node:path";

const CANONICAL_CATEGORIES = [
	"Architecture",
	"DevOps & Security",
	"DevOps & Tooling",
	"Backend & Systems",
	"Frontend & UI",
	"Web3 & AI",
	"Engineering Leadership",
	"Product Guides",
];

function getTodayISO() {
	const today = new Date();
	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, "0");
	const day = String(today.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

function toSlug(input) {
	return input
		.toLowerCase()
		.replace(/\.mdx?$/i, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

function toTitle(slug) {
	return slug
		.split("-")
		.filter(Boolean)
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
		.join(" ");
}

const args = process.argv.slice(2);

if (args.length === 0 || args[0] === "--help" || args[0] === "-h") {
	console.log(`Usage: pnpm new-post <slug> [--category "<Category>"]

Canonical categories:
  ${CANONICAL_CATEGORIES.join(" | ")}

Example:
  pnpm new-post multi-cloud-k8s-gitops --category "DevOps & Security"`);
	process.exit(args.length === 0 ? 1 : 0);
}

const rawSlug = args[0];
const slug = toSlug(rawSlug);
if (!slug) {
	console.error(`Error: Invalid slug "${rawSlug}"`);
	process.exit(1);
}

let category = "Architecture";
const catFlagIdx = args.findIndex((a) => a === "--category" || a === "-c");
if (catFlagIdx !== -1 && args[catFlagIdx + 1]) {
	category = args[catFlagIdx + 1];
}

const postDir = path.join("./src/content/posts", slug);
const postFile = path.join(postDir, "index.md");

if (fs.existsSync(postFile)) {
	console.error(`Error: Post already exists at ${postFile}`);
	process.exit(1);
}

fs.mkdirSync(postDir, { recursive: true });

const today = getTodayISO();
const title = toTitle(slug);

const content = `---
title: "${title}"
published: ${today}
updated: ${today}
description: "TODO: Write a crisp 120-160 character SEO summary describing the concrete engineering problem and takeaway."
image: ""
tags: []
category: "${category}"
draft: true
---

<!-- Opening hook: frame the production context or architecture trade-off in 2-3 sentences. -->

## Context & Problem

## Architecture & Implementation

\`\`\`ts title="example.ts"
// Replace with production code or configuration
\`\`\`

:::tip[Production Tip]
Highlight a key operational or performance insight here.
:::

## Trade-Offs & Pitfalls

## Key Takeaways
`;

fs.writeFileSync(postFile, content, "utf-8");

console.log(`Created blog post bundle: ${postFile}`);
console.log(
	`Next steps:\n  1. Add a 16:9 Moonlit Ink-Wash cover at ${path.join(postDir, "cover.jpg")} and set image: "./cover.jpg"\n  2. Fill in description, tags, and content, then set draft: false\n  3. Run: pnpm check && pnpm build`,
);
