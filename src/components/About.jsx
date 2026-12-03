import { ArrowUpRight, Download } from "lucide-react";
import { approach, profile, stack, stats } from "../data/content";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

export default function About() {
	return (
		<section id="apropos" className="border-t border-line py-20 sm:py-28">
			<div className="wrap">
				<Reveal
					as="header"
					className="flex items-end justify-between gap-6"
				>
					<div className="flex items-baseline gap-4 sm:gap-6">
						<span className="eyebrow">03</span>
						<h2 className="t-section">À propos</h2>
					</div>
					<span className="eyebrow hidden shrink-0 sm:block">
						{profile.name}
					</span>
				</Reveal>

				<div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
					<div className="lg:col-span-7">
						<Reveal>
							<p className="t-kicker">
								Je transforme des idées complexes en produits numériques{" "}
								<em>clairs</em>, <em>rapides</em> et <em>durables</em>, avec une
								exigence simple : <em className="text-accent">faire juste</em>.
							</p>
						</Reveal>

						<Reveal
							delay={80}
							className="mt-8 space-y-5 text-base leading-relaxed text-soft sm:text-lg"
						>
							<p>{profile.bio}</p>
							<p>
								Mon terrain : le web et le mobile, du modèle de données à la
								dernière animation. J'aime les interfaces sobres, les
								architectures simples et les produits qui tiennent dans la
								durée.
							</p>
						</Reveal>

						<Reveal
							delay={140}
							className="mt-10 border-l-2 border-accent pl-5"
						>
							<p className="font-display text-xl italic leading-snug sm:text-2xl">
								« {profile.quote} »
							</p>
						</Reveal>

						<Reveal delay={200} className="mt-10 flex flex-wrap gap-3">
							<a href={profile.cv} download className="btn-solid">
								Télécharger le CV
								<Download className="h-3.5 w-3.5" strokeWidth={1.5} />
							</a>
							<a href="#contact" className="btn-ghost">
								Discuter d'un projet
								<ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
							</a>
						</Reveal>
					</div>

					<div className="lg:col-span-5">
						<Reveal>
							<div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
								<img
									src={profile.photo}
									alt="Portrait de Briwel DODAHO"
									loading="lazy"
									decoding="async"
									className="h-full w-full object-cover object-[50%_18%] grayscale"
								/>
								<div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 pt-24">
									<p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
										Portrait
									</p>
									<p className="mt-1 font-display text-xl text-white">
										{profile.name}
									</p>
								</div>
							</div>
							<div className="mt-4 flex items-center justify-between eyebrow">
								<span>{profile.role}</span>
								<span>{profile.location}</span>
							</div>
						</Reveal>

						<Reveal
							delay={120}
							className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6"
						>
							{stats.map((stat) => (
								<div key={stat.label}>
									<p className="font-display text-4xl leading-none sm:text-5xl">
										<CountUp to={stat.value} />
										<span className="text-accent">{stat.suffix}</span>
									</p>
									<p className="mt-2 text-xs leading-snug text-muted sm:text-sm">
										{stat.label}
									</p>
								</div>
							))}
						</Reveal>
					</div>
				</div>

				<Reveal className="mt-20 border-t border-line pt-10">
					<div className="grid gap-10 sm:grid-cols-3">
						{approach.map((item) => (
							<div key={item.number}>
								<span className="eyebrow">{item.number}</span>
								<h3 className="mt-3 font-display text-2xl">{item.title}</h3>
								<p className="mt-3 text-sm leading-relaxed text-muted">
									{item.text}
								</p>
							</div>
						))}
					</div>
				</Reveal>

				<Reveal className="mt-16 border-t border-line pt-10">
					<div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
						{stack.map((group) => (
							<div key={group.group}>
								<h3 className="eyebrow">{group.group}</h3>
								<ul className="mt-4 space-y-2.5">
									{group.items.map((item) => (
										<li
											key={item}
											className="flex items-center gap-2.5 text-sm text-soft"
										>
											<span className="h-px w-3 bg-line-strong" />
											{item}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</Reveal>
			</div>
		</section>
	);
}
