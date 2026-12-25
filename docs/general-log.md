# General Log — Bitácora Cronológica de Cambios de Lawlet

Este archivo registra de forma inmutable y cronológica todas las decisiones arquitectónicas, creaciones de módulos, refactorizaciones y avances realizados en el proyecto Lawlet.

---

## Registro de Entradas

### [2026-09-04 04:35] — Inicialización y Normalización Arquitectónica del Proyecto
- **Motivo**: Establecer la estructura obligatoria del proyecto conforme a `Plantilla ┃ Despliegue de agents.md` y `Despliegue.md`.
- **Acciones Realizadas**:
  1. Creación del archivo de control y reglas maestras `AGENTS.md` adaptado con el dominio jurídico de Lawlet, normas ISO (42010, 25010, 5055) y subagentes.
  2. Creación del `.gitignore` integral para aislar dependencias de Node, compilaciones Web (`dist-web/`), artefactos Rust/Tauri (`src-tauri/target/`) y temporales.
  3. Redacción del `README.md` moderno con arquitectura, insignias y especificación de flujos.
  4. Creación de la estructura de carpetas: `assets/`, `dist/`, `docs/`, `src/`, `tests/`, `tools/`.
  5. Creación de la documentación formal obligatoria en `docs/` y criterios de diseño en `assets/design-list.md`.
- **Resultado**: Estructura base completada, validada y lista para la implementación modular del núcleo.
- **Responsable**: Architect-Agent / Lead AI.

### [2026-09-04 04:40] — Implementación del Código Base y Arquitectura Modular
- **Motivo**: Desarrollar la arquitectura de software completa y funcional de Lawlet para Web y Windows (Tauri v2).
- **Acciones Realizadas**:
  1. Configuración de `package.json`, `tsconfig.json`, `vite.config.ts` e `index.html`.
  2. Implementación de `tools/deployment-manager.mjs` interactivo y pedagógico para compilación y versionado.
  3. Configuración de la capa nativa `src-tauri/` (Cargo.toml, tauri.conf.json, build.rs, migraciones SQL iniciales con rusqlite).
  4. Implementación de la capa de Dominio (`src/domain/`) con entidades jurídicas y contratos de repositorio desacoplados.
  5. Implementación de la capa de Aplicación (`src/application/`) con servicios de Abogados, Intake, Casos, Expedientes, Documentos, Motor de Variables con Snapshots y Feature Access.
  6. Implementación de la capa de Infraestructura (`src/infrastructure/`) con StorageFactory y repositorios en memoria / IndexedDB.
  7. Implementación de la capa de Presentación (`src/presentation/`) con React 19, editor jurídico procesal, motor de variables, vistas de Intake, Casos, Expedientes, Donaciones PayPal y Feature Access.
  8. Creación de la suite de pruebas automatizadas en `tests/` para validación de variables y candados de acceso.
- **Resultado**: Código base 100% modular, desacoplado y listo para ejecución y compilación.
- **Responsable**: Architect-Agent / QA-Agent.

### [2026-09-04 04:52] — Enfoque Editor-First y Candado Inicial por Abogado
- **Motivo**: Adaptar la interfaz a la filosofía *Editor First* (similar a cv-maker), con formularios independientes y candado de seguridad inicial si no hay abogado registrado.
- **Acciones Realizadas**:
  1. Inicio de la aplicación directamente en la vista del Editor Jurídico.
  2. Creación del componente `LawyerModal.tsx` para alta y edición del Abogado Titular (obligatorio al inicio si la base está vacía).
  3. Creación de `ClientModal.tsx` para registro independiente de clientes con diagnóstico inicial histórico (*Intake*).
  4. Creación de `CaseModal.tsx` para apertura de casos vinculando obligatoriamente a cliente y abogado.
  5. Inclusión de botón en cabecera para alternar y probar el estado vacío con candados activos en tiempo real.
  6. Lanzamiento del servidor de desarrollo Vite en `http://localhost:1420`.
- **Resultado**: Interfaz interactiva lista para evaluación visual por parte del usuario.
- **Responsable**: Lead Developer / Architect-Agent.

