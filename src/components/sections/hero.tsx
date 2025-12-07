"use client";

import { personalInfo } from "@/data/personal";
import { motion } from "framer-motion";
import {
	ArrowRight,
	ChevronDown,
	Download,
	Github,
	Linkedin,
	Mail,
} from "lucide-react";
import { Button } from "../ui/button";

export function Hero() {
	const scrollToAbout = () => {
		const element = document.querySelector("#about");
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	const scrollToContact = () => {
		const element = document.querySelector("#contact");
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<section className="relative min-h-screen flex items-center overflow-hidden bg-background">
			{/* Animated grid background */}
			<div className="absolute inset-0 overflow-hidden">
				{/* Grid pattern */}
				<div
					className="absolute inset-0 opacity-[0.15]"
					style={{
						backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
						backgroundSize: "40px 40px",
					}}
				/>
			</div>

			<div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
				<div className="grid lg:grid-cols-5 gap-8 lg:gap-16 items-center">
					{/* Text Content - Takes more space */}
					<div className="lg:col-span-3 order-2 lg:order-1">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5 }}
							className="flex items-center gap-2 mb-6"
						></motion.div>

						<motion.h1
							className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-4 text-center "
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.1 }}
						>
							{personalInfo.title}
						</motion.h1>

						<motion.p
							className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground mb-6 font-light  text-center "
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.2 }}
							style={{ fontFamily: "monospace" }}
						>
							{personalInfo.tagline}
						</motion.p>

						<motion.p
							className="text-muted-foreground max-w-xl mb-8 text-base lg:text-lg  text-center  min-w-full"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.3 }}
						>
							{personalInfo.bio}
						</motion.p>

						<motion.div
							className="flex flex-wrap gap-3 mb-8  text-center  justify-center"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.4 }}
						>
							<Button size="lg" onClick={scrollToContact} className="gap-2">
								Let's Talk
								<ArrowRight className="h-4 w-4" />
							</Button>
							<Button size="lg" variant="outline" asChild className="gap-2">
								<a href={personalInfo.cvPath} download>
									Download CV
									<Download className="h-4 w-4" />
								</a>
							</Button>
						</motion.div>

						<motion.div
							className="flex items-center gap-4 justify-center"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.5, delay: 0.5 }}
						>
							<a
								href={personalInfo.social.github}
								target="_blank"
								rel="noopener noreferrer"
								className="p-2.5 rounded-lg bg-secondary/50 hover:bg-secondary border border-border/50 transition-all hover:scale-105"
							>
								<Github className="h-5 w-5" />
							</a>
							<a
								href={personalInfo.social.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								className="p-2.5 rounded-lg bg-secondary/50 hover:bg-secondary border border-border/50 transition-all hover:scale-105"
							>
								<Linkedin className="h-5 w-5" />
							</a>
							<a
								href={`mailto:${personalInfo.email}`}
								className="p-2.5 rounded-lg bg-secondary/50 hover:bg-secondary border border-border/50 transition-all hover:scale-105"
							>
								<Mail className="h-5 w-5" />
							</a>
						</motion.div>
					</div>

					{/* Profile Image - Smaller */}
					<motion.div
						className="lg:col-span-2 order-1 lg:order-2 flex justify-center lg:justify-end"
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.6, delay: 0.2 }}
					>
						<div className="relative">
							{/* Glow effect */}
							<motion.div
								className="absolute -inset-4 rounded-2xl bg-primary/10 blur-2xl"
								animate={{
									opacity: [0.3, 0.5, 0.3],
								}}
								transition={{
									duration: 4,
									repeat: Number.POSITIVE_INFINITY,
									ease: "easeInOut",
								}}
							/>
							{/* Image container */}
							<div className="relative w-60 h-60 sm:w-80 sm:h-80 lg:w-96 lg:h-96  overflow-hidden rounded-4xl ">
								<img
									src={personalInfo.profileImage}
									alt={personalInfo.name}
									className="w-full h-full object-cover"
								/>
							</div>
						</div>
					</motion.div>
				</div>
			</div>

			{/* Scroll indicator */}
			<motion.button
				type="button"
				onClick={scrollToAbout}
				className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors"
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.8 }}
			>
				<motion.div
					animate={{ y: [0, 6, 0] }}
					transition={{
						duration: 1.5,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
					}}
				>
					<ChevronDown className="h-6 w-6" />
				</motion.div>
			</motion.button>
		</section>
	);
}
