"use client";

import {
	FadeIn,
	StaggerContainer,
	StaggerItem,
} from "@/components/animations/animated-section";
import { personalProjects, projectGroups } from "@/data/projects";
import { motion } from "framer-motion";
import { Building2, ExternalLink, Sparkles } from "lucide-react";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function Projects() {
	return (
		<section id="projects" className="py-20 lg:py-28 bg-accent/20">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<FadeIn>
					<div className="text-center mb-12">
						<span className="text-primary font-mono text-sm">
							{"// Projects"}
						</span>
						<h2 className="text-3xl sm:text-4xl font-bold mt-2">
							Featured Work
						</h2>
					</div>
				</FadeIn>

				{/* Enterprise Projects by Company */}
				<div className="space-y-12 mb-16">
					{projectGroups.map((group, groupIndex) => (
						<FadeIn key={group.company} delay={groupIndex * 0.1}>
							<div className="space-y-6">
								<div className="flex items-center gap-3">
									<div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
										<Building2 className="h-5 w-5 text-blue-500" />
									</div>
									<div>
										<h3 className="text-xl font-semibold">{group.company}</h3>
										<p className="text-sm text-muted-foreground">
											{group.description}
										</p>
									</div>
								</div>

								<StaggerContainer
									className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
									staggerDelay={0.05}
								>
									{group.projects.map((project) => (
										<StaggerItem key={project.id}>
											<motion.div
												whileHover={{ y: -4 }}
												transition={{ duration: 0.2 }}
											>
												<Card className="h-full min-h-64 bg-card/50 backdrop-blur-sm border-border hover:border-blue-500/30 transition-all group">
													<CardHeader className="pb-3">
														<div className="flex items-center justify-between">
															<CardTitle className="text-base group-hover:text-blue-400 transition-colors">
																{project.title}
															</CardTitle>
															<span className="text-xs text-muted-foreground">
																{project.year}
															</span>
														</div>
													</CardHeader>
													<CardContent className="pt-0">
														<p className="text-sm text-muted-foreground mb-4 line-clamp-2">
															{project.description}
														</p>
														<div className="flex flex-wrap gap-1">
															{project.stack.map((tech, idx) => {
																const colors = [
																	"bg-primary/10 text-primary border-primary/20",
																];
																return (
																	<Badge
																		key={tech}
																		variant="outline"
																		className={`text-[10px] ${colors[idx % colors.length]}`}
																	>
																		{tech}
																	</Badge>
																);
															})}
														</div>
													</CardContent>
												</Card>
											</motion.div>
										</StaggerItem>
									))}
								</StaggerContainer>
							</div>
						</FadeIn>
					))}
				</div>

				{/* Personal Projects */}
				<FadeIn delay={0.2}>
					<div className="space-y-6">
						<div className="flex items-center gap-3">
							<div className="w-10 h-10 rounded-lg bg-linear-to-br from-accent/20 to-secondary/20 flex items-center justify-center">
								<Sparkles className="h-5 w-5 text-text" />
							</div>
							<div>
								<h3 className="text-xl font-semibold">Personal Projects</h3>
								<p className="text-sm text-muted-foreground">
									Side projects and freelance work
								</p>
							</div>
						</div>

						<StaggerContainer
							className="grid sm:grid-cols-2 gap-4"
							staggerDelay={0.05}
						>
							{personalProjects.map((project) => (
								<StaggerItem key={project.id}>
									<motion.div
										whileHover={{ y: -6, scale: 1.02 }}
										transition={{ duration: 0.2 }}
										className="relative group h-full"
									>
										<div className="absolute -inset-0.5 bg-linear-to-br from-accent/40 via-secondary/40 to-primary/40 rounded-xl opacity-0 group-hover:opacity-100 blur transition-opacity" />
										<Card className="h-full bg-card/90 backdrop-blur-sm border-border relative">
											<CardHeader className="pb-3">
												<div className="flex items-center justify-between">
													<CardTitle className="text-base group-hover:text-text transition-colors">
														{project.title}
													</CardTitle>
													<div className="flex items-center gap-2">
														<span className="text-xs text-muted-foreground">
															{project.year}
														</span>
														{project.link && (
															<a
																href={project.link}
																target="_blank"
																rel="noopener noreferrer"
																className="p-1.5 rounded-md  transition-colors"
															>
																<ExternalLink className="h-3.5 w-3.5 " />
															</a>
														)}
													</div>
												</div>
											</CardHeader>
											<CardContent className="pt-0">
												<p className="text-sm text-muted-foreground mb-4 line-clamp-2">
													{project.description}
												</p>
												<div className="flex flex-wrap gap-1 ">
													{project.stack.map((tech) => (
														<Badge
															key={tech}
															variant="outline"
															className="text-[10px]  bg-primary/10 text-primary border-primary/20 "
														>
															{tech}
														</Badge>
													))}
												</div>
											</CardContent>
										</Card>
									</motion.div>
								</StaggerItem>
							))}
						</StaggerContainer>
					</div>
				</FadeIn>
			</div>
		</section>
	);
}
