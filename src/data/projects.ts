// Real job sites, one page each (/realisations/{slug}). Shared with server.ts
// through routeMeta.ts: keep imports out of this file.
// Describe only what the photos show or what the company confirmed.
export type ProjectPhoto = {
  /** Base name in public/realisations: {file}.webp and {file}-640.webp (640px wide). */
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  city: string;
  citySlug: string;
  intro: string[];
  work: string[];
  photos: ProjectPhoto[];
  /** 1200x630 social preview in public/realisations. */
  ogImage: string;
  /** Service pages (slugs of SERVICES) this job illustrates. */
  services: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "joints-placo-peinture-cambrai",
    title: "Joints de placo et peinture d’une grande pièce à Cambrai",
    metaTitle: "Joints placo et peinture à Cambrai : avant / après | HN",
    description:
      "Chantier à Cambrai (59) : joints et enduits sur plaques de plâtre, puis peinture blanche des murs et du plafond. Photos avant / après.",
    city: "Cambrai",
    citySlug: "cambrai-59400",
    intro: [
      "Au départ, la pièce est entièrement en plaques de plâtre : les joints entre plaques et les têtes de vis sont visibles sur les murs comme au plafond. À l’arrivée, les surfaces sont blanches et uniformes, y compris autour des spots encastrés, de la fenêtre intérieure et du renfoncement.",
      "Un plafond équipé de spots est exigeant : la lumière rasante révèle le moindre défaut. C’est la qualité des joints et du ponçage, avant la peinture, qui fait la différence.",
    ],
    work: [
      "Joints et enduits sur plaques de plâtre, murs et plafond",
      "Reprise des angles, du renfoncement et du tour de la fenêtre intérieure",
      "Mise en peinture blanche des murs et du plafond",
    ],
    photos: [
      { file: "piece-spots-avant", width: 1200, height: 1600, alt: "Avant : joints et enduits en cours sur les plaques de plâtre des murs et du plafond", caption: "Avant : joints et enduits en cours" },
      { file: "piece-spots-apres", width: 1200, height: 1600, alt: "Après : murs et plafond blancs, lisses, avec spots encastrés", caption: "Après : murs et plafond peints" },
      { file: "piece-spots-apres-2", width: 1200, height: 1600, alt: "La même pièce peinte en blanc, vue vers la porte vitrée bleue", caption: "La pièce terminée, côté porte" },
    ],
    ogImage: "piece-spots-apres-og.jpg",
    services: ["platrerie", "enduit", "artisan-peintre"],
  },
  {
    slug: "peinture-facade-cambrai",
    title: "Peinture de façade ocre à Cambrai",
    metaTitle: "Peinture de façade à Cambrai : chantier ocre | HN Rénovation",
    description:
      "Chantier de peinture extérieure à Cambrai (59) : façade et pignon d’un bâtiment à étage peints en ocre, avec échafaudages roulants. Photos.",
    city: "Cambrai",
    citySlug: "cambrai-59400",
    intro: [
      "Ce bâtiment à étage a reçu une teinte ocre unie sur sa façade et sur son pignon côté rue. Les photos ont été prises pendant le chantier : les échafaudages roulants sont en place et le sol est protégé au pied des murs.",
      "Le pignon donne directement sur la rue et la façade compte plusieurs ouvertures. Les tours d’échafaudage mobiles permettent d’atteindre la rive de toit et de se déplacer le long du mur.",
    ],
    work: [
      "Peinture de la façade et du pignon dans une teinte ocre unie",
      "Finitions autour des fenêtres, des appuis et de la descente d’eau",
      "Protection du sol et travail sur échafaudages roulants",
    ],
    photos: [
      { file: "facade-ocre", width: 1200, height: 900, alt: "Façade ocre d’un bâtiment à étage, avec un peintre sur un échafaudage roulant", caption: "La façade et le pignon pendant le chantier" },
      { file: "facade-ocre-pignon", width: 1200, height: 1600, alt: "Pignon côté rue peint en ocre, avec une fenêtre à barreaux", caption: "Le pignon côté rue" },
    ],
    ogImage: "facade-ocre-og.jpg",
    services: ["peinture-exterieure", "artisan-peintre"],
  },
  {
    slug: "peinture-interieure-maison-cambrai",
    title: "Peinture intérieure d’une maison à Cambrai",
    metaTitle: "Peinture intérieure d’une maison à Cambrai | HN Rénovation",
    description:
      "Chantier de peinture intérieure à Cambrai (59) : murs et plafonds blancs dans plusieurs pièces d’une maison, jusqu’aux toilettes. Photos.",
    city: "Cambrai",
    citySlug: "cambrai-59400",
    intro: [
      "Dans cette maison, plusieurs pièces ont été peintes en blanc, murs et plafonds. Une teinte claire et continue agrandit visuellement les volumes et laisse entrer la lumière, surtout dans une pièce en longueur comme celle-ci.",
      "Les photos montrent la même pièce avant et après la pose du sol, puis un angle terminé et les toilettes. Dans un petit espace comme des toilettes, chaque angle est sous les yeux : les raccords avec les plinthes et la fenêtre doivent être nets.",
    ],
    work: [
      "Peinture blanche des murs et des plafonds dans plusieurs pièces",
      "Finitions le long des plinthes, des portes et des fenêtres",
      "Peinture des petites surfaces, dont les toilettes",
    ],
    photos: [
      { file: "maison-piece-avant-sol", width: 900, height: 1200, alt: "Pièce en longueur aux murs et plafond blancs, avant la pose du sol", caption: "La pièce avant la pose du sol" },
      { file: "maison-piece-apres", width: 1200, height: 1600, alt: "La même pièce terminée, murs et plafond blancs avec un sol effet bois", caption: "La même pièce terminée" },
      { file: "maison-angle", width: 1200, height: 1600, alt: "Angle de deux murs blancs avec plinthes blanches et sol effet bois", caption: "Un angle terminé" },
      { file: "maison-wc", width: 1200, height: 1600, alt: "Toilettes aux murs et plafond blancs avec une petite fenêtre", caption: "Les toilettes" },
    ],
    ogImage: "maison-piece-apres-og.jpg",
    services: ["peinture-interieure", "artisan-peintre"],
  },
  {
    slug: "peinture-pistolet-grand-volume-cambrai",
    title: "Peinture au pistolet d’un grand volume à Cambrai",
    metaTitle: "Peinture au pistolet à Cambrai : grand volume | HN",
    description:
      "Chantier à Cambrai (59) : peinture au pistolet d’une pièce à très haut plafond, avec tour roulante et protection complète du sol et des vitrages.",
    city: "Cambrai",
    citySlug: "cambrai-59400",
    intro: [
      "Cette pièce à très haut plafond est peinte au pistolet, depuis une tour roulante. La photo est prise en plein chantier : les murs sont déjà blancs, tandis que les joints des plaques de plâtre restent visibles au plafond.",
      "Sur de grandes surfaces, le pistolet répartit la peinture de façon régulière. En contrepartie, tout ce qui ne doit pas être peint est protégé : ici, le sol, les portes vitrées et les fenêtres sont entièrement couverts.",
    ],
    work: [
      "Protection du sol, des portes vitrées et des fenêtres",
      "Peinture au pistolet des murs et du plafond",
      "Travail en hauteur sur tour roulante",
    ],
    photos: [
      { file: "grand-volume-pistolet", width: 1200, height: 1600, alt: "Peintre sur une tour roulante dans une pièce à haut plafond, avec une pompe à peinture et des bâches au sol", caption: "Mise en peinture au pistolet, sol et vitrages protégés" },
    ],
    ogImage: "grand-volume-pistolet-og.jpg",
    services: ["peinture-interieure", "enduit", "platrerie"],
  },
];

export const projectPath = (project: Project) => `/realisations/${project.slug}`;

export const getProjectBySlug = (slug?: string) => PROJECTS.find((project) => project.slug === slug);

export const getProjectsFor = (serviceSlug: string, citySlug: string) =>
  PROJECTS.filter((project) => project.citySlug === citySlug && project.services.includes(serviceSlug));
