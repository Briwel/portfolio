import { ArrowLeft } from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
	return (
		<>
			<Helmet>
				<title>Page introuvable — Briwel DODAHO</title>
				<meta name="robots" content="noindex, follow" />
			</Helmet>

			<main className="flex min-h-screen items-center">
				<div className="wrap">
					<p className="eyebrow">Erreur 404</p>
					<h1 className="t-hero mt-6">
						Introuvable<span className="text-accent">.</span>
					</h1>
					<p className="mt-6 max-w-md text-base leading-relaxed text-soft sm:text-lg">
						La page que vous cherchez n'existe pas ou a été déplacée.
					</p>
					<a href="/" className="btn-solid mt-10">
						<ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
						Retour à l'accueil
					</a>
				</div>
			</main>
		</>
	);
}
