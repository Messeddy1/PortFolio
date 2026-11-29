import project1 from "../assets/projects/project1.png";
import project2 from "../assets/projects/ResumePhoto/AI-Resume-Home.png";
// import project3 from "../assets/projects/project3.png";
import project4 from "../assets/projects/bazaar.png";
import Project5 from "../assets/projects/LocationCars/locationHome.png";
import project6 from "../assets/projects/projectTargetGroup.png";
import project7 from "../assets/projects/DentalBookingSystem/DentalBookingSystem.png";

import DentalBookingSystem2 from "../assets/projects/DentalBookingSystem/DentalBookingSystem2.png";
import DentalBookingSystem3 from "../assets/projects/DentalBookingSystem/DentalBookingSystem3.png";
import DentalBookingSystem4 from "../assets/projects/DentalBookingSystem/DentalBookingSystem4.png";
import DentalBookingSystem5 from "../assets/projects/DentalBookingSystem/DentalBookingSystem5.png";
import DentalBookingSystem6 from "../assets/projects/DentalBookingSystem/DentalBookingSystem6.png";
import DentalBookingSystem7 from "../assets/projects/DentalBookingSystem/DentalBookingSystem7.png";
import DentalBookingSystem8 from "../assets/projects/DentalBookingSystem/DentalBookingSystem8.png";

import resume1 from "../assets/projects/ResumePhoto/AI-Resume-Home2.png";
import resume2 from "../assets/projects/ResumePhoto/AI-Resume-Login.png";
import resume3 from "../assets/projects/ResumePhoto/AI-Resume-Dashboard.png";
import resume4 from "../assets/projects/ResumePhoto/AI-Resume-create-name-of-rasume.png";
import resume5 from "../assets/projects/ResumePhoto/Reed-Woods-Info.png";
import resume6 from "../assets/projects/ResumePhoto/education.png";
import resume7 from "../assets/projects/ResumePhoto/lang.png";
import resume8 from "../assets/projects/ResumePhoto/professional-Experience.png";
import resume9 from "../assets/projects/ResumePhoto/skills.png";
import resume10 from "../assets/projects/ResumePhoto/summary.png";
import location1 from "../assets/projects/LocationCars/dashboardLocation.png";
import location2 from "../assets/projects/LocationCars/filterLocationProject.png";
import location3 from "../assets/projects/LocationCars/rentalLocation.png";

export const HERO_CONTENT = `Développeur web Junior orienté résultats, spécialisé dans la création d’applications web performantes et scalables.

Chez IntegralTech (Marrakech), je participe activement au développement de systèmes ERP, en utilisant des technologies modernes telles que React, TypeScript et Laravel API, tout en respectant les standards de qualité, de performance et de maintenabilité.

Je suis particulièrement attentif à la structure du code, à l’optimisation des performances et à l’expérience utilisateur, avec une approche basée sur les bonnes pratiques et les architectures propres.

Passionné par le développement et en constante évolution, je cherche à intégrer une entreprise innovante où je pourrai contribuer concrètement, apprendre rapidement et évoluer vers un rôle de développeur Full-Stack expérimenté.`;

export const ABOUT_TEXT = `
Je suis un développeur full stack Junior, passionné par la création d’applications web modernes, efficaces et conviviales. Je travaille actuellement chez IntegralTech à Marrakech, où je participe au développement et à la maintenance de solutions ERP en environnement professionnel.

Je maîtrise des technologies telles que React.js, TypeScript, Tailwind CSS, Bootstrap, Laravel, PHP et MySQL, et je mets un point d’honneur à écrire un code propre, structuré et évolutif.

Mon parcours est guidé par une curiosité constante pour les technologies du web et une forte volonté d’apprendre. Mon objectif est de continuer à évoluer au sein d’équipes dynamiques, relever des défis techniques et contribuer à des projets concrets à forte valeur ajoutée.

En dehors du développement, j’aime explorer de nouvelles technologies, approfondir mes connaissances et m’impliquer dans des projets open-source afin d’améliorer mes compétences et adopter les bonnes pratiques du métier.
`;



export const EDUCATIONS = [
  {
    year: "2023 - 2025",
    role: "Diplôme Technicien spécialisé en développement informatique",
    School: "ESET",
  },
  {
    year: "2021 - 2022",
    role: "Baccalauréat sciences physiques",
    School: "Abo Abas Esebti ",
  },
];

