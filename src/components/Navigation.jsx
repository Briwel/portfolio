import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FolderHeart, House, MessageCircle, Moon, Sun, UserRound } from "lucide-react";
import { navLinks } from "../data/content";
import useMode from "../hooks/useMode";

const icons = {
	home: House,
	projects: FolderHeart,
	about: UserRound,
	contact: MessageCircle,
};

function haptic() {
	if ("vibrate" in navigator) navigator.vibrate(10);
}

export default function Navigation() {
	const { mode, toggle } = useMode();
	const [active, setActive] = useState(navLinks[0].id);
	const logoClicks = useRef(0);
	const modeLabel = mode === "dark" ? "Activer le thème clair" : "Activer le thème sombre";

	useEffect(() => {
		const sections = navLinks.map((item) => document.getElementById(item.id)).filter(Boolean);
		const observer = new IntersectionObserver(
			(entries) => entries.forEach((entry) => {
				if (entry.isIntersecting) setActive(entry.target.id);
			}),
			{ rootMargin: "-30% 0px -55% 0px" },
		);
		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	const logoClick = () => {
		haptic();
		logoClicks.current += 1;
		if (logoClicks.current >= 5) {
			logoClicks.current = 0;
			window.dispatchEvent(new Event("bd:stickers-rain"));
		}
	};

	return (
		<>
			<motion.header
				className="play-nav fixed left-1/2 top-3 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border-[3px] border-[#111] bg-white p-1.5 shadow-pop md:top-5"
				initial={{ y: -70, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.8 }}
				aria-label="Navigation principale"
			>
				<motion.button
					type="button"
					onClick={logoClick}
					whileTap={{ scale: 0.78, rotate: -12 }}
					className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-[2px] border-[#111] bg-pop-pink text-sm font-black"
					aria-label="BD — cliquer cinq fois pour secouer les stickers"
				>
					BD
				</motion.button>

				<nav className="flex items-center" aria-label="Sections">
					{navLinks.map((item) => {
						const Icon = icons[item.icon];
						const selected = active === item.id;
						return (
							<a
								key={item.id}
								href={item.href}
								onClick={haptic}
								aria-label={item.label}
								aria-current={selected ? "location" : undefined}
								className={`nav-item relative z-0 flex min-h-11 items-center gap-1 rounded-full px-2 text-[10px] font-bold transition-colors sm:gap-1.5 sm:px-3 sm:text-xs ${selected ? "text-[#111]" : "text-[#111]/70"}`}
							>
								{selected && (
									<motion.span
										layoutId="active-nav-pill"
										className="absolute inset-0 -z-10 rounded-full bg-pop-yellow"
										transition={{ type: "spring", stiffness: 400, damping: 32 }}
									/>
								)}
								<motion.span whileHover={{ rotate: selected ? -8 : 10, y: -2 }} whileTap={{ scale: 0.82 }}>
									<Icon size={16} strokeWidth={2.5} />
								</motion.span>
								<span className="hidden sm:inline">{item.label}</span>
							</a>
						);
					})}
				</nav>

				<button
					type="button"
					onClick={() => { toggle(); haptic(); }}
					className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-[2px] border-[#111] bg-white transition-transform active:scale-90"
					aria-label={modeLabel}
					title={modeLabel}
				>
					<AnimatePresence mode="wait" initial={false}>
						<motion.span
							key={mode}
							initial={{ rotate: -80, scale: 0.4 }}
							animate={{ rotate: 0, scale: 1 }}
							exit={{ rotate: 80, scale: 0.4 }}
							transition={{ type: "spring", stiffness: 340, damping: 18 }}
						>
							{mode === "dark" ? <Sun size={17} /> : <Moon size={17} />}
						</motion.span>
					</AnimatePresence>
				</button>
			</motion.header>
		</>
	);
}
