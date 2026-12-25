# Alcances y Límites del Sistema — Lawlet

Este documento delimita el alcance funcional, los actores involucrados y las fronteras operativas del sistema **Lawlet** conforme a **IEEE 830**.

---

## 1. Alcance Funcional de la Fase Inicial (Fase 1)

* **Actores**:
  * *Abogado Titular (Principal)*: Administrador de su despacho/cartera.
  * *Abogado Colaborador*: Co-responsable de casos específicos.
  * *Cliente*: Sujeto y titular de los asuntos jurídicos.
* **Funcionalidades Incluidas**:
  1. Registro y configuración del perfil del Abogado Principal.
  2. Módulo de Intake para alta de Clientes con Diagnóstico Inicial histórico.
  3. Creación y administración de Casos vinculados a Clientes.
  4. Editor Jurídico enriquecido con soporte de variables dinámicas y triggers configurables (`@`, `!`, `@!`).
  5. Panel contextual de autocompletado en tiempo real (hasta 5 sugerencias).
  6. Congelación de escritos a Snapshots inmutables para documentos definitivos o presentados.
  7. Capa de persistencia dual: IndexedDB para entorno Web y SQLite para entorno Desktop (Tauri).
  8. Arquitectura de seguridad con candados de `FeatureAccess` y módulo independiente de donaciones PayPal.

---

## 2. Límites y Fases Posteriores (Fase 2+)

* **Fuera del Alcance Inicial**:
  - Sincronización en la nube multi-dispositivo en tiempo real (planificado para versión Pro con backend cloud).
  - Firma electrónica avanzada (FIEL/e.firma) directa en PDF (se maneja en fase posterior).
  - Facturación fiscal automática ante el SAT (se contempla como módulo de integración futura).
