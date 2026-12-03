# Portfolio — Briwel DODAHO

Portfolio personnel de **Briwel DODAHO**, développeur full-stack. Le site est traité comme un **plan de travail d'ingénieur** : quadrillage, cartouche d'identification, feuilles numérotées, nomenclature des livrables et annotations techniques.

## Concept

Chaque section est une planche du dossier :

| Planche | Contenu |
|---|---|
| PLAN 01 — Intro | Couverture typographique, cartouche d'identité, bandeau de mentions |
| PLAN 02 — Livrables | Nomenclature tabulaire des projets + dossier détaillé |
| PLAN 03 — Profil | Portrait légendé, note d'intention, exigences, nomenclature technique |
| PLAN 04 — Contact | Bon de demande (formulaire), email direct, index réseaux |

Deux rendus d'affichage : **Papier** (fond clair, encre bleu nuit) et **Cyanotype** (tirage bleu, lignes blanches), mémorisés en `localStorage`.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** — tokens CSS (couleurs, quadrillage, typographies)
- **Archivo Black / Archivo / Space Mono** — typographie industrielle
- **Framer Motion** — transitions du sommaire et des dossiers projet
- **React Router** — routes `/` et redirection des anciennes URL `/project/:slug`
- **React Helmet Async** — métadonnées et SEO
- **Lucide** — icônes

## Fonctionnalités

- Navigation par sommaire (01–04) avec section active et barre de progression.
- Dossiers projet en modale accessible : focus piégé, `Échap`, retour du focus, scroll verrouillé, URL partageable (`/?projet=slug`).
- Aperçu flottant « DÉTAIL A » au survol des livrables (desktop).
- Formulaire de contact FormSubmit avec états d'envoi / succès / erreur et repli e-mail.
- Responsive 390 px → 1440 px+, contrastes vérifiés, `prefers-reduced-motion` respecté.
- Grille de fond, repères d'angle et cotes décoratives générés en CSS.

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
├── components/     # TitleBlock, Hero, Work, ProjectSheet, About, Contact, Footer…
├── data/           # contenu du site (profil, projets, stack)
├── hooks/          # useMode (papier / cyanotype)
├── Pages/          # Home, NotFound
├── App.jsx         # routes
└── index.css       # tokens, quadrillage, utilitaires, animations
```

Le contenu est centralisé dans `src/data/content.js` : ajouter ou modifier un livrable ne demande aucune retouche des composants.

## Déploiement

Prévu pour Vercel (`vercel.json` avec réécriture SPA). Build statique :

```bash
npm run build
```

## Contact

- Email : [dodahobriwel@gmail.com](mailto:dodahobriwel@gmail.com)
- GitHub : [@Briwel](https://github.com/Briwel)
- LinkedIn : [Briwel DODAHO](https://www.linkedin.com/in/briwel-dodaho-5a6230423)
