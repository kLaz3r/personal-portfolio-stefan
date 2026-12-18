import { forma } from "./forma";
import { nuvtra } from "./nuvtra";
import { photoweave } from "./photoweave";
import type { Project } from "./types";

export type {
  ArchitectureDiagram,
  CaseStudyBlock,
  CaseStudySection,
  Diagram,
  ErDiagram,
  FlowDiagram,
  ImageAsset,
  Project,
  SequenceDiagram,
  StackGroup,
} from "./types";

export const projects: Project[] = [forma, nuvtra, photoweave].sort(
  (a, b) => a.order - b.order,
);

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

export const getAdjacentProjects = (
  slug: string,
): { previous: Project | null; next: Project | null } => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? (projects[index - 1] ?? null) : null,
    next: index < projects.length - 1 ? (projects[index + 1] ?? null) : null,
  };
};
