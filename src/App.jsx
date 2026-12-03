import {
	BrowserRouter,
	Navigate,
	Route,
	Routes,
	useParams,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";
import "./index.css";

/** Conserve les anciens liens /project/:slug en les redirigeant vers la nouvelle URL. */
function LegacyProjectRedirect() {
	const { slug } = useParams();
	return <Navigate to={`/?projet=${encodeURIComponent(slug)}`} replace />;
}

export default function App() {
	return (
		<HelmetProvider>
			<div className="grain" aria-hidden="true" />
			<a href="#contenu" className="skip-link">
				Aller au contenu
			</a>

			<BrowserRouter
				future={{
					v7_startTransition: true,
					v7_relativeSplatPath: true,
				}}
			>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/project/:slug" element={<LegacyProjectRedirect />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</BrowserRouter>
		</HelmetProvider>
	);
}
