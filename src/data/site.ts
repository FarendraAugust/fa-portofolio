export type L = { id: string; en: string };
export type Lang = 'id' | 'en';

export const langs: Lang[] = ['en', 'id'];

/** Pick a bilingual string for the current locale. */
export const t = (value: L, lang: Lang) => value[lang];

/** Shared labels for project detail pages. */
export const labels = {
	role: { id: 'Peran', en: 'Role' } as L,
	client: { id: 'Klien', en: 'Client' } as L,
	year: { id: 'Tahun', en: 'Year' } as L,
	stack: { id: 'Stack', en: 'Stack' } as L,
	problem: { id: 'Masalah', en: 'Problem' } as L,
	solution: { id: 'Solusi', en: 'Solution' } as L,
	result: { id: 'Hasil', en: 'Result' } as L,
	next: { id: 'Proyek berikutnya', en: 'Next project' } as L,
	back: { id: 'Kembali ke karya', en: 'Back to work' } as L,
	view: { id: 'Lihat detail', en: 'View case study' } as L,
};

export const site = {
	name: 'Fariskha Agustino Farendra',
	initials: 'FAF',
	siteUrl: 'https://farendraaugust.github.io/fa-portofolio',
	email: 'fariskhaagustinofarendra@gmail.com',
	location: { id: 'Tulungagung, Jawa Timur', en: 'Tulungagung, East Java' } as L,
	role: { id: 'Web & Mobile Developer · DevOps', en: 'Web & Mobile Developer · DevOps' } as L,

	nav: [
		{ href: '#about', label: { id: 'Tentang', en: 'About' } as L },
		{ href: '#journey', label: { id: 'Perjalanan', en: 'Journey' } as L },
		{ href: '#services', label: { id: 'Layanan', en: 'Services' } as L },
		{ href: '#work', label: { id: 'Karya', en: 'Work' } as L },
		{ href: '#gallery', label: { id: 'Galeri', en: 'Gallery' } as L },
		{ href: '#contact', label: { id: 'Kontak', en: 'Contact' } as L },
	],

	cv: {
		label: { id: 'Unduh CV', en: 'Download CV' } as L,
		short: 'CV',
		href: '/cv.pdf',
	},

	hero: {
		eyebrow: { id: 'Terbuka untuk proyek', en: 'Open for projects' } as L,
		line1: { id: 'Bangun web', en: 'Build web' } as L,
		line2: { id: 'yang hidup.', en: 'that lives.' } as L,
		desc: {
			id: 'Saya membangun website dan aplikasi mobile, lalu merawat deploy-nya dengan praktik DevOps. Berbasis di Tulungagung, Jawa Timur.',
			en: 'I build websites and mobile apps, then keep them shipping with DevOps practice. Based in Tulungagung, East Java.',
		} as L,
		cta: { id: 'Lihat karya', en: 'See work' } as L,
		cta2: { id: 'Hubungi saya', en: 'Contact me' } as L,
	},

	marquee: ['DESIGN', 'MOTION', 'CODE', 'ASTRO', 'TYPESCRIPT', 'INTERFACE'],

	about: {
		eyebrow: { id: 'Tentang', en: 'About' } as L,
		title: { id: 'Detail kecil, rasa besar.', en: 'Small details, big feel.' } as L,
		body: {
			id: 'Developer asal Tulungagung, Jawa Timur. Saya mengerjakan web dan mobile, lalu menangani CI/CD, container, server, dan monitoring. Saya suka halaman yang ringan, jelas, dan berkarakter.',
			en: 'Developer from Tulungagung, East Java. I work on web and mobile, then handle CI/CD, containers, servers, and monitoring. I like pages that are light, clear, and full of character.',
		} as L,
		note: { id: 'Web · Mobile · DevOps', en: 'Web · Mobile · DevOps' } as L,
	},

	journey: {
		eyebrow: { id: 'Perjalanan', en: 'Journey' } as L,
		title: { id: 'Kerja, studi, organisasi.', en: 'Work, study, organizations.' } as L,
		filters: {
			all: { id: 'Semua', en: 'All' } as L,
			work: { id: 'Kerja', en: 'Work' } as L,
			study: { id: 'Studi', en: 'Study' } as L,
			org: { id: 'Organisasi', en: 'Organization' } as L,
		},
		items: [
			{
				type: 'study',
				period: '2024 — 2027',
				title: { id: 'Rekayasa Perangkat Lunak', en: 'Software Engineering' } as L,
				org: 'SMKN 1 Boyolangu',
				logo: '/logos/smk-1-boyolangu.png',
				desc: {
					id: 'Jurusan Rekayasa Perangkat Lunak (Software Engineering). Lulus 2027.',
					en: 'Software Engineering major. Graduating in 2027.',
				} as L,
				tags: ['Software Engineering', 'Web', 'Mobile'],
			},
			{
				type: 'org',
				period: '2024 — 2026',
				title: { id: 'Anggota OSIS', en: 'Student Council Member' } as L,
				org: 'SMKN 1 Boyolangu',
				logo: '/logos/osis.png',
				desc: {
					id: 'Anggota OSIS SMKN 1 Boyolangu. Terlibat dalam kegiatan sekolah, koordinasi acara, dan kerja tim.',
					en: 'Student council member at SMKN 1 Boyolangu. Involved in school events, coordination, and teamwork.',
				} as L,
				tags: ['Leadership', 'Teamwork', 'Events'],
			},
			{
				type: 'work',
				period: 'November 2026',
				title: { id: 'Mentor Bootcamp LKS IT NSA', en: 'LKS IT NSA Bootcamp Mentor' } as L,
				org: 'PT. Universal Big Data',
				logo: '/logos/ubig-icon.png',
				desc: {
					id: 'Membimbing peserta bootcamp LKS bidang IT Network System Administration: jaringan, Linux, dan troubleshooting.',
					en: 'Mentored LKS bootcamp participants in IT Network System Administration: networking, Linux, and troubleshooting.',
				} as L,
				tags: ['Linux', 'Networking', 'Teaching'],
			},
			{
				type: 'work',
				period: 'Juli 2026 — Sekarang',
				title: { id: 'Magang DevOps', en: 'DevOps Intern' } as L,
				org: 'PT. Universal Big Data',
				logo: '/logos/ubig-icon.png',
				desc: {
					id: 'Membantu pipeline CI/CD, container, server, dan monitoring. Fokus pada rilis yang aman dan bisa diulang.',
					en: 'Helping with CI/CD pipelines, containers, servers, and monitoring. Focused on safe, repeatable releases.',
				} as L,
				tags: ['Docker', 'Kubernetes', 'GitHub Actions', 'Nginx'],
			},
		],
	},

	services: {
		eyebrow: { id: 'Layanan', en: 'Services' } as L,
		title: { id: 'Yang bisa saya bantu.', en: 'What I can help with.' } as L,
		items: [
			{
				icon: 'design',
				title: { id: 'Desain Antarmuka', en: 'Interface Design' } as L,
				desc: {
					id: 'Wireframe, prototipe, dan design system yang konsisten.',
					en: 'Wireframes, prototypes, and a consistent design system.',
				} as L,
			},
			{
				icon: 'code',
				title: { id: 'Web & Mobile', en: 'Web & Mobile' } as L,
				desc: {
					id: 'Website Astro/React dan aplikasi mobile Expo/Flutter.',
					en: 'Astro/React websites and Expo/Flutter mobile apps.',
				} as L,
			},
			{
				icon: 'deploy',
				title: { id: 'DevOps & Deployment', en: 'DevOps & Deployment' } as L,
				desc: {
					id: 'CI/CD, container, server, dan monitoring agar rilis aman dan cepat.',
					en: 'CI/CD, containers, servers, and monitoring so releases ship safely and fast.',
				} as L,
			},
		],
	},

	skills: {
		eyebrow: { id: 'Keahlian', en: 'Skills' } as L,
		title: { id: 'Alat kerja sehari-hari.', en: 'Everyday tools.' } as L,
		items: [
			'Astro',
			'TypeScript',
			'React',
			'Tailwind',
			'GSAP',
			'Figma',
			'Node.js',
			'PostgreSQL',
			'Docker',
			'Kubernetes',
			'GitHub Actions',
			'Terraform',
			'Nginx',
			'Cloudflare',
			'Expo',
			'Flutter',
		],
	},

	work: {
		eyebrow: { id: 'Karya', en: 'Work' } as L,
		title: { id: 'Proyek pilihan.', en: 'Selected projects.' } as L,
		viewAll: { id: 'Lihat semua project', en: 'View all projects' } as L,
		archiveTitle: { id: 'Semua project.', en: 'All projects.' } as L,
		archiveDesc: {
			id: 'Arsip lengkap project, eksperimen, dan pekerjaan klien.',
			en: 'A full archive of projects, experiments, and client work.',
		} as L,
		projects: [
			{
				slug: 'analytics-dashboard',
				featured: true,
				no: '01',
				title: { id: 'Dasbor Analitik', en: 'Analytics Dashboard' } as L,
				desc: {
					id: 'Dasbor realtime dengan grafik interaktif dan mode gelap.',
					en: 'Realtime dashboard with interactive charts and dark mode.',
				} as L,
				tags: ['Astro', 'TypeScript', 'Chart'],
				year: '2026',
				client: 'Placeholder Corp',
				role: { id: 'Frontend Lead', en: 'Frontend Lead' } as L,
				stack: ['Astro', 'TypeScript', 'D3', 'Tailwind'],
				problem: {
					id: 'Tim ops butuh satu layar untuk memantau metrik tanpa reload, tetapi data lama tersebar di banyak spreadsheet.',
					en: 'The ops team needed one screen to watch metrics without reloading, but old data was spread across many spreadsheets.',
				} as L,
				solution: {
					id: 'Saya membangun dasbor modular dengan komponen chart ringan, filter tersimpan di URL, dan mode gelap penuh.',
					en: 'I built a modular dashboard with lightweight chart components, filters stored in the URL, and full dark mode.',
				} as L,
				result: {
					id: 'Waktu cek metrik turun dari 15 menit menjadi di bawah 1 menit.',
					en: 'Metric-checking time dropped from 15 minutes to under 1 minute.',
				} as L,
				metrics: [
					{ value: '92%', label: { id: 'Skor Lighthouse', en: 'Lighthouse score' } as L },
					{ value: '1 mnt', label: { id: 'Waktu cek metrik', en: 'Metric check time' } as L },
				],
				c1: '#FAAE2B',
				c2: '#FFD8BC',
			},
			{
				slug: 'coffee-store',
				featured: true,
				no: '02',
				title: { id: 'Toko Kopi', en: 'Coffee Store' } as L,
				desc: {
					id: 'E-commerce kecil dengan checkout cepat dan animasi halus.',
					en: 'Small e-commerce with fast checkout and smooth animations.',
				} as L,
				tags: ['React', 'Node.js', 'Stripe'],
				year: '2025',
				client: 'Placeholder Roastery',
				role: { id: 'Fullstack Developer', en: 'Fullstack Developer' } as L,
				stack: ['React', 'Node.js', 'Stripe', 'PostgreSQL'],
				problem: {
					id: 'Pesanan kopi masuk lewat DM dan sering salah catat.',
					en: 'Coffee orders came through DMs and were often recorded wrong.',
				} as L,
				solution: {
					id: 'Katalog, keranjang, dan pembayaran online dengan konfirmasi otomatis.',
					en: 'Catalog, cart, and online payment with automatic confirmation.',
				} as L,
				result: {
					id: 'Pesanan manual turun 80% dan checkout rata-rata 40 detik.',
					en: 'Manual orders dropped 80% and checkout averaged 40 seconds.',
				} as L,
				metrics: [
					{ value: '80%', label: { id: 'Pesanan manual turun', en: 'Fewer manual orders' } as L },
					{ value: '40 dtk', label: { id: 'Rata-rata checkout', en: 'Average checkout' } as L },
				],
				c1: '#FE98A3',
				c2: '#A683DD',
			},
			{
				slug: 'notes-app',
				featured: true,
				no: '03',
				title: { id: 'Aplikasi Catatan Mobile', en: 'Mobile Notes App' } as L,
				desc: {
					id: 'Catatan offline-first di Android dan iOS.',
					en: 'Offline-first notes on Android and iOS.',
				} as L,
				tags: ['Expo', 'SQLite', 'PWA'],
				year: '2025',
				client: 'Personal Project',
				role: { id: 'Designer & Developer', en: 'Designer & Developer' } as L,
				stack: ['Expo', 'SQLite', 'TypeScript', 'PWA'],
				problem: {
					id: 'Butuh catatan yang tetap jalan tanpa internet di HP dan cepat dicari.',
					en: 'Needed notes that work offline on a phone and stay fast to search.',
				} as L,
				solution: {
					id: 'Aplikasi Expo dengan penyimpanan lokal SQLite, indeks pencarian, dan sinkronisasi opsional.',
					en: 'An Expo app with local SQLite storage, a search index, and optional sync.',
				} as L,
				result: {
					id: 'Pencarian di bawah 20 ms untuk 10.000 catatan di perangkat.',
					en: 'Search under 20 ms for 10,000 notes on device.',
				} as L,
				metrics: [
					{ value: '<20 ms', label: { id: 'Waktu pencarian', en: 'Search time' } as L },
					{ value: '100%', label: { id: 'Bisa offline', en: 'Offline capable' } as L },
				],
				c1: '#98E8C1',
				c2: '#8BD3DD',
			},
			{
				slug: 'api-gateway',
				no: '04',
				featured: false,
				title: { id: 'Gateway API', en: 'API Gateway' } as L,
				desc: {
					id: 'Gateway ringan untuk auth, rate limit, dan logging.',
					en: 'Lightweight gateway for auth, rate limits, and logging.',
				} as L,
				tags: ['Node.js', 'Docker', 'Nginx'],
				year: '2024',
				client: 'Placeholder Fintech',
				role: { id: 'Backend & DevOps', en: 'Backend & DevOps' } as L,
				stack: ['Node.js', 'Docker', 'Nginx', 'PostgreSQL'],
				problem: {
					id: 'Layanan internal saling memanggil langsung, tanpa auth terpusat dan tanpa batas request.',
					en: 'Internal services called each other directly, with no central auth or request limits.',
				} as L,
				solution: {
					id: 'Satu gateway dengan verifikasi token, rate limit per klien, log terstruktur, dan container terpisah.',
					en: 'One gateway with token verification, per-client rate limits, structured logs, and separate containers.',
				} as L,
				result: {
					id: 'Latensi tambahan di bawah 12 ms dan insiden auth turun drastis.',
					en: 'Added latency under 12 ms and auth incidents dropped sharply.',
				} as L,
				metrics: [
					{ value: '12 ms', label: { id: 'Latensi tambahan', en: 'Added latency' } as L },
					{ value: '99.9%', label: { id: 'Uptime', en: 'Uptime' } as L },
				],
				c1: '#FFD8BC',
				c2: '#FAAE2B',
			},
			{
				slug: 'portfolio-cms',
				no: '05',
				featured: false,
				title: { id: 'CMS Portofolio', en: 'Portfolio CMS' } as L,
				desc: {
					id: 'CMS ringan agar konten portofolio bisa diubah tanpa deploy.',
					en: 'Lightweight CMS so portfolio content changes without a deploy.',
				} as L,
				tags: ['Astro', 'TypeScript', 'SQLite'],
				year: '2024',
				client: 'Personal Project',
				role: { id: 'Fullstack Developer', en: 'Fullstack Developer' } as L,
				stack: ['Astro', 'TypeScript', 'SQLite', 'Cloudflare'],
				problem: {
					id: 'Setiap ganti teks atau project harus edit kode dan deploy ulang.',
					en: 'Every text or project change meant editing code and redeploying.',
				} as L,
				solution: {
					id: 'Panel admin kecil dengan editor markdown, draft, dan preview sebelum publish.',
					en: 'A small admin panel with a markdown editor, drafts, and preview before publishing.',
				} as L,
				result: {
					id: 'Waktu update konten turun dari 30 menit menjadi 2 menit.',
					en: 'Content update time dropped from 30 minutes to 2 minutes.',
				} as L,
				metrics: [
					{ value: '2 mnt', label: { id: 'Update konten', en: 'Content update' } as L },
					{ value: '0', label: { id: 'Deploy manual', en: 'Manual deploys' } as L },
				],
				c1: '#FE98A3',
				c2: '#FFD8BC',
			},
			{
				slug: 'cicd-pipeline',
				no: '06',
				featured: false,
				title: { id: 'Pipeline CI/CD', en: 'CI/CD Pipeline' } as L,
				desc: {
					id: 'Pipeline build, test, dan deploy otomatis ke staging dan produksi.',
					en: 'Automated build, test, and deploy pipeline to staging and production.',
				} as L,
				tags: ['GitHub Actions', 'Docker', 'Terraform'],
				year: '2023',
				client: 'Placeholder SaaS',
				role: { id: 'DevOps Engineer', en: 'DevOps Engineer' } as L,
				stack: ['GitHub Actions', 'Docker', 'Terraform', 'Kubernetes'],
				problem: {
					id: 'Deploy manual lewat SSH rawan salah dan tidak bisa diulang.',
					en: 'Manual SSH deploys were error-prone and not reproducible.',
				} as L,
				solution: {
					id: 'Pipeline dengan test, image container, environment staging, approval, lalu rollout produksi.',
					en: 'Pipeline with tests, container images, a staging environment, approval, then production rollout.',
				} as L,
				result: {
					id: 'Deploy dari 40 menit jadi 6 menit, tanpa downtime.',
					en: 'Deploys went from 40 minutes to 6 minutes, with no downtime.',
				} as L,
				metrics: [
					{ value: '6 mnt', label: { id: 'Waktu deploy', en: 'Deploy time' } as L },
					{ value: '0 dtk', label: { id: 'Downtime', en: 'Downtime' } as L },
				],
				c1: '#8BD3DD',
				c2: '#98E8C1',
			},
		],
	},

	gallery: {
		eyebrow: { id: 'Galeri', en: 'Gallery' } as L,
		title: { id: 'Potongan cerita.', en: 'Story bits.' } as L,
		desc: {
			id: 'Rangkuman terbaru dari sekolah, organisasi, kerja, sampai sekarang.',
			en: 'The latest summary from school, organizations, work, to now.',
		} as L,
		more: { id: 'Lihat semua galeri', en: 'More gallery' } as L,
		hint: { id: 'Geser untuk cerita', en: 'Scroll for stories' } as L,
		previewLimit: 10,
		items: [
			{
				date: '2026-12-20',
				image: '/Fariskha-1.jpg',
				fit: 'cover',
				ratio: 'portrait',
				year: 'Sekarang',
				tag: { id: 'Sekarang', en: 'Now' } as L,
				title: { id: 'Web & Mobile Developer', en: 'Web & Mobile Developer' } as L,
				story: {
					id: 'Membangun antarmuka web dan aplikasi mobile, sambil merawat deployment dengan DevOps.',
					en: 'Building web interfaces and mobile apps, while caring for deployment with DevOps.',
				} as L,
			},
			{
				date: '2026-12-18',
				image: '/Fariskha-2.jpg',
				fit: 'cover',
				ratio: 'wide',
				year: 'Luar layar',
				tag: { id: 'Personal', en: 'Personal' } as L,
				title: { id: 'Di luar kode', en: 'Off screen' } as L,
				story: {
					id: 'Tulungagung, Jawa Timur. Suka detail kecil dan desain yang berkarakter.',
					en: 'Tulungagung, East Java. Fond of small details and design with character.',
				} as L,
			},
			{
				date: '2026-11-10',
				image: '/logos/ubig-icon.png',
				fit: 'contain',
				ratio: 'square',
				year: 'November 2026',
				tag: { id: 'Mentoring', en: 'Mentoring' } as L,
				title: { id: 'Mentor LKS IT NSA', en: 'LKS IT NSA Mentor' } as L,
				story: {
					id: 'Membimbing peserta bootcamp LKS bidang IT Network System Administration.',
					en: 'Mentored LKS bootcamp participants in IT Network System Administration.',
				} as L,
			},
			{
				date: '2026-10-01',
				image: '/Fariskha-1.jpg',
				fit: 'cover',
				ratio: 'portrait',
				year: 'Oktober 2026',
				tag: { id: 'Project', en: 'Project' } as L,
				title: { id: 'Portfolio ini', en: 'This portfolio' } as L,
				story: {
					id: 'Merancang dan membangun portofolio bilingual ini dengan Astro, Tailwind, dan GSAP.',
					en: 'Designed and built this bilingual portfolio with Astro, Tailwind, and GSAP.',
				} as L,
			},
			{
				date: '2026-08-15',
				image: '/logos/ubig-icon.png',
				fit: 'contain',
				ratio: 'square',
				year: 'Agustus 2026',
				tag: { id: 'DevOps', en: 'DevOps' } as L,
				title: { id: 'Pipeline pertama', en: 'First pipeline' } as L,
				story: {
					id: 'Merapikan workflow build dan deploy, lalu menambah monitoring.',
					en: 'Cleaned up the build and deploy workflow, then added monitoring.',
				} as L,
			},
			{
				date: '2026-07-01',
				image: '/logos/ubig-icon.png',
				fit: 'contain',
				ratio: 'square',
				year: 'Juli 2026',
				tag: { id: 'Karier', en: 'Career' } as L,
				title: { id: 'Magang DevOps', en: 'DevOps Internship' } as L,
				story: {
					id: 'Mulai magang di PT. Universal Big Data. Bekerja dengan CI/CD, container, server, dan monitoring.',
					en: 'Started interning at PT. Universal Big Data. Working with CI/CD, containers, servers, and monitoring.',
				} as L,
			},
			{
				date: '2026-06-15',
				image: '/logos/osis.png',
				fit: 'contain',
				ratio: 'square',
				year: '2026',
				tag: { id: 'Organisasi', en: 'Organization' } as L,
				title: { id: 'Purna OSIS', en: 'OSIS completed' } as L,
				story: {
					id: 'Menutup masa bakti OSIS dengan pengalaman memimpin dan mengelola acara sekolah.',
					en: 'Closed the student council term with experience leading and running school events.',
				} as L,
			},
			{
				date: '2025-03-10',
				image: '/logos/smk-1-boyolangu.png',
				fit: 'contain',
				ratio: 'square',
				year: '2025',
				tag: { id: 'Belajar', en: 'Learning' } as L,
				title: { id: 'Mulai mobile', en: 'Going mobile' } as L,
				story: {
					id: 'Mulai mendalami aplikasi mobile dengan Flutter dan Expo.',
					en: 'Started diving into mobile apps with Flutter and Expo.',
				} as L,
			},
			{
				date: '2024-09-01',
				image: '/logos/osis.png',
				fit: 'contain',
				ratio: 'square',
				year: '2024',
				tag: { id: 'Organisasi', en: 'Organization' } as L,
				title: { id: 'Masuk OSIS', en: 'Joining OSIS' } as L,
				story: {
					id: 'Mulai aktif di OSIS SMKN 1 Boyolangu. Belajar kerja tim dan koordinasi acara.',
					en: 'Joined the SMKN 1 Boyolangu student council. Learned teamwork and event coordination.',
				} as L,
			},
			{
				date: '2024-07-15',
				image: '/logos/smk-1-boyolangu.png',
				fit: 'contain',
				ratio: 'square',
				year: '2024',
				tag: { id: 'Pendidikan', en: 'Education' } as L,
				title: { id: 'Masuk RPL', en: 'Starting RPL' } as L,
				story: {
					id: 'Mulai belajar Rekayasa Perangkat Lunak di SMKN 1 Boyolangu. Dari sini saya kenal web, mobile, dan logika sistem.',
					en: 'Started Software Engineering at SMKN 1 Boyolangu. This is where I met web, mobile, and system logic.',
				} as L,
			},
		],
	},

	stats: [
		{ value: 5, suffix: '+', label: { id: 'Tahun pengalaman', en: 'Years experience' } as L },
		{ value: 32, suffix: '+', label: { id: 'Proyek selesai', en: 'Projects shipped' } as L },
		{ value: 14, suffix: '', label: { id: 'Klien senang', en: 'Happy clients' } as L },
	],

	testimonials: {
		eyebrow: { id: 'Testimoni', en: 'Testimonials' } as L,
		title: { id: 'Kata mereka.', en: 'What they say.' } as L,
		items: [
			{
				quote: {
					id: 'Komunikasinya jelas dan hasilnya rapi. Halaman kami jauh lebih cepat.',
					en: 'Clear communication and clean results. Our pages are much faster.',
				} as L,
				name: 'Placeholder Name',
				role: { id: 'Founder, Studio A', en: 'Founder, Studio A' } as L,
				initials: 'PN',
			},
			{
				quote: {
					id: 'Detail kecil yang kami tidak minta justru yang membuat situs terasa mahal.',
					en: 'The small details we did not ask for are what make the site feel premium.',
				} as L,
				name: 'Placeholder Name',
				role: { id: 'Marketing Lead, B', en: 'Marketing Lead, B' } as L,
				initials: 'PN',
			},
			{
				quote: {
					id: 'Tepat waktu, terdokumentasi, dan mudah dilanjutkan tim internal.',
					en: 'On time, documented, and easy for our internal team to continue.',
				} as L,
				name: 'Placeholder Name',
				role: { id: 'CTO, Startup C', en: 'CTO, Startup C' } as L,
				initials: 'PN',
			},
		],
	},

	contact: {
		eyebrow: { id: 'Kontak', en: 'Contact' } as L,
		title: { id: 'Punya ide? Mari bicara.', en: 'Got an idea? Let’s talk.' } as L,
		body: {
			id: 'Kirim email atau sapa di media sosial. Biasanya saya balas dalam satu hari kerja.',
			en: 'Send an email or say hi on social media. I usually reply within one business day.',
		} as L,
		cta: { id: 'Kirim email', en: 'Send email' } as L,
	},

	socials: [
		{ label: 'GitHub', href: 'https://github.com/FarendraAugust' },
		{ label: 'LinkedIn', href: 'https://linkedin.com/in/fariskhaagustinofarendra' },
		{ label: 'Instagram', href: 'https://instagram.com/fariskhafarendra' },
	],

	footer: {
		note: { id: 'Dibuat dengan Astro, GSAP, dan banyak kopi.', en: 'Made with Astro, GSAP, and lots of coffee.' } as L,
		back: { id: 'Ke atas', en: 'Back to top' } as L,
	},
};

export type Project = (typeof site.work.projects)[number];
export type GalleryItem = (typeof site.gallery.items)[number];
