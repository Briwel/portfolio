# Portfolio — Briwel DODAHO

Portfolio personnel de **Briwel DODAHO**, développeur full-stack. Refonte complète de l'expérience : une page unique éditoriale, rapide et accessible, pensée pour mettre en avant les projets plutôt que les effets.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** — design system à base de variables CSS (thème clair / sombre)
- **Framer Motion** — transitions de la modale et du menu mobile
- **React Router** — routes `/` et redirection des anciennes URL `/project/:slug`
- **React Helmet Async** — métadonnées et SEO
- **Lucide** — icônes

## Fonctionnalités

- Hero typographique, bandeau de technologies et sommaire de projets avec aperçu au survol.
- Étude de cas par projet dans une **modale accessible** : focus piégé, fermeture par `Échap`, retour du focus, scroll verrouillé, URL partageable (`/?projet=slug`).
- Thème clair / sombre mémorisé (localStorage) et sans flash au chargement.
- Formulaire de contact (FormSubmit) avec validation native, états d'envoi et repli par e-mail.
- Animations d'apparition au scroll désactivées si `prefers-reduced-motion`.
- Responsive mobile / tablette / desktop, cibles tactiles et contrastes vérifiés.

## Scripts

```bash
npm install        # installation
npm run dev        # serveur de développement (http://localhost:5173)
npm run build      # build de production dans dist/
npm run preview    # prévisualisation du build
npm run lint       # ESLint
```

## Structure

```
src/
├── components/     # Nav, Hero, Work, ProjectModal, About, Contact, Footer…
├── data/           # contenu du site (profil, projets, stack)
├── hooks/          # useTheme
├── Pages/          # Home, NotFound
├── App.jsx         # routes
└── index.css       # tokens de design, utilitaires, animations
```

Le contenu est centralisé dans `src/data/content.js` : modifier un projet ou une information du profil ne demande aucune retouche des composants.

## Déploiement

Le projet est prévu pour Vercel (`vercel.json` avec réécriture SPA). Le build est statique :

```bash
npm run build
```

## Contact

- Email : [dodahobriwel@gmail.com](mailto:dodahobriwel@gmail.com)
- GitHub : [@Briwel](https://github.com/Briwel)
- LinkedIn : [Briwel DODAHO](https://www.linkedin.com/in/briwel-dodaho-5a6230423)
