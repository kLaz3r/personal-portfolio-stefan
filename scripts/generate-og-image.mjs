// Generates public/og-image.png (1200x630) from code so social previews stay in sync.
// Usage: node scripts/generate-og-image.mjs
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import { Resvg, initWasm } from "@resvg/resvg-wasm";

const require = createRequire(import.meta.url);
const h = (type, props, ...children) => ({
  type,
  props: {
    ...props,
    children:
      children.length === 0
        ? undefined
        : children.length === 1
          ? children[0]
          : children,
  },
});

const pills = [
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Drizzle ORM",
  "Node.js",
  "Real-time / Yjs",
];

const element = h(
  "div",
  {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "64px 72px",
      background: "#141414",
      color: "#f5f5f5",
      position: "relative",
    },
  },
  h(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
      },
    },
    h(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 24,
          fontWeight: 700,
          color: "#fdb00a",
          letterSpacing: 1,
        },
      },
      h("div", {
        style: {
          width: 18,
          height: 18,
          borderRadius: 4,
          background: "#fdb00a",
        },
      }),
      "STEFAN NASTURAS",
    ),
    h(
      "div",
      {
        style: {
          display: "flex",
          fontSize: 22,
          color: "#c8c8c8",
        },
      },
      "stefannasturas.vercel.app",
    ),
  ),
  h(
    "div",
    { style: { display: "flex", flexDirection: "column", gap: 18 } },
    h(
      "div",
      {
        style: {
          display: "flex",
          fontSize: 80,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: -2,
        },
      },
      "Full-Stack Developer",
    ),
    h(
      "div",
      {
        style: {
          display: "flex",
          fontSize: 34,
          color: "#c8c8c8",
          lineHeight: 1.3,
          maxWidth: 960,
        },
      },
      "I build web applications from database schema and authenticated APIs to accessible, responsive interfaces.",
    ),
  ),
  h(
    "div",
    {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "center",
      },
    },
    ...pills.map((pill) =>
      h(
        "div",
        {
          style: {
            display: "flex",
            fontSize: 22,
            fontWeight: 600,
            padding: "10px 18px",
            borderRadius: 999,
            border: "2px solid rgba(253,176,10,0.55)",
            color: "#f5f5f5",
            background: "rgba(253,176,10,0.08)",
          },
        },
        pill,
      ),
    ),
  ),
);

const fontPath = path.join(
  process.cwd(),
  "node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2",
);
const montserrat = fs.readFileSync(fontPath);

const svg = await satori(element, {
  width: 1200,
  height: 630,
  fonts: [400, 600, 700, 800].map((weight) => ({
    name: "Montserrat",
    data: montserrat,
    weight,
    style: "normal",
  })),
});

const resvgDir = path.dirname(require.resolve("@resvg/resvg-wasm"));
const resvgWasm = fs.readFileSync(path.join(resvgDir, "index_bg.wasm"));
await initWasm(resvgWasm);
const png = new Resvg(svg).render().asPng();
const outPath = path.join(process.cwd(), "public", "og-image.png");
fs.writeFileSync(outPath, png);
console.log(`Wrote ${outPath} (${png.length} bytes)`);
