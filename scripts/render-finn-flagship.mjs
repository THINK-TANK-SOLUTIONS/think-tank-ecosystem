import { cp, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";

const canonical = "https://thinktanksolutionsai.cloud/finn/";
const engine = "https://foundry-finn.vercel.app";
const output = resolve(process.argv[2] ?? ".finn-hosting");
const vite = await createServer({
  configFile: false,
  plugins: [react()],
  server: { middlewareMode: true, watch: null, ws: false },
  appType: "custom",
});

try {
  const { FLAGSHIP_TITLE, FLAGSHIP_DESCRIPTION, FINN_SCHEMA, FoundryFlagship } = await vite.ssrLoadModule(
    "/src/components/finn/flagship.tsx",
  );
  const doc = createElement(
    "html",
    { lang: "en" },
    createElement(
      "head",
      null,
      createElement("meta", { charSet: "utf-8" }),
      createElement("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }),
      createElement("meta", { name: "theme-color", content: "#faf6ed" }),
      createElement("title", null, FLAGSHIP_TITLE),
      createElement("meta", { name: "description", content: FLAGSHIP_DESCRIPTION }),
      createElement("link", { rel: "canonical", href: canonical }),
      createElement("meta", { property: "og:title", content: FLAGSHIP_TITLE }),
      createElement("meta", { property: "og:description", content: FLAGSHIP_DESCRIPTION }),
      createElement("meta", { property: "og:url", content: canonical }),
      createElement("meta", {
        property: "og:image",
        content: "https://thinktanksolutionsai.cloud/finn-media/architect/banner.webp",
      }),
      createElement("link", { rel: "stylesheet", href: "/finn-media/finn.css" }),
      createElement("meta", { name: "twitter:card", content: "summary_large_image" }),
      createElement("meta", { property: "og:type", content: "website" }),
      createElement("script", {type:"application/ld+json",dangerouslySetInnerHTML:{__html:FINN_SCHEMA}}),
      createElement("script", {defer:true,src:"/finn-media/architect/controls.js"}),
    ),
    createElement(
      "body",
      { style: { margin: 0 } },
      createElement(FoundryFlagship, { engine, guides: process.argv.includes("--guides") }),
    ),
  );
  await mkdir(resolve(output, "finn"), { recursive: true });
  await cp("public/finn-media", resolve(output, "finn-media"), { recursive: true });
  await cp("public/finn-architect", resolve(output, "finn-media/architect"), {recursive:true});
  const {readFile}=await import("node:fs/promises");
  const useParentPaths = s=>s.replaceAll("/finn-architect/", "/finn-media/architect/");
  await writeFile(resolve(output,"finn-media/finn.css"),useParentPaths(await readFile("src/components/finn/architect.css","utf8")));
  const script = useParentPaths(await readFile("src/components/finn/architect.js","utf8")).replace("export {startFinn};","startFinn(document.querySelector('.architect'));");
  await writeFile(resolve(output,"finn-media/architect/controls.js"),script);
  await writeFile(
    resolve(output, "finn/index.html"),
    "<!doctype html>" + useParentPaths(renderToStaticMarkup(doc)) + "\n",
  );
} finally {
  await vite.close();
}
