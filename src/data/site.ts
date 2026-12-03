export const site = {
	title: 'Kharindina Safara: 2D Game Developer & Pixel Artist',
	description:
		'Siswa SMK jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) yang berfokus pada pengembangan gim 2D dan pixel art.',
	footer: 'Kharindina Safara · Dibuat dengan Astro & sprite pixel sendiri.',
};

export const nav = [
	{ label: 'Beranda', href: '#top' },
	{ label: 'Tentang', href: '#tentang' },
	{ label: 'Layanan', href: '#layanan' },
	{ label: 'Portfolio', href: '#project' },
	{ label: 'Kemampuan', href: '#kemampuan' },
	{ label: 'Kontak', href: '#kontak' },
];

export const profile = {
	name: 'Kharindina Safara',
	shortName: 'Kharindina',
	role: 'Siswa SMK PPLG · Fokus Gim 2D',
	headlinePrefix: '2D Game',
	headlineAccent: 'Developer.',
	summary:
		'Saya siswa SMK jurusan PPLG yang senang mempelajari proses pembuatan gim 2D, mulai dari mencari ide, menyusun gameplay, menggambar aset pixel, hingga membuatnya bisa dimainkan.',
	photo: '/assets/Kharin.jpeg',
	photoAlt: 'Kharindina Safara',
	email: 'kharinnyaw@gmail.com',
};

export const facts = [
	{ label: 'Jenjang', value: 'Kelas XI', badge: 'SMK' },
	{ label: 'Jurusan', value: 'PPLG', badge: 'TECH' },
	{ label: 'Fokus', value: 'Gim 2D', badge: 'PIXEL' },
];

export const education = {
	school: 'SMK',
	grade: 'Kelas XI',
	major: 'Pengembangan Perangkat Lunak dan Gim (PPLG)',
	note: 'Selama di sekolah saya mempelajari dasar pemrograman, pengembangan perangkat lunak, pembuatan website, dan gim. Saat ini saya memperdalam bidang pengembangan gim 2D.',
	timeline: [
		{
			title: 'SMK · Kelas XI PPLG',
			subtitle: 'Pengembangan Perangkat Lunak dan Gim',
			detail: 'Memperdalam pengembangan gim 2D, game design, C#, Unity, dan pembuatan aset pixel art.',
			current: true,
		},
		{
			title: 'Project & Eksplorasi Mandiri',
			subtitle: 'Gim 2D, Pixel Art & Web',
			detail: 'Membangun prototipe Kitchen Gatherer, website LunaCycle, serta konsep Game Café Kucing.',
		},
	],
};

export const motivation =
	'Terus meningkatkan kemampuan dalam pengembangan gim 2D dan menghasilkan karya yang bisa dimainkan—menggabungkan pemrograman, kreativitas visual, dan gameplay yang menarik.';

export const experience = [
	{
		title: 'Project Sekolah & Tim',
		detail: 'Mengerjakan berbagai project sekolah secara individu maupun kelompok terkait pemrograman, pengembangan gim, desain, dan project digital.',
	},
	{
		title: 'Multimedia & Desain',
		detail: 'Terlibat dalam project bisnis sekolah, pembuatan presentasi, desain poster, serta project multimedia lainnya.',
	},
];

export const skillTiles: {
	label: string;
	icon: 'gamepad' | 'code' | 'palette' | 'layers' | 'terminal' | 'sparkles';
	svg?: string;
	svgClass?: string;
}[] = [
	{ label: 'Unity', icon: 'gamepad', svg: '/assets/icons/unity.svg', svgClass: 'invert dark:invert-0' },
	{ label: 'C#', icon: 'terminal', svg: '/assets/icons/csharp.svg' },
	{ label: 'Gim 2D', icon: 'sparkles' },
	{ label: 'Pixel Art', icon: 'palette' },
	{ label: 'Game Design', icon: 'layers' },
	{ label: 'HTML5', icon: 'code', svg: '/assets/icons/html5.svg' },
	{ label: 'CSS3', icon: 'code', svg: '/assets/icons/css3.svg' },
	{ label: 'JavaScript', icon: 'code', svg: '/assets/icons/javascript.svg' },
	{ label: 'Aset Gim', icon: 'palette' },
];

export const interestTiles: {
	label: string;
	icon: 'gamepad' | 'palette' | 'code' | 'pen' | 'sparkles' | 'layers';
}[] = [
	{ label: 'Gim 2D', icon: 'gamepad' },
	{ label: 'Gameplay', icon: 'sparkles' },
	{ label: 'Pixel Art', icon: 'palette' },
	{ label: 'Coding', icon: 'code' },
	{ label: 'Desain Visual', icon: 'layers' },
	{ label: 'Menggambar', icon: 'pen' },
];

export const interests = [
	'Pengembangan gim 2D',
	'Game design dan gameplay',
	'Pixel art dan pembuatan aset gim',
	'Pemrograman',
	'Desain visual',
	'Menggambar',
	'Mengembangkan ide menjadi project',
];

