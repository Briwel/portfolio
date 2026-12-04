import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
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
		{ key: "COORDONNÉES", value: "COTONOU / BÉNIN" },
	];

	return (
		<footer className="border-t border-line">
			<div className="wrap">
				<div className="flex flex-col gap-8 border-b border-line py-10 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<p className="label-strong">FIN DE PROJECTION — {profile.revision}</p>
						<p className="mt-4 font-display text-4xl uppercase leading-[0.8] tracking-[-0.05em] sm:text-6xl">
							BRIWEL <span className="text-accent">DODAHO</span>
						</p>
					</div>
					<a
						href="#intro"
						className="group inline-flex min-h-11 items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em]"
					>
						RETOUR EN HAUT
						<span className="grid h-10 w-10 place-items-center border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-[#0a0a0b]">
							<ArrowUpRight size={16} className="-rotate-45" />
						</span>
					</a>
				</div>

				<div className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
					{cells.map((cell, index) => (
						<div key={cell.key} className={`border-line p-4 ${index % 2 === 0 ? "border-r" : ""} ${index < 2 ? "border-b sm:border-b-0" : ""} ${index === 2 ? "sm:border-r" : ""}`}>
							<p className="label">{cell.key}</p>
							<p className="dim mt-1.5 break-all leading-relaxed">{cell.value}</p>
						</div>
					))}
				</div>
				<div className="flex flex-wrap items-center justify-between gap-3 py-4">
					<p className="label">© {new Date().getFullYear()} BRIWEL DODAHO — TOUS DROITS RÉSERVÉS</p>
					<span className="label">COTONOU / BÉNIN</span>
					<a href="#intro" className="label transition-colors hover:text-accent">RETOUR EN HAUT ↑</a>
				</div>
			</div>
		</footer>
	);
}
