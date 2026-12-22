import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "../data/content";

const EMPTY_FORM = { name: "", email: "", message: "" };
const questions = ["Comment tu t'appelles ?", "Ton e-mail ?", "Parle-moi de ton projet"];

const socialIcons = {
	github: Github,
	linkedin: Linkedin,
	mail: Mail,
};

function haptic() {
	if ("vibrate" in navigator) navigator.vibrate(10);
}

export default function Contact() {
	const [form, setForm] = useState(EMPTY_FORM);
	const [step, setStep] = useState(0);
	const [status, setStatus] = useState("idle");
	const [error, setError] = useState("");
	const [successName, setSuccessName] = useState("");

	const handleChange = (event) => {
		const { name, value } = event.target;
		setForm((current) => ({ ...current, [name]: value }));
		setError("");
		if (status === "error") setStatus("idle");
	};

	const advance = () => {
		const currentField = document.querySelector("[data-current-field='true']");
		if (!currentField?.reportValidity()) return;
		haptic();
		setStep((current) => Math.min(current + 1, 2));
	};

	const handleEnter = (event) => {
		if (event.key === "Enter" && step < 2) {
			event.preventDefault();
			advance();
		}
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		const trimmedName = form.name.trim();
		const trimmedEmail = form.email.trim();
		const trimmedMessage = form.message.trim();

		const emailCheck = document.createElement("input");
		emailCheck.type = "email";
		emailCheck.required = true;
		emailCheck.value = trimmedEmail;

		if (!trimmedName) {
			setStep(0);
			setError("Dis-moi d'abord ton nom 🙂");
			return;
		}
		if (!emailCheck.validity.valid) {
			setStep(1);
			setError("Vérifie le format de ton adresse e-mail.");
			return;
		}
		if (!trimmedMessage) {
			setError("Raconte-moi un peu ton projet.");
			return;
		}

		setError("");
		setStatus("sending");
		try {
			const data = new FormData();
			data.append("name", trimmedName);
			data.append("email", trimmedEmail);
			data.append("_replyto", trimmedEmail);
			data.append("message", trimmedMessage);
			data.append("_subject", `Nouveau message portfolio — ${trimmedName}`);
			data.append("_captcha", "false");
			data.append("_template", "table");

			const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
				method: "POST",
				headers: {
					Accept: "application/json",
				},
				body: data,
			});

			const rawText = await response.text();
			let result = {};
			try {
				result = rawText ? JSON.parse(rawText) : {};
			} catch {
				console.error("FormSubmit non-JSON response:", response.status, rawText.slice(0, 300));
			}

			const sent = response.ok && (result.success === true || result.success === "true");

			if (!sent) {
				const serverMessage = typeof result.message === "string" ? result.message : "";
				console.error("FormSubmit rejected submission:", response.status, result);
				if (/activation/i.test(serverMessage)) {
					setError("Le formulaire attend encore son activation par e-mail (vérifie ta boîte de réception et tes spams).");
				} else if (serverMessage) {
					setError(serverMessage);
				} else {
					setError(`Le service d'envoi n'a pas accepté la requête (HTTP ${response.status || "inconnu"}).`);
				}
				setStatus("error");
				return;
			}

			setStatus("success");
			setSuccessName(trimmedName);
			setForm(EMPTY_FORM);
			setStep(0);
			window.dispatchEvent(new Event("bd:contact-success"));
		} catch (err) {
			console.error("FormSubmit network error:", err);
			setError("Impossible de joindre le service d'envoi (connexion lente, bloqué par un bloqueur de pub ou service indisponible).");
			setStatus("error");
		}
	};

	const field = step === 0
		? { name: "name", type: "text", autoComplete: "name", placeholder: "Ton prénom et ton nom" }
		: step === 1
			? { name: "email", type: "email", autoComplete: "email", placeholder: "toi@exemple.com" }
			: { name: "message", type: "textarea", placeholder: "Quelques phrases suffisent…" };

	return (
		<section
			id="parlons-en"
			className="pop-section section-contact px-5 py-20 sm:px-8 sm:py-28"
			data-pop-color="#00D18F"
		>
			<div className="mx-auto max-w-[1440px]">
				<div className="grid gap-12 lg:grid-cols-12 lg:items-start">
					<div className="lg:col-span-5">
						<p className="mb-4 inline-flex items-center gap-2 rounded-full border-[3px] border-[#111] bg-white px-4 py-2 font-bold shadow-pop-sm">
							Parlons de ton idée <span aria-hidden="true">💬</span>
						</p>
						<h2 className="play-title text-[clamp(3.2rem,9vw,8rem)] leading-[0.88] tracking-[-0.06em]">
							On travaille ensemble ? <span className="inline-block">🤝</span>
						</h2>
						<p className="mt-5 max-w-lg text-lg font-semibold leading-relaxed">
							Un projet web, mobile ou une idée à clarifier ? Écris-moi, on en parle.
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							{profile.socials.map((social) => {
								const Icon = socialIcons[social.icon] || ArrowUpRight;
								return (
									<motion.a
										key={social.label}
										href={social.url}
										target={social.url.startsWith("mailto:") ? undefined : "_blank"}
										rel={social.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
										className="social-pill"
										whileTap={{ scale: 0.9, y: 3 }}
										onClick={haptic}
										data-cursor="link"
									>
										<Icon size={18} /> {social.label} <ArrowUpRight size={15} />
									</motion.a>
								);
							})}
						</div>
					</div>

					<div className="lg:col-span-7">
						<form onSubmit={handleSubmit} className="chat-panel">
							<div className="chat-panel-header">
								<img src={profile.photo} alt="" className="h-11 w-11 rounded-full border-[3px] border-[#111] object-cover" />
								<div>
									<p className="font-extrabold">Briwel</p>
									<p className="text-sm font-semibold">À l&apos;écoute à Cotonou</p>
								</div>
								<span className="ml-auto flex items-center gap-2 text-sm font-bold">
									<i className="online-indicator" /> en ligne
								</span>
							</div>

							<div className="chat-messages" aria-live="polite">
								<AnimatePresence initial={false}>
									{questions.slice(0, step + 1).map((question, index) => (
										<motion.div
											key={`question-${index}`}
											className="chat-line"
											initial={{ opacity: 0, y: 18, scale: 0.94 }}
											animate={{ opacity: 1, y: 0, scale: 1 }}
											transition={{ type: "spring", stiffness: 230, damping: 20 }}
										>
											<div className="chat-avatar">BD</div>
											<p className="chat-bubble">{question}</p>
										</motion.div>
									))}
									{step > 0 && (
										<motion.p key="name-answer" className="chat-answer" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }}>
											{form.name}
											<Check size={16} />
										</motion.p>
									)}
									{step > 1 && (
										<motion.p key="email-answer" className="chat-answer" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }}>
											{form.email} <Check size={16} />
										</motion.p>
									)}
								</AnimatePresence>

								<AnimatePresence mode="wait" initial={false}>
									{status !== "success" && (
										<motion.div
											key={field.name}
											className="chat-input-row"
											initial={{ opacity: 0, y: 15 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: -10 }}
											transition={{ type: "spring", stiffness: 220, damping: 20 }}
										>
											<label className="sr-only" htmlFor={`chat-${field.name}`}>{questions[step]}</label>
											{field.type === "textarea" ? (
												<textarea
													id={`chat-${field.name}`}
													data-current-field="true"
													name={field.name}
													required
													rows={3}
													value={form.message}
													onChange={handleChange}
													placeholder={field.placeholder}
													className="chat-input resize-y"
												/>
											) : (
												<input
													id={`chat-${field.name}`}
													data-current-field="true"
													name={field.name}
													type={field.type}
													required
													autoComplete={field.autoComplete}
													value={form[field.name]}
													onChange={handleChange}
													onKeyDown={handleEnter}
													placeholder={field.placeholder}
													className="chat-input"
												/>
											)}
											{step < 2 ? (
												<button type="button" onClick={advance} className="send-button" aria-label="Continuer">
													<ArrowUpRight size={21} />
												</button>
											) : (
												<button type="submit" disabled={status === "sending"} className="send-button" aria-label="Envoyer le message">
													<Send size={20} />
												</button>
											)}
										</motion.div>
									)}
								</AnimatePresence>
								{error && <p className="form-note" role="alert">{error}</p>}
								{status === "sending" && <p className="m-0 font-bold text-[#111]/70">J&apos;envoie ton message…</p>}
								{status === "success" && (
									<div className="flex flex-col items-start gap-3">
										<motion.p className="success-bubble" initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 280, damping: 12 }}>
											Message envoyé ! Merci, {successName || "à bientôt"} 🎉
										</motion.p>
										<button
											type="button"
											onClick={() => { setStatus("idle"); setError(""); }}
											className="text-sm font-extrabold underline underline-offset-4"
										>
											Envoyer un autre message
										</button>
									</div>
								)}
								{status === "error" && (
									<p className="form-note" role="alert">
										L&apos;envoi a échoué. Écris-moi à <a href={`mailto:${profile.email}`}>{profile.email}</a>
									</p>
								)}
							</div>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
}
