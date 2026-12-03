import { Asterisk } from "lucide-react";
import { marqueeItems } from "../data/content";

/** Bandeau typographique défilant, purement décoratif. */
export default function Marquee() {
	const row = [...marqueeItems, ...marqueeItems];

	return (
		<div
			className="marquee overflow-hidden border-y border-line py-4 select-none sm:py-5"
			aria-hidden="true"
		>
			<div className="marquee-track">
				{row.map((item, index) => (
					<span
						key={`${item}-${index}`}
						className="flex shrink-0 items-center gap-6 pr-6"
					>
						<span className="font-mono text-[10px] uppercase tracking-[0.18em] text-soft sm:text-[11px]">
							{item}
						</span>
						<Asterisk className="h-3 w-3 shrink-0 text-accent" strokeWidth={1.5} />
					</span>
				))}
			</div>
		</div>
	);
}
