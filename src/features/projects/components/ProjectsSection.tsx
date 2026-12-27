// src/features/projects/components/ProjectsSection.tsx
import { useState } from "react";
import { Lightning } from "@/common/components/Lightning/Lightning";
import { LightningOptions } from "@/common/components/Lightning/types";
import { Meta } from "@/common/components/Meta";
import { TagList } from "@/common/components/TagList";
import { cn } from "@/common/shadcn/lib/utils";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { projectsData } from "../utils/projectsData";
import { ProjectMedia } from "./ProjectMedia";

/** Bolts run around the video, which takes 92% of the stage. */
const FRAME_LIGHTNING: Partial<LightningOptions> = {
  perimeterMode: "rectangle",
  perimeterSize: 0.92,
  perimeterAspectRatio: 16 / 9,
  perimeterBidirectional: true,
  minDelay: 5,
  maxDelay: 50,
  minCreateCount: 1,
  maxCreateCount: 1,
  minPathLength: 40,
  maxPathLength: 80,
  minSpeed: 15,
  maxSpeed: 25,
  minLineWidth: 2,
  maxLineWidth: 3,
};

const twoDigits = (value: number) => value.toString().padStart(2, "0");

export const ProjectsSection: React.FC = () => {
  const projects = projectsData();
  const [projectIndex, setProjectIndex] = useState(0);
  const project = projects[projectIndex];

  const move = (step: number) => {
    setProjectIndex(
      (prev) => (prev + step + projects.length) % projects.length,
    );
  };

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <Meta
        title="Projects"
        description="Discover different projects I have built."
      />

      <div className="space-y-2 text-center" aria-live="polite">
        <h1>{project.name}</h1>
        <p className="text-muted-foreground">{project.shortDescription}</p>
      </div>

      <div className="relative aspect-video">
        <div className="absolute inset-[4%]">
          <ProjectMedia project={project} />
        </div>
        <Lightning options={FRAME_LIGHTNING} className="inset-0 size-full" />
      </div>

      <div className="flex items-center justify-between font-mono">
        <button
          type="button"
          onClick={() => move(-1)}
          className={buttonVariants({ variant: "secondary" })}
        >
          Previous
        </button>
        <p className="text-muted-foreground text-sm">
          {twoDigits(projectIndex + 1)} / {twoDigits(projects.length)}
        </p>
        <button
          type="button"
          onClick={() => move(1)}
          className={buttonVariants({ variant: "secondary" })}
        >
          Next
        </button>
      </div>

      <ul className="grid grid-cols-5 gap-2">
        {projects.map((item, index) => (
          <li key={item.name}>
            <button
              type="button"
              onClick={() => setProjectIndex(index)}
              aria-label={item.name}
              aria-current={index === projectIndex}
              className={cn(
                "focus-visible:outline-ring block w-full cursor-pointer border-2 transition-[opacity,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
                index === projectIndex
                  ? "border-sea"
                  : "opacity-50 hover:opacity-100",
              )}
            >
              <span className="block aspect-video overflow-hidden">
                <ProjectMedia project={item} isStill />
              </span>
              <span className="hidden truncate p-1 font-mono text-xs sm:block">
                {item.name}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="flex flex-col items-start gap-5 border-t pt-5">
        <p>{project.description}</p>
        {project.techStack && <TagList tags={project.techStack} />}
        <a
          href={project.projectLink}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants()}
        >
          Discover
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover/button:translate-x-1"
          >
            →
          </span>
        </a>
      </div>
    </section>
  );
};
