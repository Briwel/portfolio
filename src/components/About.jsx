import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { approach, profile, stack, stats } from "../data/content";
import CornerMarks from "./CornerMarks";
import CountUp from "./CountUp";
import Crosshair from "./Crosshair";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

function LitParagraph({ text }) {
	return (
		<p className="profile-copy">
			{text.split(/(\s+)/).map((part, index) =>
				/\s+/.test(part) ? (
					part
				) : (
					<span className="profile-word" key={`${part}-${index}`}>{part}</span>
				),
			)}
		</p>
	);
}

export default function About() {
	const profileRef = useRef(null);

	useEffect(() => {
		const root = profileRef.current;
		if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const ctx = gsap.context(() => {
			gsap.utils.toArray(".profile-copy", root).forEach((paragraph) => {
				gsap.fromTo(
					paragraph.querySelectorAll(".profile-word"),
					{ color: getComputedStyle(document.documentElement).getPropertyValue("--muted").trim() },
					{
						color: getComputedStyle(document.documentElement).getPropertyValue("--ink").trim(),
						stagger: 0.035,
						ease: "none",
						scrollTrigger: {
							trigger: paragraph,
							start: "top 82%",
							end: "bottom 42%",
							scrub: 0.6,
						},
					},
				);
			});
			const portrait = root.querySelector(".profile-photo");
			if (portrait) {
				gsap.fromTo(
					portrait,
					{ clipPath: "inset(12% 12% 12% 12%)" },
					{
						clipPath: "inset(0% 0% 0% 0%)",
						scrollTrigger: {
							trigger: portrait,
							start: "top 85%",
							end: "bottom 45%",
							scrub: 0.7,
						},
					},
				);
			}
		}, root);
		return () => ctx.revert();
	}, []);

	return (
		<section id="profil" ref={profileRef} className="border-t border-line py-20 sm:py-28">
			<div className="wrap">
				<div className="border-t border-line pt-4">
					<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
						<div className="flex items-baseline gap-3 sm:gap-5">
							<span className="label-strong">03 / HORS-CHAMP</span>
							<h2 className="t-title">PROFIL</h2>
						</div>
						<span className="label pb-1">
							FIG. 02 — NOTE D'INTENTION / ÉCHELLE 1:1
						</span>
					</div>
				</div>

				<div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
					<div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
						<Reveal>
							<figure className="relative border border-line bg-sheet p-3">
								<CornerMarks />
								<div className="relative overflow-hidden border border-line">
									<img
										src={profile.photo}
										alt={`Portrait de ${profile.name}`}
										loading="lazy"
										decoding="async"
										className="profile-photo aspect-[4/5] w-full object-cover object-[50%_18%] grayscale contrast-[1.15]"
									/>
									<Crosshair className="absolute right-2 top-2 h-5 w-5 text-white" />
									<span className="absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white">
										FIG. 02
									</span>
								</div>
								<figcaption className="mt-3 flex items-center justify-between">
									<span className="label">PORTRAIT — BRIWEL DODAHO</span>
									<span className="label">ÉCHELLE 1:1</span>
								</figcaption>
							</figure>
						</Reveal>

						<Reveal
							delay={80}
							className="mt-4 grid grid-cols-3 border border-line bg-sheet"
						>
							{stats.map((stat, index) => (
								<div
									key={stat.label}
									className={`p-3 ${index < stats.length - 1 ? "border-r border-line" : ""}`}
								>
									<p className="font-display text-2xl leading-none sm:text-3xl">
										<CountUp to={stat.value} />
										<span className="text-accent">{stat.suffix}</span>
									</p>
									<p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-muted sm:text-[9px]">
										{stat.label}
									</p>
								</div>
							))}
						</Reveal>

						<Reveal delay={140} className="mt-4 flex flex-wrap gap-2">
							<a href={profile.cv} download className="btn-primary">
								TÉLÉCHARGER LE CV
							</a>
							<a href="#contact" className="btn">
								OUVRIR UN DOSSIER
							</a>
						</Reveal>
					</div>

					<div className="lg:col-span-7">
						<Reveal>
							<p className="t-statement">
								Je transforme des idées complexes en produits numériques{" "}
								<span className="text-accent">
									clairs, rapides et durables.
								</span>
							</p>
						</Reveal>

						<Reveal
							delay={60}
							className="mt-5 space-y-4 text-base leading-relaxed text-ink-2"
						>
							<LitParagraph text={profile.bio} />
							<LitParagraph text={profile.intro} />
						</Reveal>

						<Reveal delay={120} className="mt-8 border-t border-line pt-4">
							<p className="label">EXIGENCES / MÉTHODE</p>
							<ul className="mt-3 grid gap-px bg-line sm:grid-cols-3">
								{approach.map((item) => (
									<li key={item.number} className="bg-sheet p-4">
										<div className="flex items-center justify-between">
											<span className="label">EXIGENCE {item.number}</span>
											<span className="grid h-4 w-4 place-items-center border border-line font-mono text-[9px] text-accent">
												✓
											</span>
										</div>
										<h3 className="mt-2 font-display text-lg uppercase leading-none">
											{item.title}
										</h3>
										<p className="mt-2 text-sm leading-relaxed text-ink-2">
											{item.text}
										</p>
									</li>
								))}
							</ul>
						</Reveal>

						<Reveal delay={180} className="mt-8 border-t border-line pt-4">
							<p className="label">NOMENCLATURE TECHNIQUE</p>
							<div className="mt-3 grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-5">
								{stack.map((group) => (
									<div key={group.group} className="bg-sheet p-4">
										<p className="label-strong">{group.group}</p>
										<ul className="mt-2.5 space-y-1.5">
											{group.items.map((item) => (
												<li
													key={item}
													className="flex items-baseline gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2"
												>
													<span className="text-accent">+</span>
													{item}
												</li>
											))}
										</ul>
									</div>
								))}
							</div>
						</Reveal>
					</div>
				</div>
			</div>
		</section>
	);
}
