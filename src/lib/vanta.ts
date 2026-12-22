import type { VantaEffect } from 'vanta/src/vanta.dots';

type EffectName = 'dots' | 'net';

const effects = new Map<HTMLElement, VantaEffect>();
const started = new Set<HTMLElement>();

function hexToNumber(hex: string | undefined, fallback: number) {
	if (!hex) return fallback;
	const parsed = Number.parseInt(hex.replace('#', '').trim(), 16);
	return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * Lazy Vanta background. Three is set on window before the effect module is
 * imported, because every effect captures THREE at module scope.
 */
export async function initVanta(target: HTMLElement) {
	if (started.has(target)) return;
	started.add(target);

	const effect = (target.dataset.vantaEffect as EffectName | undefined) ?? 'dots';

	try {
		const THREE = await import('three');
		(window as Window & { THREE?: typeof THREE }).THREE = THREE;

		if (effect === 'net') {
			const { default: NET } = await import('vanta/src/vanta.net');
			effects.set(
				target,
				NET({
					el: target,
					THREE,
					mouseControls: true,
					touchControls: false,
					gyroControls: false,
					minHeight: 200,
					minWidth: 200,
					scale: 1,
					scaleMobile: 1,
					color: hexToNumber(target.dataset.vantaColor, 0x3a332d),
					backgroundColor: hexToNumber(target.dataset.vantaBg, 0xffd8bc),
					points: 8,
					maxDistance: 22,
					spacing: 18,
					showDots: false,
				})
			);
			return;
		}

		const { default: DOTS } = await import('vanta/src/vanta.dots');
		effects.set(
			target,
			DOTS({
				el: target,
				THREE,
				mouseControls: true,
				touchControls: false,
				gyroControls: false,
				minHeight: 200,
				minWidth: 200,
				scale: 1,
				scaleMobile: 1,
				color: 0xfaae2b,
				color2: 0xfe98a3,
				backgroundColor: 0xa683dd,
				size: 2.5,
				spacing: 38,
				showLines: true,
			})
		);
	} catch (error) {
		console.warn('[vanta] failed to start', error);
	}
}

export function destroyVanta() {
	effects.forEach((effect) => effect.destroy());
	effects.clear();
	started.clear();
}
