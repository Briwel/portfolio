import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, profile } from "../data/content";
import useMode from "../hooks/useMode";

export default function TitleBlock() {
	const { mode, toggle } = useMode();
	const [scrolled, setScrolled] = useState(false);
	const [progress, setProgress] = useState(0);
	const [active, setActive] = useState(navLinks[0].id);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => {
			const y = window.scrollY;
			setScrolled(y > 12);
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
			{ rootMargin: "-40% 0px -55% 0px" },
		);
		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	const modeLabel = mode === "dark" ? "Activer le mode clair" : "Activer le mode sombre";

	return (
		<>
			<header
				className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
					scrolled ? "border-line bg-bg/95" : "border-transparent bg-bg/70"
				}`}
			>
				<div className="wrap flex h-[68px] items-center justify-between gap-4">
					<a
						href="#intro"
						className="flex min-w-0 items-center gap-3"
						aria-label="Briwel DODAHO — retour à l'introduction"
					>
						<span className="grid h-9 w-9 shrink-0 place-items-center border border-accent font-display text-[11px] text-accent">
							BD
						</span>
						<span className="min-w-0 leading-none">
							<span className="block truncate font-display text-[12px] uppercase sm:text-[13px]">
								{profile.name}
							</span>
							<span className="label mt-1.5 block">Développeur Full-Stack</span>
						</span>
					</a>

					<nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
						{navLinks.map((link) => (
							<a
								key={link.id}
								href={link.href}
								aria-current={active === link.id ? "location" : undefined}
								className={`flex min-h-11 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
									active === link.id ? "text-accent" : "text-muted hover:text-ink"
								}`}
							>
								<span className="text-[9px]">{link.number}</span> {link.label}
							</a>
						))}
					</nav>

					<div className="flex shrink-0 items-center gap-2">
						<button
							type="button"
							onClick={toggle}
							className="icon-btn h-11 w-11"
							aria-label={modeLabel}
							title={modeLabel}
						>
							{mode === "dark" ? (
								<Sun className="mx-auto h-4 w-4" strokeWidth={1.5} />
							) : (
								<Moon className="mx-auto h-4 w-4" strokeWidth={1.5} />
							)}
						</button>
						<button
							type="button"
							onClick={() => setOpen(true)}
							className="icon-btn h-11 w-11 lg:hidden"
							aria-label="Ouvrir le menu"
							aria-expanded={open}
						>
							<Menu className="mx-auto h-4 w-4" strokeWidth={1.5} />
						</button>
					</div>
				</div>
				<div className="absolute bottom-0 left-0 h-px w-full">
					<div
						className="h-px origin-left bg-accent"
						style={{ transform: `scaleX(${progress})` }}
					/>
				</div>
			</header>

			<AnimatePresence>
				{open && (
					<motion.div
						className="fixed inset-0 z-[70] overflow-y-auto bg-bg lg:hidden"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					>
						<div className="wrap flex h-[68px] items-center justify-between border-b border-line">
							<span className="label-strong">SOMMAIRE — BRIWEL DODAHO</span>
							<button
								type="button"
								onClick={() => setOpen(false)}
								className="icon-btn h-11 w-11"
								aria-label="Fermer le menu"
								autoFocus
							>
								<X className="mx-auto h-4 w-4" />
							</button>
						</div>
						<nav className="wrap mt-8" aria-label="Navigation mobile">
							{navLinks.map((link) => (
								<a
									key={link.id}
									href={link.href}
									onClick={() => setOpen(false)}
									className="flex min-h-20 items-center justify-between gap-4 border-b border-line py-4"
								>
									<span className="flex items-center gap-4">
										<span className="font-mono text-xs text-accent">{link.number}</span>
										<span className="font-display text-4xl uppercase">{link.label}</span>
									</span>
									<span className="label">ACCÉDER ↗</span>
								</a>
							))}
						</nav>
						<div className="wrap flex flex-col gap-5 py-8">
							<button type="button" onClick={toggle} className="btn self-start">
								{mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
								{modeLabel}
							</button>
							<a href={profile.cv} download className="btn-primary self-start">
								TÉLÉCHARGER LE CV
							</a>
							<a href={`mailto:${profile.email}`} className="label-strong">
								{profile.email}
							</a>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
