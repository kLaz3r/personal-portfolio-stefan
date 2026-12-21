export type ProjectCategory = "personal" | "client";

export type ImageAsset = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** SVG/illustrative assets that should bypass the image optimizer. */
  unoptimized?: boolean;
  /** Narrow image (for example a mobile screenshot) shown in a two-column gallery row. */
  half?: boolean;
};

export type StackGroup = {
  category: string;
  items: string[];
};

export type ArchitectureColumn = {
  title: string;
  subtitle?: string;
  nodes: {
    title: string;
    detail?: string;
  }[];
};

export type ArchitectureDiagram = {
  kind: "architecture";
  id: string;
  title: string;
  caption: string;
  summary: string;
  columns: ArchitectureColumn[];
  flows: string[];
};

export type FlowDiagram = {
  kind: "flow";
  id: string;
  title: string;
  caption: string;
  summary: string;
  steps: {
    label: string;
    detail: string;
  }[];
};

export type SequenceDiagram = {
  kind: "sequence";
  id: string;
  title: string;
  caption: string;
  summary: string;
  actors: string[];
  messages: {
    step: number;
    from: string;
    to: string;
    label: string;
    response?: boolean;
  }[];
};

export type ErDiagram = {
  kind: "er";
  id: string;
  title: string;
  caption: string;
  summary: string;
  entities: {
    name: string;
    note?: string;
    fields: string[];
  }[];
  relationships: {
    from: string;
    to: string;
    label: string;
  }[];
};

export type Diagram =
  | ArchitectureDiagram
  | FlowDiagram
  | SequenceDiagram
  | ErDiagram;

export type CaseStudyBlock =
  | { type: "paragraphs"; paragraphs: string[] }
  | { type: "bullets"; items: string[] }
  | { type: "cards"; cards: { title: string; body: string }[] }
  | {
      type: "callout";
      title: string;
      body: string;
      tone?: "info" | "tradeoff";
    }
  | {
      type: "code";
      filename: string;
      language: string;
      code: string;
      caption?: string;
    }
  | { type: "diagram"; diagram: Diagram }
  | {
      type: "table";
      caption: string;
      headers: string[];
      rows: string[][];
    }
  | { type: "images"; images: ImageAsset[] };

export type CaseStudySection = {
  id: string;
  eyebrow?: string;
  title: string;
  blocks: CaseStudyBlock[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  /** "personal" for self-directed products, "client" for paid client work. */
  category: ProjectCategory;
  /** Shown as the flagship project in the Personal Projects section. */
  flagship?: boolean;
  featured: boolean;
  order: number;
  role: string;
  timeframe: string;
  status: string;
  statusDetail?: string;
  cover: ImageAsset;
  tags: string[];
  /** Short, concrete engineering highlights shown on the flagship card. */
  highlights?: string[];
  quickFacts: { label: string; value: string }[];
  stack: StackGroup[];
  links: {
    live?: string;
    /** Overrides the default "Live demo" / "Visit website" link label. */
    liveLabel?: string;
    repo?: string;
    /** Shown when source cannot be linked publicly (for example private client work). */
    sourceNote?: string;
    additional?: { label: string; href: string }[];
  };
  sections: CaseStudySection[];
  /** Short note shown at the end of the case study if facts still need owner confirmation. */
  ownerReviewNote?: string;
};
