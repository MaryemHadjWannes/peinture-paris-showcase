// Photos shown on the town pages, different on each one. The jobs were not done
// in those towns: never name the town in a caption or an alternative text.
// Files: public/realisations/{file}.webp and {file}-640.webp.
export type WorkExample = { file: string; caption: string; alt: string };

const PHOTOS = {
  "facade-ocre": { caption: "Façade peinte en ocre", alt: "Façade ocre d’un bâtiment à étage, avec un peintre sur un échafaudage roulant" },
  "facade-ocre-pignon": { caption: "Pignon peint en ocre", alt: "Pignon peint en ocre, avec une fenêtre à barreaux" },
  "piece-spots-avant": { caption: "Joints et enduits en cours", alt: "Joints et enduits en cours sur des murs et un plafond en plaques de plâtre" },
  "piece-spots-apres": { caption: "La même pièce, une fois peinte", alt: "Murs et plafond blancs et lisses, avec spots encastrés" },
  "piece-spots-apres-2": { caption: "Murs et plafond blancs", alt: "Grande pièce aux murs et plafond blancs, avec une porte vitrée bleue" },
  "maison-piece-apres": { caption: "Pièce peinte en blanc", alt: "Pièce en longueur aux murs et plafond blancs, avec un sol effet bois" },
  "maison-piece-avant-sol": { caption: "Murs blancs, avant la pose du sol", alt: "Pièce aux murs et plafond blancs, avant la pose du sol" },
  "maison-angle": { caption: "Angle et plinthes", alt: "Angle de deux murs blancs avec plinthes blanches" },
  "maison-wc": { caption: "Toilettes peintes en blanc", alt: "Toilettes aux murs et plafond blancs avec une petite fenêtre" },
  "joints-en-cours": { caption: "Joints de plaques de plâtre", alt: "Pièce en chantier avec joints enduits sur les murs et le plafond" },
  "grand-volume-pistolet": { caption: "Peinture au pistolet", alt: "Peintre sur une tour roulante dans une pièce à haut plafond, sol protégé par des bâches" },
};

const BY_TOWN: Record<string, (keyof typeof PHOTOS)[]> = {
  "douai-59500": ["facade-ocre", "piece-spots-apres-2", "maison-wc"],
  "valenciennes-59300": ["maison-piece-apres", "facade-ocre-pignon", "joints-en-cours"],
  "arras-62000": ["piece-spots-avant", "piece-spots-apres", "maison-angle"],
  "caudry-59540": ["grand-volume-pistolet", "maison-piece-avant-sol"],
};

export const getWorkExamples = (citySlug: string): WorkExample[] =>
  (BY_TOWN[citySlug] ?? []).map((file) => ({ file, ...PHOTOS[file] }));
