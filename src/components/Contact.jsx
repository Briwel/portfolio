import { useState } from "react";
import { profile } from "../data/content";
import Crosshair from "./Crosshair";
import Reveal from "./Reveal";

const EMPTY_FORM = { name: "", email: "", message: "" };

export default function Contact() {
	const [form, setForm] = useState(EMPTY_FORM);
	const [status, setStatus] = useState("idle");

	const handleChange = (event) => {
		const { name, value } = event.target;
		setForm((current) => ({ ...current, [name]: value }));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setStatus("sending");

		try {
			const data = new FormData();
			data.append("name", form.name);
			data.append("email", form.email);
			data.append("message", form.message);
			data.append("_subject", "Nouveau message depuis le portfolio");
			data.append("_captcha", "false");
			data.append("_template", "table");

			await fetch(`https://formsubmit.co/${profile.email}`, {
				method: "POST",
				body: data,
				mode: "no-cors",
			});

			setStatus("success");
			setForm(EMPTY_FORM);
		} catch {
			setStatus("error");
		}
	};

	return (
		<section id="contact" className="border-t border-line py-14 sm:py-20">
			<div className="wrap">
				<div className="border-t-2 border-ink pt-3">
					<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
						<div className="flex items-baseline gap-3 sm:gap-5">
							<span className="label-strong">PLAN 04</span>
							<h2 className="t-title">CONTACT</h2>
						</div>
						<span className="label pb-1">
							BON DE DEMANDE — FORMULAIRE 04-A
						</span>
					</div>
					<div className="ticks mt-3" aria-hidden="true" />
				</div>

				<div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
					<div className="lg:col-span-5">
						<Reveal>
							<h2 className="t-title">
								OUVRONS
								<br />
								LE DOSSIER<span className="text-accent">.</span>
							</h2>
							<p className="mt-4 max-w-sm text-base leading-relaxed text-ink-2">
								Décrivez votre besoin en quelques lignes : je reviens vers vous
								avec une approche claire.
							</p>
						</Reveal>

						<Reveal delay={80} className="mt-8 border-t border-line pt-4">
							<p className="label">EMAIL DIRECT</p>
							<a
								href={`mailto:${profile.email}`}
								className="mt-2 block break-all font-mono text-base tracking-[0.04em] underline decoration-line underline-offset-4 transition-colors hover:text-accent sm:text-lg"
							>
								{profile.email}
							</a>
						</Reveal>

						<Reveal delay={140} className="mt-8 border-t border-line pt-4">
							<p className="label">RÉSEAUX / INDEX</p>
							<ul className="mt-2">
								{profile.socials.slice(0, 2).map((social, index) => (
									<li key={social.label} className="border-b border-line">
										<a
											href={social.url}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex items-baseline justify-between gap-4 py-3"
										>
											<span className="flex items-baseline gap-3">
												<span className="label">
													{String(index + 1).padStart(2, "0")}
												</span>
												<span className="font-display text-lg uppercase leading-none transition-colors group-hover:text-accent">
													{social.label}
												</span>
											</span>
											<span className="label">{social.handle}</span>
										</a>
									</li>
								))}
							</ul>
						</Reveal>

						<Reveal delay={200} className="mt-8 flex items-start gap-3">
							<Crosshair className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
							<p className="label leading-relaxed">
								{profile.base} — OUVERT AUX ÉCHANGES
							</p>
						</Reveal>
					</div>

					<div className="lg:col-span-7">
						<Reveal delay={60}>
							<form
								onSubmit={handleSubmit}
								className="border border-line bg-sheet"
							>
								<div className="flex items-center justify-between border-b border-line px-4 py-2">
									<span className="label-strong">BON DE DEMANDE</span>
									<span className="label">FORM. 04-A</span>
								</div>

								<div className="grid sm:grid-cols-2">
									<div className="border-b border-line p-4 sm:border-r">
										<label htmlFor="name" className="label">
											ÉMETTEUR / NOM
										</label>
										<input
											id="name"
											name="name"
											type="text"
											required
											autoComplete="name"
											value={form.name}
											onChange={handleChange}
											placeholder="Votre nom"
											className="field mt-1 px-0 pb-0 pt-2"
										/>
									</div>

									<div className="border-b border-line p-4">
										<label htmlFor="email" className="label">
											COURRIEL
										</label>
										<input
											id="email"
											name="email"
											type="email"
											required
											autoComplete="email"
											value={form.email}
											onChange={handleChange}
											placeholder="vous@exemple.com"
											className="field mt-1 px-0 pb-0 pt-2"
										/>
									</div>
								</div>

								<div className="border-b border-line p-4">
									<label htmlFor="message" className="label">
										DESCRIPTION DU BESOIN
									</label>
									<textarea
										id="message"
										name="message"
										required
										rows={5}
										value={form.message}
										onChange={handleChange}
										placeholder="Quelques lignes sur votre projet…"
										className="field mt-1 resize-none px-0 pb-0 pt-2"
									/>
								</div>

								<div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
									<button
										type="submit"
										disabled={status === "sending"}
										className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
									>
										{status === "sending"
											? "TRANSMISSION…"
											: "TRANSMETTRE LE BON"}
									</button>
									<p className="label">RÉPONSE PAR E-MAIL</p>
								</div>

								<div aria-live="polite" className="px-4 pb-4">
									{status === "success" && (
										<p className="label text-accent">
											BON REÇU — MESSAGE ENVOYÉ. MERCI.
										</p>
									)}
									{status === "error" && (
										<p className="label text-accent">
											ÉCHEC DE TRANSMISSION — ÉCRIVEZ À{" "}
											<a
												href={`mailto:${profile.email}`}
												className="underline underline-offset-2"
											>
												{profile.email}
											</a>
										</p>
									)}
								</div>
							</form>
						</Reveal>
					</div>
				</div>
			</div>
		</section>
	);
}
