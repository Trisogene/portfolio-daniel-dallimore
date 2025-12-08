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
			{/* Animated gradient background */}
			<div className="absolute inset-0 overflow-hidden">
				{/* Grid pattern */}
				<div
					className="absolute inset-0 opacity-[0.08]"
					style={{
						backgroundImage: `linear-gradient(rgba(100,240,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,100,255,0.1) 1px, transparent 1px)`,
						backgroundSize: "50px 50px",
					}}
				/>

				{/* Vibrant gradient orbs */}
				<motion.div
					className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-[100px]"
					style={{
						background:
							"radial-gradient(circle, rgba(100,240,255,0.25) 0%, transparent 70%)",
					}}
					animate={{
						scale: [1, 1.3, 1],
						opacity: [0.4, 0.7, 0.4],
						x: [0, 50, 0],
						y: [0, -30, 0],
					}}
					transition={{
						duration: 15,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
					}}
				/>
				<motion.div
					className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full blur-[100px]"
					style={{
						background:
							"radial-gradient(circle, rgba(200,100,255,0.3) 0%, transparent 70%)",
					}}
					animate={{
						scale: [1.2, 1, 1.2],
						opacity: [0.5, 0.8, 0.5],
						x: [0, -30, 0],
						y: [0, 40, 0],
					}}
					transition={{
						duration: 12,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
					}}
				/>
				<motion.div
					className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[120px]"
					style={{
						background:
							"radial-gradient(circle, rgba(255,100,200,0.2) 0%, transparent 70%)",
					}}
					animate={{
						scale: [1, 1.4, 1],
						rotate: [0, 180, 360],
						opacity: [0.3, 0.6, 0.3],
					}}
					transition={{
						duration: 20,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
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
							className="min-h-24 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-4 text-center"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.1 }}
							style={{
								background:
									"linear-gradient(135deg, #64F0FF 0%, #C864FF 50%, #FF64C8 100%)",
								WebkitBackgroundClip: "text",
								WebkitTextFillColor: "transparent",
								backgroundClip: "text",
							}}
						>
							{personalInfo.title}
						</motion.h1>{" "}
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
							<motion.a
								href={personalInfo.social.github}
								target="_blank"
								rel="noopener noreferrer"
								className="p-2.5 rounded-lg bg-primary/10 hover:bg-primary border border-primary/30 hover:border-primary transition-all group relative overflow-hidden"
								whileHover={{ scale: 1.1, rotate: 5 }}
								whileTap={{ scale: 0.95 }}
							>
								<div className="absolute inset-0 bg-linear-to-br from-primary/0 via-primary/50 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
								<Github className="h-5 w-5 relative z-10 group-hover:text-primary-foreground transition-colors" />
							</motion.a>
							<motion.a
								href={personalInfo.social.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								className="p-2.5 rounded-lg bg-secondary/10 hover:bg-secondary border border-secondary/30 hover:border-secondary transition-all group relative overflow-hidden"
								whileHover={{ scale: 1.1, rotate: -5 }}
								whileTap={{ scale: 0.95 }}
							>
								<div className="absolute inset-0 bg-linear-to-br from-secondary/0 via-secondary/50 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
								<Linkedin className="h-5 w-5 relative z-10 group-hover:text-primary-foreground transition-colors" />
							</motion.a>
							<motion.a
								href={`mailto:${personalInfo.email}`}
								className="p-2.5 rounded-lg bg-accent/10 hover:bg-accent border border-accent/30 hover:border-accent transition-all group relative overflow-hidden"
								whileHover={{ scale: 1.1, rotate: 5 }}
								whileTap={{ scale: 0.95 }}
							>
								<div className="absolute inset-0 bg-linear-to-br from-accent/0 via-accent/50 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity" />
								<Mail className="h-5 w-5 relative z-10 group-hover:text-text-foreground transition-colors" />
							</motion.a>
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
							<div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80  overflow-hidden rounded-4xl ">
								<img
									src={personalInfo.profileImage}
									alt={personalInfo.name}
									className="w-full h-full object-cover rounded-full border-8 border-primary "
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
