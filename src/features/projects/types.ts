// src/features/projects/types.ts
export interface PortfolioProject {
  name: string;
  /** A short video. Without one, the card shows a drawing instead. */
  mediaUrl?: string;
  thumbnailUrl?: string;
  projectLink: string;
  techStack: string[] | null;
  shortDescription: string | null;
  description: string | null;
}
