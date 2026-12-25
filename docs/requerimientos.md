# Requerimientos del Sistema — Lawlet

Este documento formaliza los Requerimientos Funcionales (RF), Requerimientos No Funcionales (RNF) y Requerimientos de Interfaz Externa conforme al estándar **IEEE 830**.

---

## 1. Requerimientos Funcionales (RF)

* **RF-01 (Gestión de Abogados)**: El sistema debe permitir registrar perfiles de abogados con datos profesionales, asignando al primer abogado como "Abogado Principal".
* **RF-02 (Gestión de Clientes y Primer Contacto)**: El sistema debe permitir registrar clientes con su diagnóstico inicial histórico inmutable.
* **RF-03 (Casos y Expedientes)**: El sistema debe permitir crear múltiples casos por cliente y asociar cero, uno o varios expedientes a cada caso.
* **RF-04 (Editor Jurídico)**: El sistema debe ofrecer un editor con soporte para secciones procesales (Proemio, Hechos, Derecho, Peticiones, Firma).
* **RF-05 (Motor de Variables)**: El sistema debe soportar variables globales y locales con triggers configurables (`@`, `!`, `@!`) y autocompletado en tiempo real (hasta 5 resultados).
* **RF-06 (Congelación de Documentos / Snapshots)**: El sistema debe generar una versión inmutable con variables resueltas al marcar un documento como presentado o archivado.
* **RF-07 (Feature Access / Candados)**: El sistema debe verificar permisos de cada capacidad mediante `featureKey` en UI, servicios, comandos y operaciones.
* **RF-08 (Módulo de Donaciones)**: El sistema debe proveer un botón directo de donación vía PayPal independiente de licencias.

---

## 2. Requerimientos No Funcionales (RNF)

* **RNF-01 (Portabilidad)**: La aplicación debe compilar idénticamente para Web moderna y para Windows mediante Tauri v2.
* **RNF-02 (Privacidad y Almacenamiento Local)**: Todos los datos jurídicos deben residir localmente en SQLite (Desktop) o IndexedDB (Web) sin envío no consentido a servidores externos.
* **RNF-03 (Rendimiento)**: El autocompletado de variables debe responder en menos de 50 ms.
* **RNF-04 (Mantenibilidad y Modularidad)**: Cada módulo debe cumplir con ISO/IEC 25010 e ISO/IEC 5055, con bajo acoplamiento y alta cohesión.
