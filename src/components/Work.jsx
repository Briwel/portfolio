import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/content";
import CoverMedia from "./CoverMedia";

gsap.registerPlugin(ScrollTrigger);

export default function Work({ onOpen }) {
	const [previewIndex, setPreviewIndex] = useState(null);
	const previewRef = useRef(null);
	const listRef = useRef(null);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const media = gsap.matchMedia();
		media.add("(min-width: 768px)", () => {
			const cards = gsap.utils.toArray(".sequence-card", listRef.current);
			cards.forEach((card, index) => {
				const visual = card.querySelector(".sequence-visual");
				gsap.fromTo(
					visual,
					{ scale: 0.88, clipPath: "inset(8% 8% 8% 8%)" },
					{
						scale: 1,
						clipPath: "inset(0% 0% 0% 0%)",
						ease: "none",
						scrollTrigger: {
							trigger: card,
							start: "top 75%",
							end: "bottom 35%",
							scrub: 0.8,
						},
					},
				);
				ScrollTrigger.create({
					trigger: card,
					start: "top 78px",
					end: "+=55%",
					pin: true,
					pinSpacing: true,
					invalidateOnRefresh: true,
					id: `sequence-${index + 1}`,
				});
			});
			return () => ScrollTrigger.getAll().forEach((trigger) => {
				if (trigger.vars.id?.startsWith("sequence-")) trigger.kill();
			});
		});
		media.add("(max-width: 767px)", () => {
			const cards = gsap.utils.toArray(".sequence-card", listRef.current);
			cards.forEach((card, index) => {
				gsap.fromTo(
					card.querySelector(".sequence-visual"),
					{ scale: 0.92, yPercent: 4 },
					{
						scale: 1,
						yPercent: 0,
						ease: "none",
						scrollTrigger: {
							trigger: card,
							start: "top 90%",
							end: "top 20%",
							scrub: 0.6,
						},
					},
				);
				ScrollTrigger.create({
					trigger: card,
					start: "top 76px",
					end: "+=28%",
					pin: true,
					pinSpacing: true,
					id: `sequence-mobile-${index + 1}`,
				});
			});
			return () => ScrollTrigger.getAll().forEach((trigger) => {
				if (trigger.vars.id?.startsWith("sequence-mobile-")) trigger.kill();
			});
		});
		return () => media.revert();
	}, []);

	const movePreview = (event) => {
		if (!previewRef.current) return;
		gsap.to(previewRef.current, {
			x: event.clientX - 160,
			y: event.clientY - 180,
			duration: 0.45,
			ease: "power3.out",
			overwrite: true,
		});
	};

	return (
		<section id="livrables" className="relative border-t border-line-soft py-20 sm:py-28">
			<div className="wrap">
				<div className="mb-12 flex flex-wrap items-end justify-between gap-5 sm:mb-16">
					<div>
						<p className="mb-4 label-strong">02 / SÉLECTION DE PROJETS</p>
						<h2 className="t-title">LIVRABLES<span className="text-accent">.</span></h2>
					</div>
					<p className="label pb-1">{String(projects.length).padStart(2, "0")} SÉQUENCES — 2026</p>
				</div>

				<div ref={listRef} className="relative">
					{projects.map((project, index) => (
						<a
							key={project.slug}
							href={`/?projet=${project.slug}`}
							onClick={(event) => {
								event.preventDefault();
								onOpen(project.slug);
							}}
							onMouseEnter={() => setPreviewIndex(index)}
							onMouseMove={movePreview}
							onMouseLeave={() => setPreviewIndex(null)}
							data-cursor="project"
							aria-label={`Ouvrir le projet ${project.title}, ${project.state}`}
							className="sequence-card group relative mb-8 grid w-full grid-cols-1 items-center gap-5 overflow-hidden border-y border-line-soft py-5 text-left sm:mb-12 sm:grid-cols-12 sm:gap-8 sm:py-8"
						>
							<div className="relative flex min-h-0 flex-col justify-between sm:col-span-6">
								<div className="flex items-center justify-between">
									<span className="font-mono text-xs tracking-[0.16em] text-accent">
										SEQ. {project.index}
									</span>
									<span className="bg-accent px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#0a0a0b]">
										{project.state}
									</span>
								</div>

								<div className="py-6 sm:py-10">
									<p className="mb-3 label">{project.nature}</p>
									<h3 className="font-display text-[clamp(2.4rem,7vw,7.5rem)] uppercase leading-[0.8] tracking-[-0.06em] transition-colors duration-300 group-hover:text-accent">
										{project.title}
									</h3>
									<p className="mt-4 max-w-md text-sm leading-relaxed text-ink-2 sm:text-base">
										{project.subtitle}
									</p>
								</div>

								<div className="flex flex-wrap items-end justify-between gap-4">
									<div className="flex max-w-lg flex-wrap gap-x-3 gap-y-2">
										{project.tech.length ? (
											project.tech.map((item) => (
												<span key={item} className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
													{item}
												</span>
											))
										) : (
											<span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">TECHNIQUES — EN COURS</span>
										)}
									</div>
									<span className="grid h-11 w-11 shrink-0 place-items-center border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-[#0a0a0b]">
										<ArrowUpRight size={18} />
									</span>
								</div>
							</div>

							<div className="relative order-first h-[30svh] min-h-[190px] overflow-hidden sm:order-last sm:col-span-6 sm:h-[58svh]">
								<span className="sequence-number pointer-events-none absolute -left-2 top-1 z-10 font-display text-accent/70">
									{project.index}
								</span>
								<div className="sequence-visual grain absolute inset-0 h-full w-full border border-line-soft">
									<motion.div
										layoutId={`project-visual-${project.slug}`}
										className="h-full w-full"
									>
										<CoverMedia
											project={project}
											className="h-full w-full"
											imageClassName="transition-transform duration-700 group-hover:scale-[1.04]"
										/>
									</motion.div>
								</div>
								<div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/50 via-transparent to-transparent" />
								<span className="absolute bottom-4 left-4 z-[3] font-mono text-[9px] uppercase tracking-[0.14em] text-white">
									{project.index} / 04 — {project.nature}
								</span>
							</div>
						</a>
					))}
				</div>

				<div className="mt-10 flex flex-col gap-5 border-t border-line-soft pt-6 sm:flex-row sm:items-center sm:justify-between">
					<p className="max-w-xl text-sm leading-relaxed text-ink-2">
						Chaque livrable part d'un problème concret : comprendre l'usage,
						poser une architecture simple, puis soigner l'expérience jusqu'au détail.
					</p>
					<a href="#contact" className="btn self-start">
						OUVRIR UN DOSSIER <ArrowDownRight size={15} />
					</a>
				</div>
			</div>

			{previewIndex !== null && (
				<div
					ref={previewRef}
					className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[320px] border border-line bg-bg p-2 lg:block"
					aria-hidden="true"
				>
					<CoverMedia
						project={projects[previewIndex]}
						className="aspect-[4/3] w-full"
					/>
					<p className="mt-2 label">{projects[previewIndex].index} — {projects[previewIndex].title}</p>
				</div>
			)}
		</section>
	);
}
