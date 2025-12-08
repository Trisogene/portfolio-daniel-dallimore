"use client";

import { personalInfo } from "@/data/personal";
import { Github, Heart, Linkedin } from "lucide-react";

export function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="border-t border-border bg-card/30">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="flex flex-col md:flex-row items-center justify-between gap-4">
					<div className="flex flex-col items-center md:items-start gap-1">
						<a
							href="#"
							onClick={(e) => {
								e.preventDefault();
								window.scrollTo({ top: 0, behavior: "smooth" });
							}}
							className="font-mono text-lg font-bold tracking-tight text-primary"
						>
							{"<Dev/>"}
						</a>
						<p className="text-xs text-muted-foreground">
							Microfrontends • DevOps • Backend
						</p>
					</div>

					<div className="flex items-center gap-4">
						<a
							href={personalInfo.social.github}
							target="_blank"
							rel="noopener noreferrer"
							className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/30 transition-all"
						>
							<Github className="h-4 w-4" />
						</a>
						<a
							href={personalInfo.social.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary/10 border border-transparent hover:border-secondary/30 transition-all"
						>
							<Linkedin className="h-4 w-4" />
						</a>
					</div>
				</div>

				<div className="mt-6 pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
					<p>
						© {currentYear} {personalInfo.name}
					</p>
					<p className="flex items-center gap-1">
						Made with <Heart className="h-3 w-3 text-red-500" /> React &
						Tailwind
					</p>
				</div>
			</div>
		</footer>
	);
}
