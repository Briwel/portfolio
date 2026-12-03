import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/content";
import useMode from "../hooks/useMode";

const modeOptions = [
	{ id: "paper", label: "Papier" },
	{ id: "cyanotype", label: "Cyanotype" },
];

export default function TitleBlock() {
	const { mode, setMode } = useMode();
	const [scrolled, setScrolled] = useState(false);
	const [progress, setProgress] = useState(0);
	const [active, setActive] = useState(navLinks[0].id);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => {
			const y = window.scrollY;
			setScrolled(y > 8);
			const max = document.documentElement.scrollHeight - window.innerHeight;
			setProgress(max > 0 ? Math.min(1, y / max) : 0);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		const sections = navLinks
			.map((link) => document.getElementById(link.id))
			.filter(Boolean);
		if (!sections.length || typeof IntersectionObserver === "undefined") return;

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) setActive(entry.target.id);
				});
			},
			{ rootMargin: "-40% 0px -55% 0px", threshold: 0 },
		);
		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (!open) return;
		document.body.style.overflow = "hidden";
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);

	return (
		<>
			<header
				className="fixed inset-x-0 top-0 z-50 border-b border-line backdrop-blur-md"
				style={{ backgroundColor: "var(--bar)" }}
			>
				<div className="wrap flex h-16 items-center justify-between gap-4">
					<a
						href="#intro"
						className="flex min-w-0 items-center gap-3"
						aria-label="Briwel DODAHO — retour à l'intro"
					>
						<span className="grid h-8 w-8 shrink-0 place-items-center border border-ink bg-ink font-display text-[10px] text-bg">
							BD
						</span>
						<span className="min-w-0 leading-none">
							<span className="block truncate font-display text-[12px] uppercase tracking-[0.02em] sm:text-[13px]">
								{profile.name}
							</span>
							<span className="label mt-1.5 block">Développeur full-stack</span>
						</span>
					</a>

					<nav
						className="hidden items-center gap-7 lg:flex"
						aria-label="Sommaire du plan"
					>
						{navLinks.map((link) => {
							const isActive = active === link.id;
							return (
								<a
									key={link.id}
									href={link.href}
									aria-current={isActive ? "location" : undefined}
									className={`group flex items-baseline gap-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-200 ${
										isActive
											? "text-accent"
											: "text-muted hover:text-ink"
									}`}
								>
									<span className="text-[9px] opacity-70">{link.number}</span>
									<span className="border-b border-transparent pb-0.5 transition-colors duration-200 group-hover:border-current">
										{link.label}
									</span>
								</a>
							);
						})}
					</nav>

					<div className="flex shrink-0 items-center gap-2">
						<div
							className="hidden items-stretch border border-line sm:flex"
							role="group"
							aria-label="Mode d'affichage du plan"
						>
							{modeOptions.map((option) => (
								<button
									key={option.id}
									type="button"
									onClick={() => setMode(option.id)}
									aria-pressed={mode === option.id}
									className={`px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors duration-200 ${
										mode === option.id
											? "bg-ink text-bg"
											: "text-muted hover:text-ink"
									}`}
								>
									{option.label}
								</button>
							))}
						</div>

						<button
							type="button"
							onClick={() => setOpen(true)}
							className="icon-btn lg:hidden"
							aria-label="Ouvrir le sommaire"
							aria-expanded={open}
						>
							<Menu className="h-4 w-4" strokeWidth={1.5} />
						</button>
					</div>
				</div>

				<div
					className={`absolute bottom-0 left-0 h-px w-full transition-opacity duration-300 ${
						scrolled ? "opacity-100" : "opacity-0"
					}`}
				>
					<div
						className="h-px origin-left bg-accent"
						style={{ transform: `scaleX(${progress})` }}
					/>
				</div>
			</header>

			<AnimatePresence>
				{open && (
					<motion.div
						key="sommaire"
						className="fixed inset-0 z-[70] overflow-y-auto bg-bg lg:hidden"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
					>
						<div className="wrap flex h-16 items-center justify-between border-b border-line">
							<span className="label-strong">SOMMAIRE DU PLAN</span>
							<button
								type="button"
								onClick={() => setOpen(false)}
								className="icon-btn"
								aria-label="Fermer le sommaire"
								autoFocus
							>
								<X className="h-4 w-4" strokeWidth={1.5} />
							</button>
						</div>

						<nav className="wrap mt-6" aria-label="Sommaire du plan">
							{navLinks.map((link) => (
								<a
									key={link.id}
									href={link.href}
									onClick={() => setOpen(false)}
									className="flex items-baseline justify-between gap-4 border-b border-line py-5"
								>
									<span className="flex items-baseline gap-4">
										<span className="label">{link.number}</span>
										<span className="font-display text-4xl uppercase">
											{link.label}
										</span>
									</span>
									<span className="label">OUVRIR</span>
								</a>
							))}
						</nav>

						<div className="wrap mt-8 flex flex-col gap-4 pb-12">
							<div className="flex border border-line">
								{modeOptions.map((option) => (
									<button
										key={option.id}
										type="button"
										onClick={() => setMode(option.id)}
										aria-pressed={mode === option.id}
										className={`flex-1 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
											mode === option.id
												? "bg-ink text-bg"
												: "text-muted hover:text-ink"
										}`}
									>
										{option.label}
									</button>
								))}
							</div>

							<a
								href={`mailto:${profile.email}`}
								className="label-strong break-all"
							>
								EMAIL — {profile.email}
							</a>

							<ul className="border-t border-line">
								{profile.socials.slice(0, 2).map((social) => (
									<li key={social.label}>
										<a
											href={social.url}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center justify-between gap-4 border-b border-line py-3"
										>
											<span className="label-strong">{social.label}</span>
											<span className="label">{social.handle}</span>
										</a>
									</li>
								))}
							</ul>

							<a href={profile.cv} download className="btn-primary">
								TÉLÉCHARGER LE CV
							</a>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
