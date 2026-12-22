import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initNotations } from './notation';
import { destroyVanta, initVanta } from './vanta';
import { destroyLottie, initLottie } from './lottie';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- theme toggle (always active) ---------- */
const themeBtn = document.querySelector<HTMLElement>('[data-theme-btn]');

function setTheme(theme: 'light' | 'dark', save: boolean) {
	root.dataset.theme = theme;
	themeBtn?.setAttribute('aria-pressed', String(theme === 'dark'));
	const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
	if (meta) meta.content = theme === 'dark' ? '#333333' : '#f2f7f5';
	if (save) {
		try {
			localStorage.setItem('theme', theme);
		} catch {
			/* storage can be blocked */
		}
	}
}

setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);
themeBtn?.addEventListener('click', () => {
	const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
	const doc = document as Document & {
		startViewTransition?: (callback: () => void) => { ready: Promise<void> };
	};

	if (!doc.startViewTransition || reduceMotion) {
		setTheme(next, true);
		return;
	}

	const transition = doc.startViewTransition(() => setTheme(next, true));
	root.classList.add('theme-transition');
	transition.ready
		.then(() => {
			if (!themeBtn) return;
			const rect = themeBtn.getBoundingClientRect();
			const x = rect.left + rect.width / 2;
			const y = rect.top + rect.height / 2;
			const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
			document.documentElement.animate(
				{ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
				{ duration: 600, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
			);
		})
		.catch(() => {
			root.classList.remove('theme-transition');
		});
	window.setTimeout(() => root.classList.remove('theme-transition'), 900);
});

/* ---------- mobile menu (always active) ---------- */
const nav = document.querySelector<HTMLElement>('[data-nav]');
const menuBtn = document.querySelector<HTMLElement>('[data-menu-btn]');

if (nav && menuBtn) {
	const closeMenu = () => {
		nav.dataset.open = 'false';
		menuBtn.setAttribute('aria-expanded', 'false');
	};
	menuBtn.addEventListener('click', () => {
		const open = nav.dataset.open !== 'true';
		nav.dataset.open = String(open);
		menuBtn.setAttribute('aria-expanded', String(open));
	});
	nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape') closeMenu();
	});
}

if (reduceMotion) {
	initReveals(true);
	ScrollTrigger.refresh();
} else {
	init();
}

/**
 * IntersectionObserver based reveals. Independent from ScrollTrigger, so they
 * keep working even if smooth scroll or ScrollTrigger is unavailable.
 */
function revealFrom(variant: string | undefined, lite: boolean) {
	if (lite) return { opacity: 0 };
	switch (variant) {
		case 'left':
			return { x: -48, opacity: 0 };
		case 'right':
			return { x: 48, opacity: 0 };
		case 'zoom':
			return { scale: 0.92, opacity: 0 };
		case 'rotate':
			return { y: 32, rotate: -2, opacity: 0 };
		default:
			return { y: 56, scale: 0.985, opacity: 0 };
	}
}

function initReveals(lite: boolean) {
	if (!('IntersectionObserver' in window)) return;

	const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
	const groups = gsap.utils.toArray<HTMLElement>('[data-reveal-group]');
	if (!items.length && !groups.length) return;

	items.forEach((el) => gsap.set(el, revealFrom(el.dataset.reveal, lite)));
	groups.forEach((group) => {
		Array.from(group.children).forEach((child, i) => {
			gsap.set(child, lite ? { opacity: 0 } : { y: 44, rotate: i % 2 ? 1 : -1, opacity: 0 });
		});
	});

	const io = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				const el = entry.target as HTMLElement;
				io.unobserve(el);

				if (el.hasAttribute('data-reveal-group')) {
					gsap.to(
						el.children,
						lite
							? { opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power1.out' }
							: {
									y: 0,
									rotate: 0,
									opacity: 1,
									duration: 0.9,
									stagger: 0.1,
									ease: 'power3.out',
									clearProps: 'transform',
								}
					);
					return;
				}

				gsap.to(
					el,
					lite
						? { opacity: 1, duration: 0.5, ease: 'power1.out' }
						: {
								x: 0,
								y: 0,
								scale: 1,
								rotate: 0,
								opacity: 1,
								duration: 1,
								ease: 'power3.out',
								clearProps: 'transform',
							}
				);
			});
		},
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
	);

	items.forEach((el) => io.observe(el));
	groups.forEach((el) => io.observe(el));
}

