import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import MediaFrame from "./MediaFrame";

export default function ProjectGrid() {
  return (
    <div className="relative isolate space-y-8 md:space-y-12">
      {projects.map((project, index) => (
        <article key={project.slug}
          className="relative md:sticky motion-reduce:!relative motion-reduce:!top-auto"
          style={{ top: `calc(5rem + ${index * 28}px)`, zIndex: index + 1 }}>
          <Link to={`/work/${project.slug}`} data-cursor="view"
            className="group block focus-visible:outline-2 focus-visible:outline-accent">
            <div className="relative flex h-8 w-fit min-w-[36%] items-center gap-3 rounded-t-xl border border-b-0 border-line bg-surface px-4 sm:min-w-[25%] sm:px-6">
              <span className="h-2 w-2 bg-accent" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted">Archive / {project.number}</span>
            </div>
            <div className="rounded-b-xl rounded-tr-xl border border-line bg-surface p-4 shadow-[0_-8px_32px_rgba(0,0,0,0.08)] sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-4 sm:mb-6">
                <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight sm:text-4xl lg:text-5xl">{project.title}</h3>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:bg-accent group-hover:text-on-accent sm:h-12 sm:w-12"><ArrowUpRight className="h-5 w-5" /></span>
              </div>
              <div className="overflow-hidden rounded-md">
                <div className="media-zoom h-[clamp(220px,44vh,540px)] w-full">
                  <MediaFrame src={project.image} alt={project.imageAlt} label={project.title} index={project.number} pathNote={project.image} className="h-full w-full" />
                </div>
              </div>
              <div className="mt-4 flex justify-between gap-3 text-[10px] uppercase tracking-[0.18em] text-muted"><span>Selected work / {project.number}</span><span>Explore project</span></div>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