export const PROJECTS = [
  {
    title: "Weather App",
    image: project1,
    url: "https://weather-app-five-rust-51.vercel.app/",
    description:
      "Cette application météo fournit des mises à jour météorologiques en temps réel pour n'importe quelle ville. Elle utilise l'API Fetch pour récupérer les données météorologiques d'une API externe.",
    longDescription: `Cette application météo fournit des mises à jour météorologiques en temps réel pour n'importe quelle ville. 
    Elle utilise l'API Fetch pour récupérer les données météorologiques d'une API externe, tandis que Redux gère la gestion 
    d'état dans l'application. Les utilisateurs peuvent consulter des détails météorologiques clés tels que la température, 
    l'humidité et la vitesse du vent. L'application intègre également la gestion des erreurs pour les noms de ville invalides 
    ou les requêtes échouées, et son design réactif garantit un fonctionnement fluide sur les ordinateurs de bureau et les 
    appareils mobiles.`,
    technologies: ["React", "Redux", "CSS", "Weather API"],
    github: "https://github.com/Messeddy1/weather-app",
    galleryImages: [],
  },
  // {
  //   title: "Portfolio",
  //   image: project3,
  //   url: "#",
  //   description:
  //     "Portfolio personnel mettant en valeur projets et compétences avec un design interactif et moderne utilisant Framer Motion et Tailwind CSS.",
  //   longDescription: `Ce portfolio personnel met en valeur des projets et des compétences avec un design interactif et moderne. 
  //   Il utilise Framer Motion pour des animations et des transitions fluides, offrant une expérience utilisateur dynamique. 
  //   Tailwind CSS est utilisé pour un style rapide et réactif, garantissant que le portfolio soit agréable à regarder sur 
  //   tous les appareils. Le projet met en avant des réalisations clés et intègre des principes de design propres et efficaces.`,
  //   technologies: ["React", "Framer Motion", "TailwindCSS", "Vite"],
  //   github: "https://github.com/Messeddy1/PortFolio",
  //   galleryImages: [],
  // },
  {
    title: "Bazaar",
    image: project4,
    // url: "https://bazaarya.store",
    description:
      "Application e-commerce pour produits artisanaux marocains, construite avec React et Laravel Sanctum.",
    longDescription: `Bazaar est une application web responsive développée pour mon projet de fin d'études (PFE), 
    dédiée à la vente de produits artisanaux marocains. L'application est construite avec React et Redux pour le frontend, 
    et utilise une API Laravel Sanctum pour le backend. Elle offre une expérience d'achat complète avec gestion des 
    produits, panier, authentification et paiement sécurisé.`,
    technologies: [
      "React",
      "Redux",
      "Laravel",
      "TailwindCSS",
      "MySQL",
      "Stripe",
    ],
    github: "https://github.com/Messeddy1/project_Bazaar_front_end",
    galleryImages: [],
  },
  {
    title: "Resume Builder",
    image: project2,
    url: "https://drive.google.com/file/d/1Cg9rw6mex-qGZmNt6g5ovQNWhShx4EG4/view?usp=drive_link",
    description:
      "Application web innovante pour générer des CV personnalisés avec IA, utilisant React.js, Clerk et Strapi.",
    longDescription: `J’ai développé une application web innovante permettant de générer automatiquement des résumés et descriptions personnalisées grâce à l’intelligence artificielle.
L’application est construite avec React.js pour le front-end, intégrée avec Clerk afin de gérer l’authentification sécurisée des utilisateurs, et repose sur Strapi comme back-end pour la gestion des données et du contenu.

L’outil offre à l’utilisateur la possibilité de créer un CV professionnel en quelques clics, d’obtenir des suggestions de contenu optimisées par IA, et de télécharger ou partager facilement son CV au format souhaité.

Ce projet met en valeur mes compétences en développement full-stack (React.js, API, Strapi), en intégration de solutions d’authentification modernes (Clerk), et en exploitation de l’IA pour améliorer l’expérience utilisateur.`,
    technologies: ["React.js", "Clerk", "Strapi", "TailwindCSS", "OpenAI API"],
    github: "https://github.com/Messeddy1/resume_ai",
    galleryImages: [
      resume1,
      resume2,
      resume3,
      resume4,
      resume5,
      resume6,
      resume7,
      resume8,
      resume9,
      resume10,
    ],
  },
  {
    title: "Location Voiture",
    image: Project5,
    url: "https://drive.google.com/file/d/1I6kpAsMuMC_633cLqGnZoC49rAhpJMm1/view?usp=sharing",
    description:
      "Mon application De Voutuer est une plateforme moderne de location et de réservation de voitures, développée avec Laravel API pour la partie back-end et React.js pour le front-end.",
    longDescription: `Mon application De Voutuer est une plateforme moderne de location et de réservation de voitures, développée avec Laravel API pour la partie back-end et React.js pour le front-end.

L’interface utilisateur est conçue avec Tailwind CSS, ce qui offre un design élégant, réactif et moderne.
Pour la gestion des états de l’application, j’ai utilisé Context API combiné avec Axios afin de gérer efficacement les appels API et la communication entre le client et le serveur.

Cette application permet aux utilisateurs de parcourir les voitures disponibles, de réserver en ligne, et aux administrateurs de gérer facilement le parc automobile et les réservations via une interface intuitive.

C’est une solution complète qui met l’accent sur la performance, l’expérience utilisateur et la simplicité d’utilisation.`,

    technologies: ["React.js", "Laravel", "TailwindCSS", "MySQL", "Axios"],
    github: "https://github.com/Messeddy1/loacation",
    galleryImages: [location1, location2, location3],
  },
  {
    title: "TARGETGROUP",
    image: project6,
    url: "https://target.cosettetesting.qa/",
    description:
      "Application web avec un dashboard complet permettant de gérer tout le contenu du site, y compris les produits, les photos, les sections et les textes des différentes pages.",
    longDescription: `Ce projet freelance consistait à développer et optimiser le dashboard Laravel pour le site TARGETGROUP. 
  Le dashboard permet un contrôle complet du contenu du site, incluant les produits, les images, les sections, et les textes des pages etc... . 
  J'ai assuré la mise en place de fonctionnalités CRUD, la gestion des médias, ainsi que l'organisation des sections pour faciliter la navigation 
  et l'administration par les utilisateurs du back-office.`,
    technologies: ["Laravel", "Blade", "MySQL", "JavaScript"],
    github: "#",
    galleryImages: [],
    role: "Développeur Laravel Freelance",
    tasks:
      "Développement et optimisation du dashboard pour gérer tout le contenu et les produits du site TARGETGROUP.",
  },
  {
    title: "Dental Booking System",
    image: project7,
    url: "https://drive.google.com/file/d/1QEgWRn1ldBXbIDfDOfFLZpRJ0IPmM-2j/view?usp=sharing",
    description:
      "Système de réservation pour un cabinet dentaire avec tableau de bord complet pour les administrateurs et employés, gestion des rendez-vous, services et profils des employés.",
    longDescription: `Ce projet consistait à développer un système de réservation pour un cabinet dentaire en utilisant React.js et Tailwind pour le front-end, avec Laravel API pour le back-end. 
Le système permet :
- La gestion des services proposés par le cabinet.
- La gestion des employés (profil, jours de travail, et rendez-vous).
- Un tableau de bord admin pour ajouter, mettre à jour ou supprimer des services et des employés.
- Un tableau de bord employé affichant uniquement son profil, ses jours de travail et ses rendez-vous, avec possibilité de confirmer ou annuler des rendez-vous.
- Chaque employé dispose d'un calendrier personnel pour suivre ses disponibilités et rendez-vous.`,
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Laravel API",
      "MySQL",
      "JavaScript",
    ],
    github: "https://github.com/Messeddy1/booking-react",
    galleryImages: [
      DentalBookingSystem2,
      DentalBookingSystem3,
      DentalBookingSystem4,
      DentalBookingSystem5,
      DentalBookingSystem6,
      DentalBookingSystem7,
      DentalBookingSystem8,
    ], // add screenshots if any
    role: "Développeur Full Stack",
    tasks:
      "Développement d'un système de réservation complet avec gestion des services, employés, et rendez-vous pour un cabinet dentaire. Mise en place d'un tableau de bord pour l'administration et la gestion personnelle des employés.",
  },
];
export const EXPERIENCE = [
  {
    year: "Janvier 2026 - Présent",
    role: "Développeur Web",
    company: "IntegralTech",
    tasks: `
Développement & Collaboration :
Participation active au développement et à la maintenance d’un ERP, avec intervention en front-end (React TypeScript) et back-end (Laravel API). Collaboration étroite avec l’équipe technique dans un environnement professionnel structuré.

Module GED (Gestion Électronique des Documents) :
Conception et développement d’un système complet d’archivage numérique.
Implémentation de l’upload sécurisé, prévisualisation en temps réel et indexation des documents.

Module Logistique (Agences de Voyage) :
Développement de fonctionnalités métiers : gestion des transferts, affectation des chauffeurs et suivi des flottes.
Automatisation de la génération de documents (vouchers, feuilles de route) en PDF via API.

Maintenance & Qualité Logicielle :
Maintenance corrective et évolutive de l’ERP avec résolution de bugs complexes.
Optimisation des performances (Eager Loading, requêtes SQL).
Application des bonnes pratiques (SOLID, Clean Code) et gestion du code avec Git.
`,
    companyUrl: "https://integraltech.ma/",
  },

  {
    year: "October 2025 - December 2025",
    role: "Développeur Web Stagiaire",
    company: "IntegralTech",

    tasks:
      "Participation active à des projets de développement web, y compris un projet ERP, apprentissage et maîtrise de nouvelles technologies, contribution au code côté front-end et back-end, et collaboration au sein d'une équipe professionnelle.",
    companyUrl: "https://integraltech.ma/",
  },
  {
    year: "Freelance",
    role: "Développeur Laravel Freelance",
    company: "Indépendant",
    tasks:
      "Réalisation de plusieurs projets en freelance avec Laravel, incluant le développement, l’optimisation et le déploiement d’applications web adaptées aux besoins des clients.",
    companyUrl: "#",
  },

  {
    year: "August 2025",
    role: "Stage PFE",
    company: "Webcinq",
    tasks:
      "Stage de fin d'études (PFE) : Participation à un projet de développement web complet, intégration de technologies modernes et gestion de projet en équipe.",
    companyUrl: "https://www.webcinq.com/",
  },
  // RED WALLS (original)
  {
    year: "Juin 2025",
    role: "Stage PFE",
    company: "RED WALLS",
    tasks:
      "Stage de fin d'études (PFE) : Participation à un projet de développement WordPress avancé, gestion de l'intégration de plugins et optimisation des performances.",
    companyUrl: "https://www.redwalls.ma/",
  },
];
export const CONTACT = {
  // address: "CM BLOCK 2 APT 15 DAWDIYAT MARRAKECH ",
  phoneNo: "+212 669 49 98 42",
  email: "mohamedesseddyqqy@gmail.com",
  gmailLink: "mohamedesseddyqqy@gmail.com",
};

