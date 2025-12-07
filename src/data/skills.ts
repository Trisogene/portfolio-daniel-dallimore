export interface Skill {
	name: string;
}

export interface SkillCategory {
	title: string;
	skills: Skill[];
	icon: string;
}

export const technicalSkills: SkillCategory[] = [
	{
		title: "Frontend",
		icon: "Layout",
		skills: [
			{ name: "React 19" },
			{ name: "Next.js" },
			{ name: "TypeScript" },
			{ name: "Module Federation" },
			{ name: "React Router" },
		],
	},
	{
		title: "Styling",
		icon: "Palette",
		skills: [
			{ name: "Tailwind CSS" },
			{ name: "Framer Motion" },
			{ name: "SASS" },
			{ name: "CSS-in-JS" },
		],
	},
	{
		title: "State & Data",
		icon: "Database",
		skills: [
			{ name: "Redux Toolkit" },
			{ name: "React Query" },
			{ name: "Axios" },
			{ name: "Supabase" },
		],
	},
	{
		title: "Build Tools",
		icon: "Settings",
		skills: [
			{ name: "Vite" },
			{ name: "Rsbuild" },
			{ name: "PostCSS" },
			{ name: "Biome" },
		],
	},
	{
		title: "UI Libraries",
		icon: "Layers",
		skills: [
			{ name: "Lucide Icons" },
			{ name: "React Toastify" },
			{ name: "React Resizable Panels" },
			{ name: "Virtual Lists" },
		],
	},
	{
		title: "Utilities",
		icon: "Wrench",
		skills: [
			{ name: "Lodash" },
			{ name: "JSZip" },
			{ name: "UUID" },
			{ name: "Streamdown" },
		],
	},
];

export const softSkills: SkillCategory[] = [
	{
		title: "Architecture",
		icon: "Blocks",
		skills: [
			{ name: "Microfrontends" },
			{ name: "Code Splitting" },
			{ name: "CI/CD Pipelines" },
			{ name: "Feature Flags" },
		],
	},
	{
		title: "Code Quality",
		icon: "CheckCircle",
		skills: [
			{ name: "SOLID Principles" },
			{ name: "TypeScript" },
			{ name: "Testing" },
			{ name: "Code Review" },
		],
	},
	{
		title: "Leadership",
		icon: "Kanban",
		skills: [
			{ name: "Tech Lead" },
			{ name: "Jira Management" },
			{ name: "Sprint Planning" },
			{ name: "Team Mentoring" },
		],
	},
	{
		title: "Communication",
		icon: "Users",
		skills: [
			{ name: "Stakeholder Alignment" },
			{ name: "Technical Demos" },
			{ name: "Requirements" },
			{ name: "Documentation" },
		],
	},
];
