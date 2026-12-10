<script lang="ts">
import Icon from "@iconify/svelte";
import { onMount } from "svelte";
import {
	CULTIVATION_PROJECTS,
	type CultivationProject,
	DOMAIN_FILTERS,
	IMPACT_METRICS,
	type ProjectDomain,
} from "../../data/cultivation-cv";

const _props: Record<string, unknown> = $props();

let activeDomain: ProjectDomain = $state("all");
let selectedProject: CultivationProject | null = $state(null);

const filteredProjects = $derived(
	activeDomain === "all"
		? CULTIVATION_PROJECTS
		: CULTIVATION_PROJECTS.filter((p) => p.domains.includes(activeDomain)),
);

function countForDomain(domain: ProjectDomain): number {
	if (domain === "all") return CULTIVATION_PROJECTS.length;
	return CULTIVATION_PROJECTS.filter((p) => p.domains.includes(domain)).length;
}

function portal(node: HTMLElement) {
	document.body.appendChild(node);
	return {
		destroy() {
			if (node.parentNode) {
				node.parentNode.removeChild(node);
			}
		},
	};
}

function openArchitecture(project: CultivationProject) {
	selectedProject = project;
	document.body.style.overflow = "hidden";
}

function closeArchitecture() {
	selectedProject = null;
	document.body.style.overflow = "";
}

onMount(() => {
	const hash = window.location.hash.replace("#", "").trim();
	if (hash) {
		const matched = CULTIVATION_PROJECTS.find((p) => p.id === hash);
		if (matched) {
			selectedProject = matched;
			document.body.style.overflow = "hidden";
		}
	}

	const onKeyDown = (e: KeyboardEvent) => {
		if (e.key === "Escape" && selectedProject) {
			closeArchitecture();
		}
	};
	window.addEventListener("keydown", onKeyDown);

	return () => {
		window.removeEventListener("keydown", onKeyDown);
		document.body.style.overflow = "";
	};
});
</script>

