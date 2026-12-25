# AGENTS.md — Manual de Control y Arquitectura de Lawlet

Este archivo establece las reglas generales, obligatorias y transversales para desarrollar, adaptar, compilar y mantener el proyecto **Lawlet**. Todas las instrucciones aquí definidas deben cumplirse de forma puntual y rigurosa en cada fase de desarrollo.

---

## 1. Contexto del Proyecto

**Lawlet** es un asistente y suite jurídica integral orientado a la redacción, administración, estructuración y control documental de escritos jurídicos, expedientes, casos, clientes y abogados.

Lawlet opera bajo un modelo híbrido multiplataforma:
1. **Aplicación Web**: Ejecutable en navegadores modernos mediante almacenamiento local estructurado en cliente (*IndexedDB*).
2. **Aplicación de Escritorio Nativa (Windows)**: Distribuible e instalable mediante **Tauri v2** + **Rust** + **SQLite local** (`rusqlite`).

Tanto la versión Web como la versión Desktop comparten exactamente la misma interfaz visual (React), los mismos contratos de dominio y el mismo núcleo lógico (*Lawlet Core*), actuando las plataformas exclusivamente como adaptadores de persistencia y capacidades nativas.

### Objetivos de Desarrollo
* **Objetivo General**: Desarrollar un entorno de trabajo jurídico inteligente, modular, reactivo y de alto rendimiento que facilite la redacción de escritos con variables dinámicas, la gestión no lineal de casos y expedientes, y la modularización de capacidades con soporte para licencias y donaciones.
* **Objetivos Específicos**:
  1. Proveer un editor de textos jurídicos estructurado por secciones procesales (Proemio, Hechos, Derecho, Peticiones, Firma, Anexos).
  2. Implementar un motor de variables dinámicas vivas con triggers contextuales personalizables (`@`, `!`, `@!`, etc.) y autocompletado en tiempo real.
  3. Soportar la congelación de documentos (*Snapshots* inmutables) para salvaguardar el contenido histórico de escritos presentados o firmados.
  4. Gestionar relaciones no jerárquicas: Abogados (con detección de Abogado Principal), Clientes con múltiples casos, Casos con múltiples expedientes, y registro histórico del *Diagnóstico Inicial*.
  5. Implementar un sistema de acceso a características (*Feature Access* / `featureKey`) con candados de seguridad en 4 niveles (Interfaz, Servicio, Comando y Operación).
  6. Integrar un canal de donaciones mediante PayPal independiente del sistema de planes y licencias.

---

## 2. Reglas Generales de Desarrollo y Buenas Prácticas

* **Arquitectura Limpia y Modular**: La lógica de negocio y las reglas del dominio jurídico son completamente independientes de los frameworks visuales y de las plataformas de ejecución.
* **Mapeo de Capas por Módulo**:
  ```text
  module/
  ├── domain/          # Entidades, objetos de valor, interfaces de repositorios y reglas
  ├── application/     # Casos de uso y coordinadores de flujo
  ├── infrastructure/  # Adaptadores (SQLite, IndexedDB, Tauri IPC, exportadores)
  ├── presentation/    # Componentes visuales React y hooks desacoplados
  ├── tests/           # Pruebas unitarias y de integración
  └── index.ts         # API pública del módulo
  ```
* **Clean Code Semántico y Pedagógico en Español**:
  * Los nombres de variables, funciones, métodos, módulos y componentes deben reflejar con absoluta claridad su función en lenguaje directo y descriptivo.
  * Se prohíbe el uso de abreviaturas crípticas o índices genéricos sin significado de negocio.
  * Se deben incluir comentarios explicativos en español que detallen el porqué y la lógica de cada bloque relevante.
* **Tipado Estricto**: Todo el frontend se desarrolla en TypeScript con `strict: true`. Se prohíbe el uso de `any` no justificado.
* **Persistencia Desacoplada**: El núcleo de Lawlet interactúa exclusivamente contra interfaces de repositorio (`ClientRepository`, `CaseRepository`, `DocumentRepository`), nunca contra llamadas directas a SQLite o IndexedDB.

---

## 3. Normas de Calidad y Estándares ISO

El proyecto implementa y adapta de forma estricta los siguientes marcos normativos internacionales:
* **ISO/IEC/IEEE 42010 (Arquitectura de Software)**: Define el marco conceptual, vistas arquitectónicas, contratos de interfaces y especificación formal de módulos y dependencias.
* **ISO/IEC 25010 (Calidad de Producto de Software)**: Guía los requisitos no funcionales: mantenibilidad, portabilidad (Web y Windows), seguridad, eficiencia de recursos y confiabilidad de los datos jurídicos.
* **ISO/IEC 5055 (Medición Automatizada de Calidad Estructural)**: Garantiza la solidez del código fuente evaluando seguridad, confiabilidad, eficiencia y mantenibilidad en cada módulo.

---

## 4. Subagentes Especializados

Siempre que el entorno agéntico lo soporte, se coordinan las siguientes responsabilidades:
* **QA-Agent**:
  * Diseña, ejecuta y mantiene las pruebas unitarias y de integración en la carpeta `tests/`.
  * Gestiona y actualiza obligatoriamente la bitácora de incidencias en `docs/bug-trace.md`.
  * Valida que cada corrección cuente con una prueba que certifique la solución y prevenga regresiones.
* **Architect-Agent**:
  * Supervisa el cumplimiento de los principios arquitectónicos y los contratos entre capas.
  * Valida la coherencia semántica de las entidades y relaciones jurídicas.
  * Asegura que los candados de *Feature Access* y la separación Web/Desktop permanezcan intactos.

