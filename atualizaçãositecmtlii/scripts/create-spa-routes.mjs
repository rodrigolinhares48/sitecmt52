import { access, copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const projectDir = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distDir = resolve(projectDir, "dist");
const builtIndex = resolve(distDir, "index.html");
const routeIndex = resolve(distDir, "processo-seletivo-2027", "index.html");

await access(builtIndex);
await mkdir(resolve(distDir, "processo-seletivo-2027"), { recursive: true });
await copyFile(builtIndex, routeIndex);
console.log("Rota estática do processo seletivo gerada para GitHub Pages.");
