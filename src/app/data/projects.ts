import ecommerceLogo from '../../assets/LOGO.png';
import soramtfrLogo from '../../assets/soramtfr logo.png';
import staticInterfaceImage from '../../assets/Interface statique.png';
import teriyawebLogo from '../../assets/teriyaweb-logo.png';


export type PortfolioProject = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  imageFit?: 'contain' | 'cover';
  demoUrl?: string;
  demoLabel?: string;
  repoUrl?: string;
  rotation: number;
  status: string;
  coverFrom: string;
  coverTo: string;
  objectifs: string[];
  pointsCles: string[];
};

export const projects: PortfolioProject[] = [

  {
    id: "teriyaweb",
    title: "TeriyaWeb",
    subtitle: "Site vitrine de services web",
    description:
      "TeriyaWeb est mon site vitrine. J’y présente mes services de conception et de refonte de sites web pour les entrepreneurs, les associations et les petites structures.",
    stack: ["WordPress", "Elementor", "Astra", "WooCommerce"],
    image: teriyawebLogo,
    imageAlt: "Logo de TeriyaWeb",
    imageFit: 'contain',
    demoUrl: "https://teriyaweb.com/",
    demoLabel: "Visiter le site",
    rotation: 1,
    status: "Site vitrine",
    coverFrom: "#edf7ee",
    coverTo: "#a8c8a0",
    objectifs: [
      "Présenter mes prestations et expliquer comment j’accompagne un projet web.",
      "Permettre aux personnes intéressées de me contacter pour parler de leur projet.",
    ],
    pointsCles: [
      "Site réalisé avec WordPress et le thème Astra.",
      "Mise en page personnalisée avec Elementor.",
    ],
  },
  {
    id: "SITE E-COMMERCE",
    title: "Projet e-commerce",
    subtitle: "Site web full-stack",
    description:
      "Un site e-commerce complet avec inscription, connexion, gestion des utilisateurs, catalogue de produits et espace d’administration. Le projet repose sur un front-end Angular, une API Spring Boot sécurisée et une base de données PostgreSQL.",
    stack: ["Angular 19", "TypeScript", "HTML", "CSS", "Spring Boot","Java 21","Spring Security","JWT","BCrypt","PostgreSQL"],
    image: ecommerceLogo,
    imageAlt: "Logo du projet e-commerce",
    demoUrl: "https://soramtfr-projet.netlify.app",
    repoUrl: "https://github.com/Ramah409",
    rotation: 1,
    status: "PROJET FULL-STACK FINALISÉ",
    coverFrom: "#edf7ea",
    coverTo: "#9bc48f",
    objectifs: [
      "Concevoir un site e-commerce clair pour présenter des produits d’autodéfense légaux et responsables.",
      "Mettre en place un parcours utilisateur complet : inscription, connexion, catalogue, recherche, panier, favoris et profil.",
      "Relier le front-end Angular à une API Spring Boot avec une base de données PostgreSQL.",
    ],
    pointsCles: [
      "Le front-end et le back-end sont développés séparément.",
      "Authentification sécurisée avec JWT, BCrypt et gestion des rôles.",
      "API testée avec Postman et données vérifiées avec pgAdmin.",
      "Déploiement travaillé avec GitHub, Render et Netlify.",
    ],
  },
  {
    id: "Boutique e-commerce – Soramtfr",
    title: "Boutique en ligne Soramtfr",
    subtitle: "Site e-commerce sous WordPress",
    description:
      "J’ai réalisé la boutique en ligne de Soramtfr dans un univers doux, discret et élégant. Le site met en avant les collections et l’identité de la marque, avec une navigation simple de la découverte des produits au panier.",
    stack: ["WordPress", "WooCommerce", "Elementor", "WoodMart", "Stripe", "PayPal", "Tidio Chat", "Packlink"],
    image: soramtfrLogo,
    imageAlt: "Logo du projet WordPress",
    demoUrl: "https://www.soramtfr.com/",
    rotation: -1,
    status: "Projet CMS",
    coverFrom: "#e8f4eb",
    coverTo: "#89b497",
    objectifs: [
      "Mettre en place une boutique en ligne avec WordPress et WooCommerce.",
      "Organiser les produits, les pages et la navigation.",
      "Personnaliser l’identité visuelle et l’expérience d’achat.",
    ],
    pointsCles: [
      "Boutique construite avec WordPress et WooCommerce.",
      "Mise en page personnalisée avec Elementor et WoodMart.",
      "Gestion des produits, des paiements, des formulaires et des cookies, ainsi que maintenance du site.",
    ],
  },
  {
    id: "PROJET FRONT-END",
    title: "Interface e-commerce statique",
    subtitle: "Site de montres et accessoires",
    description:
      "Une interface e-commerce statique réalisée en HTML, CSS et JavaScript pour présenter l’univers d’une marque de montres. Le projet met l’accent sur la mise en page, le visuel d’accueil et la présentation des catégories de produits.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: staticInterfaceImage,
    imageAlt: "Capture de l’interface e-commerce statique",
    demoUrl: "/projects/interface-ecommerce/index.html",
    repoUrl: "",
    rotation: -2,
    status: "Projet front-end",
    coverFrom: "#eef7e8",
    coverTo: "#bfd99a",
    objectifs: [
      "Construire une page d’accueil inspirée d’une boutique en ligne.",
      "Travailler la structure HTML, la mise en forme CSS et les effets JavaScript.",
      "Mettre en valeur une marque de montres avec une présentation claire et visuelle.",
    ],
    pointsCles: [
      "Interface statique centrée sur l’intégration front-end.",
      "Univers visuel autour des montres, bijoux et accessoires.",
      "En-tête, visuel principal, catégories et mise en page e-commerce.",
    ],
  },
];

export const projectsById: Record<string, PortfolioProject> =
  Object.fromEntries(
    projects.map((project) => [project.id, project]),
  ) as Record<string, PortfolioProject>;
