import { Link } from "react-router-dom";
import { getWorkExamples } from "@/data/workExamples";

const WorkExamples = ({ citySlug }: { citySlug: string }) => {
  const photos = getWorkExamples(citySlug);
  if (!photos.length) return null;

  return (
    <section className="container mx-auto max-w-6xl px-4 py-12">
      <h2 className="subsection-title mb-4">Exemples de nos travaux</h2>
      <p className="mb-6 text-muted-foreground">
        Quelques chantiers réalisés par HN Rénovation dans le Nord.{" "}
        <Link to="/realisations" className="underline hover:text-accent-strong">Voir toutes nos réalisations</Link>
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <figure key={photo.file} className="overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm">
            <img
              src={`/realisations/${photo.file}-640.webp`}
              alt={photo.alt}
              width={640}
              height={480}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="p-4 text-sm text-muted-foreground">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default WorkExamples;