bootExtras();

document.fonts.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());

function bootExtras() {
	initNotations();

	const galleryViewport = document.querySelector<HTMLElement>('[data-gallery-viewport]');
	const galleryProgress = document.querySelector<HTMLElement>('[data-gallery-progress]');
	const galleryCounter = document.querySelector<HTMLElement>('[data-gallery-counter]');
	const galleryTotal = Number(galleryViewport?.dataset.galleryTotal ?? 0);

	if (galleryViewport && galleryProgress) {
		const updateGalleryProgress = () => {
			const max = galleryViewport.scrollWidth - galleryViewport.clientWidth;
			const ratio = max > 0 ? galleryViewport.scrollLeft / max : 0;
			galleryProgress.style.transform = `scaleX(${ratio})`;
			if (galleryCounter && galleryTotal) {
				const index = Math.min(galleryTotal, Math.round(ratio * (galleryTotal - 1)) + 1);
				galleryCounter.textContent = String(index).padStart(2, '0');
			}
		};
		galleryViewport.addEventListener('scroll', updateGalleryProgress, { passive: true });
		updateGalleryProgress();
	}

	const idle = (fn: () => void) => {
		const requestIdle = (
			window as Window & {
				requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
			}
		).requestIdleCallback;
		if (requestIdle) requestIdle(fn, { timeout: 1500 });
		else window.setTimeout(fn, 300);
	};

	document.querySelectorAll<HTMLElement>('[data-lottie]').forEach((el) => {
		idle(() => initLottie(el));
	});

	if (!reduceMotion && window.matchMedia('(min-width: 768px)').matches) {
		const vantaElements = Array.from(document.querySelectorAll<HTMLElement>('[data-vanta]'));
		if (vantaElements.length) {
			const io = new IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (!entry.isIntersecting) return;
						const el = entry.target as HTMLElement;
						io.unobserve(el);
						idle(() => initVanta(el));
					});
				},
				{ rootMargin: '200px' }
			);
			vantaElements.forEach((el) => io.observe(el));
		}
	}

	window.addEventListener('pagehide', () => {
		destroyVanta();
		destroyLottie();
	});
}

