// src/features/projects/components/ProjectCard.tsx
import { PortfolioProject } from "../types";
import { ProjectMedia } from "./ProjectMedia";

interface ProjectCardProps {
  project: PortfolioProject;
}

/** A picture with a cut corner. Its title and the rest hang below. */
export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => (
  <article className="group/card flex h-full flex-col gap-3 text-sm">
    <div className="clip-bl bg-muted aspect-video overflow-hidden">
      <ProjectMedia project={project} />
    </div>

    <h3 className="font-display text-[0.9375rem] leading-snug tracking-[0.01em]">
      {project.name}
    </h3>
    <p className="text-muted-foreground">{project.shortDescription}</p>

    <a
      href={project.projectLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Discover ${project.name}`}
      className="arrow-link font-display mt-auto self-start text-[0.8125rem] tracking-[0.02em] group-hover/card:after:[transform:translateX(0.3em)] focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      Discover
    </a>
  </article>
);
