<script lang="ts">
import Icon from "@iconify/svelte";
import {
	CAREER_TIMELINE,
	CREDENTIALS,
	CULTIVATOR_IDENTITY,
	SKILL_PILLARS,
} from "../../data/cultivation-cv";

const _props: Record<string, unknown> = $props();

let activePillar: string = $state("all");
let emailCopied: boolean = $state(false);

const ENGINEERING_PRINCIPLES = [
	{
		kanji: "穩",
		title: "Resilience & GitOps First",
		subtitle: "Hộ Sơn Trận Pháp",
		description:
			"Declarative Kubernetes + ArgoCD deployments, observable telemetry (Grafana / CloudWatch), and graceful failure modes before chasing novelty.",
	},
	{
		kanji: "精",
		title: "Japanese Enterprise QA Rigor",
		subtitle: "Tinh Luyện Đạo Tâm",
		description:
			"Zero-guesswork specs, clean domain boundaries, strict auditability, and calm execution for mission-critical systems serving 1,500+ stores.",
	},
	{
		kanji: "通",
		title: "Pragmatic Full-Stack Ownership",
		subtitle: "Vạn Pháp Quy Tông",
		description:
			"From mobile biometrics & Web3 contracts to CQRS queues and bare-metal K8s—choosing the simplest architecture that scales cleanly with the business.",
	},
];

async function copyEmail() {
	try {
		await navigator.clipboard.writeText(CULTIVATOR_IDENTITY.email);
		emailCopied = true;
		setTimeout(() => {
			emailCopied = false;
		}, 2000);
	} catch {
		window.location.href = `mailto:${CULTIVATOR_IDENTITY.email}`;
	}
}

function printProfile() {
	window.print();
}

const visiblePillars = $derived(
	activePillar === "all"
		? SKILL_PILLARS
		: SKILL_PILLARS.filter((p) => p.id === activePillar),
);
</script>

