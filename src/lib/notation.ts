import { annotate } from 'rough-notation';

type RoughAnnotation = ReturnType<typeof annotate>;

type NotationKey =
	| 'hero'
	| 'about'
	| 'work'
	| 'journey'
	| 'services'
	| 'skills'
	| 'stats'
	| 'testimonials'
	| 'contact';

type NotationConfig = {
	type: 'circle' | 'underline' | 'box' | 'bracket' | 'highlight';
	color: string;
	strokeWidth: number;
	padding: number;
	brackets?: ('left' | 'right')[];
	multiline?: boolean;
	iterations?: number;
};

const configs: Record<NotationKey, NotationConfig> = {
	hero: { type: 'circle', color: '#3a332d', strokeWidth: 2.5, padding: 2 },
	about: { type: 'underline', color: '#fe98a3', strokeWidth: 3, padding: 4, multiline: true },
	work: { type: 'box', color: '#a683dd', strokeWidth: 2.5, padding: 8, multiline: true },
	journey: {
		type: 'bracket',
		color: '#8bd3dd',
		strokeWidth: 2.5,
		padding: 6,
		brackets: ['left', 'right'],
		multiline: true,
	},
	stats: { type: 'box', color: '#a683dd', strokeWidth: 2.5, padding: 10, iterations: 3 },
	services: { type: 'underline', color: '#faae2b', strokeWidth: 3, padding: 5, multiline: true },
	skills: { type: 'highlight', color: '#fe98a3', strokeWidth: 2, padding: 6, multiline: true },
	testimonials: {
		type: 'highlight',
		color: '#98e8c1',
		strokeWidth: 2,
		padding: 6,
		multiline: true,
	},
	contact: { type: 'underline', color: '#faae2b', strokeWidth: 3, padding: 4 },
};

const annotations = new Map<HTMLElement, RoughAnnotation>();
let observer: IntersectionObserver | null = null;
let timers: number[] = [];
let generation = 0;
let resizeTimer: number | undefined;

export function destroyNotations() {
	observer?.disconnect();
	observer = null;
	timers.forEach((timer) => window.clearTimeout(timer));
	timers = [];
	annotations.forEach((annotation) => annotation.remove());
	annotations.clear();
}

/**
 * Rebuild after fonts are ready, otherwise Comfortaa swaps in after the SVG
 * annotation is measured and every stroke lands in the wrong place.
 */
export function initNotations() {
	destroyNotations();
	const current = ++generation;

	document.fonts.ready.then(() => {
		if (current === generation) buildNotations();
	});
}

function buildNotations() {
	const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-notation]'));
	if (!elements.length) return;

	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				const el = entry.target as HTMLElement;
				observer?.unobserve(el);
				const annotation = annotations.get(el);
				if (!annotation) return;
				if (reduce) {
					annotation.show();
					return;
				}
				const animatedParent = el.closest('[data-reveal], [data-reveal-group]');
				const delay = el.dataset.notation === 'hero' ? 1700 : animatedParent ? 1300 : 120;
				timers.push(window.setTimeout(() => annotation.show(), delay));
			});
		},
		{ rootMargin: '0px 0px -10% 0px' }
	);

	elements.forEach((el) => {
		const config = configs[el.dataset.notation as NotationKey];
		if (!config) return;
		const annotation = annotate(el, {
			...config,
			animationDuration: reduce ? 0 : 700,
			multiline: config.multiline ?? false,
		});
		annotations.set(el, annotation);
		observer?.observe(el);
	});
}

window.addEventListener('resize', () => {
	if (!annotations.size) return;
	window.clearTimeout(resizeTimer);
	resizeTimer = window.setTimeout(() => initNotations(), 160);
});
