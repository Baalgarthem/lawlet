import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import readline from "node:readline";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkgPath = join(projectRoot, "package.json");

function getVersion() {
  const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
  return pkg.version;
}

function updateVersion(newVersion) {
  const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
  pkg.version = newVersion;
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
  execSync("node scripts/sync-version.js", { cwd: projectRoot, stdio: "inherit" });
}

function runCommand(command, description) {
  console.log(`\n▶️ [Ejecutando] ${description}...`);
  try {
    execSync(command, { cwd: projectRoot, stdio: "inherit", shell: true });
    console.log(`✅ [Éxito] ${description} completado.`);
    return true;
  } catch (error) {
    console.error(`❌ [Error] Falló la operación: ${description}`);
    return false;
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  console.clear();
  console.log("==========================================================");
  console.log("  ⚖️   LAWLET — DEPLOYMENT & RELEASE MANAGER");
  console.log("  Sistema Central de Empaquetado, Compilación y Versiones");
  console.log("==========================================================");
  console.log(`  📌 Versión actual del proyecto: ${getVersion()}`);
  console.log("----------------------------------------------------------");
  console.log("  1. 🌐 Compilar versión Web (Vite -> dist-web/)");
  console.log("  2. 🖥️  Iniciar entorno de desarrollo Desktop (Tauri Dev)");
  console.log("  3. 📦 Empaquetar instaladores nativos para Windows (dist/)");
  console.log("  4. 🧪 Ejecutar pruebas unitarias y validaciones");
  console.log("  5. 🔄 Sincronizar versiones (package.json -> Tauri & Cargo)");
  console.log("  6. 🏷️  Incrementar versión (Patch / Minor / Major)");
  console.log("  7. 🚪 Salir");
  console.log("==========================================================");
  rl.question("  Selecciona una opción [1-7]: ", handleOption);
}

function handleOption(option) {
  switch (option.trim()) {
    case "1":
      runCommand("npm run build", "Compilación del Frontend Web");
      pause();
      break;
    case "2":
      console.log("\nIniciando Tauri Dev. Presiona Ctrl+C en cualquier momento para detenerlo.");
      runCommand("npm run tauri:dev", "Servidor de Desarrollo Desktop");
      pause();
      break;
    case "3":
      runCommand("npm run package", "Empaquetado de Instaladores para Windows");
      pause();
      break;
    case "4":
      runCommand("npm run test", "Ejecución de Pruebas Automatizadas");
      pause();
      break;
    case "5":
      runCommand("node scripts/sync-version.js", "Sincronización de Versión");
      pause();
      break;
    case "6":
      promptVersionBump();
      break;
    case "7":
      console.log("\n👋 Saliendo de Deployment Manager. ¡Buen desarrollo!\n");
      rl.close();
      break;
    default:
      console.log("\n⚠️ Opción no válida.");
      pause();
      break;
  }
}

function promptVersionBump() {
  const current = getVersion();
  const [major, minor, patch] = current.split(".").map(Number);
  console.log(`\nVersión actual: ${current}`);
  console.log(`  a) Patch (${major}.${minor}.${patch + 1}) - Corrección de errores`);
  console.log(`  b) Minor (${major}.${minor + 1}.0) - Nueva funcionalidad compatible`);
  console.log(`  c) Major (${major + 1}.0.0) - Cambio incompatible / hito mayor`);
  console.log(`  d) Cancelar`);
  rl.question("\nSelecciona el tipo de incremento [a/b/c/d]: ", (choice) => {
    let nextVersion = current;
    if (choice.toLowerCase() === "a") nextVersion = `${major}.${minor}.${patch + 1}`;
    else if (choice.toLowerCase() === "b") nextVersion = `${major}.${minor + 1}.0`;
    else if (choice.toLowerCase() === "c") nextVersion = `${major + 1}.0.0`;

    if (nextVersion !== current) {
      updateVersion(nextVersion);
      console.log(`\n🎉 Versión actualizada a: ${nextVersion}`);
    } else {
      console.log("\nOperación cancelada sin cambios de versión.");
    }
    pause();
  });
}

function pause() {
  rl.question("\nPresiona Enter para volver al menú principal...", () => {
    showMenu();
  });
}

showMenu();
