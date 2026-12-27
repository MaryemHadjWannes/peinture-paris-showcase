import type { ReactNode } from "react";

// The same photos illustrate a service in every town, so the descriptions say
// what is on the photo and never where it was taken.
// Files: public/{name}.webp (1080px wide) and public/{name}-640.webp.
const PHOTOS = {
  enduit1: "Joints de plaques de plâtre sur les murs et le plafond d’une grande pièce",
  enduit2: "Pièce en chantier avec bandes et joints enduits sur les murs et le plafond",
  enduit3: "Murs et plafond en plaques de plâtre, joints enduits avant la peinture",
  exterieur1: "Façade blanche à fenêtres cintrées et porche noir après les travaux de peinture",
  interieur1: "Hall d’accueil aux murs peints de motifs géométriques orange et verts",
  interieur2: "Décor mural géométrique bleu et rose peint autour du mot LOVE",
  interieur3: "Séjour aux murs et plafond peints en blanc, ouvert sur la cuisine",
};

type PhotoName = keyof typeof PHOTOS;

const Photo = ({ name, main = false }: { name: PhotoName; main?: boolean }) => (
  <div className="overflow-hidden rounded-2xl border shadow-sm bg-white/60">
    <img
      src={`/${name}.webp`}
      srcSet={`/${name}-640.webp 640w, /${name}.webp 1080w`}
      // Keep the main photo's sizes in sync with SERVICE_PHOTO_SIZES in src/data/routeMeta.ts (preload).
      sizes={main ? "(min-width: 1024px) 430px, 100vw" : "(min-width: 1024px) 210px, (min-width: 640px) 50vw, 100vw"}
      alt={PHOTOS[name]}
      loading={main ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={main ? "high" : "low"}
      width={main ? 1400 : 900}
      height={main ? 900 : 700}
      className={`${main ? "h-[260px]" : "h-[180px]"} w-full object-cover`}
    />
  </div>
);

const ServicePhotos = ({ main, others = [], children }: { main: PhotoName; others?: PhotoName[]; children?: ReactNode }) => (
  <div className="grid gap-4">
    <Photo name={main} main />
    {others.length ? (
      <div className="grid gap-4 sm:grid-cols-2">
        {others.map((name) => <Photo key={name} name={name} />)}
      </div>
    ) : null}
    {children ? <p className="text-sm text-muted-foreground leading-relaxed">{children}</p> : null}
  </div>
);

export default ServicePhotos;
