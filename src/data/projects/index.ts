import { forma } from "./forma";
import { logotip } from "./logotip";
import { nuvtra } from "./nuvtra";
import { photoweave } from "./photoweave";
import { primafresh } from "./primafresh";
import type { Project, ProjectCategory } from "./types";

export type {
  ArchitectureDiagram,
  CaseStudyBlock,
  CaseStudySection,
  Diagram,
  ErDiagram,
  FlowDiagram,
  ImageAsset,
  Project,
  ProjectCategory,
  SequenceDiagram,
  StackGroup,
} from "./types";

export const projects: Project[] = [
  forma,
  nuvtra,
  photoweave,
  logotip,
  primafresh,
].sort((a, b) => a.order - b.order);

export const personalProjects = projects.filter(
  (project) => project.category === "personal",
);

export const clientProjects = projects.filter(
  (project) => project.category === "client",
);

export const flagshipProject =
  personalProjects.find((project) => project.flagship) ??
  personalProjects[0] ??
  null;

export const otherPersonalProjects = personalProjects.filter(
  (project) => project.slug !== flagshipProject?.slug,
);

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

export const categoryLabel = (category: ProjectCategory): string =>
  category === "client" ? "Paid Client Project" : "Personal Project";

export const getProjectCategoryLabel = (project: Project): string => {
  if (project.category === "client") {
    return "Paid Client Project";
  }
  return project.flagship ? "Flagship Personal Project" : "Personal Project";
};

export const getLiveLinkLabel = (project: Project): string => {
  if (project.links.liveLabel) {
    return project.links.liveLabel;
  }
  return project.category === "client" ? "Visit live website" : "Live demo";
};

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
