/** Petit réticule de visée, motif récurrent du plan. */
export default function Crosshair({ className = "" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1"
			className={className}
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="5.5" />
			<path d="M12 0v6M12 18v6M0 12h6M18 12h6" />
			<circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
		</svg>
	);
}
