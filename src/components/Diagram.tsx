import { Fragment, type ReactNode } from "react";
import type {
  ArchitectureDiagram,
  Diagram,
  ErDiagram,
  FlowDiagram,
  SequenceDiagram,
} from "../data/projects/types";

type FrameProps = {
  title: string;
  caption: string;
  summary: string;
  children: ReactNode;
};

const DiagramFrame = ({ title, caption, summary, children }: FrameProps) => {
  return (
    <figure className="reveal my-7 rounded-2xl border border-brand-primary/30 bg-surface p-4 shadow-sm md:p-6">
      <div className="mb-4">
        <p className="eyebrow">Diagram</p>
        <h3 className="mt-1 font-montserrat text-xl font-bold text-foreground md:text-2xl">
          {title}
        </h3>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-text-secondary md:text-base">
          {summary}
        </p>
      </div>
      {children}
      <figcaption className="mt-4 border-t border-background-tertiary pt-3 text-xs leading-relaxed text-text-secondary md:text-sm">
        {caption}
      </figcaption>
    </figure>
  );
};

const Arrow = () => (
  <div
    aria-hidden="true"
    className="flex shrink-0 items-center justify-center py-1 text-2xl font-bold text-brand-text xl:py-0"
  >
    <span className="xl:hidden">↓</span>
    <span className="hidden xl:inline">→</span>
  </div>
);

const ArchitectureDiagramView = ({
  diagram,
}: {
  diagram: ArchitectureDiagram;
}) => {
  return (
    <DiagramFrame
      title={diagram.title}
      caption={diagram.caption}
      summary={diagram.summary}
    >
      <div className="flex flex-col items-stretch gap-2 xl:flex-row xl:items-stretch">
        {diagram.columns.map((column, index) => (
          <Fragment key={column.title}>
            <div className="min-w-0 flex-1 rounded-xl border border-background-tertiary bg-background/70 p-3 md:p-4">
              <div className="mb-3 border-b border-brand-primary/30 pb-2">
                <h4 className="font-montserrat text-xs font-bold uppercase tracking-wider text-brand-text md:text-sm">
                  {column.title}
                </h4>
                {column.subtitle && (
                  <p className="mt-0.5 text-xs text-text-secondary">
                    {column.subtitle}
                  </p>
                )}
              </div>
              <ul className="space-y-3">
                {column.nodes.map((node) => (
                  <li
                    key={node.title}
                    className="rounded-lg border border-brand-primary/25 bg-surface-strong p-3 shadow-sm"
                  >
                    <p className="font-montserrat text-sm font-bold text-foreground">
                      {node.title}
                    </p>
                    {node.detail && (
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        {node.detail}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            {index < diagram.columns.length - 1 && <Arrow />}
          </Fragment>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-background-tertiary bg-background/70 p-4">
        <h4 className="font-montserrat text-sm font-bold uppercase tracking-wider text-brand-text">
          Data flow
        </h4>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-text-secondary marker:font-bold marker:text-brand-text">
          {diagram.flows.map((flow) => (
            <li key={flow}>{flow}</li>
          ))}
        </ol>
      </div>
    </DiagramFrame>
  );
};

const FlowDiagramView = ({ diagram }: { diagram: FlowDiagram }) => {
  return (
    <DiagramFrame
      title={diagram.title}
      caption={diagram.caption}
      summary={diagram.summary}
    >
      <ol className="space-y-3">
        {diagram.steps.map((step, index) => (
          <li key={step.label} className="flex gap-3 md:gap-4">
            <div className="flex flex-col items-center">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-primary bg-brand-primary font-montserrat text-sm font-bold text-[#141414]">
                {index + 1}
              </span>
              {index < diagram.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="mt-1 w-0.5 flex-1 bg-brand-primary/40"
                />
              )}
            </div>
            <div className="mb-1 flex-1 rounded-xl border border-brand-primary/25 bg-surface-strong p-3.5 md:p-4">
              <p className="font-montserrat text-sm font-bold text-foreground md:text-base">
                {step.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </DiagramFrame>
  );
};

const SequenceDiagramView = ({ diagram }: { diagram: SequenceDiagram }) => {
  return (
    <DiagramFrame
      title={diagram.title}
      caption={diagram.caption}
      summary={diagram.summary}
    >
      <div className="mb-4 flex flex-wrap gap-2" aria-label="Participants">
        {diagram.actors.map((actor) => (
          <span
            key={actor}
            className="rounded-full border border-brand-primary/40 bg-background px-3 py-1 font-montserrat text-xs font-bold text-foreground md:text-sm"
          >
            {actor}
          </span>
        ))}
      </div>
      <ol className="space-y-2.5">
        {diagram.messages.map((message) => (
          <li
            key={`${message.step}-${message.from}-${message.to}`}
            className="flex items-start gap-3 rounded-xl border border-background-tertiary bg-background/70 p-3"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-brand-primary/60 bg-background font-montserrat text-xs font-bold text-brand-text">
              {message.step}
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-montserrat text-sm font-bold text-foreground">
                <span>{message.from}</span>
                <span aria-hidden="true" className="text-brand-text">
                  →
                </span>
                <span className="sr-only">to</span>
                <span>{message.to}</span>
                {message.response && (
                  <span className="rounded-full border border-brand-primary/40 bg-brand-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-text">
                    response
                  </span>
                )}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                {message.label}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </DiagramFrame>
  );
};

const ErDiagramView = ({ diagram }: { diagram: ErDiagram }) => {
  return (
    <DiagramFrame
      title={diagram.title}
      caption={diagram.caption}
      summary={diagram.summary}
    >
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {diagram.entities.map((entity) => (
          <div
            key={entity.name}
            className="overflow-hidden rounded-xl border border-brand-primary/30 bg-surface-strong"
          >
            <div className="border-b border-brand-primary/25 bg-brand-primary/10 px-3 py-2">
              <p className="break-words font-montserrat text-sm font-bold text-foreground">
                {entity.name}
              </p>
              {entity.note && (
                <p className="text-xs text-text-secondary">{entity.note}</p>
              )}
            </div>
            <ul className="space-y-1 px-3 py-2.5 text-xs leading-relaxed text-text-secondary">
              {entity.fields.map((field) => (
                <li key={field} className="break-words">
                  {field}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {diagram.relationships.length > 0 && (
        <div className="mt-5 rounded-xl border border-background-tertiary bg-background/70 p-4">
          <h4 className="font-montserrat text-sm font-bold uppercase tracking-wider text-brand-text">
            Relationships
          </h4>
          <ul className="mt-2 grid gap-2 text-sm text-text-secondary md:grid-cols-2">
            {diagram.relationships.map((relationship) => (
              <li
                key={`${relationship.from}-${relationship.to}-${relationship.label}`}
                className="break-words rounded-lg border border-background-tertiary bg-surface-strong px-3 py-2"
              >
                <span className="font-semibold text-foreground">
                  {relationship.from}
                </span>{" "}
                <span aria-hidden="true" className="text-brand-text">
                  →
                </span>{" "}
                <span className="font-semibold text-foreground">
                  {relationship.to}
                </span>
                <span className="block text-xs text-text-secondary">
                  {relationship.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </DiagramFrame>
  );
};

const Diagram = ({ diagram }: { diagram: Diagram }) => {
  switch (diagram.kind) {
    case "architecture":
      return <ArchitectureDiagramView diagram={diagram} />;
    case "flow":
      return <FlowDiagramView diagram={diagram} />;
    case "sequence":
      return <SequenceDiagramView diagram={diagram} />;
    case "er":
      return <ErDiagramView diagram={diagram} />;
  }
};

export default Diagram;
