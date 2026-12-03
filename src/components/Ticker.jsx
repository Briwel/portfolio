import { tickerItems } from "../data/content";

/** Bandeau de mentions techniques, purement décoratif. */
export default function Ticker() {
	const row = [...tickerItems, ...tickerItems];

	return (
		<div
			className="ticker overflow-hidden border-y border-line bg-sheet py-2"
			aria-hidden="true"
		>
			<div className="ticker-track">
				{row.map((item, index) => (
					<span
						key={`${item}-${index}`}
						className="flex shrink-0 items-center gap-3 pr-3"
					>
						<span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-2">
							{item}
						</span>
						<span className="font-mono text-[9px] text-accent">/</span>
					</span>
				))}
			</div>
		</div>
	);
}
