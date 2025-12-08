"use client";

import {
	FadeIn,
	StaggerContainer,
	StaggerItem,
} from "@/components/animations/animated-section";
import { softSkills, technicalSkills } from "@/data/skills";
import { motion } from "framer-motion";
import {
	Blocks,
	CheckCircle,
	Database,
	Kanban,
	Layers,
	Layout,
	Palette,
	Settings,
	Users,
	Wrench,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
	Layout,
	Palette,
	Database,
	Settings,
	Layers,
	Wrench,
	Blocks,
	CheckCircle,
	Kanban,
	Users,
};

interface SkillCardProps {
	title: string;
	skills: { name: string }[];
	icon: string;
}

function SkillCard({ title, skills, icon }: SkillCardProps) {
	const IconComponent = iconMap[icon] || Layout;

	return (
		<motion.div
			whileHover={{ y: -4 }}
			transition={{ duration: 0.2 }}
			className="relative group"
		>
			<Card className="min-h-52 h-full bg-card/90 backdrop-blur-sm border-border relative">
				<CardHeader className="pb-3">
					<div className="flex items-center gap-3">
						<div className="w-8 h-8 rounded-md bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
							<IconComponent className="h-4 w-4 text-primary" />
						</div>
						<CardTitle className="text-sm font-medium">{title}</CardTitle>
					</div>
				</CardHeader>
				<CardContent className="pt-0">
					<div className="flex flex-wrap gap-1.5">
						{skills.map((skill, idx) => {
							const colors = ["bg-primary/10 text-primary border-primary/20"];
							return (
								<Badge
									key={skill.name}
									variant="outline"
									className={`text-xs ${colors[idx % colors.length]}`}
								>
									{skill.name}
								</Badge>
							);
						})}
					</div>
				</CardContent>
			</Card>
		</motion.div>
	);
}

export function Skills() {
	return (
		<section id="skills" className="py-20 lg:py-28 bg-accent/20">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<FadeIn>
					<div className="text-center mb-12">
						<span className="text-primary font-mono text-sm">
							{"// Skills"}
						</span>
						<h2 className="text-3xl sm:text-4xl font-bold mt-2">
							What I Do Best
						</h2>
					</div>
				</FadeIn>

				<StaggerContainer
					className="grid grid-cols-2 xl:grid-cols-4 gap-4"
					staggerDelay={0.05}
				>
					{softSkills.map((category) => (
						<StaggerItem key={category.title}>
							<SkillCard {...category} />
						</StaggerItem>
					))}
				</StaggerContainer>
			</div>
		</section>
	);
}

export function Stack() {
	return (
		<section id="stack" className="py-20 lg:py-28">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<FadeIn>
					<div className="text-center mb-12">
						<span className="text-primary font-mono text-sm">{"// Stack"}</span>
						<h2 className="text-3xl sm:text-4xl font-bold mt-2">
							Technologies I Use
						</h2>
					</div>
				</FadeIn>

				<StaggerContainer
					className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4"
					staggerDelay={0.05}
				>
					{technicalSkills.map((category) => (
						<StaggerItem key={category.title}>
							<SkillCard {...category} />
						</StaggerItem>
					))}
				</StaggerContainer>
			</div>
		</section>
	);
}
