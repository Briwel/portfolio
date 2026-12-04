import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { projects } from "../data/content";
import CornerMarks from "./CornerMarks";
import CoverMedia from "./CoverMedia";

export default function ProjectSheet({ project, onClose, onNext }) {
	const panelRef = useRef(null);

	useEffect(() => {
		const previouslyFocused = document.activeElement;
		document.body.classList.add("modal-open");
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

	const specs = [
		{ key: "NATURE", value: project.nature },
		{ key: "ÉTAT", value: project.state },
		{
			key: "TECHNIQUES",
			value: project.tech.length ? `${project.tech.length} OUTILS` : "—",
		},
		{ key: "RÉF.", value: `LIV-${project.index}` },
	];

	return (
		<motion.div
			className="fixed inset-0 z-[80] overflow-y-auto bg-[color:var(--overlay)] p-3 backdrop-blur-sm sm:p-6"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.2 }}
		>
			<motion.div
				ref={panelRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby="dossier-title"
				tabIndex={-1}
				className="relative mx-auto my-2 w-full max-w-5xl border border-line bg-sheet shadow-[14px_14px_0_0_var(--line-soft)] focus:outline-none sm:my-6"
				initial={{ opacity: 0, y: 18 }}
				animate={{ opacity: 1, y: 0 }}
				exit={{ opacity: 0, y: 14 }}
				transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
			>
				<CornerMarks />

				<div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-6">
					<span className="label-strong">
						DOSSIER / LIVRABLE {project.index}
					</span>
					<div className="flex items-center gap-3">
						<span className="label hidden sm:block">FERMER — ÉCHAP</span>
						<button
							type="button"
							onClick={onClose}
							className="icon-btn"
							aria-label="Fermer le dossier"
						>
							<X className="h-4 w-4" strokeWidth={1.5} />
						</button>
					</div>
				</div>

				<div className="grid lg:grid-cols-12">
					<div className="px-4 py-6 sm:px-6 lg:col-span-7 lg:border-r lg:border-line">
						<CoverMedia
							project={project}
							className="mb-6 aspect-[16/10] w-full border border-line lg:hidden"
						/>
						<p className="label">NATURE — {project.nature}</p>
						<h2
							id="dossier-title"
							className="mt-2 font-display text-4xl uppercase leading-[0.92] sm:text-6xl"
						>
							{project.title}
						</h2>
						<p className="dim mt-3">{project.subtitle}</p>

						<p className="mt-6 text-base leading-relaxed text-ink-2">
							{project.description}
						</p>

						{project.features.length > 0 && (
							<div className="mt-8">
								<p className="label border-b border-line pb-2">
									FONCTIONNALITÉS CLÉS
								</p>
								<ol>
									{project.features.map((feature, index) => (
										<li
											key={feature}
											className="flex gap-4 border-b border-line py-3"
										>
											<span className="font-mono text-[10px] tracking-[0.12em] text-accent">
												{String(index + 1).padStart(2, "0")}
											</span>
											<span className="text-sm leading-relaxed text-ink-2">
												{feature}
											</span>
										</li>
									))}
								</ol>
							</div>
						)}

						{project.tech.length > 0 && (
							<div className="mt-6">
								<p className="label">TECHNIQUES</p>
								<ul className="mt-3 flex flex-wrap gap-2">
									{project.tech.map((tech) => (
										<li
											key={tech}
											className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-2"
										>
											{tech}
										</li>
									))}
								</ul>
							</div>
						)}

						<div className="mt-8 flex flex-wrap gap-2">
							{project.link && (
								<a
									href={project.link}
									target="_blank"
									rel="noopener noreferrer"
									className="btn-primary"
								>
									OUVRIR LE SITE
								</a>
							)}
							{project.github && (
								<a
									href={project.github}
									target="_blank"
									rel="noopener noreferrer"
									className="btn"
								>
									VOIR LE CODE
								</a>
							)}
							{!project.link && !project.github && (
								<p className="label">
									SITE ET DÉPÔT DISPONIBLES PROCHAINEMENT
								</p>
							)}
						</div>
					</div>

					<div className="border-t border-line px-4 py-6 sm:px-6 lg:col-span-5 lg:border-t-0 lg:border-line">
						<motion.div
							layoutId={`project-visual-${project.slug}`}
							className="hidden aspect-[4/3] w-full border border-line lg:block"
						>
							<CoverMedia project={project} className="h-full w-full" />
						</motion.div>

						<dl className="mt-4 border-t border-line">
							{specs.map((spec) => (
								<div
									key={spec.key}
									className="flex items-baseline justify-between gap-4 border-b border-line py-2.5"
								>
									<dt className="label">{spec.key}</dt>
									<dd className="dim text-right">{spec.value}</dd>
								</div>
							))}
						</dl>

						{project.status && (
							<p className="mt-4 label text-accent">{project.status}</p>
						)}

						<div className="mt-5 border border-line p-3">
							<p className="label">LIVRABLE SUIVANT</p>
							<button
								type="button"
								onClick={() => onNext(nextProject.slug)}
								className="group mt-2 flex w-full items-center justify-between gap-3 text-left"
							>
								<span className="font-display text-lg uppercase leading-none transition-colors duration-200 group-hover:text-accent">
									{nextProject.title}
								</span>
								<span className="grid h-7 w-7 shrink-0 place-items-center border border-current text-sm leading-none transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
									+
								</span>
							</button>
						</div>
					</div>
				</div>

				<div className="grid grid-cols-2 border-t border-line sm:grid-cols-4">
					{[
						{ key: "AUTEUR", value: "BRIWEL DODAHO" },
						{ key: "PLAN", value: "PORTFOLIO" },
						{ key: "RÉVISION", value: "A — 2026.12" },
						{
							key: "FEUILLE",
							value: `${project.index} / 0${projects.length}`,
						},
					].map((cell) => (
						<div
							key={cell.key}
							className="border-b border-r border-line px-3 py-2 last:border-r-0 sm:border-b-0"
						>
							<p className="label">{cell.key}</p>
							<p className="dim mt-1">{cell.value}</p>
						</div>
					))}
				</div>
			</motion.div>
		</motion.div>
	);
}
