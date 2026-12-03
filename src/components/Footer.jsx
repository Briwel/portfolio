import { useEffect, useState } from "react";
import { profile } from "../data/content";

function useClock() {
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
	const time = useClock();

	const cells = [
		{ key: "ÉDITION", value: "2026" },
		{ key: "HEURE — BÉNIN", value: time || "—" },
		{ key: "CONTACT", value: profile.email },
		{ key: "COORDONNÉES", value: "BÉNIN / GMT+1" },
	];

	return (
		<footer className="border-t border-line">
			<div className="wrap">
				<div className="flex flex-col gap-4 border-b border-line py-8 lg:flex-row lg:items-end lg:justify-between">
					<p className="t-title">
						BRIWEL <span className="outline">DODAHO</span>
					</p>
					<div className="flex items-center justify-between gap-6 lg:flex-col lg:items-end">
						<p className="label">PORTFOLIO / PLAN DE TRAVAIL</p>
						<p className="label">{profile.revision}</p>
					</div>
				</div>

				<div className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
					{cells.map((cell, index) => (
						<div
							key={cell.key}
							className={`border-line p-4 ${
								index % 2 === 0 ? "border-r" : ""
							} ${index < 2 ? "border-b sm:border-b-0" : ""} ${
								index === 2 ? "sm:border-r" : ""
							}`}
						>
							<p className="label">{cell.key}</p>
							<p className="dim mt-1.5 break-all leading-relaxed">
								{cell.value}
							</p>
						</div>
					))}
				</div>

				<div className="flex flex-wrap items-center justify-between gap-3 py-4">
					<p className="label">
						© {new Date().getFullYear()} BRIWEL DODAHO — TOUS DROITS RÉSERVÉS
					</p>
					<span className="label flex items-center gap-2">
						BÉNIN
						<span className="flex h-3 w-4 items-stretch" aria-hidden="true">
							<span className="flex-1 border border-line-soft bg-[#008751]" />
							<span className="flex-1 border-y border-line-soft bg-[#fcd116]" />
							<span className="flex-1 border border-line-soft bg-[#e8112d]" />
						</span>
					</span>
					<a href="#intro" className="label transition-colors hover:text-accent">
						RETOUR EN HAUT
					</a>
				</div>
			</div>
		</footer>
	);
}
