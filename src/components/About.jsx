import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { approach, profile, projects, stack, stats } from "../data/content";
import CountUp from "./CountUp";

function haptic() {
	if ("vibrate" in navigator) navigator.vibrate(10);
}

function ToolPill({ item, flipped, onFlip }) {
	const tilt = [...item].reduce((sum, character) => sum + character.charCodeAt(0), 0) % 7 - 3;
	const project = projects.find((entry) =>
		entry.tech.some((tech) => tech.toLowerCase() === item.toLowerCase()),
	);
	return (
		<motion.button
			type="button"
			onClick={() => { onFlip(); haptic(); }}
			className={`tool-flip ${flipped ? "is-flipped" : ""}`}
			whileHover={{ y: -4, rotate: tilt }}
			whileTap={{ scale: 0.94 }}
			aria-pressed={flipped}
			aria-label={`${item}${flipped ? " — " + (project?.title || "mon environnement technique") : " — retourner"}`}
		>
			<span className="tool-flip-inner">
				<span className="tool-face tool-front">{item}</span>
				<span className="tool-face tool-back">
					{project ? `Dans ${project.title}` : profile.intro}
				</span>
			</span>
		</motion.button>
	);
}

export default function About() {
	const [flippedTools, setFlippedTools] = useState({});
	const movePortrait = (event) => {
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
		const rect = event.currentTarget.getBoundingClientRect();
		const x = (event.clientX - rect.left) / rect.width - 0.5;
		const y = (event.clientY - rect.top) / rect.height - 0.5;
		event.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg)`;
	};

	return (
		<section
			id="moi"
			className="pop-section section-about px-5 py-20 sm:px-8 sm:py-28"
			data-pop-color="#FF5C8A"
		>
			<div className="mx-auto max-w-[1440px]">
				<div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:items-start lg:gap-16">
					<div className="relative mx-auto w-full max-w-[420px] lg:sticky lg:top-28 lg:col-span-5 lg:mx-0">
						<motion.figure
							className="photo-blob-wrap relative mx-auto aspect-[0.86] w-[82%] max-w-[350px]"
							initial={{ rotate: -4, scale: 0.92 }}
							whileInView={{ rotate: 2, scale: 1 }}
							viewport={{ once: true, amount: 0.4 }}
							transition={{ type: "spring", stiffness: 120, damping: 16 }}
						>
							<div className="photo-blob">
								<img
									src={profile.photo}
									alt={`Portrait de ${profile.name}`}
									loading="lazy"
									decoding="async"
									onPointerMove={movePortrait}
									onPointerLeave={(event) => { event.currentTarget.style.transform = ""; }}
									className="h-full w-full object-cover object-[50%_18%]"
								/>
							</div>
							<figcaption className="sr-only">Portrait de Briwel DODAHO</figcaption>
						</motion.figure>
						<motion.span className="about-sticker about-sticker-top" animate={{ rotate: [9, 15, 9], y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
							✦ Full-Stack
						</motion.span>
						<motion.span className="about-sticker about-sticker-side" animate={{ rotate: [-8, -2, -8] }} transition={{ repeat: Infinity, duration: 4 }}>
							Hello 👋
						</motion.span>

						<div className="mt-8 grid grid-cols-3 gap-3">
							{stats.map((stat, index) => (
								<motion.div
									key={stat.label}
									className="stat-pop"
									initial={{ scale: 0.65, rotate: index % 2 ? 5 : -5, opacity: 0 }}
									whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
									viewport={{ once: true }}
									transition={{ type: "spring", stiffness: 260, damping: 14, delay: index * 0.08 }}
								>
									<strong className="block text-3xl font-black sm:text-4xl">
										<CountUp to={stat.value} />
										<span>{stat.suffix}</span>
									</strong>
									<span className="mt-1 block text-xs font-bold leading-tight">{stat.label.toLowerCase()}</span>
								</motion.div>
							))}
						</div>
						<a href={profile.cv} download onClick={haptic} className="pop-button mt-5 w-full bg-white">
							Télécharger mon CV <ArrowDownRight size={19} />
						</a>
					</div>

					<div className="lg:col-span-7">
						<p className="mb-3 inline-flex items-center gap-2 rounded-full border-[3px] border-[#111] bg-pop-yellow px-4 py-2 font-bold">
							<Sparkles size={17} /> Quelques mots sur moi
						</p>
						<h2 className="play-title text-[clamp(3rem,8vw,7.5rem)] leading-[0.9] tracking-[-0.06em]">
							Construire, comprendre, simplifier.
						</h2>
						<div className="mt-8 space-y-4">
							<motion.p
								className="chat-bubble chat-bubble-me"
								initial={{ opacity: 0, x: -40, rotate: -2 }}
								whileInView={{ opacity: 1, x: 0, rotate: 0 }}
								viewport={{ once: true, amount: 0.4 }}
								transition={{ type: "spring", stiffness: 180, damping: 18 }}
							>
								{profile.bio}
							</motion.p>
							<motion.p
								className="chat-bubble chat-bubble-me"
								initial={{ opacity: 0, x: -40, rotate: 2 }}
								whileInView={{ opacity: 1, x: 0, rotate: 0 }}
								viewport={{ once: true, amount: 0.4 }}
								transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.12 }}
							>
								{profile.intro}
							</motion.p>
							{approach.map((item, index) => (
								<motion.div
									key={item.title}
									className={`chat-bubble chat-bubble-note ${index % 2 ? "ml-auto" : ""}`}
									initial={{ opacity: 0, y: 25 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.4 }}
									transition={{ type: "spring", stiffness: 200, damping: 17, delay: index * 0.08 }}
								>
									<strong>{item.title}.</strong> {item.text}
								</motion.div>
							))}
						</div>

						<div className="mt-14">
							<h3 className="play-title text-4xl tracking-[-0.05em] sm:text-5xl">Ma boîte à outils</h3>
							<p className="mt-2 text-base font-semibold">Tape une pastille pour la retourner.</p>
							<div className="mt-6 grid gap-5 sm:grid-cols-2">
								{stack.map((group) => (
									<div className="tool-group" key={group.group}>
										<h4 className="mb-3 text-lg font-extrabold">{group.group.toLowerCase()}</h4>
										<div className="flex flex-wrap gap-2">
											{group.items.map((item) => (
												<ToolPill
													key={item}
													item={item}
													flipped={Boolean(flippedTools[item])}
													onFlip={() => setFlippedTools((current) => ({ ...current, [item]: !current[item] }))}
												/>
											))}
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
