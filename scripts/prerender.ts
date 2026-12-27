// Runs after both Vite builds: writes the HTML of every public page to
// dist-ssr/pages.json. server.ts sends it, so the text of each page is readable
// without JavaScript; React then takes over the same markup (hydration).
import { writeFileSync } from "node:fs";
import { PUBLIC_PATHS } from "../src/data/routeMeta";

process.env.NODE_ENV ??= "production"; // before React is loaded
const entry = new URL("../dist-ssr/entry-server.js", import.meta.url).href;
const { render } = (await import(entry)) as { render: (url: string) => Promise<string> };

const pages: Record<string, string> = {};
for (const path of PUBLIC_PATHS) {
  const html = await render(path);
  if (!html.includes("<h1")) throw new Error(`No <h1> in the prerendered page ${path}`);
  pages[path] = html;
}
writeFileSync(new URL("../dist-ssr/pages.json", import.meta.url), JSON.stringify(pages));
console.log(`Prerendered ${PUBLIC_PATHS.length} pages.`);