### [2026-09-04 05:03] — Drag-and-Drop en Secciones Procesales y Modos de Vista Duales
- **Motivo**: Implementar reordenamiento por arrastrar y soltar (drag-and-drop) en secciones procesales, contenedores independientes de texto y alternador de modos Edición (Lápiz) / Lectura (Libro con Lentes).
- **Acciones Realizadas**:
  1. Incorporación de los botones alternables **Modo Edición (Lápiz)** y **Modo Lectura (Libro con Lentes)**.
  2. Eliminación del doble símbolo `+` en las secciones procesales.
  3. Creación del botón `+ Crear nueva` al lado del encabezado de secciones procesales.
  4. Implementación del modal `SectionModal.tsx` con soporte de variables dinámicas y vista previa en tiempo real.
  5. Controles por cada sección: arrastre visual (`GripVertical`), botón **Editar**, botón **Renombrar** y botón **Eliminar**.
- **Resultado**: Flujo de edición procesal modular idéntico a la experiencia de cv-maker adaptada a escritos judiciales.
- **Responsable**: Lead Developer / QA-Agent.

### [2026-09-04 05:10] — Reglas Forenses Mexicanas en Destinatario (C., H., EN TURNO, P R E S E N T E .)
- **Motivo**: Adaptar el contenedor de Destinatario con fórmulas de tratamiento forense mexicano (C. para jueces/fiscales, H. para tribunales colegiados, "EN TURNO" para escritos iniciales y "P R E S E N T E ."), presets de 1 clic y drag-and-drop.
- **Acciones Realizadas**:
  1. Integración en `HeaderEditModal.tsx` de botones rápidos de inserción: `+ "C. JUEZ"`, `+ "H. TRIBUNAL"`, `+ "C. FISCAL / MP"`, `+ "EN TURNO"`, `+ "P R E S E N T E ."`.
  2. Inclusión de plantillas forenses predefinidas: Juzgado Local Inicial, Juzgado Local Radicado, Juzgado de Distrito Federal / Amparo, Tribunal Colegiado y Fiscalía.
  3. Drag-and-Drop completo en los bloques del encabezado con switches de visibilidad (checkboxes).
  4. Formato de alineación visual automático (Rubro derecho con interlineado 1.0, Destinatario izquierdo en mayúsculas/negritas, Comparecencia justificada con sangría procesal de 2.5rem).
- **Resultado**: Suite jurídica adaptada al estándar riguroso de la práctica forense mexicana.
- **Responsable**: Lead Developer / QA-Agent.

### [2026-09-04 05:15] — Secciones Procesales Comunes Predefinidas y Fojas Dinámicas
- **Motivo**: Dotar al redactor de un catálogo de secciones forenses mexicanas predefinidas de inserción inmediata (Proemio, Prestaciones, Hechos, Derecho, Pruebas, Suspensión, Excepciones, Petitorios, Protesta de Ley) y soportar paginación continua en múltiples fojas.
- **Acciones Realizadas**:
  1. Creación del catálogo `PredefinedSections.ts` con estructuras y redacciones procesales tipo del foro mexicano.
  2. Integración de chips de inserción directa de secciones comunes en la barra lateral del editor.
  3. Soporte en `SectionModal.tsx` de botones para auto-rellenar y personalizar cualquier sección predefinida.
  4. Paginación visual dinámica que segmenta automáticamente en `Foja 1`, `Foja 2`, `Foja 3`... con encabezados y pies de página adaptativos.
- **Resultado**: Redacción ágil con plantillas estándar y creación libre de secciones personalizadas.
- **Responsable**: Lead Developer / Architect-Agent.

