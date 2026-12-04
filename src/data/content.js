export const profile = {
	name: "Briwel DODAHO",
	firstName: "Briwel",
	lastName: "DODAHO",
	role: "Développeur Full-Stack",
	shortRole: "FULL-STACK",
	tagline:
		"Conception et développement d'applications web et mobiles — de l'idée au déploiement.",
	bio: "Développeur full-stack diplômé en Génie Logiciel, j'allie rigueur technique — NestJS, React/Vite, Prisma, PostgreSQL — et sens du produit pour transformer des idées complexes en solutions numériques claires et performantes.",
	intro:
		"Mon terrain : le web et le mobile, du modèle de données à la dernière interaction. J'aime les architectures simples, les interfaces lisibles et les produits qui tiennent dans la durée.",
	email: "dodahobriwel@gmail.com",
	location: "Bénin — GMT+1",
	base: "COTONOU / BÉNIN",
	experienceSince: 2021,
	cv: "/Briwel_DODAHO.pdf",
	photo: "/Photo.jpg",
	revision: "RÉV. A — 2026.12",
	planNumber: "BD-PF-2026",
	socials: [
		{
			label: "GitHub",
			handle: "@Briwel",
			url: "https://github.com/Briwel",
			icon: "github",
		},
		{
			label: "LinkedIn",
			handle: "Briwel DODAHO",
			url: "https://www.linkedin.com/in/briwel-dodaho-5a6230423",
			icon: "linkedin",
		},
		{
			label: "Email",
			handle: "dodahobriwel@gmail.com",
			url: "mailto:dodahobriwel@gmail.com",
			icon: "mail",
		},
	],
};

export const navLinks = [
	{ id: "accueil", href: "#accueil", label: "Accueil", icon: "home" },
	{ id: "projets", href: "#projets", label: "Projets", icon: "projects" },
	{ id: "moi", href: "#moi", label: "Moi", icon: "about" },
	{ id: "parlons-en", href: "#parlons-en", label: "Parlons-en", icon: "contact" },
];

/**
 * coverTone :
 *  - "dark"  : logo clair sur fond sombre (image en cover)
 *  - "light" : logo sur fond blanc (image en contain)
 *  - "art"   : visuel autonome (image en cover, pas de fond)
 */
export const projects = [
	{
		slug: "choeur-hangbe",
		aliases: ["hangbe"],
		index: "01",
		title: "Chœur Hangbé",
		subtitle: "Plateforme de partitions",
		nature: "Musique / e-commerce",
		state: "LIVRÉ",
		description:
			"Application web pensée pour les choristes : achat de partitions, lecteur audio et filtres par voix. Le paiement est entièrement automatisé et la plateforme embarque une console d'administration pour suivre les transactions en temps réel.",
		features: [
			"Achat et téléchargement sécurisés des partitions, paiement 100 % automatisé.",
			"Paiements mobiles multi-opérateurs : MTN MoMo, Moov, Celtiis et carte bancaire.",
			"Lecteur audio et filtres par voix (SATB) pour répéter plus facilement.",
			"Console Super Admin avec suivi des transactions en temps réel.",
			"Sécurité granulaire Firestore (admin / musicien) et notifications e-mail transactionnelles.",
		],
		tech: ["React 18", "Node.js", "Firestore", "FedaPay", "Resend"],
		cover: "/hangbe.jpg",
		coverTone: "dark",
		link: "http://hangbe.vercel.app/",
		github: null,
		status: null,
	},
	{
		slug: "trovado",
		index: "02",
		title: "Trovado",
		subtitle: "Tourisme au Bénin",
		nature: "Web / tourisme",
		state: "LIVRÉ",
		description:
			"Plateforme touristique qui met en valeur les destinations et expériences à découvrir au Bénin : découverte de sites, mise en avant du patrimoine local et interface dédiée à l'exploration du tourisme.",
		features: [
			"Découverte de destinations et d'expériences touristiques.",
			"Mise en valeur des sites touristiques du Bénin.",
			"Interface web dédiée à l'exploration du tourisme local.",
		],
		tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
		cover: "/trovado-logo.png",
		coverTone: "light",
		link: "https://trovado-three.vercel.app",
		github: "https://github.com/Briwel/Trovado",
		status: null,
	},
	{
		slug: "demeura",
		index: "03",
		title: "Demeura",
		subtitle: "Plateforme immobilière",
		nature: "Web / immobilier",
		state: "LIVRÉ",
		description:
			"Plateforme immobilière pour rechercher des biens, consulter des annonces et mettre en relation clients et agents. Publication et gestion des biens, avec des espaces dédiés à chaque profil.",
		features: [
			"Recherche et consultation d'annonces immobilières.",
			"Espaces dédiés aux clients et aux agents.",
			"Publication et gestion de biens immobiliers.",
		],
		tech: ["React", "TypeScript", "Firebase", "Vite"],
		cover: "/demeura-logo.png",
		coverTone: "light",
		link: "https://demeura-two.vercel.app",
		github: "https://github.com/Briwel/Demeura",
		status: null,
	},
	{
		slug: "soneb-reminders",
		index: "04",
		title: "Rappels SONEB",
		subtitle: "Suivi de factures",
		nature: "Outil / automatisation",
		state: "EN PRÉPARATION",
		description:
			"Outil développé pour consulter les factures SONEB impayées, vérifier leur date limite de paiement et recevoir un rappel par e-mail chaque jour jusqu'à l'échéance. Le dépôt GitHub et la mise en ligne sont prévus prochainement.",
		features: [
			"Consultation des factures SONEB encore impayées.",
			"Affichage du montant dû et de la date limite de paiement.",
			"Rappels e-mail quotidiens jusqu'au jour de l'échéance.",
		],
		tech: [],
		cover: "/soneb-reminders.svg",
		coverTone: "art",
		link: null,
		github: null,
		status: "Publication prochaine",
	},
];

export const approach = [
	{
		number: "01",
		title: "Clarté",
		text: "Des interfaces lisibles et une architecture que toute l'équipe comprend et fait évoluer sans friction.",
	},
	{
		number: "02",
		title: "Rigueur",
		text: "Du soin dans chaque détail : modèle de données, accessibilité, performance et jusqu'à la dernière interaction.",
	},
	{
		number: "03",
		title: "Impact",
		text: "Chaque décision technique répond à un usage réel, mesurable et utile pour les personnes qui l'utilisent.",
	},
];

export const stack = [
	{
		group: "FRONTEND",
		items: ["React", "Vite", "TypeScript", "Tailwind CSS"],
	},
	{
		group: "BACKEND",
		items: ["NestJS", "Node.js", "Python"],
	},
	{
		group: "BASE DE DONNÉES",
		items: ["Prisma", "PostgreSQL", "Firebase"],
	},
	{
		group: "MOBILE",
		items: ["Flutter"],
	},
	{
		group: "OUTILS",
		items: ["Git & GitHub", "Vercel", "Postman", "Intégration d'API"],
	},
];

export const tickerItems = [
	"REACT",
	"NESTJS",
	"TYPESCRIPT",
	"PRISMA",
	"POSTGRESQL",
	"FLUTTER",
	"FIREBASE",
	"TAILWIND CSS",
	"VITE",
	"NODE.JS",
	"PYTHON",
];

export const stats = [
	{ value: 5, suffix: "", label: "ANNÉES DE PRATIQUE" },
	{ value: 4, suffix: "", label: "PROJETS EN LIGNE" },
	{ value: 11, suffix: "+", label: "TECHNOLOGIES" },
];
