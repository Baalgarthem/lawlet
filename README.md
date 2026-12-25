# ⚖️ Lawlet — Suite & Asistente Jurídico Inteligente

<div align="center">

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg?style=for-the-badge)
![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Windows-0078D6.svg?style=for-the-badge&logo=windows)
![Tech Stack](https://img.shields.io/badge/stack-React%2019%20%7C%20Tauri%20v2%20%7C%20Rust%20%7C%20TypeScript-orange.svg?style=for-the-badge)
![License](https://img.shields.io/badge/license-Proprietary-red.svg?style=for-the-badge)
![Status](https://img.shields.io/badge/status-En%20Desarrollo%20Activo-brightgreen.svg?style=for-the-badge)

**Redacción de escritos jurídicos con variables dinámicas, control de expedientes y arquitectura limpia para Web y Escritorio.**

[Características](#-características-principales) •
[Arquitectura](#-arquitectura-del-sistema) •
[Estructura](#-estructura-del-proyecto) •
[Instalación](#-instalación-y-ejecución) •
[Documentación](#-documentación-del-proyecto) •
[Apoyar](#-apoyar-el-desarrollo)

</div>

---

## 📌 ¿Qué es Lawlet?

**Lawlet** es un asistente legal y suite de productividad jurídica diseñada específicamente para profesionales del derecho. Permite la redacción ágil y estructurada de escritos judiciales y administrativos mediante un potente motor de **variables vivas**, autocompletado inteligente contextual con *triggers*, categorización de secciones procesales y administración relacional no lineal de **Abogados, Clientes, Casos y Expedientes**.

Diseñado bajo el principio de **núcleo agnóstico**, Lawlet se distribuye simultáneamente como:
* 🌐 **Aplicación Web Moderna**: Ligera, reactiva y con persistencia local en navegador (*IndexedDB*).
* 🖥️ **Aplicación de Escritorio Nativa para Windows**: Empaquetada con **Tauri v2**, **Rust** y base de datos local **SQLite** de alto rendimiento y máxima privacidad.

---

## ✨ Características Principales

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                               LAWLET SUITE                                  │
├───────────────────────┬─────────────────────────────┬───────────────────────┤
│ 📝 Editor Jurídico    │ ⚡ Motor de Variables       │ 📂 Gestión Relacional │
│ • Proemio / Hechos    │ • Triggers: @, !, @!        │ • Abogados y Perfiles │
│ • Derecho / Petitorios│ • Autocompletado contextual │ • Clientes y Asuntos  │
│ • Snapshots Inmutables│ • Variables vivas reactivas │ • Casos vs Expedientes│
├───────────────────────┼─────────────────────────────┼───────────────────────┤
│ 🛡️ Feature Access     │ 📑 Biblioteca Legal         │ ☕ Apoyo y Donaciones │
│ • Bloqueo en 4 capas  │ • Consulta rápida de leyes  │ • Botón PayPal directo│
│ • Preparado para Pro  │ • Adjuntos y documentos PDF │ • Canal independiente │
└───────────────────────┴─────────────────────────────┴───────────────────────┘
```

* **Editor Estructurado por Secciones Procesales**: Redacta demandas, promociones y amparos divididos en Proemio, Antecedentes, Hechos, Derecho, Peticiones, Firma y Anexos.
* **Motor de Variables Vivas**: Inserta datos dinámicos mediante triggers (`@abogado`, `!cliente`, `@!pago`) con un buscador flotante de hasta 5 coincidencias instantáneas.
* **Fidelidad Histórica (Snapshots Congelados)**: Al presentar o archivar un escrito, las variables se congelan en un snapshot inmutable para preservar la versión exacta presentada ante la autoridad.
* **Diagnóstico Inicial Histórico**: Registro fiel de la situación jurídica con la que el cliente acudió al primer contacto (*Intake*), independiente del curso procesal posterior.
* **Privacidad Total & Almacenamiento Local**: Sin dependencia obligatoria de la nube; tus expedientes y datos confidenciales se quedan en tu equipo.

---

## 🏗️ Arquitectura del Sistema

Lawlet implementa los principios de **Clean Architecture** y **Domain-Driven Design (DDD)** para garantizar modularidad absoluta:

```mermaid
graph TD
    UI[🖥️ Presentación - React + Tailwind / CSS] --> App[⚙️ Capa de Aplicación / Casos de Uso]
    App --> Domain[⚖️ Dominio Jurídico & Entidades - Lawlet Core]
    Domain --> RepoContract[📋 Contratos e Interfaces de Repositorio]
    RepoContract --> WebAdapter[🌐 Adaptador Web - IndexedDB]
    RepoContract --> DesktopAdapter[🖥️ Adaptador Desktop - Tauri v2 + SQLite]
    
    FeatureGuard[🛡️ Feature Access Guard] -.-> UI
    FeatureGuard -.-> App
    FeatureGuard -.-> DesktopAdapter
```

---

## 📁 Estructura del Proyecto

```text
lawlet/
├── assets/          # Recursos gráficos, íconos y paleta de diseño (design-list.md)
├── dist/            # Artefactos finales compilados (.msi, .exe para Windows)
├── docs/            # Documentación formal (ISO 42010 / 25010 / 5055)
├── src/             # Código fuente del Frontend y Lawlet Core (TypeScript)
│   ├── domain/      # Entidades jurídicas, modelos y reglas de negocio
│   ├── application/ # Casos de uso y orquestación
│   ├── presentation/# Vistas, componentes visuales y estado de UI
│   └── platform/    # Adaptadores de plataforma (Web / Tauri)
├── src-tauri/       # Backend nativo de escritorio (Rust, SQLite, comandos IPC)
├── tests/           # Batería de pruebas automatizadas (unitarias y e2e)
├── tools/           # Utilidades y deployment-manager interactivo
├── AGENTS.md        # Reglas maestras del proyecto para agentes y desarrollo
└── Despliegue.md    # Especificación funcional y técnica consolidada
```

---

## 🚀 Instalación y Ejecución

### Requisitos Previos
* [Node.js](https://nodejs.org/) (v18 o superior)
* [Rust](https://www.rust-lang.org/) y Cargo (para compilar la versión de escritorio)
* Gestor de paquetes `npm`

### Modo Desarrollo Web
```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo web
npm run dev
```

### Modo Desarrollo Escritorio (Tauri)
```bash
# Iniciar la aplicación de escritorio con recarga en caliente
npm run tauri:dev
```

### Empaquetado y Distribución
```bash
# Compilar instalador nativo para Windows (.msi / .exe en dist/)
npm run package
```

---

## 📚 Documentación del Proyecto

El directorio [`docs/`](./docs/) contiene la documentación obligatoria y trazabilidad del sistema:
* [📖 Manual de Desarrollo](./docs/manual-desarrollo.md)
* [👤 Manual de Usuario](./docs/manual-usuario.md)
* [📋 Requerimientos](./docs/requerimientos.md)
* [🏛️ Diseño del Proyecto](./docs/diseño-proyecto.md)
* [🐛 Control de Defectos (Bug Trace)](./docs/bug-trace.md)
* [📜 Análisis Legal y Licenciamiento](./docs/legal.md)
* [🪵 Registro General de Cambios](./docs/general-log.md)

---

## ☕ Apoyar el Desarrollo

Lawlet incluye un canal directo e independiente de donaciones para impulsar su desarrollo continuo. Si encuentras útil esta herramienta, puedes apoyar el proyecto mediante PayPal.

---

<div align="center">
  <sub>Desarrollado con dedicación para la comunidad jurídica. Creado por Arturo R. © Lawlet.</sub>
</div>