export const tech = [
	'HTML',
	'CSS',
	'JavaScript',
	'C#',
	'Unity',
	'Gim 2D',
	'Game Design',
	'Pixel Art',
	'Aset Gim',
];

export const soft = [
	'Kreatif dalam mengembangkan ide',
	'Problem solving',
	'Mau mempelajari hal baru',
	'Mengembangkan konsep menjadi project',
	'Mampu bekerja dalam tim',
	'Teliti dalam mengerjakan project',
];

export const services: {
	tag: string;
	title: string;
	body: string;
	icon: 'gamepad' | 'palette' | 'code';
	accent?: boolean;
}[] = [
	{
		tag: 'GAME DEV',
		title: 'Gim 2D',
		body: 'Membuat gim 2D mulai dari konsep dan gameplay loop, menyusun sistem dasar, hingga implementasi di Unity.',
		icon: 'gamepad',
		accent: true,
	},
	{
		tag: 'PIXEL ART',
		title: 'Aset Pixel',
		body: 'Menggambar karakter, properti, dan tile bergaya pixel art yang mendukung suasana visual gim.',
		icon: 'palette',
	},
	{
		tag: 'WEB DEV',
		title: 'Website',
		body: 'Membangun website responsif dengan HTML, CSS, dan JavaScript, seperti LunaCycle untuk tracking siklus.',
		icon: 'code',
	},
];

export const projectCategories = [
	{ id: 'all', label: 'Semua' },
	{ id: 'game', label: 'Gim 2D' },
	{ id: 'web', label: 'Website' },
	{ id: 'concept', label: 'Konsep' },
] as const;

export type ProjectCategory = 'game' | 'web' | 'concept';

export const projects: {
	name: string;
	kind: string;
	category: ProjectCategory;
	status: string;
	summary: string;
	note: string;
	sprite: string;
	tags: string[];
	featured?: boolean;
}[] = [
	{
		name: 'KITCHEN GATHERER',
		kind: 'Gim 2D Pixel',
		category: 'game',
		status: 'Project Utama',
		summary:
			'Project gim 2D pixel dengan konsep mencari bahan makanan, memasak, melayani pesanan, dan mengumpulkan uang.',
		note: 'Fokus latihan: gameplay loop, sistem pesanan, pengelolaan bahan, dan pembuatan aset pixel.',
		sprite: '/assets/bird.png',
		tags: ['Unity', 'C#', 'Pixel Art'],
		featured: true,
	},
	{
		name: 'LunaCycle',
		kind: 'Menstrual Tracking',
		category: 'web',
		status: 'Selesai',
		summary:
			'Website tracking siklus menstruasi dengan fitur kalender, prediksi siklus, pencatatan mood, dan catatan harian.',
		note: 'Dibangun penuh menggunakan HTML, CSS, dan JavaScript dengan antarmuka yang bersih.',
		sprite: '/assets/frog.png',
		tags: ['HTML', 'CSS', 'JavaScript'],
	},
	{
		name: 'Game Café Kucing',
		kind: 'Gim 2D Pixel',
		category: 'concept',
		status: 'Konsep',
		summary:
			'Konsep gim 2D pixel bertema café dengan karakter kucing, berfokus pada aktivitas melayani pelanggan dan menjalankan café.',
		note: 'Gameplay loop sederhana dengan gaya visual hangat dan karakter kucing pixel.',
		sprite: '/assets/blueslime.png',
		tags: ['Game Design', 'Pixel Art', '2D'],
	},
];

export const contacts: {
	label: string;
	handle: string;
	href: string;
	icon: 'mail' | 'github' | 'itch' | 'instagram' | 'linkedin';
	svg?: string;
	svgClass?: string;
	external: boolean;
}[] = [
	{
		label: 'Email',
		handle: 'kharinnyaw@gmail.com',
		href: 'mailto:kharinnyaw@gmail.com',
		icon: 'mail',
		external: false,
	},
	{
		label: 'GitHub',
		handle: 'safara258755-gif',
		href: 'https://github.com/safara258755-gif',
		icon: 'github',
		svg: '/assets/icons/github.svg',
		svgClass: 'dark:invert',
		external: true,
	},
	{
		label: 'itch.io',
		handle: 'kharinnyaw.itch.io',
		href: 'https://kharinnyaw.itch.io/',
		icon: 'itch',
		svg: '/assets/icons/itchio.svg',
		external: true,
	},
	{
		label: 'Instagram',
		handle: '@kharindns',
		href: 'https://www.instagram.com/kharindns',
		icon: 'instagram',
		svg: '/assets/icons/instagram.svg',
		external: true,
	},
	{
		label: 'LinkedIn',
		handle: 'Kharindina Safara',
		href: 'https://www.linkedin.com/in/kharin-nyaw-56475444b/',
		icon: 'linkedin',
		svg: '/assets/icons/linkedin.svg',
		external: true,
	},
];
