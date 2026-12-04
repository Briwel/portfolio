import { motion } from "framer-motion";
import { profile } from "../data/content";

export default function Footer() {
	return (
		<footer className="play-footer">
			<div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
				<div>
					<p className="text-xl font-black">Fait à Cotonou 🇧🇯</p>
					<a href={`mailto:${profile.email}`} className="mt-1 inline-block font-semibold underline decoration-2 underline-offset-4">
						{profile.email}
					</a>
					<p className="mt-2 text-sm font-semibold">© {new Date().getFullYear()} Briwel DODAHO</p>
				</div>
				<motion.a
					href="#accueil"
					className="rocket-button"
					whileHover={{ y: -4, rotate: -8 }}
					whileTap={{ scale: 0.9 }}
					aria-label="Remonter en haut de la page"
				>
					<span>Remonter</span>
					<motion.span
						className="text-2xl"
						animate={{ y: [0, -4, 0] }}
						transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
						aria-hidden="true"
					>
						🚀
					</motion.span>
				</motion.a>
			</div>
		</footer>
	);
}