<div class="space-y-6">
	<!-- Executive Identity Banner -->
	<section class="card-base xianxia-glass p-6 md:p-8 relative overflow-hidden">
		<div class="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[var(--primary)]/10 blur-3xl"></div>
		<div class="relative z-10">
			<div class="flex flex-wrap items-center gap-2.5 mb-3">
				<span class="xianxia-seal-stamp" aria-hidden="true">{CULTIVATOR_IDENTITY.realmKanji}</span>
				<span class="xianxia-realm-badge">
					<span class="xianxia-seal-dot" aria-hidden="true"></span>
					<span>{CULTIVATOR_IDENTITY.realm}</span>
				</span>
			</div>

			<h1 class="text-2xl md:text-3xl font-bold text-90 tracking-tight mb-1.5">
				Đạo Lộ Tu Vi · {CULTIVATOR_IDENTITY.fullName}
			</h1>
			<p class="text-sm font-mono text-[var(--primary)] mb-3">
				「 {CULTIVATOR_IDENTITY.mottoVi} — {CULTIVATOR_IDENTITY.mottoEn} 」
			</p>
			<p class="text-sm md:text-[0.95rem] text-75 leading-relaxed mb-5">
				{CULTIVATOR_IDENTITY.summary}
			</p>

			<div class="flex flex-wrap gap-2.5">
				<a
					href={CULTIVATOR_IDENTITY.linkedin}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--primary)] text-white dark:text-slate-950 hover:opacity-90 active:scale-95 transition cursor-pointer"
				>
					<Icon icon="fa6-brands:linkedin-in" class="text-base" />
					<span>LinkedIn</span>
				</a>
				<a
					href={CULTIVATOR_IDENTITY.github}
					target="_blank"
					rel="noopener noreferrer"
					class="btn-regular inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold active:scale-95 cursor-pointer"
				>
					<Icon icon="fa6-brands:github" class="text-base" />
					<span>GitHub</span>
				</a>
				<a
					href={CULTIVATOR_IDENTITY.resume}
					target="_blank"
					rel="noopener noreferrer"
					class="btn-regular inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold active:scale-95 cursor-pointer"
				>
					<Icon icon="fa6-solid:scroll" class="text-sm" />
					<span>JSON Resume</span>
				</a>
				<button
					type="button"
					onclick={copyEmail}
					class="btn-regular cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold active:scale-95"
				>
					<Icon icon={emailCopied ? "material-symbols:check-rounded" : "fa6-solid:envelope"} class="text-sm" />
					<span>{emailCopied ? "Email Copied!" : CULTIVATOR_IDENTITY.email}</span>
				</button>
				<button
					type="button"
					onclick={printProfile}
					class="btn-regular cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold active:scale-95"
				>
					<Icon icon="material-symbols:print-outline-rounded" class="text-base" />
					<span>Print / PDF</span>
				</button>
			</div>
		</div>
	</section>

	<!-- Engineering Principles ("Đạo Pháp Kiến Trúc") -->
	<section class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
		{#each ENGINEERING_PRINCIPLES as principle}
			<div class="card-base xianxia-card p-5">
				<div class="flex items-center gap-2.5 mb-2.5">
					<span class="xianxia-seal-stamp" aria-hidden="true">{principle.kanji}</span>
					<div>
						<h2 class="text-sm font-bold text-90">{principle.title}</h2>
						<div class="text-[0.7rem] font-mono text-[var(--primary)]">{principle.subtitle}</div>
					</div>
				</div>
				<p class="text-xs md:text-[0.82rem] text-75 leading-relaxed">
					{principle.description}
				</p>
			</div>
		{/each}
	</section>

	<!-- 5-Stage Cultivation Career Timeline -->
	<section class="card-base p-6 md:p-8">
		<div class="flex items-center gap-2.5 mb-6">
			<span class="w-1 h-5 rounded-full bg-[var(--primary)]"></span>
			<div>
				<h2 class="text-lg md:text-xl font-bold text-90">
					Cảnh Giới Tu Luyện · Career Timeline (2020 – Present)
				</h2>
				<p class="text-xs font-mono text-50">Luyện Khí → Trúc Cơ → Kim Đan → Nguyên Anh → Hóa Thần</p>
			</div>
		</div>

		<div class="relative space-y-6 before:absolute before:left-[1.15rem] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[var(--primary)] before:via-[var(--line-color)] before:to-transparent">
			{#each CAREER_TIMELINE as stage (stage.id)}
				<div class="relative pl-12">
					<!-- Realm Node Stamp -->
					<div
						class="absolute left-0 top-0.5 w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold border transition {stage.current
							? 'bg-[var(--primary)] text-white dark:text-slate-950 border-[var(--primary)] shadow-md'
							: 'bg-[var(--card-bg)] text-[var(--primary)] border-[var(--card-border-hover)]'}"
					>
						{stage.realmKanji}
					</div>

					<div class="rounded-2xl p-4 md:p-5 bg-black/[0.025] dark:bg-white/[0.025] border border-black/[0.06] dark:border-white/[0.08] hover:border-[var(--primary)]/40 transition">
						<div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
							<div class="flex flex-wrap items-center gap-2">
								<span class="xianxia-realm-badge">
									{#if stage.current}
										<span class="xianxia-seal-dot" aria-hidden="true"></span>
									{/if}
									<span>{stage.realm}</span>
								</span>
								<span class="text-xs font-mono text-50">{stage.period}</span>
							</div>
							<span class="text-xs text-50">{stage.location}</span>
						</div>

						<h3 class="text-base md:text-lg font-bold text-90">
							{stage.role}
						</h3>
						<div class="text-xs md:text-sm font-medium text-[var(--primary)] mb-2">
							{stage.company} <span class="text-50 font-normal">· {stage.companySubtitle}</span>
						</div>
						<p class="text-sm text-75 leading-relaxed mb-3">
							{stage.summary}
						</p>

						<ul class="space-y-1.5 text-xs md:text-sm text-75 mb-3.5">
							{#each stage.achievements as item}
								<li class="flex items-start gap-2">
									<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--primary)] shrink-0"></span>
									<span class="leading-relaxed">{item}</span>
								</li>
							{/each}
						</ul>

						<div class="flex flex-wrap gap-1.5">
							{#each stage.stack as tech}
								<span class="px-2 py-0.5 rounded-md text-[0.7rem] font-mono bg-black/[0.04] dark:bg-white/[0.06] text-75">
									{tech}
								</span>
							{/each}
						</div>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- Interactive 5-Pillar Tech Arsenal -->
	<section class="card-base p-6 md:p-8">
		<div class="flex flex-wrap items-center justify-between gap-3 mb-5">
			<div class="flex items-center gap-2.5">
				<span class="w-1 h-5 rounded-full bg-[var(--primary)]"></span>
				<div>
					<h2 class="text-lg md:text-xl font-bold text-90">
						Ngũ Hành Công Pháp · Technical Arsenal
					</h2>
					<p class="text-xs font-mono text-50">Full-Stack · Go / Rust · Multi-Cloud K8s · Web3 · AI</p>
				</div>
			</div>

			<div class="flex flex-wrap gap-1.5">
				<button
					type="button"
					onclick={() => (activePillar = "all")}
					class="cursor-pointer px-2.5 py-1 rounded-lg text-xs font-mono transition {activePillar === 'all'
						? 'bg-[var(--primary)] text-white dark:text-slate-950 font-semibold'
						: 'btn-regular'}"
				>
					All (5)
				</button>
				{#each SKILL_PILLARS as pillar}
					<button
						type="button"
						onclick={() => (activePillar = pillar.id)}
						class="cursor-pointer px-2.5 py-1 rounded-lg text-xs font-mono transition {activePillar === pillar.id
							? 'bg-[var(--primary)] text-white dark:text-slate-950 font-semibold'
							: 'btn-regular'}"
					>
						{pillar.title.split(" ")[0].replace(/,$/, "")}
					</button>
				{/each}
			</div>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
			{#each visiblePillars as pillar (pillar.id)}
				<div class="rounded-xl p-4 bg-black/[0.025] dark:bg-white/[0.025] border border-black/[0.06] dark:border-white/[0.08] hover:border-[var(--primary)]/40 transition {visiblePillars.length === 1 ? 'md:col-span-2' : ''}">
					<div class="flex items-center gap-2.5 mb-2.5">
						<div class="w-8 h-8 rounded-lg bg-[var(--btn-regular-bg)] text-[var(--btn-content)] flex items-center justify-center shrink-0">
							<Icon icon={pillar.icon} class="text-lg" />
						</div>
						<div>
							<div class="text-sm font-bold text-90">{pillar.title}</div>
							<div class="text-[0.7rem] font-mono text-[var(--primary)]">{pillar.xianxiaName}</div>
						</div>
					</div>
					<div class="flex flex-wrap gap-1.5">
						{#each pillar.skills as skill}
							<span class="px-2.5 py-1 rounded-lg text-xs font-mono bg-black/[0.04] dark:bg-white/[0.05] text-75 border border-black/[0.05] dark:border-white/[0.06]">
								{skill}
							</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- Credentials & Education -->
	<section class="card-base p-6 md:p-8">
		<div class="flex items-center gap-2.5 mb-5">
			<span class="w-1 h-5 rounded-full bg-[var(--primary)]"></span>
			<div>
				<h2 class="text-lg md:text-xl font-bold text-90">
					Linh Ấn Chứng Chỉ · Certifications &amp; Education
				</h2>
				<p class="text-xs font-mono text-50">National IT Credentials &amp; Open-Source Recognition</p>
			</div>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
			{#each CREDENTIALS as cred (cred.id)}
				<div class="rounded-xl p-4 bg-black/[0.025] dark:bg-white/[0.025] border border-black/[0.06] dark:border-white/[0.08] hover:border-[var(--primary)]/45 transition flex flex-col justify-between">
					<div>
						<div class="flex items-center justify-between gap-2 mb-3">
							<div class="w-9 h-9 rounded-lg bg-[var(--btn-regular-bg)] text-[var(--btn-content)] flex items-center justify-center">
								<Icon icon={cred.icon} class="text-xl" />
							</div>
							<span class="xianxia-realm-badge">{cred.badge}</span>
						</div>
						<h3 class="text-sm font-bold text-90 mb-1">{cred.title}</h3>
						<div class="text-xs font-mono text-[var(--primary)] mb-2">{cred.subtitle}</div>
						<p class="text-xs text-75 leading-relaxed">{cred.details}</p>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- Contact & Technical Advisory CTA -->
	<section class="card-base xianxia-glass p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
		<div>
			<div class="flex items-center gap-2 mb-1">
				<span class="xianxia-seal-dot" aria-hidden="true"></span>
				<span class="text-xs font-mono uppercase tracking-wider text-[var(--primary)]">Truyền Âm · Let's Connect</span>
			</div>
			<h2 class="text-lg font-bold text-90">
				Open for Technical Architecture, Advisory &amp; Leadership Conversations
			</h2>
			<p class="text-sm text-75 mt-0.5">
				Building distributed platforms, multi-cloud Kubernetes ops, Web3 ecosystems, or scaling Japan/Global teams? Let's talk.
			</p>
		</div>
		<div class="flex flex-wrap items-center gap-2 shrink-0">
			<button
				type="button"
				onclick={copyEmail}
				class="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[var(--primary)] text-white dark:text-slate-950 hover:opacity-90 active:scale-95 transition"
			>
				<Icon icon={emailCopied ? "material-symbols:check-rounded" : "material-symbols:content-copy-outline-rounded"} class="text-base" />
				<span>{emailCopied ? "Copied Email ✓" : "Copy Email"}</span>
			</button>
			<a
				href={CULTIVATOR_IDENTITY.linkedin}
				target="_blank"
				rel="noopener noreferrer"
				class="btn-regular inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold active:scale-95 cursor-pointer"
			>
				<Icon icon="fa6-brands:linkedin-in" class="text-sm" />
				<span>Message on LinkedIn</span>
			</a>
		</div>
	</section>
</div>