### [2026-09-04 05:20] — Identidad Visual: Logo del Despacho y Marca de Agua de Fondo Forense
- **Motivo**: Permitir la inclusión de membrete/logo oficial del despacho y marcas de agua de seguridad jurídica en fojas de escritos.
- **Acciones Realizadas**:
  1. Extensión del modelo `Document` con `DocumentLogoConfig` y `DocumentWatermarkConfig`.
  2. Creación del modal `BrandingModal.tsx` con carga de archivos de imagen a Base64, selectores de posición/alineación, ajuste de altura y controles de marca de agua (Presets: *CONFIDENCIAL*, *BORRADOR*, *COPIA SIMPLE*, *EXPEDIENTE JUDICIAL*, opacidad, rotación y tamaño de fuente).
  3. Renderizado de la marca de agua de fondo (`.sheet-watermark`) y membrete (`.sheet-logo-container`) en cada Foja física legal, respetando el modo de impresión `@media print`.
- **Resultado**: Personalización corporativa forense de alto nivel visual y procesal.
- **Responsable**: Lead Developer / QA-Agent.

### [2026-09-04 05:25] — Bloques Drag-and-Drop Completos, Popups/Tooltips y Catálogo de Plantillas por Sección
- **Motivo**: Restablecer la gestión de secciones procesales como bloques modulares de drag-and-drop con controles de alta precisión: editor, plantillas por sección, alternar visibilidad (mostrar/ocultar), renombrar y protección inmutable contra eliminación en secciones predefinidas.
- **Acciones Realizadas**:
  1. Integración de tooltips popups visuales flotantes (`.btn-tooltip-container` / `.btn-tooltip-popup`) en cada botón de los bloques de sección procesal.
  2. Botón **Editor** (`<Edit2 />`): redactar y actualizar directamente la sección con reflejo inmediato en las fojas.
  3. Botón **Plantillas** (`<BookOpen />`): ventana modal interactiva (`SectionTemplatesModal.tsx`) para guardar la sección actual como plantilla con nombre específico, crear plantillas desde cero, previsualizar con variables vivas y aplicarlas en 1 clic.
  4. Botón **Ocultar / Mostrar** (`<Eye />` / `<EyeOff />`): oculta la sección del cuerpo sin destruirla, tachando visualmente el título en la barra y excluyéndola de la paginación.
  5. Botón **Renombrar** (`<Tag />`): personalización del título de la sección al gusto del abogado.
  6. Botón **Eliminar** (`<Trash2 />`): restringido exclusivamente para secciones creadas por el usuario; las secciones por defecto (`isDefault: true`) no poseen botón de eliminación.
- **Resultado**: Control procesal absoluto con modularidad drag-and-drop, popups informativos y catálogo persistente de plantillas por sección.
- **Responsable**: Lead Developer / Architect-Agent.

### [2026-09-04 05:55] — Guía Pedagógica de Inicio y Explicación del Motor de Variables en el Panel General
- **Motivo**: Enriquecer el Panel General (`DashboardView.tsx`) con un módulo explicativo que oriente al abogado en el orden de uso de las secciones de la suite y detalle el funcionamiento y alcances del motor de variables vivas.
- **Acciones Realizadas**:
  1. Integración de la sección *"Guía de Inicio: ¿Cómo funciona Lawlet y qué ver primero?"* con el flujo paso a paso: 1° Abogado Titular (Desbloqueo) -> 2° Intake / Clientes -> 3° Casos & Expedientes -> 4° Editor Jurídico Forense.
  2. Inclusión del módulo *"Motor de Variables Vivas: Alcances & Triggers"*, explicando los prefijos de teclado (`@` para datos globales/despacho, `!` para cliente/caso y `@!` para expediente judicial) y la congelación mediante *Snapshots Inmutables (🔒)*.
  3. Reorganización de accesos directos y garantías de arquitectura local-first.
- **Resultado**: Panel de control intuitivo y pedagógico tanto para nuevos usuarios como para abogados litigantes experimentados.
- **Responsable**: Lead Developer / QA-Agent.

