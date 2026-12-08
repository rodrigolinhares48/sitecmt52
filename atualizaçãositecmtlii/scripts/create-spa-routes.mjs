import { access, copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const projectDir = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distDir = resolve(projectDir, "dist");
const builtIndex = resolve(distDir, "index.html");
await access(builtIndex);

const entries = await readdir(distDir, { withFileTypes: true });
for (const entry of entries) {
  if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".html")) continue;
  if (["index.html", "404.html"].includes(entry.name.toLowerCase())) continue;

  const slug = entry.name.slice(0, -5);
  const source = resolve(distDir, entry.name);
  const routeDir = resolve(distDir, slug);
  const routeIndex = resolve(routeDir, "index.html");
  let html = await readFile(source, "utf8");

  if (!/<base\b/i.test(html)) {
    html = html.replace(/<head\b[^>]*>/i, function (head) {
      return head + "\n  <base href=\"/\">";
    });
  }
  html = html.replace(/\bhref=(["'])#([^"']*)\1/gi, function (_match, quote, hash) {
    return "href=" + quote + "/" + slug + "/#" + hash + quote;
  });
  await mkdir(routeDir, { recursive: true });
  await writeFile(routeIndex, html, "utf8");
}

for (const route of ["processo-seletivo-2027", "privacidade", "seguranca"]) {
  const routeIndex = resolve(distDir, route, "index.html");
  await mkdir(resolve(distDir, route), { recursive: true });
  await copyFile(builtIndex, routeIndex);
}
console.log("Rotas estáticas para páginas secundárias e React geradas.");
