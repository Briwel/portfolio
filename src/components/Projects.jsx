import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/content";
import CoverMedia from "./CoverMedia";

gsap.registerPlugin(ScrollTrigger);

const cardColors = ["#FFFFFF", "#FF9F1C", "#FF5C8A", "#00D18F"];
const SWIPE_DISTANCE_THRESHOLD = 65;
const SWIPE_VELOCITY_THRESHOLD = 350;

function haptic() {
	if ("vibrate" in navigator) navigator.vibrate(10);
}

function useIsDesktop() {
	const [isDesktop, setIsDesktop] = useState(() =>
		typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true,
	);

	useEffect(() => {
		const media = window.matchMedia("(min-width: 1024px)");
		const onChange = (event) => setIsDesktop(event.matches);
		setIsDesktop(media.matches);
		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, []);

	return isDesktop;
}

function CardInner({ project }) {
	const online = project.state === "LIVRÉ";

	return (
		<>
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
		</>
	);
}

function DesktopProjectCard({ project, index, onOpen }) {
	return (
		<button
			type="button"
			onClick={(event) => onOpen(project.slug, { x: event.clientX, y: event.clientY })}
			className="project-card project-card-active"
			style={{ "--card-color": cardColors[index % cardColors.length] }}
			data-cursor="project"
		>
			<CardInner project={project} />
		</button>
	);
}

const mobileCardVariants = {
	initial: {
		scale: 0.88,
		y: 34,
		opacity: 0,
	},
	exit: (direction) => ({
		x: direction * Math.max(540, (typeof window !== "undefined" ? window.innerWidth : 480) + 180),
		opacity: 0,
		transition: {
			duration: 0.28,
			ease: [0.22, 1, 0.36, 1],
		},
	}),
};

function clampRotation(value) {
	return Math.max(-20, Math.min(20, value));
}

function MobileProjectCard({ project, index, stackOffset, isTop, onOpen, onSwipe, exitSide }) {
	const x = useMotionValue(0);
	const targetBaseRotate = stackOffset ? (stackOffset % 2 ? 2 : -2) : 0;
	const baseRotate = useMotionValue(targetBaseRotate);
	const totalRotate = useTransform([x, baseRotate], ([latestX, latestBase]) =>
		clampRotation(latestBase + (latestX / 240) * 14),
	);
	const didDragRef = useRef(false);

	useEffect(() => {
		const controls = animate(baseRotate, targetBaseRotate, {
			type: "spring",
			stiffness: 320,
			damping: 28,
			mass: 0.9,
		});
		return () => controls.stop();
	}, [targetBaseRotate, baseRotate]);

	const handleDragStart = () => {
		didDragRef.current = false;
	};

	const handleDrag = (_, info) => {
		if (Math.abs(info.offset.x) > 8) didDragRef.current = true;
	};

	const handleDragEnd = (_, info) => {
		const farEnough = Math.abs(info.offset.x) >= SWIPE_DISTANCE_THRESHOLD;
		const fastEnough = Math.abs(info.velocity.x) >= SWIPE_VELOCITY_THRESHOLD;
		if (!farEnough && !fastEnough) return;
		didDragRef.current = true;
		const throwDirection = Math.sign(info.offset.x || info.velocity.x) || -1;
		onSwipe(throwDirection);
	};

	const handleClick = (event) => {
		if (didDragRef.current) {
			didDragRef.current = false;
			event.preventDefault();
			return;
		}
		onOpen(project.slug, { x: event.clientX, y: event.clientY });
	};

	const Tag = isTop ? motion.button : motion.div;

	return (
		<Tag
			type={isTop ? "button" : undefined}
			tabIndex={isTop ? 0 : -1}
			aria-hidden={!isTop || undefined}
			onClick={isTop ? handleClick : undefined}
			drag={isTop ? "x" : false}
			dragDirectionLock
			dragSnapToOrigin
			dragElastic={0.85}
			dragTransition={{ bounceStiffness: 340, bounceDamping: 28 }}
			onDragStart={isTop ? handleDragStart : undefined}
			onDrag={isTop ? handleDrag : undefined}
			onDragEnd={isTop ? handleDragEnd : undefined}
			whileDrag={isTop ? { scale: 1.02 } : undefined}
			variants={mobileCardVariants}
			initial="initial"
			animate={{
				scale: 1 - stackOffset * 0.045,
				y: stackOffset * 12,
				opacity: 1 - stackOffset * 0.12,
			}}
			exit="exit"
			custom={exitSide}
			transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.9 }}
			className={`project-card ${isTop ? "project-card-active" : "project-card-under"}`}
			style={{
				"--card-color": cardColors[index % cardColors.length],
				zIndex: 5 - stackOffset,
				x,
				rotate: totalRotate,
			}}
			data-cursor="project"
		>
			<CardInner project={project} />
		</Tag>
	);
}