### [2026-09-04 06:05] — Asistente de Consulta y Trato con Clientes, Histórico Integral y Catálogo de Plantillas
- **Motivo**: Reorganizar la navegación para posicionar Casos & Asistente de Clientes como el punto de entrada pedagógico al despacho, implementar timeline de visitas y diagnóstico fáctico, y catálogo de plantillas completas de escritos forenses.
- **Acciones Realizadas**:
  1. **Navegación**: Reordenamiento de pestañas en Sidebar: Panel General -> Casos & Asistente de Clientes (`cases`) -> Histórico & Intake (`intake`) -> Editor de Escritos (`editor`) -> Motor de Variables (`variables`).
  2. **Asistente de Consulta Forense (`CasesView.tsx`)**:
     - Ficha integral con diferenciación de Persona Física vs. Persona Moral, RFC, teléfono, correo y domicilio procesal.
     - Indicador de litigio previo: verificación de si ya existe juicio radicado (con número de expediente y juzgado) o si es consulta prejudicial.
     - Badges de materias jurídicas mexicanas aplicables al contexto del cliente (Mercantil, Civil, Familiar, Laboral, Penal, Amparo, etc.).
     - Timeline de Visitas al Despacho (1ª Visita, 2ª Visita, etc.) con motivo, resumen de lo tratado y acuerdos/próximos pasos.
     - Apertura de casos y radicación de expedientes directamente vinculados al cliente.
  3. **Histórico Integral & Intake (`IntakeView.tsx`)**:
     - Línea de tiempo cronológica integral que unifica: diagnóstico inicial inmutable, visitas al despacho, casos abiertos, expedientes radicados y promociones judiciales redactadas.
     - Formulario de alta rápida de primer contacto.
  4. **Catálogo & Plantillas de Escritos Forenses (`DocumentTemplatesModal.tsx` + `EditorView.tsx`)**:
     - Modelos predefinidos: Demanda Ordinaria Mercantil, Promoción de Trámite/Impulso procesal.
     - Capacidad de guardar cualquier escrito activo como plantilla reutilizable con materias legales asociadas.
     - Barra de contexto procesal en el Editor: selector de Caso vs. "Escrito General (Independiente)" y etiquetado de tipo de promoción (`PromotionType`).
### [2026-09-04 06:12] — Materias Legales Personalizadas Dinámicas con Persistencia y Eliminación Selectiva
- **Motivo**: Permitir al abogado crear nuevas materias legales ("+ Crear nueva") en la sección de materias atribuibles al contexto en el alta de cliente en consulta forense, persistirlas de forma permanente y permitir eliminar exclusivamente las creadas por el usuario.
- **Acciones Realizadas**:
  1. Integración de botón interactivo `+ Crear nueva` al lado de la etiqueta de materias legales en `CasesView.tsx`.
  2. Implementación de campo de entrada inline con atajos de teclado (`Enter` para guardar, `Escape` para cancelar) y validación de duplicados.
  3. Persistencia permanente de las materias creadas por el usuario en almacenamiento local (`lawlet_custom_legal_areas`).
### [2026-09-04 06:16] — Flexibilización en Alta de Abogado: Nombre como Único Requisito Obligatorio
- **Motivo**: Simplificar el proceso de registro y desbloqueo de la suite jurídica, haciendo que solo el nombre completo sea obligatorio, mientras que cédula profesional, despacho, RFC, correo y teléfono son estrictamente opcionales.
- **Acciones Realizadas**:
  1. Modificación de la entidad `Lawyer` en `src/domain/Entities.ts` para declarar opcionales `professionalLicense?`, `lawFirm?`, `email?`, `phone?`, `rfc?` y `specializations?`.
  2. Actualización de `LawyerModal.tsx` eliminando la obligatoriedad de la cédula y despacho, actualizando las etiquetas a *(Opcional)* y validando únicamente que `fullName` no esté vacío.
  3. Ajuste de la visualización del badge en cabecera (`Header.tsx`) para renderizar limpiamente el nombre del titular con o sin cédula profesional.
  4. Verificación de compilación TypeScript y pruebas automatizadas (100% pasadas).
- **Resultado**: Flujo de inicio rápido que permite al abogado comenzar a utilizar Lawlet de inmediato con solo ingresar su nombre.
- **Responsable**: Lead Developer / Architect-Agent.

