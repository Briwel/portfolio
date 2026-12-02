export const staticProjects = [
  {
    id: 1,
    Title: "Plateforme de Partitions (Chœur Hangbé)",
    Description: "Application web pour musiciens avec lecteur audio, filtres SATB et achat sécurisé.",
    Link: "https://choeur-hangbe.ai.studio/",
    Img: "/hangbe.jpg"
  },
  {
    id: 2,
    Title: "Trovado",
    Description: "Plateforme touristique qui met en valeur les destinations et expériences à découvrir au Bénin.",
    Link: "https://trovado-three.vercel.app",
    Img: "/trovado-logo.png",
    IsLogo: true,
    Github: "https://github.com/Briwel/Trovado",
    TechStack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    Features: [
      "Découverte de destinations et d'expériences touristiques.",
      "Mise en valeur de sites touristiques au Bénin.",
      "Interface web dédiée à l'exploration du tourisme local."
    ]
  },
  {
    id: 3,
    Title: "Demeura",
    Description: "Plateforme immobilière pour rechercher des biens, consulter des annonces et mettre en relation clients et agents.",
    Link: "https://demeura-two.vercel.app",
    Img: "/demeura-logo.png",
    IsLogo: true,
    Github: "https://github.com/Briwel/Demeura",
    TechStack: ["React", "TypeScript", "Firebase", "Vite"],
    Features: [
      "Recherche et consultation d'annonces immobilières.",
      "Espaces dédiés aux clients et aux agents.",
      "Publication et gestion de biens immobiliers."
    ]
  },
  {
    id: 4,
    Title: "Rappels de factures SONEB",
    Description: "Outil de scraping déjà développé pour consulter les factures SONEB impayées, vérifier leur date limite de paiement et recevoir un rappel par e-mail chaque jour jusqu'à l'échéance. Le dépôt GitHub et la mise en ligne sont prévus prochainement.",
    Img: "/soneb-reminders.svg",
    IsLogo: true,
    Status: "Publication prochaine",
    Github: null,
    TechStack: [],
    Features: [
      "Consultation des factures SONEB encore impayées.",
      "Affichage du montant dû et de la date limite de paiement.",
      "Rappels par e-mail quotidiens jusqu'au jour de l'échéance."
    ]
  }
];
