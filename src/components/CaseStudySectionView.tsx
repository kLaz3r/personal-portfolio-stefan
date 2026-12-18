import type { CaseStudyBlock, CaseStudySection } from "../data/projects/types";
import Diagram from "./Diagram";
import ProjectImage from "./ProjectImage";

const CodeBlock = ({
  filename,
  language,
  code,
  caption,
}: {
  filename: string;
  language: string;
  code: string;
  caption?: string;
}) => {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-background-tertiary bg-[#0f0f0f] text-[#f5f5f5] shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="break-all font-mono text-xs text-[#fdb00a]">
          {filename}
        </span>
        <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/70">
          {language}
        </span>
      </div>
      <pre
        tabIndex={0}
        aria-label={`Code excerpt from ${filename}`}
        className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#f5f5f5] md:text-sm"
      >
        <code>{code}</code>
      </pre>
      {caption && (
        <figcaption className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-white/70 md:text-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

const Block = ({ block }: { block: CaseStudyBlock }) => {
  switch (block.type) {
    case "paragraphs":
      return (
        <div className="case-study-copy text-base leading-relaxed text-text-secondary md:text-lg">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      );
    case "bullets":
      return (
        <ul className="space-y-3 text-base leading-relaxed text-text-secondary md:text-lg">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-primary"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <div className="grid gap-4 md:grid-cols-2">
          {block.cards.map((card) => (
            <div
              key={card.title}
              className="reveal rounded-2xl border border-brand-primary/25 bg-surface p-5 md:p-6"
            >
              <h3 className="font-montserrat text-lg font-bold text-foreground">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      );
    case "callout":
      return (
        <aside
          className={`rounded-2xl border-l-4 bg-surface p-5 md:p-6 ${
            block.tone === "tradeoff"
              ? "border-brand-primary"
              : "border-brand-primary/70"
          }`}
        >
          <h3 className="font-montserrat text-lg font-bold text-foreground">
            {block.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">
            {block.body}
          </p>
        </aside>
      );
    case "code":
      return (
        <CodeBlock
          filename={block.filename}
          language={block.language}
          code={block.code}
          caption={block.caption}
        />
      );
    case "diagram":
      return <Diagram diagram={block.diagram} />;
    case "table":
      return (
        <figure className="my-6 overflow-hidden rounded-2xl border border-background-tertiary">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="bg-background-tertiary">
                <tr>
                  {block.headers.map((header) => (
                    <th
                      key={header}
                      scope="col"
                      className="px-4 py-3 font-montserrat text-xs font-bold uppercase tracking-wider text-foreground"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr
                    key={row.join("|")}
                    className="border-t border-background-tertiary align-top"
                  >
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th
                          key={cell}
                          scope="row"
                          className="px-4 py-3 font-mono text-xs font-semibold text-foreground md:text-sm"
                        >
                          {cell}
                        </th>
                      ) : (
                        <td
                          key={cell}
                          className="px-4 py-3 leading-relaxed text-text-secondary"
                        >
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className="border-t border-background-tertiary bg-surface px-4 py-3 text-xs leading-relaxed text-text-secondary md:text-sm">
            {block.caption}
          </figcaption>
        </figure>
      );
    case "images":
      return (
        <div className="my-6 grid gap-6">
          {block.images.map((image) => (
            <figure
              key={image.src}
              className="overflow-hidden rounded-2xl border border-brand-primary/30 bg-surface"
            >
              <ProjectImage
                image={image}
                sizes="(max-width: 1024px) 100vw, 800px"
                className="h-auto w-full"
              />
              <figcaption className="border-t border-background-tertiary px-4 py-3 text-xs leading-relaxed text-text-secondary md:text-sm">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      );
  }
};

const CaseStudySectionView = ({ section }: { section: CaseStudySection }) => {
  const headingId = `${section.id}-heading`;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="scroll-mt-28"
    >
      {section.eyebrow && <p className="eyebrow">{section.eyebrow}</p>}
      <h2
        id={headingId}
        className="mt-2 font-montserrat text-3xl font-bold leading-tight text-foreground md:text-4xl"
      >
        {section.title}
      </h2>
      <div className="mt-5 space-y-5">
        {section.blocks.map((block, index) => (
          <Block key={`${section.id}-${block.type}-${index}`} block={block} />
        ))}
      </div>
    </section>
  );
};

export default CaseStudySectionView;
