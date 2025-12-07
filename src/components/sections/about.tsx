"use client";

import {
	FadeIn,
	StaggerContainer,
	StaggerItem,
} from "@/components/animations/animated-section";
import { personalInfo } from "@/data/personal";
import { motion } from "framer-motion";
import { Briefcase, Code2, Rocket, Users } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const highlights = [
	{
		icon: Code2,
		title: "Clean Code",
		description: "SOLID, TypeScript, Testing",
	},
	{
		icon: Rocket,
		title: "Scalable",
		description: "Microfrontends, CI/CD",
	},
	{
		icon: Users,
		title: "Team Lead",
		description: "Jira, Stakeholders, Demos",
	},
	{
		icon: Briefcase,
		title: "Full-Stack",
		description: "Frontend, Backend, DevOps",
	},
];

export function About() {
	return (
		<section id="about" className="py-20 lg:py-28">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<FadeIn>
					<div className="text-center mb-12">
						<span className="text-primary font-mono text-sm">{"// About"}</span>
						<h2 className="text-3xl sm:text-4xl font-bold mt-2">
							Tech Lead & Engineer
						</h2>
					</div>
				</FadeIn>

				<div className="grid lg:grid-cols-2 gap-12 items-start">
					<FadeIn direction="left">
						<div className="space-y-6">
							<p className="text-muted-foreground text-lg leading-relaxed">
								{personalInfo.role}
							</p>
							<div className="flex flex-wrap gap-2">
								{personalInfo.subtitle.split(" • ").map((tag) => (
									<span
										key={tag}
										className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20"
									>
										{tag}
									</span>
								))}
							</div>
						</div>
					</FadeIn>

					<StaggerContainer className="grid grid-cols-2 gap-4">
						{highlights.map((item) => (
							<StaggerItem key={item.title}>
								<motion.div
									whileHover={{ y: -4, scale: 1.02 }}
									transition={{ duration: 0.2 }}
								>
									<Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all">
										<CardContent className="p-5">
											<div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
												<item.icon className="h-5 w-5 text-primary" />
											</div>
											<h4 className="font-semibold text-sm mb-1">
												{item.title}
											</h4>
											<p className="text-xs text-muted-foreground">
												{item.description}
											</p>
										</CardContent>
									</Card>
								</motion.div>
							</StaggerItem>
						))}
					</StaggerContainer>
				</div>
			</div>
		</section>
	);
}
