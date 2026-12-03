import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/content";
import CoverMedia from "./CoverMedia";
import Reveal from "./Reveal";

export default function Work({ onOpen }) {
	const [preview, setPreview] = useState(null);
	const finePointer = useRef(false);

	useEffect(() => {
		finePointer.current = window.matchMedia(
			"(hover: hover) and (pointer: fine)",
		).matches;
	}, []);

	const handleEnter = (event, index) => {
		if (!finePointer.current) return;
		setPreview({ index, x: event.clientX, y: event.clientY });
	};

	const handleMove = (event) => {
		if (!preview) return;
		setPreview((current) =>
			current ? { ...current, x: event.clientX, y: event.clientY } : current,
		);
	};

	const handleLeave = () => setPreview(null);

	return (
		<section id="projets" className="py-20 sm:py-28">
			<div className="wrap">
				<Reveal
					as="header"
					className="flex items-end justify-between gap-6 border-t border-line pt-6"
				>
					<div className="flex items-baseline gap-4 sm:gap-6">
						<span className="eyebrow">02</span>
						<h2 className="t-section">Projets sélectionnés</h2>
					</div>
					<span className="eyebrow hidden shrink-0 sm:block">
						{String(projects.length).padStart(2, "0")} réalisations
					</span>
				</Reveal>

				<div className="mt-10 border-t border-line sm:mt-14">
					{projects.map((project, index) => (
						<Reveal key={project.slug} delay={index * 60}>
							<a
								href={`/?projet=${project.slug}`}
								onClick={(event) => {
									event.preventDefault();
									onOpen(project.slug);
								}}
								onMouseEnter={(event) => handleEnter(event, index)}
								onMouseMove={handleMove}
								onMouseLeave={handleLeave}
								className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 border-b border-line py-7 transition-colors duration-300 hover:bg-surface sm:grid-cols-[3rem_1fr_minmax(0,15rem)_auto] sm:gap-6 sm:py-9"
							>
								<span className="eyebrow self-start pt-1">{project.index}</span>

								<span className="min-w-0">
									<span className="block font-display text-[clamp(1.7rem,4vw,3rem)] leading-none transition-[transform,color] duration-500 group-hover:translate-x-1 group-hover:text-accent">
										{project.title}
									</span>
									<span className="mt-2 block text-sm text-muted sm:hidden">
										{project.subtitle} — {project.category}
									</span>
								</span>

								<span className="hidden sm:block">
									<span className="block text-sm text-soft">{project.subtitle}</span>
									<span className="mt-1 block eyebrow">
										{project.tech.length ? project.tech.slice(0, 3).join(" · ") : project.category}
									</span>
								</span>

								<span className="flex items-center justify-end gap-3 sm:gap-4">
									{project.status && (
										<span className="hidden rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted sm:inline-block">
											{project.status}
										</span>
									)}
									<span className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink sm:h-11 sm:w-11">
										<ArrowUpRight
											className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45"
											strokeWidth={1.5}
										/>
									</span>
								</span>
							</a>
						</Reveal>
					))}
				</div>

				<Reveal className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
					<p className="max-w-lg text-sm leading-relaxed text-muted">
						Chaque projet part d'un problème concret : comprendre l'usage,
						poser une architecture simple, puis soigner l'expérience jusqu'au
						détail.
					</p>
					<a href="#contact" className="btn-ghost self-start">
						Un projet en tête ?
					</a>
				</Reveal>
			</div>

			{preview && (
				<div
					className="pointer-events-none fixed z-40 hidden lg:block"
					style={{
						left: preview.x,
						top: preview.y,
						transform: "translate(-50%, -50%)",
					}}
					aria-hidden="true"
				>
					<div className="-rotate-2 border border-line bg-surface p-3 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.45)]">
						<CoverMedia
							project={projects[preview.index]}
							className="aspect-[4/3] w-[280px]"
						/>
						<div className="mt-3 flex items-center justify-between eyebrow">
							<span>{projects[preview.index].category}</span>
							<span>
								{projects[preview.index].index} / 0{projects.length}
							</span>
						</div>
					</div>
				</div>
			)}
		</section>
	);
}