### [2026-09-04 06:30] — Depuración de Flujo de Apertura de Casos, Edición Integral de Clientes y Eliminación Segura en 2 Pasos (Estilo GitHub)
- **Motivo**: Eliminar botones redundantes en la tarjeta de casos del cliente, proporcionar herramientas completas de edición de datos para cada cliente y blindar la eliminación de clientes con un flujo de doble confirmación con reto de texto idéntico al estándar de GitHub.
- **Acciones Realizadas**:
  1. **Remoción de Botón Redundante**: Se eliminó el botón "+ Abrir Caso" interno de la tarjeta *Casos Jurídicos del Cliente*, centralizando la acción exclusivamente en el botón de cabecera principal `+ Abrir Nuevo Caso` en el perfil del cliente.
  2. **Edición Integral de Clientes**:
     - Botones de acción rápida `Editar` agregados en cada tarjeta del directorio lateral de clientes y en la barra de herramientas del perfil principal.
     - Modal de edición completa (`isEditingClientOpen`) que permite actualizar nombre/razón social, tipo de persona (Física/Moral), RFC, teléfono, correo, domicilio procesal, litigio previo/expediente, materias atribuibles y diagnóstico inicial.
     - Métodos `updateClient` en `IntakeService.ts` e integración de callbacks reactivos en `App.tsx` y `CasesView.tsx`.
  3. **Eliminación Segura en 2 Pasos (Estilo GitHub)**:
     - **Paso 1**: Ventana de advertencia (`¿Eliminar Cliente?`) con explicación del impacto y confirmación simple de Sí/No (`Sí, Continuar (Paso 1 de 2)`).
     - **Paso 2**: Modal de desafío de seguridad estricto que exige al usuario escribir exactamente el nombre completo del cliente (ej. `"Inmobiliaria del Norte S.A."`). El botón de confirmación definitiva (`Entiendo las consecuencias, eliminar definitivamente`) permanece deshabilitado hasta que la coincidencia sea exacta carácter por carácter.
     - Método `deleteClient` en `IntakeService.ts` y actualización automática de la selección del directorio.
  4. **Pruebas y Verificación**:
     - Creación de pruebas unitarias en `tests/intake.test.ts` que validan registro, actualización y eliminación de clientes (8/8 tests pasando).
     - Verificación completa con TypeScript compiler (`npx tsc --noEmit`).
- **Resultado**: Interfaz depurada, sin redundancias, con gestión completa del ciclo de vida del cliente y máxima seguridad contra pérdidas accidentales de información.
- **Responsable**: Lead Developer / Architect-Agent.

### [2026-09-04 06:33] — Ajuste Visual en Cabecera de Ficha de Cliente
- **Motivo**: Evitar duplicidad de controles de eliminación en la vista de consulta.
- **Acciones Realizadas**:
  1. Se retiró el botón de *Eliminar* de la cabecera del perfil de cliente (al lado del botón *Editar*), conservando el control de borrado seguro con confirmación en 2 pasos exclusivamente dentro de cada ficha del directorio lateral de clientes.
- **Resultado**: Cabecera de perfil limpia, focalizada en la edición y en las acciones procesales activas (*Registrar Visita* y *Abrir Nuevo Caso*).
- **Responsable**: Lead Developer / Architect-Agent.

### [2026-09-04 06:35] — Eliminación en Cascada de Casos y Expedientes y Desglose Visual en Advertencia
- **Motivo**: Garantizar la integridad referencial al eliminar un cliente borrando automáticamente todos sus casos y expedientes radicados asociados, y alertar al usuario en el modal listando explícitamente los casos que serán eliminados.
- **Acciones Realizadas**:
  1. **Servicio de Aplicación (`IntakeService.ts`)**:
     - Se integraron `ICaseRepository` y `ILegalFileRepository` en el constructor de `IntakeService`.
     - El método `deleteClient(id)` ahora elimina en cascada todos los expedientes radicados de cada caso del cliente, luego todos los casos asociados (`caseRepo.delete`) y finalmente la entidad cliente (`clientRepo.delete`).
  2. **Actualización de Modales de Eliminación (`CasesView.tsx`)**:
     - **Paso 1**: El cuadro de advertencia ahora lista de forma detallada cada uno de los casos judiciales vinculados que serán eliminados (con su título, materia jurídica y cantidad de expedientes radicados), o muestra una nota informativa si el cliente no tiene casos.
     - **Paso 2**: El reto de texto y el botón de acción final ahora indican explícitamente la cantidad de casos que se eliminarán conjuntamente con el cliente (`Entiendo las consecuencias, eliminar cliente y N caso(s)`).
  3. **Pruebas Automatizadas**:
     - Actualización de `tests/intake.test.ts` con prueba unitaria completa de eliminación en cascada de clientes, casos y expedientes (8/8 tests pasando).
