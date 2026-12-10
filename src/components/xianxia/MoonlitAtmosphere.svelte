<script lang="ts">
import { onMount } from "svelte";

const _props: Record<string, unknown> = $props();
let canvasEl: HTMLCanvasElement | undefined = $state();

onMount(() => {
	const canvas = canvasEl;
	if (!canvas) return;
	const ctx = canvas.getContext("2d");
	if (!ctx) return;

	const reducedMotion = window.matchMedia(
		"(prefers-reduced-motion: reduce)",
	).matches;
	if (reducedMotion) return;

	let width = 0;
	let height = 0;
	let rafId = 0;
	const mouse = { x: -9999, y: -9999 };

	interface StarNode {
		x: number;
		y: number;
		vx: number;
		vy: number;
		r: number;
		alpha: number;
	}

	interface Petal {
		x: number;
		y: number;
		vx: number;
		vy: number;
		size: number;
		angle: number;
		spin: number;
		phase: number;
		alpha: number;
	}

	let nodes: StarNode[] = [];
	let petals: Petal[] = [];

	function resize() {
		if (!canvas || !ctx) return;
		const rect = canvas.getBoundingClientRect();
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		width = rect.width;
		height = rect.height;
		canvas.width = Math.max(1, Math.floor(width * dpr));
		canvas.height = Math.max(1, Math.floor(height * dpr));
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

		const nodeCount = width < 768 ? 16 : 32;
		const petalCount = width < 768 ? 10 : 18;

		nodes = Array.from({ length: nodeCount }, () => ({
			x: Math.random() * width,
			y: Math.random() * height * 0.78,
			vx: (Math.random() - 0.5) * 0.22,
			vy: (Math.random() - 0.5) * 0.16,
			r: Math.random() * 1.6 + 0.8,
			alpha: Math.random() * 0.45 + 0.25,
		}));

		petals = Array.from({ length: petalCount }, () => ({
			x: Math.random() * width,
			y: Math.random() * height,
			vx: -(Math.random() * 0.35 + 0.15),
			vy: Math.random() * 0.45 + 0.2,
			size: Math.random() * 3.5 + 2.2,
			angle: Math.random() * Math.PI * 2,
			spin: (Math.random() - 0.5) * 0.015,
			phase: Math.random() * Math.PI * 2,
			alpha: Math.random() * 0.38 + 0.22,
		}));
	}

	function onPointerMove(e: PointerEvent) {
		if (!canvas) return;
		const rect = canvas.getBoundingClientRect();
		mouse.x = e.clientX - rect.left;
		mouse.y = e.clientY - rect.top;
	}

	function onPointerLeave() {
		mouse.x = -9999;
		mouse.y = -9999;
	}

	let tick = 0;

	function render() {
		if (!ctx) return;
		ctx.clearRect(0, 0, width, height);
		tick += 0.016;

		// Constellation nodes (distributed network spirit threads)
		for (let i = 0; i < nodes.length; i++) {
			const n = nodes[i];
			n.x += n.vx;
			n.y += n.vy;
			if (n.x < 0 || n.x > width) n.vx *= -1;
			if (n.y < 0 || n.y > height * 0.82) n.vy *= -1;

			// Connect nearby nodes
			for (let j = i + 1; j < nodes.length; j++) {
				const m = nodes[j];
				const dx = n.x - m.x;
				const dy = n.y - m.y;
				const dist = Math.hypot(dx, dy);
				if (dist < 130) {
					const opacity = (1 - dist / 130) * 0.16;
					ctx.strokeStyle = `rgba(186, 214, 240, ${opacity})`;
					ctx.lineWidth = 0.75;
					ctx.beginPath();
					ctx.moveTo(n.x, n.y);
					ctx.lineTo(m.x, m.y);
					ctx.stroke();
				}
			}

			// Subtle cursor resonance
			const mdx = n.x - mouse.x;
			const mdy = n.y - mouse.y;
			const mdist = Math.hypot(mdx, mdy);
			if (mdist < 150) {
				const opacity = (1 - mdist / 150) * 0.28;
				ctx.strokeStyle = `rgba(147, 197, 253, ${opacity})`;
				ctx.lineWidth = 0.9;
				ctx.beginPath();
				ctx.moveTo(n.x, n.y);
				ctx.lineTo(mouse.x, mouse.y);
				ctx.stroke();
			}

			ctx.fillStyle = `rgba(230, 238, 246, ${n.alpha})`;
			ctx.beginPath();
			ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
			ctx.fill();
		}

		// Drifting moon-blossom petals
		for (const p of petals) {
			p.x += p.vx + Math.sin(tick + p.phase) * 0.22;
			p.y += p.vy;
			p.angle += p.spin;

			if (p.y > height + 12 || p.x < -12) {
				p.x = Math.random() * width * 1.15;
				p.y = -10;
			}

			ctx.save();
			ctx.translate(p.x, p.y);
			ctx.rotate(p.angle);
			ctx.fillStyle = `rgba(241, 245, 249, ${p.alpha})`;
			ctx.beginPath();
			ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		}

		rafId = window.requestAnimationFrame(render);
	}

	resize();
	window.addEventListener("resize", resize);
	window.addEventListener("pointermove", onPointerMove, { passive: true });
	window.addEventListener("pointerleave", onPointerLeave);
	rafId = window.requestAnimationFrame(render);

	return () => {
		window.cancelAnimationFrame(rafId);
		window.removeEventListener("resize", resize);
		window.removeEventListener("pointermove", onPointerMove);
		window.removeEventListener("pointerleave", onPointerLeave);
	};
});
</script>

<canvas
	bind:this={canvasEl}
	aria-hidden="true"
	class="pointer-events-none absolute inset-0 h-full w-full z-10 opacity-85"
></canvas>