---

## 5. Estructura Obligatoria del Directorio Raíz (`root`)

El proyecto debe mantener estrictamente la siguiente estructura de carpetas:

```text
lawlet/
├── assets/                  # Recursos estáticos (íconos, imágenes, plantillas base)
│   └── design-list.md       # Criterios de diseño, paletas de colores y tipografía
├── dist/                    # Artefactos finales compilados y empaquetados (.exe, .msi)
│   └── .gitkeep
├── dist-web/                # Compilación estática del frontend web (ignorado en git)
├── docs/                    # Documentación formal obligatoria del sistema
│   ├── manual-desarrollo.md
│   ├── manual-usuario.md
│   ├── requerimientos.md
│   ├── diseño-proyecto.md
│   ├── bug-trace.md
│   ├── legal.md
│   ├── insumos-pendientes.md
│   ├── stack.md
│   ├── general-log.md
│   ├── factibilidad.md
│   ├── alcances.md
│   └── resume.md
├── src/                     # Código fuente del frontend y lógica de negocio (Lawlet Core)
├── src-tauri/               # Capa nativa de escritorio (Rust, Tauri v2, SQLite, migraciones)
├── tests/                   # Suite completa de pruebas automatizadas
├── tools/                   # Scripts auxiliares y herramientas de desarrollo
│   └── deployment-manager/  # Administrador interactivo de compilación y versiones
├── .gitignore               # Exclusiones de control de versiones
├── AGENTS.md                # Reglas maestras del proyecto (este archivo)
├── Despliegue.md            # Especificación integral de Lawlet
├── package.json             # Manifiesto del proyecto y scripts npm
└── README.md                # Presentación general y guía de inicio rápido
```

---

## 6. Reglas del Dominio Jurídico de Lawlet

1. **Gestión de Abogados**:
   - Soporte para múltiples abogados con perfil profesional (Cédula, RFC, especialidades).
   - El primer abogado registrado adquiere automáticamente el rol de **Abogado Principal**.
2. **Clientes y Casos**:
   - Relación $1:N$ flexible: Un cliente puede tener múltiples casos independientes.
   - Un caso puede involucrar a uno o más abogados y relacionar uno o más clientes.
3. **Diagnóstico Inicial (*Intake*)**:
   - El diagnóstico inicial registra el estado jurídico del asunto al momento del primer contacto (ej. *Consulta preventiva*, *Sin procedimiento iniciado*, *Juicio existente*).
   - **Regla inmutable**: El diagnóstico inicial es histórico; no se sobreescribe cuando el caso evoluciona procesalmente.
4. **Casos vs. Expedientes**:
   - **Caso**: El asunto jurídico integral de fondo.
   - **Expediente**: La radicación formal ante una autoridad o juzgado específico (número de expediente, juzgado, etapa). Un caso puede tener $0$, $1$ o múltiples expedientes.
5. **Motor de Variables y Autocompletado**:
   - Variables globales (alcance general) y variables locales (asociadas a caso o expediente).
   - Triggers configurables (`@`, `!`, `@!`, `$$`, etc.) que despliegan un panel contextual de autocompletado en tiempo real (máximo 5 coincidencias ordenadas por relevancia con coincidencia resaltada).
6. **Documentos Dinámicos vs. Snapshots Congelados**:
   - Los borradores y documentos en edición mantienen referencias vivas a las variables (`{{id_variable}}`).
   - Al marcar un escrito como *Presentado*, *Firmado* o *Exportado definitivamente*, se genera un **Snapshot** inmutable que fija los valores para preservar fidelidad histórica.

---

## 7. Candados de Acceso y Sistema Premium (*Feature Access*)

* Cada funcionalidad debe contar con una clave única (`featureKey`, ej. `editor.variables`, `export.docx`, `templates.unlimited`).
* El bloqueo de capacidades debe verificarse de manera simultánea en 4 niveles:
  1. **Interfaz (UI Guard)**: Ocultar o deshabilitar componentes visuales.
  2. **Servicio (Service Guard)**: Impedir ejecución en la capa de aplicación.
  3. **Comando (Command Guard)**: Bloquear llamadas IPC en Tauri / Web Worker.
  4. **Operación (Operation Guard)**: Proteger la persistencia y exportación.
* Las donaciones vía **PayPal** forman un módulo independiente y nunca condicionan ni sustituyen las licencias Premium.

---

## 8. Trazabilidad y Gestión de Continuidad

* **Bitácora de Cambios (`docs/general-log.md`)**: Todo cambio, nueva función, refactorización o ajuste debe registrarse cronológicamente con su justificación técnica.
* **Control de Defectos (`docs/bug-trace.md`)**:
  - Estructurado en tabla Markdown con columnas: `Folio`, `Título`, `Descripción / reproducción`, `Sintomatología`, `Soluciones aplicadas`, `Estado` y `Solución definitiva`.
  - Principio: **Un defecto = Un folio = Un historial acumulativo**.
  - Solo el usuario puede dictar el cierre definitivo de un bug.
* **Control de Tokens y Reanudación de Sesión (`docs/resume.md`)**:
  - Si una sesión está por alcanzar el límite de contexto o se pausa una tarea, se documenta en `docs/resume.md` en formato tabla con folios, fecha/hora, acciones pausadas, marcas en código y peticiones del usuario con el formato `(ingresa tu petición aquí)`.