- **Resultado**: Coherencia absoluta en la base de datos local y máxima transparencia informativa para el abogado previo a la eliminación.
- **Responsable**: Lead Developer / Architect-Agent.

### [2026-09-04 06:38] — Unificación de Primer Contacto y 1ª Visita con Distintivo Morado
- **Motivo**: Simplificar la línea de tiempo forense eliminando la redundancia entre "primer contacto" e "intake inicial", consolidándolo bajo el término "1ª Visita" y distinguiéndolo con color morado.
- **Acciones Realizadas**:
  1. **Línea de Tiempo (`IntakeView.tsx`)**:
     - Se unificó la generación de eventos para que el registro inicial y primer contacto sea exclusivamente el nodo de **1ª Visita**, evitando duplicidades de tarjetas.
     - La 1ª Visita se renderiza con nodo y badge en **color morado** (`#7C3AED` / `#F3E8FF` / `#6B21A8`), mientras que las visitas subsecuentes (2ª, 3ª, etc.) conservan el color verde esmeralda.
     - Directorio lateral actualizado a la etiqueta `📅 1ª Visita`.
  2. **Asistente de Consulta (`CasesView.tsx`)**:
     - Tarjeta de diagnóstico inicial renombrada a `Diagnóstico Inicial (1ª Visita):` con fondo y borde morado suave (`#FAF5FF` / `#E9D5FF`).
     - Badge y borde izquierdo de la primera visita destacados en morado institucional.
- **Resultado**: Línea de tiempo limpia, intuitiva y con jerarquía visual inmediata para la primera visita.
- **Responsable**: Lead Developer / Architect-Agent.

### [2026-09-04 06:45] — Visualización Previa Forense y Redirección al Editor desde el Histórico
- **Motivo**: Permitir la consulta inmediata y edición directa de escritos elaborados asociados a un cliente desde la línea de tiempo del histórico.
- **Acciones Realizadas**:
  1. **Editor Forense (`EditorView.tsx` & `App.tsx`)**:
     - Integración de `selectedDocumentId` y callback `onSelectDocumentId` en las propiedades de `EditorView`.
     - Sincronización automática de carga del documento y actualización del estado activo cuando se navega externamente hacia el editor con un ID específico.
  2. **Línea de Tiempo del Histórico (`IntakeView.tsx`)**:
     - Incorporación de dos botones de acción en cada tarjeta de tipo escrito elaborado:
       - **"Ver Escrito (Vista Previa)"**: Abre un modal forense (`DocumentPreviewModal`) que renderiza fielmente la estructura del documento con estándar mexicano: membrete/logo, marca de agua legal, rubro alineado a la derecha con interlineado simple, autoridad en mayúsculas a la izquierda, comparecencia justificada con sangría forense, secciones procesales con resolución de variables dinámicas (`VariableEngine.resolve`), cierre formal (*PROTESTO LO NECESARIO*) y botón de impresión directa a PDF.
       - **"Editar en Editor Forense"**: Redirige al abogado de inmediato a la pestaña del Editor (`activeTab('editor')`) cargando el escrito exacto con todas sus secciones, variables y configuraciones intactas.
- **Resultado**: Conexión bidireccional fluida entre la ficha histórica del cliente y el motor de redacción forense.
- **Responsable**: Lead Developer / Architect-Agent.