export const TECHNOLOGIES = [
  {
    name: "React.js",
    icon: "RiReactjsLine",
    color: "#61DAFB",
    variants: 0.4,
  },
  {
    name: "React Native",
    icon: "TbBrandReactNative",
    color: "#61DAFB",
    variants: 0.5,
  },
  {
    name: "Laravel",
    icon: "SiLaravel",
    color: "#F53003",
    variants: 0.6,
  },
  {
    name: "TypeScript",
    icon: "SiTypescript",
    color: "#3178C6",
    variants: 0.7,
  },
  {
    name: "Tailwind CSS",
    icon: "SiTailwindcss",
    color: "#38BDF8",
    variants: 0.8,
  },
  {
    name: "Expo",
    icon: "SiExpo",
    color: "#ffffff",
    variants: 0.9,
  },
  {
    name: "Bootstrap",
    icon: "SiBootstrap",
    color: "#8011F5",
    variants: 1.0,
  },
  {
    name: "PHP",
    icon: "TbBrandPhp",
    color: "#3578B6",
    variants: 1.1,
  },
  {
    name: "MySQL",
    icon: "SiMysql",
    color: "#0875a4",
    variants: 1.2,
  },
  {
    name: "Firebase",
    icon: "SiFirebase",
    color: "#FFCA28",
    variants: 1.3,
  },
];

