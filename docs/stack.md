# Stack Tecnológico — Lawlet

Este documento especifica las tecnologías, librerías, dependencias, herramientas de desarrollo y patrones técnicos adoptados en **Lawlet**.

---

## 1. Frontend & Core
* **Lenguaje**: TypeScript 5.7+ (`strict: true`).
* **Librería de UI**: React 19 + React DOM.
* **Empaquetador y Servidor Dev**: Vite 6+ con plugin `@vitejs/plugin-react`.
* **Iconos & Estilos**: Lucide React / CSS modular estructurado.
* **Manejo de Almacenamiento Web**: `idb` / `IndexedDB` nativo.

---

## 2. Aplicación Nativa (Desktop)
* **Framework**: Tauri v2.
* **Lenguaje Backend**: Rust 1.80+ (edición 2021).
* **Motor de Base de Datos**: SQLite local mediante `rusqlite` con claves foráneas activadas y migraciones versionadas.
* **Plugins Tauri Oficiales**: `@tauri-apps/api`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`.

---

## 3. Automatización, Calidad y Empaquetado
* **Herramientas de Build**: `tools/deployment-manager` interactivo.
* **Pruebas**: Vitest para pruebas unitarias de TypeScript; `cargo test` para Rust.
* **Sincronización de Versiones**: Script automatizado `scripts/sync-version.js` para mantener coherencia entre `package.json`, `tauri.conf.json` y `Cargo.toml`.
