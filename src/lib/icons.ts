import {
	siAstro,
	siCloudflare,
	siD3,
	siDocker,
	siExpo,
	siFigma,
	siFlutter,
	siGithub,
	siGithubactions,
	siGreensock,
	siHtml5,
	siInstagram,
	siJavascript,
	siKubernetes,
	siLinux,
	siNginx,
	siNodedotjs,
	siPostgresql,
	siReact,
	siSqlite,
	siStripe,
	siSvelte,
	siTailwindcss,
	siTerraform,
	siTypescript,
	siVite,
	siWordpress,
} from 'simple-icons';

export type IconData = {
	title: string;
	path: string;
	hex: string;
};

/**
 * simple-icons dropped LinkedIn, so it is inlined here.
 * Path from the official LinkedIn brand mark.
 */
const linkedin: IconData = {
	title: 'LinkedIn',
	hex: '0A66C2',
	path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z',
};

const icons: Record<string, IconData> = {
	Astro: siAstro,
	TypeScript: siTypescript,
	React: siReact,
	Tailwind: siTailwindcss,
	GSAP: siGreensock,
	Figma: siFigma,
	'Node.js': siNodedotjs,
	PostgreSQL: siPostgresql,
	Svelte: siSvelte,
	SQLite: siSqlite,
	Stripe: siStripe,
	D3: siD3,
	Vite: siVite,
	WordPress: siWordpress,
	JavaScript: siJavascript,
	HTML: siHtml5,
	GitHub: siGithub,
	Instagram: siInstagram,
	LinkedIn: linkedin,
	Docker: siDocker,
	Kubernetes: siKubernetes,
	'GitHub Actions': siGithubactions,
	Terraform: siTerraform,
	Nginx: siNginx,
	Cloudflare: siCloudflare,
	Expo: siExpo,
	Flutter: siFlutter,
	Linux: siLinux,
};

export function getIcon(name: string): IconData | null {
	return icons[name] ?? null;
}