export const MOBILE_APP = {
  title: "TMS Logistics — Driver Mobile App",
  version: "v1.9.2",
  company: "IntegralTech",
  companyUrl: "https://integraltech.ma/",
  description:
    "Application mobile professionnelle React Native / Expo développée pour le module logistique et transport touristique de l'ERP IntegralTech. Solution complète pour chauffeurs : gestion des courses, fiches de mission PDF, rappels automatiques, suivi carburant (gasoil), congés, dépenses et odomètre.",
  platform: "iOS & Android (Cross-Platform)",
  technologies: [
    "React Native",
    "Expo (EAS Build & Updates)",
    "TypeScript",
    "Laravel REST API",
    "Firebase FCM",
    "Expo Notifications (Local Reminders)",
    "Expo FileSystem & Sharing",
    "TailwindCSS / NativeWind",
    "AsyncStorage",
  ],
  features: [
    "Gestion complète des réservations & courses avec géolocalisation GPS en direct",
    "Téléchargement et partage direct des programmes et vouchers en PDF via Expo Sharing",
    "Service d'arrière-plan de notifications de rappel programmées pour chaque mission",
    "Gestion sécurisée des encaissements (paiement direct chauffeur verrouillé avant fin de course)",
    "Module dédié Gasoil / Carburant avec saisie des pleins, kilométrage et photos de tickets",
    "Module Congés & Jours de Repos avec affichage des soldes et suivi des demandes",
    "Déclaration détaillée des dépenses et frais de route avec pièces justificatives",
    "Suivi kilométrique au départ et à l'arrivée avec calcul automatique du différentiel",
    "Système de mise à jour transparente in-app (EAS OTA) et écran de maintenance",
    "Support du thème sombre/clair et conception responsive multi-écrans",
  ],
  type: "Enterprise — Application privée de flotte",
};
