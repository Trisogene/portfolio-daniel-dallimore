"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

const navLinks = [
	{ name: "About", href: "#about" },
	{ name: "Skills", href: "#skills" },
	{ name: "Stack", href: "#stack" },
	{ name: "Projects", href: "#projects" },
	{ name: "Contact", href: "#contact" },
];

export function Navbar() {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToSection = (href: string) => {
		const element = document.querySelector(href);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
		setIsMobileMenuOpen(false);
	};

	return (
		<motion.header
			initial={{ y: -100 }}
			animate={{ y: 0 }}
			transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
			className={cn(
				"fixed top-0 left-0 right-0 z-50 transition-all duration-300",
				isScrolled
					? "bg-background/80 backdrop-blur-xl border-b border-border"
					: "bg-transparent",
			)}
		>
			<nav className="container mx-auto px-4 sm:px-6 lg:px-8 ">
				<div className="flex h-16 items-center justify-between">
					<motion.a
						href="#"
						onClick={(e) => {
							e.preventDefault();
							window.scrollTo({ top: 0, behavior: "smooth" });
						}}
						className="text-lg font-mono font-bold text-transparent bg-clip-text bg-linear-to-r from-primary via-secondary to-accent hover:opacity-80 transition-opacity"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.98 }}
					>
						{"<Dev/>"}
					</motion.a>{" "}
					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center gap-1">
						{navLinks.map((link, index) => (
							<motion.button
								key={link.name}
								type="button"
								onClick={() => scrollToSection(link.href)}
								className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent/50"
								initial={{ opacity: 0, y: -20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.1 }}
								whileHover={{ y: -2 }}
							>
								{link.name}
							</motion.button>
						))}
					</div>
					{/* Mobile Menu Button */}
					<Button
						variant="ghost"
						size="icon"
						className="md:hidden"
						onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
					>
						{isMobileMenuOpen ? (
							<X className="h-5 w-5" />
						) : (
							<Menu className="h-5 w-5" />
						)}
					</Button>
				</div>

				{/* Mobile Navigation */}
				<motion.div
					initial={false}
					animate={{
						height: isMobileMenuOpen ? "auto" : 0,
						opacity: isMobileMenuOpen ? 1 : 0,
					}}
					transition={{ duration: 0.3 }}
					className="md:hidden overflow-hidden bg-background/95 backdrop-blur-xl rounded-b-lg"
				>
					<div className="py-4 space-y-1 px-2">
						{navLinks.map((link) => (
							<button
								key={link.name}
								type="button"
								onClick={() => scrollToSection(link.href)}
								className="block w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-md transition-colors"
							>
								{link.name}
							</button>
						))}
					</div>
				</motion.div>
			</nav>
		</motion.header>
	);
}
