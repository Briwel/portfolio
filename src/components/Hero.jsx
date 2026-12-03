import { profile } from "../data/content";
import Crosshair from "./Crosshair";
import Ticker from "./Ticker";

export default function Hero() {
	const fields = [
		{ key: "NOM", value: profile.name },
		{ key: "RÔLE", value: profile.shortRole },
		{ key: "BASE", value: profile.base },
		{ key: "DEPUIS", value: String(profile.experienceSince) },
		{ key: "LIVRABLES", value: "04 EN LIGNE" },
		{ key: "CONTACT", value: profile.email, href: `mailto:${profile.email}` },
	];

	return (
		<section
			id="intro"
			className="relative flex min-h-[100svh] flex-col justify-between pt-16"
		>
			<div className="wrap">
				<div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line py-2.5">
					<span className="label">PORTFOLIO / PLAN DE TRAVAIL</span>
					<span className="label hidden md:block">ÉCHELLE 1:1 · UNITÉS: PX</span>
					<span className="label">{profile.planNumber}</span>
					<span className="label hidden sm:block">{profile.revision}</span>
				</div>

				<div className="grid border-b border-line lg:grid-cols-12">
					<div className="relative py-10 lg:col-span-8 lg:border-r lg:border-line lg:py-16 lg:pr-10">
						<div
							className="rise flex items-center gap-3"
							style={{ "--delay": "80ms" }}
						>
							<Crosshair className="h-4 w-4 text-accent" />
							<span className="label-strong">
								DÉVELOPPEUR FULL-STACK — BÉNIN
							</span>
						</div>

						<h1 className="t-hero mt-6">
							<span
								className="rise block"
								style={{ "--delay": "140ms" }}
							>
								BRIWEL
							</span>
							<span
								className="rise block outline"
								style={{ "--delay": "220ms" }}
							>
								DODAHO
							</span>
						</h1>

						<p
							className="rise mt-6 max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg"
							style={{ "--delay": "320ms" }}
						>
							{profile.tagline}
						</p>

						<div className="ticks mt-8" aria-hidden="true" />
					</div>

					<aside className="relative pb-8 pt-8 lg:col-span-4 lg:pl-8 lg:pt-16">
						<div className="relative border border-line bg-sheet">
							<div className="hatch h-2 w-full border-b border-line" aria-hidden="true" />
							<div className="flex items-center justify-between border-b border-line px-4 py-2">
								<span className="label-strong">CARTOUCHE</span>
								<span className="label">ID. 01</span>
							</div>

							<dl className="divide-y divide-line px-4">
								{fields.map((field) => (
									<div
										key={field.key}
										className="flex items-baseline justify-between gap-4 py-2.5"
									>
										<dt className="label">{field.key}</dt>
										<dd className="dim break-all text-right">
											{field.href ? (
												<a
													href={field.href}
													className="underline decoration-line-soft underline-offset-[3px] transition-colors hover:text-accent"
												>
													{field.value}
												</a>
											) : (
												field.value
											)}
										</dd>
									</div>
								))}
							</dl>

							<div className="flex items-center justify-between border-t border-line px-4 py-3">
								<span className="label">PORTRAIT — FIG. 02</span>
								<span className="label">FEUILLE 03</span>
							</div>
						</div>

						<div className="mt-4 flex flex-wrap gap-2">
							<a href="#livrables" className="btn-primary">
								OUVRIR LES LIVRABLES
							</a>
							<a href={profile.cv} download className="btn">
								TÉLÉCHARGER LE CV
							</a>
						</div>

						<div className="mt-6 flex items-center justify-between">
							<div className="stamp">BON POUR EXÉCUTION</div>
							<Crosshair className="h-5 w-5 text-muted" />
						</div>
					</aside>
				</div>

				<div className="hidden items-center gap-3 py-6 md:flex" aria-hidden="true">
					<span className="label">0</span>
					<span className="relative h-px flex-1 bg-line">
						<span className="absolute -top-[3px] left-0 h-[7px] w-px bg-line" />
						<span className="absolute -top-[3px] right-0 h-[7px] w-px bg-line" />
						<span className="label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-bg px-3">
							CADRE DE COUVERTURE — ÉCHELLE 1:1 / UNITÉS: PX
						</span>
					</span>
					<span className="label">1440</span>
				</div>

				<div className="flex flex-wrap items-center justify-between gap-3 py-3">
					<span className="label">FIG. 01 — COUVERTURE / ÉDITION 2026</span>
					<a
						href="#livrables"
						className="group inline-flex items-center gap-2 label-strong"
					>
						DÉFILER — PLAN 02
						<span className="inline-grid h-5 w-5 place-items-center border border-line transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
							+
						</span>
					</a>
				</div>
			</div>

			<Ticker />
		</section>
	);
}
