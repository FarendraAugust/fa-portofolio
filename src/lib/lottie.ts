import spark from '../assets/lottie/spark.json';
import type { AnimationItem } from 'lottie-web';

const animations = new Map<HTMLElement, AnimationItem>();

export async function initLottie(target: HTMLElement) {
	if (animations.has(target)) return;

	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	try {
		const { default: lottie } = await import('lottie-web/build/player/lottie_light');
		const animation = lottie.loadAnimation({
			container: target,
			renderer: 'svg',
			loop: !reduce,
			autoplay: !reduce,
			animationData: structuredClone(spark),
		});

		const speed = Number(target.dataset.lottieSpeed ?? '1');
		if (Number.isFinite(speed) && speed !== 1) animation.setSpeed(speed);
		if (target.dataset.lottieDirection === '-1') animation.setDirection(-1);

		animations.set(target, animation);
		target.dataset.loaded = 'true';
		if (reduce) animation.goToAndStop(30, true);
	} catch (error) {
		console.warn('[lottie] failed to load', error);
	}
}

export function destroyLottie() {
	animations.forEach((animation) => animation.destroy());
	animations.clear();
}
