// Runs after `vite build`: renders the app to HTML and injects it into the built
// page, so crawlers that do not run JavaScript still see the full content.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const serverBundle = path.join(root, ".prerender", "entry-server.js");
const pagePath = path.join(root, "dist", "index.html");

const { render } = await import(pathToFileURL(serverBundle).href);

const template = await readFile(pagePath, "utf8");
const emptyRoot = /<div\s+id="root"\s*><\/div>/;
if (!emptyRoot.test(template)) {
  throw new Error(`Could not find an empty <div id="root"></div> in ${pagePath}`);
}

// React emits resource hints (such as the hero image preload) at the start of the
// markup; move them into <head> where they belong.
const preloadHints = [];
const markup = render().replace(/^(?:\s*<link\b[^>]*>)+/, (leading) => {
  preloadHints.push(...(leading.match(/<link\b[^>]*>/g) ?? []));
  return "";
});

// Function replacements keep `$` sequences in the markup literal.
const html = template
  .replace(emptyRoot, () => `<div id="root">${markup}</div>`)
  .replace("</head>", () => `${preloadHints.join("")}\n  </head>`);
await writeFile(pagePath, html);

console.log(`Pre-rendered ${path.relative(root, pagePath)} (${Math.round(html.length / 1024)} kB)`);
