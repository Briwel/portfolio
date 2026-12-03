import { ArrowDown } from "lucide-react";
import { profile } from "../data/content";
import Marquee from "./Marquee";

const facts = [
	{ label: "Basé au", value: "Bénin — GMT+1" },
	{ label: "Pratique depuis", value: "2021" },
	{ label: "Projets en ligne", value: "04" },
];

export default function Hero() {
	return (
		<section
			id="accueil"
			className="relative flex min-h-[100svh] flex-col justify-between pt-24 sm:pt-28"
		>
			<div className="wrap flex flex-1 flex-col">
				<div
					className="rise flex items-start justify-between gap-6 pt-4 eyebrow"
					style={{ "--delay": "40ms" }}
				>
					<span>Portfolio — Édition 2026</span>
					<span className="hidden text-right sm:block">Bénin · GMT+1</span>
				</div>

				<div className="grid flex-1 content-end gap-10 pb-14 pt-16 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-20 lg:pt-24">
					<div className="lg:col-span-8">
						<p className="eyebrow rise" style={{ "--delay": "80ms" }}>
							Développeur full-stack
						</p>
						<h1 className="t-hero mt-6">
							<span
								className="rise block"
								style={{ "--delay": "140ms" }}
							>
								Briwel
							</span>
							<span
								className="rise block italic"
								style={{ "--delay": "220ms" }}
							>
								DODAHO<span className="text-accent">.</span>
							</span>
						</h1>
						<p
							className="rise mt-8 flex items-center gap-4 font-display text-2xl italic text-muted sm:text-3xl"
							style={{ "--delay": "320ms" }}
						>
							<span className="h-px w-10 bg-line-strong" />
							{profile.role}
						</p>
					</div>

					<div className="lg:col-span-4">
						<p
							className="rise max-w-md text-base leading-relaxed text-soft sm:text-lg"
							style={{ "--delay": "240ms" }}
						>
							{profile.tagline}
						</p>

						<div
							className="rise mt-8 flex flex-wrap items-center gap-3"
							style={{ "--delay": "360ms" }}
						>
							<a href="#projets" className="btn-solid">
								Voir les projets
								<ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
							</a>
							<a href={profile.cv} download className="btn-ghost">
								Télécharger le CV
							</a>
						</div>

						<dl
							className="rise mt-10 border-t border-line"
							style={{ "--delay": "440ms" }}
						>
							{facts.map((fact) => (
								<div
									key={fact.label}
									className="flex items-baseline justify-between gap-4 border-b border-line py-3"
								>
									<dt className="eyebrow">{fact.label}</dt>
									<dd className="font-mono text-[10px] uppercase tracking-[0.14em] text-soft sm:text-[11px]">
										{fact.value}
									</dd>
								</div>
							))}
						</dl>
					</div>
				</div>
			</div>

			<div
				className="rise wrap flex items-center justify-between gap-6 pb-6 eyebrow"
				style={{ "--delay": "520ms" }}
			>
				<span className="flex items-center gap-2">
					<span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
					Briwel DODAHO — {profile.location}
				</span>
				<a
					href="#projets"
					className="group inline-flex items-center gap-2 transition-colors duration-300 hover:text-ink"
				>
					Défiler
					<ArrowDown
						className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
						strokeWidth={1.5}
					/>
				</a>
			</div>

			<Marquee />
		</section>
	);
}
