export interface Project {
	id: string;
	title: string;
	year: string;
	description: string;
	stack: string[];
	link?: string;
}

export interface ProjectGroup {
	company: string;
	description: string;
	projects: Project[];
}

export const projectGroups: ProjectGroup[] = [
	{
		company: "Generali",
		description:
			"Enterprise applications for one of the largest insurance companies in Europe. Led frontend architecture and delivery.",
		projects: [
			{
				id: "giada",
				title: "Giada",
				year: "2024",
				description:
					"Microfrontend platform with 13 web apps using Module Federation. Multi-tenant, multi-language with AI modules.",
				stack: [
					"React",
					"Module Federation",
					"Redux Toolkit",
					"Tailwind CSS",
					"Framer Motion",
				],
			},
			{
				id: "review-station",
				title: "Review Station",
				year: "2024",
				description:
					"Healthcare platform with OCR on medical reports, operator workflows, and Next.js dashboards.",
				stack: ["Next.js", "React", "OCR", "Redux Toolkit", "Tailwind CSS"],
			},
			{
				id: "risk-scanning",
				title: "Risk Scanning",
				year: "2023",
				description:
					"Risk analysis app with SSR, custom questionnaires, and KPI dashboards.",
				stack: ["Next.js", "React", "Redux Toolkit", "Charts", "SSR"],
			},
		],
	},
	{
		company: "EuroNext / Intesa Sanpaolo",
		description:
			"Financial applications for major banking and trading institutions. Focus on performance and reliability.",
		projects: [
			{
				id: "phs",
				title: "PHS",
				year: "2022",
				description:
					"Financial instruments management with complex form validations and operational tracking.",
				stack: ["React", "Formik", "Yup", "Redux Toolkit", "Tailwind CSS"],
			},
			{
				id: "polarsales",
				title: "PolarSales",
				year: "2021",
				description:
					"OpenFin platform with ~10 React apps for trading strategy management.",
				stack: ["React", "TypeScript", "OpenFin", "Redux Toolkit"],
			},
			{
				id: "pitube",
				title: "PiTube",
				year: "2021",
				description:
					"Customer onboarding app for financing products within a large banking system.",
				stack: ["React", "TypeScript", "React Hook Form", "Zod"],
			},
		],
	},
];

export const personalProjects: Project[] = [
	{
		id: "chipao",
		title: "Chipao Custom Made",
		year: "2024",
		description:
			"Portfolio website for a fashion designer creating custom Chinese cheongsam dresses.",
		stack: ["React", "Tailwind CSS", "Framer Motion"],
		link: "https://chipaocustommade.netlify.app/",
	},
	{
		id: "mana-shop",
		title: "Mana Shop",
		year: "2024",
		description:
			"Magic: The Gathering card browser with infinite scroll and Supabase backend.",
		stack: ["React", "Supabase", "TypeScript", "Tailwind CSS"],
		link: "https://mana-shop.vercel.app/",
	},
];
