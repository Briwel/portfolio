import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "../data/content";
import Reveal from "./Reveal";

const socialIcons = { github: Github, linkedin: Linkedin, mail: Mail };
const socials = profile.socials.filter((social) => social.icon !== "mail");

const EMPTY_FORM = { name: "", email: "", message: "" };

export default function Contact() {
	const [form, setForm] = useState(EMPTY_FORM);
	const [status, setStatus] = useState("idle");
	const [copied, setCopied] = useState(false);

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

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(profile.email);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2200);
		} catch {
			/* le presse-papiers n'est pas disponible */
		}
	};

	return (
		<section id="contact" className="border-t border-line py-20 sm:py-28">
			<div className="wrap">
				<Reveal as="header" className="flex items-end justify-between gap-6">
					<div className="flex items-baseline gap-4 sm:gap-6">
						<span className="eyebrow">04</span>
						<h2 className="t-section">Contact</h2>
					</div>
					<span className="eyebrow hidden shrink-0 sm:block">
						Parlons de votre projet
					</span>
				</Reveal>

				<div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-16">
					<div className="lg:col-span-6">
						<Reveal>
							<h2 className="t-contact">
								Un projet
								<br />
								<span className="italic text-accent">en tête&nbsp;?</span>
							</h2>
							<p className="mt-6 max-w-md text-base leading-relaxed text-soft sm:text-lg">
								Parlons-en. Décrivez votre idée en quelques lignes : je reviens
								vers vous avec une approche claire.
							</p>
						</Reveal>

						<Reveal delay={80} className="mt-10">
							<p className="eyebrow">Email</p>
							<div className="mt-3 flex items-center gap-3">
								<a
									href={`mailto:${profile.email}`}
									className="link-underline break-all font-display text-xl sm:text-3xl"
								>
									{profile.email}
								</a>
								<button
									type="button"
									onClick={copyEmail}
									className="icon-btn"
									aria-label={
										copied ? "Adresse e-mail copiée" : "Copier l'adresse e-mail"
									}
								>
									{copied ? (
										<Check className="h-4 w-4 text-accent" strokeWidth={1.5} />
									) : (
										<Copy className="h-4 w-4" strokeWidth={1.5} />
									)}
								</button>
							</div>
						</Reveal>

						<Reveal delay={140} className="mt-10">
							<p className="eyebrow">Réseaux</p>
							<ul className="mt-3 border-t border-line">
								{socials.map((social) => {
									const Icon = socialIcons[social.icon] || ArrowUpRight;
									return (
										<li key={social.label}>
											<a
												href={social.url}
												target="_blank"
												rel="noopener noreferrer"
												className="group flex items-center justify-between gap-4 border-b border-line py-4"
											>
												<span className="flex items-center gap-3 text-sm">
													<Icon
														className="h-4 w-4 text-muted"
														strokeWidth={1.5}
													/>
													{social.label}
												</span>
												<span className="flex items-center gap-3 eyebrow">
													<span className="hidden sm:inline">
														{social.handle}
													</span>
													<ArrowUpRight
														className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent"
														strokeWidth={1.5}
													/>
												</span>
											</a>
										</li>
									);
								})}
							</ul>
						</Reveal>
					</div>

					<div className="lg:col-span-6">
						<Reveal delay={100}>
							<form
								onSubmit={handleSubmit}
								className="border border-line bg-surface p-6 sm:p-8"
							>
								<div className="space-y-7">
									<div>
										<label htmlFor="name" className="field-label">
											Nom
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
											className="field"
										/>
									</div>

									<div>
										<label htmlFor="email" className="field-label">
											Email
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
											className="field"
										/>
									</div>

									<div>
										<label htmlFor="message" className="field-label">
											Message
										</label>
										<textarea
											id="message"
											name="message"
											required
											rows={4}
											value={form.message}
											onChange={handleChange}
											placeholder="Quelques lignes sur votre projet…"
											className="field resize-none"
										/>
									</div>

									<button
										type="submit"
										disabled={status === "sending"}
										className="btn-solid w-full disabled:cursor-not-allowed disabled:opacity-60"
									>
										{status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
										<Send className="h-3.5 w-3.5" strokeWidth={1.5} />
									</button>
								</div>

								<div aria-live="polite" className="mt-4 min-h-[1.5rem] text-sm">
									{status === "success" && (
										<p className="text-ink">
											Merci ! Votre message a bien été envoyé.
										</p>
									)}
									{status === "error" && (
										<p className="text-accent">
											L'envoi a échoué. Écrivez-moi directement à{" "}
											<a
												href={`mailto:${profile.email}`}
												className="link-underline"
											>
												{profile.email}
											</a>
											.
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
