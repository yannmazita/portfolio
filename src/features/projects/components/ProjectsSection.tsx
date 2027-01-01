// src/features/projects/components/ProjectsSection.tsx
import { useState } from "react";
import { Arrow } from "@/common/components/Arrow";
import { Lightning } from "@/common/components/Lightning/Lightning";
import { LightningOptions } from "@/common/components/Lightning/types";
import { Meta } from "@/common/components/Meta";
import { Panel } from "@/common/components/Panel";
import { TagList } from "@/common/components/TagList";
import { cn } from "@/common/shadcn/lib/utils";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { projectsData } from "../utils/projectsData";
import { ProjectMedia } from "./ProjectMedia";
import { ProjectStrip } from "./ProjectStrip";

/** How far the canvas reaches beyond the picture, for the glow (`-inset-4`). */
const CANVAS_MARGIN = 16;

/** Bolts run around the picture when a project opens, then it is calm. */
const FRAME_LIGHTNING: Partial<LightningOptions> = {
  duration: 45,
  perimeterMode: "rectangle",
  perimeterSize: (width, height) => ({
    width: width - 2 * CANVAS_MARGIN,
    height: height - 2 * CANVAS_MARGIN,
  }),
  perimeterBidirectional: true,
  minDelay: 1,
  maxDelay: 15,
  minCreateCount: 1,
  maxCreateCount: 3,
  minPathLength: 30,
  maxPathLength: 60,
  minSpeed: 18,
  maxSpeed: 30,
  minLineWidth: 2,
  maxLineWidth: 3,
};

/**
 * The stage of mazita.world: a headline beside a picture, a strip to choose
 * from, and a panel that hangs from the strip. Its columns are the pictures of
 * the strip, and the keys make the parts draw themselves for each project.
 */
export const ProjectsSection: React.FC = () => {
  const projects = projectsData();
  const [projectName, setProjectName] = useState(projects[0].name);
  const project =
    projects.find((item) => item.name === projectName) ?? projects[0];

  return (
    <section>
      <Meta
        title="Projects"
        description="Discover different projects I have built."
      />

      <div className="grid md:grid-cols-5">
        <div className="relative aspect-video md:col-span-3 md:col-start-3">
          <div
            key={project.name}
            className="clip-bl bg-muted picture-reveal size-full"
          >
            <ProjectMedia project={project} />
          </div>
          <Lightning
            key={`${project.name} lightning`}
            options={FRAME_LIGHTNING}
            className="-inset-4 z-10 size-[calc(100%+2rem)]"
          />
        </div>
        <div
          aria-live="polite"
          className="py-3 pr-4 md:col-span-2 md:row-start-1 md:self-end"
        >
          <h1 key={project.name} className="headline">
            {project.name}
          </h1>
        </div>
      </div>

      <ProjectStrip
        projects={projects}
        current={project}
        onSelect={(item) => setProjectName(item.name)}
      />

      <div key={project.name} className="grid gap-y-8 md:grid-cols-5">
        <Panel
          title={
            <span className="block text-balance">
              {project.shortDescription}
            </span>
          }
          className="md:col-span-4 md:col-start-2"
        >
          <p className="max-w-xl">{project.description}</p>
          <a
            href={project.projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants(), "mt-6")}
          >
            Discover
            <Arrow />
          </a>
        </Panel>
        {project.techStack && (
          <TagList
            tags={project.techStack}
            className="max-md:pl-3.5 md:row-start-1 md:flex-col md:pt-8"
          />
        )}
      </div>
    </section>
  );
};
