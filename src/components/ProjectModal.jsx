import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { projects } from "../data/content";
import CoverMedia from "./CoverMedia";

export default function ProjectModal({ project, onClose, onNext }) {
	const panelRef = useRef(null);

	useEffect(() => {
		const previouslyFocused = document.activeElement;
		document.body.classList.add("modal-open");
		// Focus sur le panneau (tabIndex -1) : le dialogue est annoncé sans
		// afficher d'anneau de focus sur le bouton de fermeture.
		const focusTimer = window.setTimeout(() => panelRef.current?.focus(), 80);

		const getFocusable = () =>
			Array.from(
				panelRef.current?.querySelectorAll(
					'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
				) || [],
			);

		const onKeyDown = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
				return;
			}
			if (event.key !== "Tab") return;
			const focusable = getFocusable();
			if (!focusable.length) return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => {
			window.clearTimeout(focusTimer);
			window.removeEventListener("keydown", onKeyDown);
			document.body.classList.remove("modal-open");
			previouslyFocused?.focus?.();
		};
	}, [onClose]);

	useEffect(() => {
		if (panelRef.current) panelRef.current.scrollTop = 0;
	}, [project.slug]);

	const currentIndex = projects.findIndex((item) => item.slug === project.slug);
	const nextProject = projects[(currentIndex + 1) % projects.length];

	return (
		<motion.div
			className="fixed inset-0 z-[80]"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.3 }}
		>
			<div
				className="absolute inset-0 bg-[color:var(--overlay)]"
				onClick={onClose}
				aria-hidden="true"
			/>

			<motion.div
				ref={panelRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby="project-modal-title"
				tabIndex={-1}
				className="absolute inset-y-0 right-0 flex w-full max-w-[680px] flex-col overflow-y-auto bg-canvas shadow-2xl focus:outline-none"
				initial={{ x: "100%" }}
				animate={{ x: 0 }}
				exit={{ x: "100%" }}
				transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
			>
				<div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-canvas px-5 py-4 sm:px-10">
					<span className="eyebrow">
						Projet {project.index} / 0{projects.length}
					</span>
					<button
						type="button"
						onClick={onClose}
						className="icon-btn"
						aria-label="Fermer le projet"
					>
						<X className="h-4 w-4" strokeWidth={1.5} />
					</button>
				</div>

				<div className="px-5 pb-14 pt-8 sm:px-10 sm:pt-10">
					<p className="eyebrow">{project.category}</p>
					<h2
						id="project-modal-title"
						className="mt-3 font-display text-4xl leading-none tracking-tight sm:text-6xl"
					>
						{project.title}
					</h2>
					<p className="mt-3 font-display text-xl italic text-muted">
						{project.subtitle}
					</p>

					<CoverMedia
						project={project}
						className="mt-8 aspect-[16/10] w-full border border-line"
						sizes="(max-width: 680px) 100vw, 680px"
					/>

					{project.status && (
						<p className="mt-4 inline-block rounded-full border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
							{project.status}
						</p>
					)}

					<p className="mt-8 text-base leading-relaxed text-soft sm:text-lg">
						{project.description}
					</p>

					{project.features.length > 0 && (
						<>
							<h3 className="eyebrow mt-10 border-t border-line pt-6">
								Fonctionnalités clés
							</h3>
							<ul className="mt-4 space-y-3">
								{project.features.map((feature) => (
									<li
										key={feature}
										className="flex items-start gap-3 text-sm leading-relaxed text-soft sm:text-base"
									>
										<span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
										{feature}
									</li>
								))}
							</ul>
						</>
					)}

					{project.tech.length > 0 && (
						<>
							<h3 className="eyebrow mt-10 border-t border-line pt-6">Stack</h3>
							<ul className="mt-4 flex flex-wrap gap-2">
								{project.tech.map((tech) => (
									<li
										key={tech}
										className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-soft"
									>
										{tech}
									</li>
								))}
							</ul>
						</>
					)}

					<div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-8">
						{project.link && (
							<a
								href={project.link}
								target="_blank"
								rel="noopener noreferrer"
								className="btn-solid"
							>
								Voir le site
								<ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
							</a>
						)}
						{project.github && (
							<a
								href={project.github}
								target="_blank"
								rel="noopener noreferrer"
								className="btn-ghost"
							>
								Code source
								<Github className="h-3.5 w-3.5" strokeWidth={1.5} />
							</a>
						)}
						{!project.link && !project.github && (
							<p className="text-sm text-muted">
								Lien et dépôt disponibles prochainement.
							</p>
						)}
					</div>
				</div>

				<div className="mt-auto border-t border-line">
					<button
						type="button"
						onClick={() => onNext(nextProject.slug)}
						className="group flex w-full items-center justify-between gap-4 px-5 py-6 text-left sm:px-10"
					>
						<span>
							<span className="eyebrow block">Projet suivant</span>
							<span className="mt-2 block font-display text-2xl transition-colors duration-300 group-hover:text-accent sm:text-3xl">
								{nextProject.title}
							</span>
						</span>
						<span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
							<ArrowRight className="h-4 w-4" strokeWidth={1.5} />
						</span>
					</button>
				</div>
			</motion.div>
		</motion.div>
	);
}
