<script lang="ts">
import Icon from "@iconify/svelte";
import { onMount } from "svelte";
import I18nKey from "../i18n/i18nKey";
import { i18n } from "../i18n/translation";
import { getPostUrlBySlug } from "../utils/url-utils";

interface Post {
	slug: string;
	data: {
		title: string;
		description?: string;
		tags: string[];
		category?: string | null;
		published: Date | string;
	};
}

interface Props {
	sortedPosts?: Post[];
}

const { sortedPosts = [] }: Props = $props();

let query: string = $state("");
let activeCategory: string = $state("all");
let activeTags: string[] = $state([]);
let uncategorizedOnly: boolean = $state(false);

function toDate(val: Date | string): Date {
	return val instanceof Date ? val : new Date(val);
}

function formatDate(val: Date | string): string {
	const date = toDate(val);
	const month = (date.getMonth() + 1).toString().padStart(2, "0");
	const day = date.getDate().toString().padStart(2, "0");
	return `${month}-${day}`;
}

const allCategories = $derived.by(() => {
	const counts = new Map<string, number>();
	for (const post of sortedPosts) {
		const cat = post.data.category?.trim();
		if (cat) {
			counts.set(cat, (counts.get(cat) ?? 0) + 1);
		}
	}
	return Array.from(counts.entries())
		.sort((a, b) => a[0].localeCompare(b[0]))
		.map(([name, count]) => ({ name, count }));
});

const totalTagsCount = $derived.by(() => {
	const set = new Set<string>();
	for (const post of sortedPosts) {
		for (const t of post.data.tags || []) {
			set.add(t);
		}
	}
	return set.size;
});

const hasActiveFilters = $derived(
	query.trim() !== "" ||
		activeCategory !== "all" ||
		activeTags.length > 0 ||
		uncategorizedOnly,
);

const filteredPosts = $derived.by(() => {
	const q = query.trim().toLowerCase();
	return sortedPosts.filter((post) => {
		if (uncategorizedOnly && post.data.category?.trim()) {
			return false;
		}
		if (
			activeCategory !== "all" &&
			post.data.category?.trim() !== activeCategory
		) {
			return false;
		}
		if (
			activeTags.length > 0 &&
			!activeTags.some((tag) => (post.data.tags || []).includes(tag))
		) {
			return false;
		}
		if (q) {
			const hay = [
				post.data.title,
				post.data.description || "",
				post.data.category || "",
				...(post.data.tags || []),
			]
				.join(" ")
				.toLowerCase();
			if (!hay.includes(q)) return false;
		}
		return true;
	});
});

const groups = $derived.by(() => {
	const map = new Map<number, Post[]>();
	for (const post of filteredPosts) {
		const year = toDate(post.data.published).getFullYear();
		const list = map.get(year) ?? [];
		list.push(post);
		map.set(year, list);
	}
	return Array.from(map.entries())
		.sort((a, b) => b[0] - a[0])
		.map(([year, posts]) => ({ year, posts }));
});

function syncUrl(category: string, tags: string[], uncat: boolean) {
	if (typeof window === "undefined") return;
	const url = new URL(window.location.href);
	url.searchParams.delete("category");
	url.searchParams.delete("tag");
	url.searchParams.delete("uncategorized");
	if (category !== "all") url.searchParams.set("category", category);
	for (const t of tags) url.searchParams.append("tag", t);
	if (uncat) url.searchParams.set("uncategorized", "true");
	window.history.replaceState({}, "", url.toString());
}

function selectCategory(category: string) {
	activeCategory = category;
	uncategorizedOnly = false;
	syncUrl(activeCategory, activeTags, uncategorizedOnly);
}

function removeTag(tag: string) {
	activeTags = activeTags.filter((t) => t !== tag);
	syncUrl(activeCategory, activeTags, uncategorizedOnly);
}

function clearAllFilters() {
	query = "";
	activeCategory = "all";
	activeTags = [];
	uncategorizedOnly = false;
	syncUrl("all", [], false);
}

