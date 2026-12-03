/**
 * Visuel de couverture d'un projet.
 * "dark"  : logo clair sur fond sombre
 * "light" : logo sur fond blanc (image contenue)
 * "art"   : visuel autonome (image en cover)
 */
export default function CoverMedia({
	project,
	className = "",
	imageClassName = "",
}) {
	const { cover, coverTone, title } = project;

	const background =
		coverTone === "dark"
			? "bg-[#0b0b0b]"
			: coverTone === "light"
				? "bg-white"
				: "bg-sheet-2";

	const fit = coverTone === "light" ? "object-contain p-[9%]" : "object-cover";

	return (
		<div className={`relative overflow-hidden ${background} ${className}`}>
			<img
				src={cover}
				alt={`Aperçu du projet ${title}`}
				loading="lazy"
				decoding="async"
				className={`h-full w-full ${fit} ${imageClassName}`}
			/>
		</div>
	);
}
