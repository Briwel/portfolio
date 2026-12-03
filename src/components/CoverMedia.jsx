/**
 * Visuel de couverture d'un projet.
 * Gère les trois cas : logo clair sur fond sombre, logo sur fond clair,
 * et visuel autonome (screenshot / carte).
 */
export default function CoverMedia({
	project,
	className = "",
	imageClassName = "",
	sizes,
}) {
	const { cover, coverTone, title } = project;

	const background =
		coverTone === "dark"
			? "bg-[#0b0b0b]"
			: coverTone === "light"
				? "bg-white"
				: "bg-surface";

	const fit = coverTone === "light" ? "object-contain p-[9%]" : "object-cover";

	return (
		<div className={`relative overflow-hidden ${background} ${className}`}>
			<img
				src={cover}
				alt={`Aperçu du projet ${title}`}
				loading="lazy"
				decoding="async"
				sizes={sizes}
				className={`h-full w-full ${fit} ${imageClassName}`}
			/>
		</div>
	);
}
