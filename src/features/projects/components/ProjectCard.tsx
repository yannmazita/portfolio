// src/features/projects/components/ProjectCard.tsx
import { Card } from "@/common/components/Card";
import { PortfolioProject } from "../types";
import { ProjectMedia } from "./ProjectMedia";

interface ProjectCardProps {
  project: PortfolioProject;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Card className="group/card hover:border-sea flex flex-col p-0 transition-[translate,border-color] duration-200 hover:-translate-y-1.5 hover:[--clip-line:var(--sea)]">
      <div className="aspect-video overflow-hidden">
        <ProjectMedia project={project} />
      </div>

      <div className="flex grow flex-col gap-3 p-4 text-sm">
        <h3 className="text-sea text-lg leading-tight font-bold">
          {project.name}
        </h3>
        <p>{project.shortDescription}</p>

        <a
          href={project.projectLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Discover ${project.name}`}
          className="mt-auto self-start border-b border-current font-mono"
        >
          Discover
          <span
            aria-hidden="true"
            className="ml-1.5 inline-block transition-transform duration-200 group-hover/card:translate-x-1"
          >
            →
          </span>
        </a>
      </div>
    </Card>
  );
};
