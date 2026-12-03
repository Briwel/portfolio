import { Helmet } from "react-helmet-async";

export default function NotFound() {
	return (
		<>
			<Helmet>
				<title>Hors plan — Briwel DODAHO</title>
				<meta name="robots" content="noindex, follow" />
			</Helmet>

			<main className="flex min-h-screen items-center">
				<div className="wrap">
					<p className="label">ERREUR 404 — PLANCHE INTROUVABLE</p>
					<h1 className="t-hero mt-4">
						HORS
						<br />
						PLAN<span className="text-accent">.</span>
					</h1>
					<p className="mt-6 max-w-md text-base leading-relaxed text-ink-2">
						La planche demandée n'existe pas ou a été déplacée. Revenez à la
						couverture pour reprendre le plan.
					</p>
					<a href="/" className="btn-primary mt-8">
						RETOUR À L'INTRO
					</a>
				</div>
			</main>
		</>
	);
}
