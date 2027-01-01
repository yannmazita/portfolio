// src/features/projects/components/ProjectStrip.tsx
import { PortfolioProject } from "../types";
import { ProjectMedia } from "./ProjectMedia";

interface ProjectStripProps {
  projects: PortfolioProject[];
  current: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

/**
 * A row of pictures, washed out until pointed at or current. Where they do not
 * fit, the row scrolls sideways and a cut-off picture shows that there is more.
 */
export const ProjectStrip: React.FC<ProjectStripProps> = ({
  projects,
  current,
  onSelect,
}) => (
  <ul className="flex snap-x overflow-x-auto overscroll-x-contain [scrollbar-width:thin]">
    {projects.map((project) => (
      <li key={project.name} className="min-w-0 flex-[1_0_8.5rem] snap-start">
        <button
          type="button"
          aria-current={project.name === current.name}
          onClick={(event) => {
            onSelect(project);
            event.currentTarget.scrollIntoView({ block: "nearest" });
          }}
          className="group/tile text-muted-foreground hover:text-foreground aria-[current=true]:text-foreground block w-full cursor-pointer text-center transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current"
        >
          <span className="block aspect-video overflow-hidden opacity-40 transition-opacity duration-200 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100 group-aria-[current=true]/tile:opacity-100">
            <ProjectMedia project={project} isStill />
          </span>
          <span className="font-display inline-block border-b border-transparent pt-2 pb-0.5 text-xs tracking-[0.06em] whitespace-nowrap group-aria-[current=true]/tile:border-current">
            {project.name}
          </span>
        </button>
      </li>
    ))}
  </ul>
);