<div class="space-y-5">
	<!-- Portfolio Header Card -->
	<div class="card-base xianxia-glass px-6 py-6 md:px-8 md:py-7">
		<div class="flex flex-wrap items-center gap-2.5 mb-2.5">
			<span class="xianxia-seal-stamp" aria-hidden="true">陣圖</span>
			<span class="xianxia-realm-badge">
				<span class="xianxia-seal-dot" aria-hidden="true"></span>
				<span>Production Systems · 2020 – 2026</span>
			</span>
		</div>

		<h1 class="text-2xl md:text-3xl font-bold text-90 tracking-tight mb-2">
			Chiến Tích &amp; Trận Đồ Kiến Trúc
			<span class="block md:inline text-base md:text-xl font-normal text-50 md:ml-2">
				· Systems Portfolio
			</span>
		</h1>
		<p class="text-sm md:text-[0.95rem] text-75 leading-relaxed max-w-3xl mb-5">
			Production architectures designed, built, and led across Japanese &amp; global enterprise software,
			Multi-Chain Web3, O2O IoT/FinTech, 3D HealthTech, and my Co-Founder/CTO AgriTech venture.
			Click any system to inspect its <strong>4-layer Architecture Blueprint (Trận Đồ Kiến Trúc)</strong>.
		</p>

		<!-- Quick Metrics -->
		<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
			{#each IMPACT_METRICS as metric}
				<div class="rounded-xl px-3 py-2.5 bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.08]">
					<div class="font-mono font-bold text-base md:text-lg text-90">{metric.value}</div>
					<div class="text-xs text-50">{metric.label}</div>
				</div>
			{/each}
		</div>

		<!-- Domain Filter Tabs -->
		<div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by domain">
			{#each DOMAIN_FILTERS as filter}
				{@const isActive = activeDomain === filter.id}
				<button
					type="button"
					role="tab"
					aria-selected={isActive}
					onclick={() => (activeDomain = filter.id)}
					class="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs md:text-sm font-medium transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] {isActive
						? 'bg-[var(--primary)] text-white dark:text-slate-950 font-semibold shadow-sm'
						: 'btn-regular'}"
				>
					<span>{filter.label}</span>
					<span class="font-mono text-[0.7rem] opacity-75">({countForDomain(filter.id)})</span>
				</button>
			{/each}
		</div>
	</div>

	<!-- Bento Grid of Projects -->
	<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
		{#each filteredProjects as project (project.id)}
			<article
				id={project.id}
				class="card-base xianxia-card relative flex flex-col justify-between p-5 md:p-6 {project.isFounderVenture
					? 'md:col-span-2 !border-[var(--seal-accent)]/40'
					: project.featured && activeDomain === 'all'
						? ''
						: ''}"
			>
				{#if project.isFounderVenture}
					<div class="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#c2414b]/10 blur-3xl"></div>
				{/if}

				<div class="relative z-10">
					<!-- Top Meta Row -->
					<div class="flex flex-wrap items-center justify-between gap-2 mb-3">
						<div class="flex flex-wrap items-center gap-2">
							<span class="xianxia-realm-badge">
								{#if project.isFounderVenture}
									<span class="xianxia-seal-dot" aria-hidden="true"></span>
								{/if}
								<span>{project.realm}</span>
							</span>
							<span class="text-xs font-mono text-50">{project.period}</span>
						</div>
						<span class="text-xs font-mono px-2.5 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.05] text-75">
							{project.teamSize}
						</span>
					</div>

					<!-- Title & Subtitle -->
					<h2 class="text-lg md:text-xl font-bold text-90 tracking-tight mb-1">
						{project.name}
					</h2>
					<div class="text-xs md:text-sm font-medium text-[var(--primary)] mb-2.5">
						{project.subtitle} · <span class="text-50 font-normal">{project.company}</span>
					</div>

					<!-- Scale Highlight Banner -->
					<div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--btn-regular-bg)] text-[var(--btn-content)] text-xs font-mono font-medium mb-3">
						<Icon icon="material-symbols:bolt-rounded" class="text-sm shrink-0" />
						<span>{project.scaleHighlight}</span>
					</div>

					<p class="text-sm text-75 leading-relaxed mb-4">
						{project.summary}
					</p>

					<!-- Tech Chips -->
					<div class="flex flex-wrap gap-1.5 mb-4">
						{#each project.techStack.slice(0, 8) as tech}
							<span class="px-2 py-0.5 rounded-md text-[0.72rem] font-mono bg-black/[0.04] dark:bg-white/[0.06] text-75 border border-black/[0.05] dark:border-white/[0.06]">
								{tech}
							</span>
						{/each}
						{#if project.techStack.length > 8}
							<span class="px-2 py-0.5 rounded-md text-[0.72rem] font-mono text-50">
								+{project.techStack.length - 8} more
							</span>
						{/if}
					</div>
				</div>

				<!-- Footer Actions -->
				<div class="relative z-10 flex flex-wrap items-center justify-between gap-2.5 pt-3.5 border-t border-black/[0.07] dark:border-white/[0.08]">
					<button
						type="button"
						onclick={() => openArchitecture(project)}
						class="btn-regular cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs md:text-sm font-semibold active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
					>
						<Icon icon="material-symbols:account-tree-outline-rounded" class="text-base" />
						<span>Trận Đồ Kiến Trúc · Architecture</span>
					</button>

					{#if project.liveUrls && project.liveUrls.length > 0}
						<div class="flex flex-wrap items-center gap-1.5">
							{#each project.liveUrls as link}
								<a
									href={link.url}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono text-[var(--primary)] hover:bg-[var(--btn-plain-bg-hover)] transition cursor-pointer"
								>
									<span>{link.label}</span>
									<Icon icon="fa6-solid:arrow-up-right-from-square" class="text-[0.65rem]" />
								</a>
							{/each}
						</div>
					{/if}
				</div>
			</article>
		{/each}
	</div>
</div>

<!-- Architecture Blueprint Modal ("Trận Đồ Kiến Trúc") -->
{#if selectedProject}
	<div
		use:portal
		class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
		role="dialog"
		aria-modal="true"
		aria-labelledby="arch-modal-title"
		tabindex="-1"
		onclick={(e) => {
			if (e.target === e.currentTarget) closeArchitecture();
		}}
		onkeydown={(e) => {
			if (e.key === "Escape") closeArchitecture();
		}}
	>
		<div class="card-base xianxia-glass relative w-full max-w-3xl max-h-[88vh] overflow-y-auto p-6 md:p-8 shadow-2xl">
			<button
				type="button"
				onclick={closeArchitecture}
				aria-label="Close architecture modal"
				class="btn-plain cursor-pointer absolute top-4 right-4 h-10 w-10 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
			>
				<Icon icon="material-symbols:close-rounded" class="text-2xl" />
			</button>

			<!-- Header -->
			<div class="pr-10 mb-5">
				<div class="flex flex-wrap items-center gap-2 mb-2">
					<span class="xianxia-realm-badge">
						<span class="xianxia-seal-dot" aria-hidden="true"></span>
						<span>{selectedProject.realm}</span>
					</span>
					<span class="text-xs font-mono text-50">{selectedProject.period} · {selectedProject.teamSize}</span>
				</div>
				<h2 id="arch-modal-title" class="text-xl md:text-2xl font-bold text-90">
					{selectedProject.name}
				</h2>
				<p class="text-sm text-[var(--primary)] font-medium mt-0.5">
					{selectedProject.subtitle} — {selectedProject.company}
				</p>
			</div>

			<!-- 4-Layer Architecture Blueprint -->
			<div class="mb-6">
				<div class="flex items-center gap-2 mb-3">
					<Icon icon="material-symbols:account-tree-outline-rounded" class="text-lg text-[var(--primary)]" />
					<h3 class="text-sm font-bold uppercase tracking-wider font-mono text-90">
						Trận Đồ Kiến Trúc · System Topology
					</h3>
				</div>

				<div class="space-y-2.5">
					{#each selectedProject.architecture as layer, idx}
						<div class="rounded-xl p-4 bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.09]">
							<div class="flex flex-wrap items-center justify-between gap-2 mb-2">
								<div class="flex items-center gap-2">
									<span class="w-6 h-6 rounded-md bg-[var(--btn-regular-bg)] text-[var(--btn-content)] font-mono text-xs font-bold flex items-center justify-center">
										0{idx + 1}
									</span>
									<span class="font-bold text-sm text-90">{layer.layer}</span>
								</div>
								<span class="text-xs font-mono text-[var(--primary)]">{layer.xianxiaTitle}</span>
							</div>
							<div class="flex flex-wrap gap-1.5 pl-8">
								{#each layer.items as item}
									<span class="px-2.5 py-1 rounded-lg text-xs bg-black/[0.04] dark:bg-white/[0.05] text-75 border border-black/[0.05] dark:border-white/[0.07]">
										{item}
									</span>
								{/each}
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Key Delivery Highlights -->
			<div class="mb-6">
				<h3 class="text-sm font-bold uppercase tracking-wider font-mono text-90 mb-2.5">
					Key Engineering Highlights
				</h3>
				<ul class="space-y-2 text-sm text-75">
					{#each selectedProject.highlights as point}
						<li class="flex items-start gap-2.5">
							<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--primary)] shrink-0"></span>
							<span class="leading-relaxed">{point}</span>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Full Tech Stack & Links -->
			<div class="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
				<div class="flex flex-wrap gap-1.5">
					{#each selectedProject.techStack as tech}
						<span class="px-2 py-0.5 rounded-md text-xs font-mono bg-[var(--btn-regular-bg)] text-[var(--btn-content)]">
							{tech}
						</span>
					{/each}
				</div>

				{#if selectedProject.liveUrls && selectedProject.liveUrls.length > 0}
					<div class="flex flex-wrap gap-2">
						{#each selectedProject.liveUrls as link}
							<a
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[var(--primary)] text-white dark:text-slate-950 hover:opacity-90 transition cursor-pointer"
							>
								<span>Visit {link.label}</span>
								<Icon icon="fa6-solid:arrow-up-right-from-square" class="text-[0.65rem]" />
							</a>
						{/each}
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}
