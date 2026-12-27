import { Link, useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import ProjectCards from "@/components/ProjectCards";
import QuoteSection from "@/components/QuoteSection";
import NotFound from "@/pages/NotFound";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { SERVICES, getCityBySlug, servicePath } from "@/data/seo";
import { PROJECT_PHOTO_SIZES, getProjectMeta } from "@/data/routeMeta";

export default function ProjectPage() {
  const { projectSlug } = useParams();
  const project = getProjectBySlug(projectSlug);
  if (!project) return <NotFound />;

  const city = getCityBySlug(project.citySlug);
  const services = SERVICES.filter((service) => project.services.includes(service.slug));

  return (
    <div className="min-h-screen">
      <SeoHead meta={getProjectMeta(project)} />
      <Navigation />
      <main className="pt-24 sm:pt-32">
        <nav aria-label="Fil d’Ariane" className="container mx-auto max-w-5xl px-4 pt-6 text-sm">
          <Link to="/" className="underline">Accueil</Link> / <Link to="/realisations" className="underline">Réalisations</Link>
          <span aria-current="page"> / {project.title}</span>
        </nav>

        <article className="container mx-auto max-w-5xl px-4 py-8">
          <h1 className="text-3xl md:text-5xl font-heading font-bold leading-tight text-primary">{project.title}</h1>
          <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-muted-foreground">
            {project.intro.map((text) => <p key={text}>{text}</p>)}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {project.photos.map((photo, index) => (
              <figure key={photo.file} className="overflow-hidden rounded-xl border bg-card shadow-sm">
                <img
                  src={`/realisations/${photo.file}.webp`}
                  srcSet={`/realisations/${photo.file}-640.webp 640w, /realisations/${photo.file}.webp ${photo.width}w`}
                  sizes={PROJECT_PHOTO_SIZES}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="async"
                  className="h-auto w-full"
                />
                <figcaption className="p-3 text-sm text-muted-foreground">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>

          <h2 className="mt-10 text-2xl font-heading font-semibold">Travaux visibles sur ce chantier</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
            {project.work.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h2 className="mt-10 text-2xl font-heading font-semibold">Prestations liées à {city.name}</h2>
          <ul className="mt-4 flex flex-wrap gap-4">
            {services.map((service) => (
              <li key={service.slug}>
                <Link to={servicePath(service.slug)} className="underline hover:text-accent-strong">
                  {service.label} à {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </article>

        <ProjectCards title="Autres chantiers" projects={PROJECTS.filter((other) => other.slug !== project.slug)} />

        <QuoteSection city={city} serviceSlug={project.services[0]} />
      </main>
      <Footer />
    </div>
  );
}