export default function Projects({ onOpen }) {
	const sectionRef = useRef(null);
	const trackRef = useRef(null);
	const isDesktop = useIsDesktop();
	const [activeIndex, setActiveIndex] = useState(0);
	const [exitSide, setExitSide] = useState(-1);

	useEffect(() => {
		if (!isDesktop) return undefined;
		const section = sectionRef.current;
		const track = trackRef.current;
		if (!section || !track) return undefined;

		const ctx = gsap.context(() => {
			const travel = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);
			gsap.to(track, {
				x: () => -travel(),
				ease: "none",
				scrollTrigger: {
					trigger: section,
					start: "top top",
					end: () => `+=${travel()}`,
					pin: true,
					scrub: 0.35,
					anticipatePin: 1,
					invalidateOnRefresh: true,
				},
			});
		}, section);

		let active = true;
		document.fonts?.ready.then(() => {
			if (active) ScrollTrigger.refresh();
		});

		return () => {
			active = false;
			ctx.revert();
		};
	}, [isDesktop]);

	const handleSwipe = (throwDirection) => {
		haptic();
		setExitSide(throwDirection);
		const step = throwDirection < 0 ? 1 : -1;
		setActiveIndex((current) => (current + step + projects.length) % projects.length);
	};

	const goToProject = (targetIndex) => {
		if (targetIndex === activeIndex) return;
		haptic();
		const direction = targetIndex > activeIndex ? -1 : 1;
		setExitSide(direction);
		setActiveIndex(targetIndex);
	};

	const nextCard = () => handleSwipe(-1);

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

			{isDesktop ? (
				<div ref={trackRef} className="project-track flex">
					{projects.map((project, index) => (
						<DesktopProjectCard
							key={project.slug}
							project={project}
							index={index}
							onOpen={onOpen}
						/>
					))}
				</div>
			) : (
				<>
					<div className="mobile-projects relative mx-auto mt-8 h-[610px] max-w-[540px]">
						<AnimatePresence initial={false} mode="sync" custom={exitSide}>
							{Array.from({ length: Math.min(3, projects.length) }, (_, offset) => {
								const index = (activeIndex + offset) % projects.length;
								return (
									<MobileProjectCard
										key={projects[index].slug}
										project={projects[index]}
										index={index}
										onOpen={onOpen}
										isTop={offset === 0}
										stackOffset={offset}
										onSwipe={handleSwipe}
										exitSide={exitSide}
									/>
								);
							})}
						</AnimatePresence>
					</div>

					<div className="mobile-project-controls mx-auto mt-4 flex max-w-[540px] items-center justify-between">
						<div className="flex gap-2" role="group" aria-label="Progression des projets">
							{projects.map((project, index) => (
								<button
									key={project.slug}
									type="button"
									onClick={() => goToProject(index)}
									className={`h-3.5 w-3.5 rounded-full border-2 border-[#111] transition-transform active:scale-90 ${index === activeIndex ? "scale-110 bg-pop-yellow" : "bg-white"}`}
									aria-label={`Afficher ${project.title}`}
									aria-current={index === activeIndex ? "step" : undefined}
								/>
							))}
						</div>
						<button type="button" onClick={nextCard} className="pop-button bg-white">
							Suivant <ArrowRight size={18} />
						</button>
					</div>
				</>
			)}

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
