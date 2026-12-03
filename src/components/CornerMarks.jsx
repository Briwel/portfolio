const corners = [
	"left-0 top-0 border-l border-t",
	"right-0 top-0 border-r border-t",
	"left-0 bottom-0 border-l border-b",
	"right-0 bottom-0 border-r border-b",
];

/** Repères d'angle type plan d'architecte, à poser dans un conteneur relative. */
export default function CornerMarks({ className = "" }) {
	return (
		<span aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
			{corners.map((position) => (
				<span key={position} className={`absolute h-2.5 w-2.5 border-line ${position}`} />
			))}
		</span>
	);
}
