import { cp, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { basename, resolve } from "node:path";

const projectDir = resolve(fileURLToPath(new URL("..", import.meta.url)));
const repoDir = resolve(projectDir, "..");
const distDir = resolve(projectDir, "dist");

if (basename(projectDir) !== "atualizaçãositecmtlii") {
  throw new Error("Pasta do projeto não reconhecida; publicação cancelada.");
}
await access(resolve(repoDir, ".git"));
await access(resolve(distDir, "index.html"));
await cp(distDir, repoDir, { recursive: true, force: true });
console.log("Build publicado na raiz do repositório GitHub Pages.");
