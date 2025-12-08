"use client";

import { FadeIn } from "@/components/animations/animated-section";
import { personalInfo } from "@/data/personal";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

export function Contact() {
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setIsSubmitting(true);
		await new Promise((resolve) => setTimeout(resolve, 1000));
		setIsSubmitting(false);
		alert("Message sent! I'll get back to you soon.");
	};

	return (
		<section id="contact" className="py-20 lg:py-28">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<FadeIn>
					<div className="text-center mb-12">
						<span className="text-primary font-mono text-sm">
							{"// Contact"}
						</span>
						<h2 className="text-3xl sm:text-4xl font-bold mt-2">
							Let's Work Together
						</h2>
					</div>
				</FadeIn>

				<div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
					{/* Contact Info */}
					<FadeIn direction="left">
						<div className="space-y-6">
							<p className="text-muted-foreground">
								Have a project in mind? I'd love to hear from you.
							</p>

							<div className="space-y-3">
								<motion.a
									href={`mailto:${personalInfo.email}`}
									className="flex items-center gap-4 p-4 rounded-lg bg-card/50 border border-primary/30 hover:border-primary transition-all group relative overflow-hidden"
									whileHover={{ x: 6 }}
								>
									<div className="absolute inset-0 bg-linear-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
									<div className="w-10 h-10 rounded-lg bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center relative z-10">
										<Mail className="h-5 w-5 text-primary" />
									</div>
									<div className="relative z-10">
										<p className="font-medium text-sm">Email</p>
										<p className="text-xs text-muted-foreground">
											{personalInfo.email}
										</p>
									</div>
								</motion.a>

								<motion.div
									className="flex items-center gap-4 p-4 rounded-lg bg-card/50 border border-secondary/30 relative overflow-hidden group"
									whileHover={{ x: 6 }}
								>
									<div className="absolute inset-0 bg-linear-to-r from-secondary/0 via-secondary/10 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
									<div className="w-10 h-10 rounded-lg bg-linear-to-br from-secondary/20 to-accent/20 flex items-center justify-center relative z-10">
										<MapPin className="h-5 w-5 text-primary" />
									</div>
									<div className="relative z-10">
										<p className="font-medium text-sm">Location</p>
										<p className="text-xs text-muted-foreground">
											{personalInfo.location}
										</p>
									</div>
								</motion.div>
							</div>

							<div className="flex gap-3">
								<a
									href={personalInfo.social.github}
									target="_blank"
									rel="noopener noreferrer"
									className="p-2.5 rounded-lg bg-card/50 border border-border hover:border-primary/30 transition-all"
								>
									<Github className="h-5 w-5" />
								</a>
								<a
									href={personalInfo.social.linkedin}
									target="_blank"
									rel="noopener noreferrer"
									className="p-2.5 rounded-lg bg-card/50 border border-border hover:border-primary/30 transition-all"
								>
									<Linkedin className="h-5 w-5" />
								</a>
							</div>
						</div>
					</FadeIn>

					{/* Contact Form */}
					<FadeIn direction="right">
						<Card className="bg-card/50 backdrop-blur-sm border-border">
							<CardContent className="p-6">
								<form
									onSubmit={handleSubmit}
									className="space-y-4"
									name="contact"
									method="POST"
									data-netlify="true"
									data-netlify-honeypot="bot-field"
									action="/success"
								>
									<div className="grid grid-cols-2 gap-3">
										<div className="space-y-1.5">
											<label htmlFor="name" className="text-xs font-medium">
												Name
											</label>
											<Input
												id="name"
												name="name"
												placeholder="Name"
												required
												className="bg-background/50"
											/>
										</div>
										<div className="space-y-1.5">
											<label htmlFor="email" className="text-xs font-medium">
												Email
											</label>
											<Input
												id="email"
												name="email"
												type="email"
												placeholder="user@email.it"
												required
												className="bg-background/50"
											/>
										</div>
									</div>
									<div className="space-y-1.5">
										<label htmlFor="subject" className="text-xs font-medium">
											Subject
										</label>
										<Input
											id="subject"
											name="subject"
											placeholder="Project Inquiry"
											required
											className="bg-background/50"
										/>
									</div>
									<div className="space-y-1.5">
										<label htmlFor="message" className="text-xs font-medium">
											Message
										</label>
										<Textarea
											id="message"
											name="message"
											placeholder="Tell me about your project..."
											rows={4}
											required
											className="bg-background/50"
										/>
									</div>
									<Button
										type="submit"
										className="w-full"
										disabled={isSubmitting}
									>
										{isSubmitting ? (
											"Sending..."
										) : (
											<>
												<Send className="mr-2 h-4 w-4" />
												Send Message
											</>
										)}
									</Button>
								</form>
							</CardContent>
						</Card>
					</FadeIn>
				</div>
			</div>
		</section>
	);
}
