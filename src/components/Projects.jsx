import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/content";
import CoverMedia from "./CoverMedia";

gsap.registerPlugin(ScrollTrigger);

const cardColors = ["#FFFFFF", "#FF9F1C", "#FF5C8A", "#00D18F"];

function haptic() {
	if ("vibrate" in navigator) navigator.vibrate(10);
}

function ProjectCard({ project, index, onOpen, isTop = false, stackOffset = 0, onDragEnd, exitSide = 1 }) {
	const online = project.state === "LIVRÉ";
	const Tag = isTop ? motion.button : motion.div;

	return (
		<Tag
			type={isTop ? "button" : undefined}
			tabIndex={isTop ? 0 : -1}
			aria-hidden={!isTop || undefined}
			onClick={isTop ? (event) => onOpen(project.slug, { x: event.clientX, y: event.clientY }) : undefined}
			onDragEnd={isTop ? onDragEnd : undefined}
			drag={isTop ? "x" : false}
			dragConstraints={{ left: 0, right: 0 }}
			dragElastic={0.92}
			whileDrag={isTop ? { scale: 1.03, rotate: 2 } : undefined}
			initial={{ scale: 0.88, y: 34, rotate: (index % 2 ? 1 : -1) * 2, opacity: 0 }}
			animate={{
				scale: 1 - stackOffset * 0.045,
				y: stackOffset * 12,
				rotate: stackOffset ? (stackOffset % 2 ? 2 : -2) : 0,
				opacity: 1 - stackOffset * 0.12,
				x: 0,
			}}
			exit={{ x: exitSide * 620, rotate: exitSide * 18, opacity: 0, transition: { duration: 0.24 } }}
			transition={{ type: "spring", stiffness: 280, damping: 24 }}
			className={`project-card ${isTop ? "project-card-active" : "project-card-under"}`}
			style={{ "--card-color": cardColors[index % cardColors.length], zIndex: 5 - stackOffset }}
			data-cursor="project"
		>
			<div className="project-window">
				<div className="window-bar">
					<span /><span /><span />
					<span className="window-title">Site web</span>
				</div>
				<motion.div layoutId={`pop-project-${project.slug}`} className="project-image">
					<CoverMedia project={project} className="h-full w-full" />
				</motion.div>
			</div>
			<div className="project-card-copy">
				<div className="flex items-center justify-between gap-3">
					<span className={`project-status ${online ? "status-online" : "status-soon"}`}>
						<span className="status-dot" /> {online ? "En ligne" : "Bientôt"}
					</span>
					<span className="text-sm font-bold">{project.nature}</span>
				</div>
				<h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-5xl">
					{project.title}
				</h3>
				<p className="mt-2 text-base font-semibold">{project.subtitle}</p>
				<div className="mt-4 flex flex-wrap gap-2">
					{(project.tech.length ? project.tech : ["Automatisation"]).map((tech) => (
						<span className="tech-chip" key={tech}>{tech}</span>
					))}
				</div>
				<span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold">
					Découvrir le projet <ArrowUpRight size={17} />
				</span>
			</div>
		</Tag>
	);
}

export default function Projects({ onOpen }) {
	const sectionRef = useRef(null);
	const trackRef = useRef(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const [exitSide, setExitSide] = useState(1);

	useEffect(() => {
		const media = gsap.matchMedia();
		media.add("(min-width: 1024px)", () => {
			const section = sectionRef.current;
			const track = trackRef.current;
			if (!section || !track) return;
			const travel = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);
			gsap.to(track, {
				x: () => -travel(),
				ease: "none",
				scrollTrigger: {
					trigger: section,
					start: "top top",
					end: () => `+=${travel()}`,
					pin: true,
					scrub: 0.8,
					invalidateOnRefresh: true,
				},
			});
		});
		return () => media.revert();
	}, []);

	const nextCard = (direction = 1) => {
		haptic();
		setExitSide(direction);
		window.setTimeout(() => {
			setActiveIndex((current) => (current + 1) % projects.length);
			setExitSide(direction);
		}, 180);
	};

	const onDragEnd = (event, info) => {
		if (Math.abs(info.offset.x) < 70 && Math.abs(info.velocity.x) < 450) return;
		nextCard(Math.sign(info.offset.x || info.velocity.x) || 1);
	};

	return (
		<section
			id="projets"
			ref={sectionRef}
			className="pop-section section-projects overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
			data-pop-color="#2342FF"
		>
			<div className="projects-heading mx-auto flex max-w-[1440px] flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p className="mb-3 text-lg font-bold">Des idées devenues réalité</p>
					<h2 className="play-title text-[clamp(2.7rem,7vw,6.6rem)] leading-[0.94] tracking-[-0.06em]">
						Ce que j&apos;ai construit
					</h2>
				</div>
				<motion.span
					className="swipe-sticker inline-flex -rotate-6 rounded-full border-[3px] border-[#111] bg-pop-yellow px-4 py-3 text-sm font-extrabold text-[#111] shadow-pop"
					animate={{ rotate: [-6, 2, -6], y: [0, -4, 0] }}
					transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
				>
					<ArrowRight size={17} /> Swipe →
				</motion.span>
			</div>

			<div ref={trackRef} className="project-track hidden lg:flex">
				{projects.map((project, index) => (
					<ProjectCard
						key={project.slug}
						project={project}
						index={index}
						onOpen={onOpen}
						isTop
					/>
				))}
			</div>

			<div className="mobile-projects relative mx-auto mt-8 h-[610px] max-w-[540px] lg:hidden">
				<AnimatePresence initial={false} mode="sync">
					{Array.from({ length: Math.min(3, projects.length) }, (_, offset) => {
						const index = (activeIndex + offset) % projects.length;
						return (
							<ProjectCard
								key={projects[index].slug}
								project={projects[index]}
								index={index}
								onOpen={onOpen}
								isTop={offset === 0}
								stackOffset={offset}
								onDragEnd={onDragEnd}
								exitSide={exitSide}
							/>
						);
					})}
				</AnimatePresence>
			</div>

			<div className="mobile-project-controls mx-auto mt-4 flex max-w-[540px] items-center justify-between lg:hidden">
				<div className="flex gap-2" role="group" aria-label="Progression des projets">
					{projects.map((project, index) => (
						<span
							key={project.slug}
							className={`h-3 w-3 rounded-full border-2 border-[#111] ${index === activeIndex ? "bg-pop-yellow" : "bg-white"}`}
							aria-current={index === activeIndex ? "step" : undefined}
						/>
					))}
				</div>
				<button type="button" onClick={() => nextCard(1)} className="pop-button bg-white">
					Suivant <ArrowRight size={18} />
				</button>
			</div>

			<div className="mx-auto mt-8 flex max-w-[1440px] items-center justify-between gap-4">
				<p className="flex items-center gap-2 text-sm font-bold text-white">
					<Sparkles size={18} /> Clique une carte pour en savoir plus.
				</p>
				<a href="#moi" className="rounded-full border-[3px] border-white px-5 py-3 font-bold text-white transition-transform hover:-rotate-2">
					À propos de moi <ArrowDownRight className="inline" size={18} />
				</a>
			</div>
		</section>
	);
}
