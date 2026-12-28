import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const output = join(import.meta.dir, "dist");
const source = path => readFile(join(root, path), "utf8");
const repo = "https://github.com/hall31/blue";
const topics = (await source("docs/guide/topics.tsv")).split("\n")
  .filter(line => line && !line.startsWith("#"))
  .map(line => line.split("\t")[0]);
const labels = {
  index: "Premiers pas", language: "Syntaxe", ownership: "Mémoire", effects: "Effets et erreurs",
  bytes: "Octets et texte", packages: "Paquets", concurrency: "Concurrence", testing: "Tests",
  ui: "Interfaces", perf: "Performances", ffi: "C et WebAssembly", style: "Style",
  naming: "Nommage", traps: "Pièges courants", upgrading: "Mise à jour"
};
const pages = ["index", ...topics];
await mkdir(output, { recursive: true });
await copyFile(join(import.meta.dir, "theme.css"), join(output, "theme.css"));

for (const [i, id] of pages.entries()) {
  if (!Object.hasOwn(labels, id)) throw Error("Missing guide label: " + id);
  const links = pages.map(key =>
    `<a href="${key}.html" ${id === key ? 'aria-current="page"' : ""}>${labels[key]}</a>`
  ).join("\n");
  const home = id === "index";
  const path = home ? "blue-docs/start.md" : `docs/guide/${id}.md`;
  let md = await source(path);
  if (home) {
    const example = (await source("examples/hello.blue")).trim();
    md = md.replace("[Voir le programme complet](../examples/hello.blue)", () => "```blue\n" + example + "\n```")
      .replace(/\.\.\/docs\/guide\/(\w+)\.md/g, "$1.html");
  }
  if (id === "packages") {
    const packages = (await source("pkg/README.md")).trim().replace(/^#/gm, "##");
    md = md.replace("<!-- include: pkg/README.md -->", () => packages)
      .replace("(../releasing.md#", "(" + repo + "/blob/HEAD/docs/releasing.md#");
  }
  if (id === "language") md = md.replace("# Blood Language", "# Blue Language").replace("Each `.blood`", "Each `.blue`");
  const next = pages[i + 1];
  const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${labels[id]} · Blue by Cybernecs</title><link rel="stylesheet" href="theme.css"></head>
<body><a class="skip" href="#content">Aller au contenu</a>
<header><a class="brand" href="index.html">Blue <small>by Cybernecs</small></a>
<a href="${repo}">GitHub ↗</a></header>
<div class="layout"><nav aria-label="Guides">${links}</nav>
<main id="content"><div class="kicker">Documentation / ${labels[id]}</div>
${home ? "" : '<aside>Référence en anglais héritée de Blood. Les commandes du compilateur amont et les noms de ses manifestes restent indiqués sous leur forme d’origine.</aside>'}
<article lang="${home ? "fr" : "en"}">${Bun.markdown.html(md)}</article>
<footer><a href="${repo}/blob/HEAD/${path}">Voir la source</a>
${next ? `<a href="${next}.html">${labels[next]} →</a>` : ""}</footer>
</main></div></body></html>`;
  await writeFile(join(output, id + ".html"), html);
}
console.log(pages.length + " pages · blue-docs/dist");
