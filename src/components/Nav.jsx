import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, profile } from "../data/content";
import useTheme from "../hooks/useTheme";

export default function Nav() {
	const { theme, toggle } = useTheme();
	const [scrolled, setScrolled] = useState(false);
	const [progress, setProgress] = useState(0);
	const [active, setActive] = useState("accueil");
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
			{ rootMargin: "-45% 0px -50% 0px", threshold: 0 },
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
			<header className="fixed inset-x-0 top-0 z-50">
				<div className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
					<div className="wrap flex h-[72px] items-center justify-between gap-6">
						<a
							href="#accueil"
							className="group flex items-baseline gap-1.5"
							aria-label="Briwel DODAHO — retour en haut"
						>
							<span className="font-display text-xl leading-none tracking-tight">
								{profile.firstName}
							</span>
							<span className="font-display text-xl italic leading-none tracking-tight">
								{profile.lastName}
							</span>
							<span className="eyebrow ml-1 hidden transition-colors duration-300 group-hover:text-accent sm:block">
								/ portfolio
							</span>
						</a>

						<nav
							className="hidden items-center gap-8 md:flex"
							aria-label="Navigation principale"
						>
							{navLinks.map((link) => {
								const isActive = active === link.id;
								return (
									<a
										key={link.id}
										href={link.href}
										aria-current={isActive ? "location" : undefined}
										className={`nav-link ${isActive ? "is-active" : ""}`}
									>
										{link.label}
									</a>
								);
							})}
						</nav>

						<div className="flex items-center gap-2 sm:gap-3">
							<button
								type="button"
								onClick={toggle}
								className="icon-btn"
								aria-label={
									theme === "dark"
										? "Activer le thème clair"
										: "Activer le thème sombre"
								}
							>
								{theme === "dark" ? (
									<Sun className="h-4 w-4" strokeWidth={1.5} />
								) : (
									<Moon className="h-4 w-4" strokeWidth={1.5} />
								)}
							</button>

							<a href="#contact" className="btn-solid hidden sm:inline-flex">
								Me contacter
							</a>

							<button
								type="button"
								onClick={() => setOpen(true)}
								className="icon-btn md:hidden"
								aria-label="Ouvrir le menu"
								aria-expanded={open}
							>
								<Menu className="h-4 w-4" strokeWidth={1.5} />
							</button>
						</div>
					</div>

					<div className="h-px w-full bg-transparent">
						<div
							className="h-px origin-left bg-accent transition-transform duration-150"
							style={{ transform: `scaleX(${progress})` }}
						/>
					</div>
				</div>
			</header>

			<AnimatePresence>
				{open && (
					<motion.div
						key="mobile-menu"
						className="fixed inset-0 z-[70] overflow-y-auto bg-canvas md:hidden"
						initial={{ opacity: 0, y: -12 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -12 }}
						transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
					>
						<div className="wrap flex h-[72px] items-center justify-between">
							<span className="flex items-baseline gap-1.5 font-display text-xl">
								<span>{profile.firstName}</span>
								<span className="italic">{profile.lastName}</span>
							</span>
							<button
								type="button"
								onClick={() => setOpen(false)}
								className="icon-btn"
								aria-label="Fermer le menu"
								autoFocus
							>
								<X className="h-4 w-4" strokeWidth={1.5} />
							</button>
						</div>

						<nav className="wrap mt-6" aria-label="Navigation mobile">
							{navLinks.map((link) => (
								<a
									key={link.id}
									href={link.href}
									onClick={() => setOpen(false)}
									className="group flex items-baseline justify-between gap-4 border-b border-line py-5"
								>
									<span className="flex items-baseline gap-4">
										<span className="eyebrow">{link.number}</span>
										<span className="font-display text-4xl">
											{link.label}
										</span>
									</span>
									<ArrowUpRight
										className="h-5 w-5 text-muted transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent"
										strokeWidth={1.5}
									/>
								</a>
							))}
						</nav>

						<div className="wrap mt-10 flex flex-col gap-6 pb-16">
							<a href={profile.cv} download className="btn-solid w-full">
								Télécharger le CV
							</a>
							<div>
								<p className="eyebrow">Email</p>
								<a
									href={`mailto:${profile.email}`}
									className="link-underline mt-2 inline-block text-lg"
								>
									{profile.email}
								</a>
							</div>
							<div className="flex flex-col gap-2">
								{profile.socials.slice(0, 2).map((social) => (
									<a
										key={social.label}
										href={social.url}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center justify-between border-b border-line py-3 text-sm text-soft"
									>
										{social.label}
										<span className="eyebrow">{social.handle}</span>
									</a>
								))}
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
