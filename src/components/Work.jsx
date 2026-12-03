import { useEffect, useRef, useState } from "react";
import { projects } from "../data/content";
import CoverMedia from "./CoverMedia";
import Reveal from "./Reveal";

const COLUMNS =
	"lg:grid-cols-[3.5rem_minmax(0,1.8fr)_minmax(0,1.1fr)_minmax(0,1.4fr)_8.5rem_4rem]";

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
		<section id="livrables" className="border-t border-line py-14 sm:py-20">
			<div className="wrap">
				<div className="border-t-2 border-ink pt-3">
					<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
						<div className="flex items-baseline gap-3 sm:gap-5">
							<span className="label-strong">PLAN 02</span>
							<h2 className="t-title">LIVRABLES</h2>
						</div>
						<span className="label pb-1">
							{String(projects.length).padStart(2, "0")} ÉLÉMENTS — ÉCHELLE 1:1
						</span>
					</div>
					<div className="ticks mt-3" aria-hidden="true" />
				</div>

				<div className="mt-8">
					<div
						className={`hidden border-b border-line pb-2 lg:grid ${COLUMNS} gap-4`}
					>
						<span className="label">N°</span>
						<span className="label">DÉSIGNATION</span>
						<span className="label">NATURE</span>
						<span className="label">TECHNIQUES</span>
						<span className="label">ÉTAT</span>
						<span className="label text-right">OUVRIR</span>
					</div>

					{projects.map((project, index) => (
						<Reveal key={project.slug} delay={index * 50}>
							<a
								href={`/?projet=${project.slug}`}
								onClick={(event) => {
									event.preventDefault();
									onOpen(project.slug);
								}}
								onMouseEnter={(event) => handleEnter(event, index)}
								onMouseMove={handleMove}
								onMouseLeave={handleLeave}
								className={`group grid cursor-crosshair grid-cols-[2.5rem_minmax(0,1fr)_2.75rem] items-center gap-3 border-b border-line py-4 transition-colors duration-150 hover:bg-ink hover:text-bg lg:items-center lg:gap-4 ${COLUMNS}`}
							>
								<span className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-70">
									{project.index}
								</span>

								<span className="min-w-0">
									<span className="block truncate font-display text-xl uppercase leading-none sm:text-2xl">
										{project.title}
									</span>
									<span className="label mt-1.5 block opacity-70 lg:hidden">
										{project.nature}
									</span>
								</span>

								<span className="label hidden opacity-80 lg:block">
									{project.nature}
								</span>

								<span className="label hidden opacity-80 lg:block">
									{project.tech.length ? project.tech.join(" / ") : "—"}
								</span>

								<span className="hidden lg:block">
									<span
										className={`inline-block border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] ${
											project.state === "LIVRÉ"
												? "border-current"
												: "border-dashed border-current"
										}`}
									>
										{project.state}
									</span>
								</span>

								<span className="grid h-8 w-8 justify-self-end place-items-center border border-current text-base leading-none">
									+
								</span>
							</a>
						</Reveal>
					))}
				</div>

				<div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<p className="max-w-xl text-sm leading-relaxed text-ink-2">
						Chaque livrable part d'un problème concret : comprendre l'usage,
						poser une architecture simple, puis soigner l'expérience jusqu'au
						détail.
					</p>
					<a href="#contact" className="btn self-start">
						OUVRIR UN DOSSIER
					</a>
				</div>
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
					<div className="w-[320px] border border-line bg-sheet p-2 shadow-[10px_10px_0_0_var(--line-soft)]">
						<div className="flex items-center justify-between border-b border-line px-1 pb-1.5">
							<span className="label">DÉTAIL A</span>
							<span className="label">
								{projects[preview.index].index} / 04
							</span>
						</div>
						<CoverMedia
							project={projects[preview.index]}
							className="mt-2 aspect-[4/3] w-full border border-line"
						/>
						<div className="flex items-center justify-between px-1 pt-2">
							<span className="label">{projects[preview.index].nature}</span>
							<span className="label">ÉCH. 1:2</span>
						</div>
					</div>
				</div>
			)}
		</section>
	);
}
