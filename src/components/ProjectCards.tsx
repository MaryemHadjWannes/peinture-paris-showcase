import { Link } from "react-router-dom";
import { projectPath, type Project } from "@/data/projects";

const ProjectCards = ({ title, projects, detailed = false }: { title: string; projects: Project[]; detailed?: boolean }) => (
  <section className="container mx-auto max-w-6xl px-4 py-10">
    <h2 className="subsection-title mb-6">{title}</h2>
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {projects.map((project, index) => {
        const cover = project.photos.find((photo) => /apres/.test(photo.file)) ?? project.photos[0];
        return (
          <li key={project.slug} className="overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm">
            <Link to={projectPath(project)} className="group block h-full">
              <img
                src={`/realisations/${cover.file}-640.webp`}
                alt={cover.alt}
                width={640}
                height={Math.round((640 * cover.height) / cover.width)}
                // On /realisations the first photo is the largest element of the first screen.
                loading={detailed && index === 0 ? "eager" : "lazy"}
                fetchPriority={detailed && index === 0 ? "high" : "auto"}
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="block p-4 font-heading font-semibold text-primary group-hover:underline">{project.title}</span>
              {detailed ? <span className="block px-4 pb-4 text-sm text-muted-foreground">{project.intro[0]}</span> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  </section>
);

export default ProjectCards;
