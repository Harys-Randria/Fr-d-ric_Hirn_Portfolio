export const portfolioData = {
  personal: {
    name: "Frédéric HIRN",
    title: "Développeur Fullstack Freelance C# .NET & Java",
    subtitle: "Solutions IT pour PME et Grands Groupes",
    phone: "06 85 53 36 22",
    email: "hirnfrederic@gmail.com",
    location: "Strasbourg, France",
    image: "/frederic.jpg",
    website: "developpeur-freelance-strasbourg.fr",
  },
  about: {
    title: "À propos",
    description: "Développeur fullstack freelance avec +10 ans d'expérience en conception et livraison de solutions web et logicielles robustes et scalables : API, SaaS, applications métiers. Expert C# .NET Core et Java J2EE avec maîtrise complète du cycle de développement fullstack (Angular, TypeScript, SQL Server). Spécialisé en développement clé en main avec code propre, maintenable et performant, livré dans le respect des délais et du budget. Partenaire long terme pour maintenance, évolutions et support continu. Partenaire technique de confiance pour PME, Startups, Éditeurs de logiciel et DSI cherchant un renfort spécialisé C# .NET Fullstack et Java Fullstack.",
    clients: [
      "KUHN Group",
      "Crédit Mutuel",
      "MGEN",
      "AFPA",
      "Banque Populaire",
    ],
  },
  expertise: {
    title: "Domaines de compétences",
    areas: [
      {
        name: "Autonomie & Livraison Clé en Main",
        description: "Développeur fullstack fiable et autonome capable de délivrer des solutions web ou logicielles complètes de A à Z. Gestion complète des projets avec respect strict des délais et du budget. Expérience confirmée en développement de systèmes critiques pour la chaîne logistique (portail fournisseurs KUHN), applications métiers (gestion commandes, approvisionnements) et plateformes SaaS (gestion de clubs, marketplaces). Capacité à piloter des migrations technologiques complexes (AS400 vers SAP, migration bases de données vers SQL Server) avec coordination d'équipes et implication forte dans l'architecture et les choix technologiques. Livraison de solutions clé en main avec documentation complète et formation des utilisateurs.",
      },
      {
        name: "Expertise Fullstack C# .NET & Java",
        description: "Maîtrise des technologies C# / .NET Core / ASP.NET MVC et Java J2EE / Spring / Hibernate avec 9 ans d'expérience en développement fullstack. Expert en conception d'API RESTful, développement d'applications web avec Angular / TypeScript et intégration de bases de données (SQL Server, PostgreSQL, MySQL). Expérience confirmée en refactoring et amélioration qualité logicielle : réduction de la dette technique sur applications critiques en production, migration des connecteurs HTTP des Webservices (SOAP/REST), optimisation des performances via bonnes pratiques Java et Design Patterns. Développement de solutions multilingues avec workflow de validation (application Kuhn PIM) et automatisation de processus métiers (génération de contrats bancaires, signature électronique).",
      },
      {
        name: "Code Qualité & Support Long Terme",
        description: "Code propre, maintenable, performant et documenté avec application rigoureuse des bonnes pratiques de développement et Design Patterns. Expertise en DevOps et CI/CD (Docker, Azure DevOps, Git) pour garantir la qualité et la scalabilité des solutions. Expérience confirmée en maintenance corrective et évolutive d'applications critiques avec support fonctionnel auprès des équipes métiers (juristes, équipes internes). Partenaire long terme pour la maintenance, les évolutions et le support continu des applications. Support technique aux équipes internes pour la fluidité des processus de production. Architecture SOA / Middleware / ESB / BPEL avec modélisation UML et optimisation des requêtes SQL.",
      },
    ],
  },
  skills: {
    title: "Compétences techniques",
    backEnd: [
      "C# / .NET Core / ASP.NET MVC / API RESTful",
      "Java J2EE / Spring / Spring Boot / Hibernate",
    ],
    frontEnd: [
      "Angular / TypeScript / JavaScript / JQuery",
      "HTML / CSS / Bootstrap / Razor / JSF",
    ],
    databases: [
      "SQL Server / PostgreSQL / MySQL",
      "Modélisation et optimisation des requêtes",
    ],
    devOps: [
      "CI/CD / Docker / Azure DevOps",
      "Postman / SoapUI / Git",
    ],
    architecture: [
      "SOA / Middleware / ESB / BPEL",
      "UML / WSDL / SOAP / XML / XSL",
    ],
  },
  experience: [
    {
      company: "KUHN Group",
      sector: "Machines agricoles",
      position: "Développeur Full-Stack C# .NET",
      period: "Octobre 2021 - Novembre 2025",
      location: "Strasbourg, France",
      description: "KUHN Group - Groupe international de machines agricoles avec projets web à fort enjeu métier.",
      achievements: [
        "Développement et maintenance du portail fournisseurs avec gestion commandes et approvisionnements (système critique pour la chaîne logistique) incluant pilotage de la migration AS400 vers ERP SAP et migration des bases de données vers SQL Server",
        "Conception et développement de l'application Kuhn PIM pour gestion multilingue des libellés produits avec workflow de validation",
        "Collaboration étroite avec les équipes avec implication forte dans l'architecture et les choix technologiques",
      ],
      technologies: ["C#", "ASP.NET MVC", "Angular", "TypeScript", "SQL Server", "Azure DevOps"],
    },
    {
      company: "EFOR (mission KUHN)",
      position: "Développeur Full-Stack C# .NET",
      period: "Février - Septembre 2021",
      description: "EFOR - Mission chez KUHN Group pour développement portail fournisseurs.",
      achievements: [
        "Développement et maintenance du portail fournisseurs avec migration technologique AS400 vers SAP",
      ],
      technologies: ["C#", "ASP.NET MVC", "AngularJS", "SQL Server", "Azure DevOps"],
    },
    {
      company: "Apside - Mission Crédit Mutuel",
      sector: "EID, Strasbourg",
      position: "Développeur Full-Stack Java JEE & C# .NET",
      period: "Juin 2017 - Février 2021",
      location: "Strasbourg, France",
      description: "Crédit Mutuel - Projet IPMC Indigo pour automatisation de la génération de contrats bancaires et signature électronique.",
      achievements: [
        "Maintenance et amélioration de l'application PVB4 (moteur éditique) en remplacement de COBOL DOC2 avec support fonctionnel auprès des juristes pour mise en conformité des documents contractuels",
        "Support technique aux équipes internes pour la fluidité du processus de production",
      ],
      technologies: ["C#", ".NET", "SQL Server", "XML"],
    },
    {
      company: "Apside Top - Mission MGEN",
      sector: "Tours",
      position: "Développeur Full-Stack Java JEE",
      period: "Juin 2017 - Février 2021",
      location: "Tours, France",
      description: "MGEN - Refactoring et amélioration qualité logicielle d'une application critique en production.",
      achievements: [
        "Refactoring en profondeur de l'application métier RWEB pour réduire la dette technique avec migration des connecteurs HTTP des Webservices (SOAP/REST) et optimisation des performances via bonnes pratiques Java et Design Patterns",
      ],
      technologies: ["Java JEE", "Spring", "Hibernate", "JSF", "SQL"],
    },
    {
      company: "Groupe Adaming - Mission AFPA",
      sector: "via Sopra Steria",
      position: "Développeur Java JEE",
      period: "Octobre 2016 - Mai 2017",
      description: "AFPA - Développement et amélioration des applications de gestion des parcours emploi/formation.",
      achievements: [
        "Développement et amélioration des applications Gesfor et Intranet Référentiel avec maintenance corrective et évolutive des outils de gestion des parcours emploi/formation",
      ],
      technologies: ["Java JEE", "Spring", "Hibernate", "JSF", "EJB", "Bootstrap"],
    },
    {
      company: "Groupe Adaming - Mission Banque Populaire",
      sector: "via Infotel",
      position: "Développeur Java JEE",
      period: "Mars - Septembre 2016",
      description: "Banque Populaire - Projet renumérotation BIN pour fonctionnalités de mise en opposition et avenants cartes bancaires.",
      achievements: [
        "Développement sur plateformes Équinoxe (gestion interne) et Cyber (interface client) pour projet renumérotation BIN avec fonctionnalités de mise en opposition et avenants cartes bancaires",
      ],
      technologies: ["Java JEE", "XML", "SQL", "SoapUI"],
    },
  ],
  projects: [
    {
      title: "Plateforme SaaS Gestion Club d'Apnée",
      type: "Projet Freelance",
      location: "Strasbourg, France",
      description: "Développement d'une solution SaaS complète pour la gestion de clubs d'apnée.",
      achievements: [
        "Développement d'une plateforme SaaS complète pour la gestion de clubs d'apnée avec gestion des adhésions, planification des sorties, suivi des niveaux de certification et communication avec les membres",
        "Solution clé en main avec architecture scalable et interface utilisateur intuitive",
      ],
      technologies: ["C#", ".NET Core", "Angular", "TypeScript", "SQL Server", "Azure"],
      url: "apneestrasbourg.com",
    },
    {
      title: "AquaGarde Marketplace Aquariophilie",
      type: "Projet Freelance SaaS",
      location: "Strasbourg, France",
      description: "Marketplace mettant en relation les passionnés d'aquariophilie avec des prestataires de soins spécialisés.",
      achievements: [
        "Développement d'une marketplace complète pour mise en relation passionnés d'aquariophilie et prestataires de soins spécialisés avec gestion des annonces, réservations et suivi des interventions",
        "Plateforme SaaS avec système de paiement intégré et tableau de bord prestataires",
      ],
      technologies: ["C#", ".NET Core", "Angular", "TypeScript", "SQL Server", "API RESTful"],
      url: "aqua-garde.fr",
    },
    {
      title: "Site Vitrine Freelance",
      type: "Projet Personnel",
      location: "Strasbourg, France",
      description: "Site vitrine présentant l'offre freelance, compétences et réalisations.",
      achievements: [
        "Développement du site vitrine présentant l'offre freelance, compétences et réalisations destiné à la prospection de clients en Alsace et au niveau national",
        "Optimisation SEO pour visibilité locale et nationale sur les requêtes développeur fullstack Strasbourg",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "SEO"],
      url: "developpeur-freelance-strasbourg.fr",
    },
  ],
  education: [
    {
      school: "INTI Formation",
      qualification: "Formation Développeur Informatique",
      year: "2016",
    },
    {
      school: "ENSEGID, Institut Polytechnique de Bordeaux",
      qualification: "DU de Géosciences - Dépollution des Sols et Hydrologie",
      year: "2013-2014",
      location: "Bordeaux, France",
    },
    {
      school: "Université Paris Sud (Paris XI)",
      qualification: "Master 2 Sciences de la Terre - Sédimentologie, Géophysique, Géochimie",
      year: "2011-2012",
      location: "Paris, France",
    },
    {
      school: "Université de Bourgogne",
      qualification: "Master 1 Sciences de la Terre - Géobiosphère, Sédimentologie",
      year: "2010-2011",
      location: "Bourgogne, France",
    },
    {
      school: "Université Louis Pasteur",
      qualification: "Licence Sciences de la Terre - Géologie, Géochimie",
      year: "2007-2010",
      location: "Strasbourg, France",
    },
  ],
  languages: [
    { language: "Français", level: "Langue maternelle" },
    { language: "Anglais", level: "Professionnel" },
    { language: "Espagnol", level: "Notions" },
    { language: "Japonais", level: "Notions" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/fr%C3%A9d%C3%A9ric-hirn-a717a06a/",
    malt: "https://www.malt.fr/profile/frederichirn",
    collective: "collective.com",
    calendly: "https://calendly.com/hirnfrederic",
    website: "developpeur-freelance-strasbourg.fr",
  },
  colors: {
    primary: "#00D9FF",
    accent: "#FF3366",
    dark: "#1A1A2E",
    light: "#FFFFFF",
    neutral: "#F5F5F5",
  },
};