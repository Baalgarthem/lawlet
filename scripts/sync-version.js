import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkgPath = join(root, "package.json");
const tauriConfPath = join(root, "src-tauri", "tauri.conf.json");
const cargoTomlPath = join(root, "src-tauri", "Cargo.toml");

const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
const version = pkg.version;

console.log(`[sync-version] Sincronizando versión del proyecto: ${version}`);

if (existsSync(tauriConfPath)) {
  const tauriConf = JSON.parse(readFileSync(tauriConfPath, "utf-8"));
  tauriConf.version = version;
  writeFileSync(tauriConfPath, JSON.stringify(tauriConf, null, 2) + "\n");
  console.log(`[sync-version] -> Sincronizado src-tauri/tauri.conf.json`);
}

if (existsSync(cargoTomlPath)) {
  let cargoToml = readFileSync(cargoTomlPath, "utf-8");
  cargoToml = cargoToml.replace(/^version\s*=\s*"[^"]+"/m, `version = "${version}"`);
  writeFileSync(cargoTomlPath, cargoToml);
  console.log(`[sync-version] -> Sincronizado src-tauri/Cargo.toml`);
}
