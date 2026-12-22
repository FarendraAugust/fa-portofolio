declare module 'vanta/src/vanta.dots' {
	export type VantaEffect = {
		destroy: () => void;
		setOptions?: (options: Record<string, unknown>) => void;
	};

	const DOTS: (options: Record<string, unknown>) => VantaEffect;
	export default DOTS;
}

declare module 'vanta/src/vanta.net' {
	type VantaEffect = {
		destroy: () => void;
		setOptions?: (options: Record<string, unknown>) => void;
	};

	const NET: (options: Record<string, unknown>) => VantaEffect;
	export default NET;
}
