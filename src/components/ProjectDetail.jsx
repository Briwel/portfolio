import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";
import { projects } from "../data/content";
import CoverMedia from "./CoverMedia";

export default function ProjectDetail({ project, origin, onClose, onNext }) {
	const panelRef = useRef(null);
	const center = {
		x: origin?.x ?? window.innerWidth / 2,
		y: origin?.y ?? window.innerHeight / 2,
	};
	const circle = `circle(150% at ${center.x}px ${center.y}px)`;
	const currentIndex = projects.findIndex((item) => item.slug === project.slug);
	const nextProject = projects[(currentIndex + 1) % projects.length];

	useEffect(() => {
		const previousFocus = document.activeElement;
		document.body.classList.add("dialog-open");
		window.dispatchEvent(new Event("bd:modal-open"));
		const timer = window.setTimeout(() => panelRef.current?.focus(), 100);
		const onKeyDown = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
				return;
			}
			if (event.key === "Tab") {
				const items = [...(panelRef.current?.querySelectorAll('a[href], button:not([disabled])') || [])];
				if (!items.length) return;
				if (event.shiftKey && document.activeElement === items[0]) {
					event.preventDefault();
					items.at(-1).focus();
				} else if (!event.shiftKey && document.activeElement === items.at(-1)) {
					event.preventDefault();
					items[0].focus();
				}
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => {
			window.clearTimeout(timer);
			window.removeEventListener("keydown", onKeyDown);
			document.body.classList.remove("dialog-open");
			window.dispatchEvent(new Event("bd:modal-close"));
			previousFocus?.focus?.();
		};
	}, [onClose]);

	const next = () => onNext(nextProject.slug, { x: center.x, y: center.y });

	return (
		<motion.div
			className="project-detail-backdrop"
			data-lenis-prevent
			initial={{ clipPath: `circle(0% at ${center.x}px ${center.y}px)` }}
			animate={{ clipPath: circle }}
			exit={{ clipPath: `circle(0% at ${center.x}px ${center.y}px)` }}
			transition={{ duration: 0.62, ease: [0.22, 0.78, 0.22, 1] }}
		>
			<motion.div
				ref={panelRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby="project-detail-title"
				tabIndex={-1}
				className="project-detail-panel"
				initial={{ opacity: 0, scale: 0.97, y: 20 }}
				animate={{ opacity: 1, scale: 1, y: 0 }}
				exit={{ opacity: 0, scale: 0.98, y: 10 }}
				transition={{ type: "spring", stiffness: 190, damping: 22, delay: 0.1 }}
			>
				<div className="project-detail-top">
					<p className="text-sm font-bold">{project.nature}</p>
					<button type="button" className="close-pop-button" onClick={onClose} aria-label="Fermer le projet">
						<X size={20} />
					</button>
				</div>

				<div className="mx-auto grid max-w-[1300px] gap-8 px-5 pb-12 pt-6 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-12 lg:pt-10">
					<div>
						<motion.div layoutId={`pop-project-${project.slug}`} className="detail-project-image">
							<CoverMedia project={project} className="h-full w-full" />
						</motion.div>
						<div className="mt-4 flex flex-wrap gap-2">
							{project.tech.length ? project.tech.map((tech) => (
								<span key={tech} className="tech-chip">{tech}</span>
							)) : <span className="tech-chip">Bientôt</span>}
						</div>
					</div>

					<div>
						<span className={`project-status ${project.state === "LIVRÉ" ? "status-online" : "status-soon"}`}>
							<span className="status-dot" /> {project.state === "LIVRÉ" ? "En ligne" : "Bientôt"}
						</span>
						<h1 id="project-detail-title" className="play-title mt-4 text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.94] tracking-[-0.06em]">
							{project.title}
						</h1>
						<p className="mt-2 text-lg font-bold">{project.subtitle}</p>
						<p className="mt-5 text-base leading-relaxed sm:text-lg">{project.description}</p>

						<h2 className="mt-7 text-xl font-extrabold">Ce que le projet propose</h2>
						<ul className="mt-3 space-y-3">
							{project.features.map((feature, index) => (
								<motion.li
									key={feature}
									className="flex items-start gap-3 text-sm leading-relaxed sm:text-base"
									initial={{ opacity: 0, x: -18 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ type: "spring", stiffness: 220, damping: 19, delay: 0.18 + index * 0.06 }}
								>
									<span className="feature-check"><Check size={14} /></span>
									{feature}
								</motion.li>
							))}
						</ul>

						<div className="mt-8 flex flex-wrap gap-3">
							{project.link && (
								<a href={project.link} target="_blank" rel="noopener noreferrer" className="pop-button bg-pop-blue text-white">
									Ouvrir le site <ArrowUpRight size={18} />
								</a>
							)}
							{!project.link && (
								<button type="button" className="pop-button bg-pop-blue text-white opacity-50" disabled title="Lien à venir">
									Ouvrir le site <ArrowUpRight size={18} />
								</button>
							)}
							{project.github && (
								<a href={project.github} target="_blank" rel="noopener noreferrer" className="pop-button bg-white">
									Voir le code <ArrowUpRight size={18} />
								</a>
							)}
							{!project.github && (
								<button type="button" className="pop-button bg-white opacity-50" disabled title="Lien à venir">
									Voir le code <ArrowUpRight size={18} />
								</button>
							)}
						</div>

						<button type="button" onClick={next} className="next-project-button mt-8">
							<ArrowLeft size={17} className="rotate-180" />
							Projet suivant : <strong>{nextProject.title}</strong>
						</button>
					</div>
				</div>
			</motion.div>
		</motion.div>
	);
}