function init() {
	/* ---------- smooth scroll ---------- */
	const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
	lenis.on('scroll', ScrollTrigger.update);
	gsap.ticker.add((time) => lenis.raf(time * 1000));
	gsap.ticker.lagSmoothing(0);

	document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
		a.addEventListener('click', (e) => {
			const id = a.getAttribute('href');
			if (!id || id === '#') return;
			const target = document.querySelector(id);
			if (!target) return;
			e.preventDefault();
			lenis.scrollTo(target as HTMLElement, { offset: -72 });
		});
	});

	/* ---------- hero intro ---------- */
	if (document.querySelector('.hero__line')) {
		const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
		heroTl
			.from('.hero__line > span', { yPercent: 115, duration: 1.1, stagger: 0.12 }, 0.15)
			.from('[data-hero-item]', { y: 26, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.5)
			.from('.hero__eyebrow', { opacity: 0, y: 12, duration: 0.6 }, 0.1);

		heroTl.eventCallback('onComplete', () => {
			document.querySelectorAll<HTMLElement>('.hero__line').forEach((line) => {
				line.style.overflow = 'visible';
			});
		});
	}

	/* ---------- floating blobs ---------- */
	document.querySelectorAll<HTMLElement>('[data-blob]').forEach((blob, i) => {
		gsap.to(blob, {
			yPercent: -18,
			ease: 'none',
			scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
		});
		gsap.to(blob, {
			x: i % 2 ? 18 : -18,
			y: i % 2 ? 14 : -14,
			duration: 6 + i,
			ease: 'sine.inOut',
			yoyo: true,
			repeat: -1,
		});
	});

	/* ---------- portrait parallax ---------- */
	const portrait = document.querySelector<HTMLElement>('.portrait');
	if (portrait) {
		gsap.to(portrait, {
			y: -40,
			rotate: -1,
			ease: 'none',
			scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
		});
	}

	/* ---------- floating stickers ---------- */
	const star = document.querySelector<HTMLElement>('.portrait__star');
	if (star) {
		gsap.to(star, { yPercent: -10, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
		gsap.to(star, {
			y: -36,
			ease: 'none',
			scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
		});
	}

	const badge = document.querySelector<HTMLElement>('.portrait__sticker');
	if (badge) {
		gsap.to(badge, { yPercent: 8, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
		gsap.to(badge, {
			y: 22,
			ease: 'none',
			scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
		});
	}

	/* ---------- hero exit ---------- */
	const heroCopy = document.querySelector<HTMLElement>('.hero__copy');
	if (heroCopy) {
		gsap.to(heroCopy, {
			y: -70,
			opacity: 0.6,
			ease: 'none',
			scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
		});
	}

	gsap.to('.blob--1', {
		rotate: 18,
		ease: 'none',
		scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
	});
	gsap.to('.blob--2', {
		rotate: -14,
		ease: 'none',
		scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
	});

	/* ---------- about collage parallax ---------- */
	const aboutVisual = document.querySelector<HTMLElement>('.about__visual');
	if (aboutVisual) {
		gsap.to('.about__polaroid', {
			y: -26,
			rotate: 0,
			ease: 'none',
			scrollTrigger: { trigger: aboutVisual, start: 'top bottom', end: 'bottom top', scrub: true },
		});
		gsap.to('.about__mini', {
			y: 18,
			rotate: 5,
			ease: 'none',
			scrollTrigger: { trigger: aboutVisual, start: 'top bottom', end: 'bottom top', scrub: true },
		});
	}

	/* ---------- scroll reveal ---------- */
	initReveals(false);

	/* ---------- marquee ---------- */
	const marqueeTracks = gsap.utils.toArray<HTMLElement>('[data-marquee]');
	marqueeTracks.forEach((track) => {
		const tween = gsap.to(track, { xPercent: -50, duration: 22, ease: 'none', repeat: -1 });
		const band = track.parentElement;
		band?.addEventListener('mouseenter', () => tween.timeScale(0.25));
		band?.addEventListener('mouseleave', () => tween.timeScale(1));
	});

	const marqueeSkew = marqueeTracks.map((track) =>
		gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' })
	);
	if (marqueeSkew.length) {
		lenis.on('scroll', (instance) => {
			const skew = gsap.utils.clamp(-6, 6, instance.velocity * 0.25);
			marqueeSkew.forEach((set) => set(skew));
		});
	}

	/* ---------- magnetic buttons ---------- */
	if (canHover) {
		document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
			const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
			const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
			el.addEventListener('mousemove', (e) => {
				const r = el.getBoundingClientRect();
				xTo((e.clientX - r.left - r.width / 2) * 0.28);
				yTo((e.clientY - r.top - r.height / 2) * 0.28);
			});
			el.addEventListener('mouseleave', () => {
				xTo(0);
				yTo(0);
			});
		});

		/* ---------- project tilt + spotlight ---------- */
		document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
			gsap.set(card, { transformPerspective: 900 });
			const strength = card.dataset.tilt === 'soft' ? 3 : 7;
			const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power2' });
			const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power2' });
			card.addEventListener('mouseenter', () => gsap.set(card, { transformPerspective: 900 }));
			card.addEventListener('mousemove', (e) => {
				const r = card.getBoundingClientRect();
				const px = (e.clientX - r.left) / r.width;
				const py = (e.clientY - r.top) / r.height;
				rx((0.5 - py) * strength);
				ry((px - 0.5) * strength);
				card.style.setProperty('--mx', `${e.clientX - r.left}px`);
				card.style.setProperty('--my', `${e.clientY - r.top}px`);
			});
			card.addEventListener('mouseleave', () => {
				rx(0);
				ry(0);
			});
		});

		/* ---------- custom cursor ---------- */
		const cursorMain = document.querySelector<HTMLElement>('[data-cursor-main]');
		const cursorRing = document.querySelector<HTMLElement>('[data-cursor-ring]');
		const cursorDots = Array.from(document.querySelectorAll<HTMLElement>('[data-cursor-dot]'));

		if (cursorMain && cursorRing) {
			gsap.set([cursorMain, cursorRing, ...cursorDots], { xPercent: -50, yPercent: -50 });

			const mainX = gsap.quickTo(cursorMain, 'x', { duration: 0.12, ease: 'power3' });
			const mainY = gsap.quickTo(cursorMain, 'y', { duration: 0.12, ease: 'power3' });
			const ringX = gsap.quickTo(cursorRing, 'x', { duration: 0.45, ease: 'power3' });
			const ringY = gsap.quickTo(cursorRing, 'y', { duration: 0.45, ease: 'power3' });
			const dotSetters = cursorDots.map((dot, i) => ({
				x: gsap.quickTo(dot, 'x', { duration: 0.25 + i * 0.12, ease: 'power3' }),
				y: gsap.quickTo(dot, 'y', { duration: 0.25 + i * 0.12, ease: 'power3' }),
			}));

			let hovering = false;
			let pressed = false;

			const paintRing = () => {
				gsap.to(cursorRing, {
					scale: pressed ? 0.85 : hovering ? 1.7 : 1,
					backgroundColor: hovering ? 'rgb(250 174 43 / 0.14)' : 'transparent',
					duration: 0.3,
					ease: 'power2.out',
					overwrite: 'auto',
				});
				gsap.to(cursorMain, {
					scale: pressed ? 0.7 : hovering ? 1.4 : 1,
					duration: 0.3,
					overwrite: 'auto',
				});
			};

			window.addEventListener('mousemove', (event) => {
				document.body.classList.add('has-cursor');
				mainX(event.clientX);
				mainY(event.clientY);
				ringX(event.clientX);
				ringY(event.clientY);
				dotSetters.forEach((dot) => {
					dot.x(event.clientX);
					dot.y(event.clientY);
				});
			});

			document
				.querySelectorAll<HTMLElement>('a, button, [data-magnetic], [data-tilt], input, select, textarea')
				.forEach((el) => {
					el.addEventListener('mouseenter', () => {
						hovering = true;
						paintRing();
					});
					el.addEventListener('mouseleave', () => {
						hovering = false;
						paintRing();
					});
				});

			window.addEventListener('mousedown', () => {
				pressed = true;
				paintRing();
			});
			window.addEventListener('mouseup', () => {
				pressed = false;
				paintRing();
			});
			document.addEventListener('mouseleave', () => {
				document.body.classList.remove('has-cursor');
			});
		}
	}

	/* ---------- count up ---------- */
	document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
		const target = Number(el.dataset.count ?? 0);
		const counter = { value: 0 };
		el.textContent = '0';

		if (!('IntersectionObserver' in window)) {
			el.textContent = String(target);
			return;
		}

		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					io.disconnect();
					gsap.to(counter, {
						value: target,
						duration: 1.6,
						ease: 'power2.out',
						onUpdate: () => {
							el.textContent = String(Math.round(counter.value));
						},
					});
				});
			},
			{ threshold: 0.4 }
		);
		io.observe(el);
	});

	/* ---------- journey filter + timeline draw ---------- */
	const journeyFilters = document.querySelectorAll<HTMLElement>('[data-journey-filter]');
	const journeyItems = document.querySelectorAll<HTMLElement>('[data-journey-item]');

	if (journeyFilters.length) {
		journeyFilters.forEach((btn) => {
			btn.addEventListener('click', () => {
				const filter = btn.dataset.journeyFilter ?? 'all';
				journeyFilters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
				journeyItems.forEach((item) => {
					const show = filter === 'all' || item.dataset.type === filter;
					item.hidden = !show;
					if (show) {
						gsap.fromTo(
							item,
							{ opacity: 0, y: 14 },
							{ opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'opacity,transform' }
						);
					}
				});
				ScrollTrigger.refresh();
			});
		});

		const line = document.querySelector<HTMLElement>('[data-journey-line]');
		if (line) {
			gsap.from(line, {
				scaleY: 0,
				ease: 'none',
				scrollTrigger: {
					trigger: '.journey__timeline',
					start: 'top 78%',
					end: 'bottom 65%',
					scrub: true,
				},
			});
		}

		journeyItems.forEach((item) => {
			gsap.fromTo(
				item,
				{ '--dot-scale': 0 },
				{
					'--dot-scale': 1,
					duration: 0.5,
					ease: 'back.out(2)',
					scrollTrigger: { trigger: item, start: 'top 88%', once: true },
				}
			);
		});
	}

	/* ---------- project entrance ---------- */
	const projectCards = gsap.utils.toArray<HTMLElement>('.project');
	if (projectCards.length && 'IntersectionObserver' in window) {
		projectCards.forEach((card, i) =>
			gsap.set(card, { y: 80, rotate: i % 2 === 0 ? -1.5 : 1.5, opacity: 0 })
		);
		const projectIo = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					projectIo.unobserve(entry.target);
					gsap.to(entry.target, { y: 0, rotate: 0, opacity: 1, duration: 1, ease: 'power3.out' });
				});
			},
			{ threshold: 0.12 }
		);
		projectCards.forEach((card) => projectIo.observe(card));
	}

	/* ---------- mockup bars ---------- */
	const mockBars = gsap.utils.toArray<HTMLElement>('[data-mock-bars]');
	if (mockBars.length && 'IntersectionObserver' in window) {
		const mockIo = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					mockIo.unobserve(entry.target);
					gsap.from(entry.target.children, {
						scaleY: 0,
						transformOrigin: 'bottom',
						duration: 0.6,
						stagger: 0.06,
						ease: 'back.out(1.7)',
					});
				});
			},
			{ threshold: 0.3 }
		);
		mockBars.forEach((el) => mockIo.observe(el));
	}

	/* ---------- project stack depth ---------- */
	const stackMedia = gsap.matchMedia();
	stackMedia.add('(min-width: 721px)', () => {
		const cards = gsap.utils.toArray<HTMLElement>('[data-stacked="true"]');
		cards.forEach((card, i) => {
			if (i === cards.length - 1) return;
			gsap.to(card, {
				scale: 0.96,
				ease: 'none',
				transformOrigin: 'center top',
				scrollTrigger: {
					trigger: cards[i + 1],
					start: 'top bottom',
					end: 'top top+=120',
					scrub: true,
				},
			});
		});
	});

	/* ---------- gallery horizontal pin ---------- */
	const galleryPin = document.querySelector<HTMLElement>('[data-gallery-pin]');
	const galleryTrack = document.querySelector<HTMLElement>('[data-gallery-track]');
	const galleryViewport = document.querySelector<HTMLElement>('[data-gallery-viewport]');
	const galleryProgress = document.querySelector<HTMLElement>('[data-gallery-progress]');
	const galleryCounter = document.querySelector<HTMLElement>('[data-gallery-counter]');

	if (galleryPin && galleryTrack && galleryViewport) {
		const galleryMedia = gsap.matchMedia();
		galleryMedia.add('(min-width: 1024px) and (min-height: 640px)', () => {
			const total = Number(galleryViewport.dataset.galleryTotal ?? 0);
			const distance = () => Math.max(0, galleryTrack.scrollWidth - galleryViewport.clientWidth);
			galleryViewport.style.overflowX = 'hidden';

			const timeline = gsap.timeline({
				scrollTrigger: {
					trigger: galleryPin,
					start: 'top 84px',
					end: () => `+=${distance()}`,
					pin: true,
					scrub: 1,
					anticipatePin: 1,
					invalidateOnRefresh: true,
					onUpdate: (self) => {
						if (!galleryCounter || !total) return;
						const index = Math.min(total, Math.round(self.progress * (total - 1)) + 1);
						galleryCounter.textContent = String(index).padStart(2, '0');
					},
				},
			});

			timeline.to(galleryTrack, { x: () => -distance(), ease: 'none' }, 0);
			if (galleryProgress) timeline.to(galleryProgress, { scaleX: 1, ease: 'none' }, 0);

			return () => {
				galleryViewport.style.overflowX = '';
			};
		});
	}

	/* ---------- header state + progress ---------- */
	const header = document.querySelector<HTMLElement>('.site-header');
	if (header) {
		ScrollTrigger.create({
			start: 'top -80',
			end: 99999,
			onToggle: (self) => {
				header.setAttribute('data-scrolled', String(self.isActive));
			},
		});
	}

	const progress = document.querySelector<HTMLElement>('[data-progress]');
	if (progress) {
		gsap.to(progress, {
			scaleX: 1,
			ease: 'none',
			scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true },
		});
	}

	ScrollTrigger.refresh();
}