onMount(() => {
	const params = new URLSearchParams(window.location.search);
	const paramTags = params.getAll("tag").filter(Boolean);
	const paramCats = params.getAll("category").filter(Boolean);
	const paramUncat = params.get("uncategorized");

	if (paramTags.length > 0) activeTags = paramTags;
	if (paramCats.length > 0) activeCategory = paramCats[0];
	if (paramUncat === "true") uncategorizedOnly = true;
});
</script>

<div class="space-y-5">
	<!-- Archive Header & Controls -->
	<div class="card-base xianxia-glass px-6 py-6 md:px-8 md:py-7">
		<div class="flex flex-wrap items-center justify-between gap-3 mb-3">
			<div class="flex items-center gap-2.5">
				<span class="xianxia-seal-stamp" aria-hidden="true">藏經</span>
				<span class="xianxia-realm-badge">
					<span class="xianxia-seal-dot" aria-hidden="true"></span>
					<span>Tàng Kinh Các · Knowledge Archive</span>
				</span>
			</div>
			<div class="text-xs font-mono text-50">
				{sortedPosts.length} {i18n(sortedPosts.length === 1 ? I18nKey.postCount : I18nKey.postsCount)} · {allCategories.length} categories · {totalTagsCount} tags
			</div>
		</div>

		<h1 class="text-2xl md:text-3xl font-bold text-90 tracking-tight mb-2">
			Technical Scrolls &amp; Engineering Notes
		</h1>
		<p class="text-sm text-75 leading-relaxed mb-5 max-w-2xl">
			Field notes on cloud infrastructure, security hardening, frontend architecture, developer tooling, and production operations.
		</p>

		<!-- Quick Filter Input -->
		<div class="relative mb-4">
			<Icon
				icon="material-symbols:search-rounded"
				class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-50"
			/>
			<input
				type="search"
				bind:value={query}
				placeholder="Filter scrolls by title, topic, or tag..."
				aria-label="Filter archive posts"
				class="w-full h-11 pl-10 pr-4 rounded-xl text-sm bg-black/[0.04] dark:bg-white/[0.05] text-90 placeholder:text-50 border border-black/[0.06] dark:border-white/[0.08] focus:outline-none focus:border-[var(--primary)] transition"
			/>
		</div>

		<!-- Category Pills -->
		<div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by category">
			<button
				type="button"
				role="tab"
				aria-selected={activeCategory === "all" && !uncategorizedOnly}
				onclick={() => selectCategory("all")}
				class="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs md:text-sm font-medium transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] {activeCategory === 'all' && !uncategorizedOnly
					? 'bg-[var(--primary)] text-white dark:text-slate-950 font-semibold shadow-sm'
					: 'btn-regular'}"
			>
				<span>All</span>
				<span class="font-mono text-[0.7rem] opacity-75">({sortedPosts.length})</span>
			</button>

			{#each allCategories as cat}
				{@const isActive = activeCategory === cat.name}
				<button
					type="button"
					role="tab"
					aria-selected={isActive}
					onclick={() => selectCategory(cat.name)}
					class="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs md:text-sm font-medium transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] {isActive
						? 'bg-[var(--primary)] text-white dark:text-slate-950 font-semibold shadow-sm'
						: 'btn-regular'}"
				>
					<span>{cat.name}</span>
					<span class="font-mono text-[0.7rem] opacity-75">({cat.count})</span>
				</button>
			{/each}
		</div>

		<!-- Active Tag / Filter Chips -->
		{#if activeTags.length > 0 || uncategorizedOnly || hasActiveFilters}
			<div class="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3.5 border-t border-black/[0.06] dark:border-white/[0.08]">
				<div class="flex flex-wrap items-center gap-1.5 text-xs">
					<span class="font-mono text-50">Showing {filteredPosts.length} of {sortedPosts.length}</span>
					{#each activeTags as tag}
						<button
							type="button"
							onclick={() => removeTag(tag)}
							class="cursor-pointer inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono bg-[var(--btn-regular-bg)] text-[var(--btn-content)] hover:opacity-80 transition"
						>
							<span>#{tag}</span>
							<Icon icon="material-symbols:close-rounded" class="text-xs" />
						</button>
					{/each}
					{#if uncategorizedOnly}
						<span class="px-2.5 py-0.5 rounded-full font-mono bg-[var(--btn-regular-bg)] text-[var(--btn-content)]">
							Uncategorized
						</span>
					{/if}
				</div>

				{#if hasActiveFilters}
					<button
						type="button"
						onclick={clearAllFilters}
						class="cursor-pointer inline-flex items-center gap-1 text-xs font-mono text-[var(--primary)] hover:underline"
					>
						<Icon icon="material-symbols:filter-alt-off-outline-rounded" class="text-sm" />
						<span>Clear filters</span>
					</button>
				{/if}
			</div>
		{/if}
	</div>

	<!-- Year-Grouped Moonlit Timeline -->
	<div class="card-base px-5 py-6 md:px-8">
		{#if groups.length === 0}
			<div class="py-12 text-center space-y-3">
				<div class="w-12 h-12 mx-auto rounded-2xl bg-[var(--btn-regular-bg)] text-[var(--btn-content)] flex items-center justify-center">
					<Icon icon="material-symbols:search-off-rounded" class="text-2xl" />
				</div>
				<div class="text-base font-bold text-90">No matching scrolls found</div>
				<p class="text-sm text-50">Try a different keyword or reset the active category/tag filters.</p>
				<button
					type="button"
					onclick={clearAllFilters}
					class="btn-regular cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold active:scale-95"
				>
					<span>Reset all filters</span>
				</button>
			</div>
		{:else}
			<div class="space-y-4">
				{#each groups as group (group.year)}
					<div>
						<div class="flex flex-row w-full items-center h-[3.25rem]">
							<div class="w-[18%] sm:w-[14%] md:w-[10%] transition text-xl md:text-2xl font-bold font-mono text-right text-90">
								{group.year}
							</div>
							<div class="w-[12%] sm:w-[10%] md:w-[8%]">
								<div
									class="h-3 w-3 bg-none rounded-full outline outline-[var(--primary)] mx-auto -outline-offset-[2px] z-50 outline-3"
								></div>
							</div>
							<div class="w-[70%] sm:w-[76%] md:w-[82%] transition text-left text-xs font-mono text-50">
								{group.posts.length} {i18n(group.posts.length === 1 ? I18nKey.postCount : I18nKey.postsCount)}
							</div>
						</div>

						{#each group.posts as post (post.slug)}
							<a
								href={getPostUrlBySlug(post.slug)}
								aria-label={post.data.title}
								class="group btn-plain !block min-h-[2.75rem] py-1.5 w-full rounded-xl hover:text-[initial] cursor-pointer"
							>
								<div class="flex flex-row justify-start items-center h-full">
									<!-- date -->
									<div class="w-[18%] sm:w-[14%] md:w-[10%] transition text-xs font-mono text-right text-50 shrink-0">
										{formatDate(post.data.published)}
									</div>

									<!-- dot and line -->
									<div class="w-[12%] sm:w-[10%] md:w-[8%] relative dash-line self-stretch flex items-center shrink-0">
										<div
											class="transition-all mx-auto w-1.5 h-1.5 rounded-full group-hover:h-5
											bg-[oklch(0.5_0.05_var(--hue))] group-hover:bg-[var(--primary)]
											outline outline-4 z-50
											outline-[var(--card-bg)]
											group-hover:outline-[var(--btn-plain-bg-hover)]"
										></div>
									</div>

									<!-- title & meta -->
									<div class="w-[70%] sm:w-[76%] md:w-[82%] flex flex-col md:flex-row md:items-center justify-between gap-1 md:gap-4 pr-2 min-w-0">
										<div class="font-semibold text-sm md:text-[0.95rem] text-90 group-hover:translate-x-1 transition-all group-hover:text-[var(--primary)] truncate">
											{post.data.title}
										</div>

										<div class="flex items-center gap-2 shrink-0">
											{#if post.data.category}
												<span class="px-2 py-0.5 rounded-md text-[0.68rem] font-mono bg-black/[0.04] dark:bg-white/[0.06] text-75">
													{post.data.category}
												</span>
											{/if}
											<span class="hidden lg:inline text-xs font-mono text-30 max-w-[11rem] truncate">
												{(post.data.tags || []).slice(0, 3).map((t) => `#${t}`).join(" ")}
											</span>
										</div>
									</div>
								</div>
							</a>
						{/each}
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>
