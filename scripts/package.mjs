import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync, rmSync, existsSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = join(projectRoot, "dist");
const bundleDirectory = join(projectRoot, "src-tauri", "target", "release", "bundle");
const packageExtensions = new Set([".msi", ".exe", ".appimage", ".deb", ".rpm"]);

const findPackages = (directory) => {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) return findPackages(entryPath);
    return packageExtensions.has(extname(entry.name).toLowerCase()) ? [entryPath] : [];
  });
};

console.log("==================================================");
console.log("  ⚖️  LAWLET — PROCESO DE EMPAQUETADO Y DISTRIBUCIÓN");
console.log("==================================================");

console.log("\n[1/3] Ejecutando compilación nativa con Tauri...");
execFileSync(
  process.platform === "win32" ? "npm.cmd" : "npm",
  ["run", "tauri:build"],
  { cwd: projectRoot, stdio: "inherit", shell: true }
);

console.log("\n[2/3] Preparando directorio final dist/...");
mkdirSync(outputDirectory, { recursive: true });
for (const entry of readdirSync(outputDirectory, { withFileTypes: true })) {
  if (entry.name !== ".gitkeep") {
    rmSync(join(outputDirectory, entry.name), { recursive: true, force: true });
  }
}

console.log("\n[3/3] Recolectando instaladores generados...");
const packages = findPackages(bundleDirectory);
if (packages.length === 0) {
  console.warn(`[!] Nota: No se encontraron instaladores en ${bundleDirectory}`);
} else {
  for (const packagePath of packages) {
    cpSync(packagePath, join(outputDirectory, basename(packagePath)));
  }
  console.log(`\n✅ Instaladores disponibles en ${outputDirectory}:`);
  for (const packagePath of packages) console.log(`  📦 ${basename(packagePath)}`);
}

console.log("\n==================================================");
console.log("  Proceso de empaquetado finalizado con éxito.");
console.log("==================================================");
