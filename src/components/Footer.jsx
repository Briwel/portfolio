import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { profile } from "../data/content";

function useLocalTime() {
	const [time, setTime] = useState("");

	useEffect(() => {
		const format = () =>
			new Intl.DateTimeFormat("fr-FR", {
				hour: "2-digit",
				minute: "2-digit",
				timeZone: "Africa/Porto-Novo",
			}).format(new Date());

		setTime(format());
		const interval = window.setInterval(() => setTime(format()), 30_000);
		return () => window.clearInterval(interval);
	}, []);

	return time;
}

export default function Footer() {
	const time = useLocalTime();

	return (
		<footer className="border-t border-line">
			<div className="wrap pb-10 pt-16 sm:pt-20">
				<div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
					<div>
						<p className="eyebrow">Briwel DODAHO — Portfolio 2026</p>
						<p className="t-contact mt-4">
							Travaillons{" "}
							<span className="italic text-accent">ensemble.</span>
						</p>
						<a
							href={`mailto:${profile.email}`}
							className="link-underline mt-6 inline-block text-lg text-soft sm:text-xl"
						>
							{profile.email}
						</a>
					</div>

					<div className="flex flex-wrap items-center gap-x-8 gap-y-4 eyebrow">
						<a
							href="#accueil"
							className="group inline-flex items-center gap-2 text-ink"
						>
							Haut de page
							<ArrowUp
								className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-1"
								strokeWidth={1.5}
							/>
						</a>
						<a href={profile.cv} download className="transition-colors duration-300 hover:text-ink">
							CV
						</a>
						<span className="tabular-nums">
							{time} — Bénin
						</span>
					</div>
				</div>

				<div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
					<p className="eyebrow">
						© {new Date().getFullYear()} Briwel DODAHO — Tous droits réservés
					</p>
					<p className="eyebrow">Conçu &amp; développé avec soin</p>
				</div>
			</div>
		</footer>
	);
}
