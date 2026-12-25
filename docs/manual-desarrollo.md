# Manual de Desarrollo — Lawlet

Este documento detalla las técnicas, decisiones arquitectónicas, estrategias de diseño y procedimientos de compilación para los desarrolladores y agentes que colaboran en el proyecto **Lawlet**.

---

## 1. Arquitectura en Capas y Desacoplamiento

Lawlet sigue los patrones de **Clean Architecture** y **Domain-Driven Design (DDD)**:

1. **Dominio (`src/domain/`)**:
   - Contiene las entidades puras del negocio jurídico: `Lawyer`, `Client`, `Case`, `LegalFile`, `Document`, `Variable`, `Template`.
   - Define los contratos de interfaces de persistencia (`ILawyerRepository`, `IClientRepository`, `ICaseRepository`, `IDocumentRepository`).
   - Totalmente independiente de React, Tauri, SQLite o IndexedDB.
2. **Aplicación (`src/application/`)**:
   - Orquesta los casos de uso: `CreateCase`, `RegisterIntake`, `SaveDocument`, `ResolveVariables`, `FreezeDocumentSnapshot`.
   - Implementa los interceptores de seguridad y permisos de `FeatureAccessService`.
3. **Infraestructura (`src/infrastructure/` y `src-tauri/`)**:
   - Implementa los repositorios concretos:
     - **Web**: `IndexedDbClientRepository`, `IndexedDbCaseRepository`, etc.
     - **Desktop**: `TauriIpcClientRepository`, `TauriIpcCaseRepository`, comunicándose con `src-tauri/` mediante comandos IPC seguros y SQLite local.
4. **Presentación (`src/presentation/`)**:
   - Componentes funcionales en React 19 con TypeScript estricto.
   - Formularios y vistas modulares para Abogados, Clientes, Casos, Expedientes, Editor Jurídico y Donaciones.

---

## 2. Sistema de Acceso a Funcionalidades (Feature Access & Premium)

Toda nueva funcionalidad debe registrarse con su clave (`featureKey`):
```typescript
// Ejemplo de verificación de permisos en 4 capas
if (!featureAccess.can('editor.variables')) {
  throw new FeatureLockedError('La funcionalidad de variables no está habilitada en su plan.');
}
```
Las donaciones vía PayPal (`donations.paypal`) son un canal de aportación voluntaria y no alteran los entitlements de `FeatureAccess`.

---

## 3. Manejo de Variables y Snapshots Inmutables

* **Variables Vivas**: Se almacenan en el editor con formato estructurado `{{var_id}}` y se resuelven dinámicamente en vista previa.
* **Snapshots Congelados**: Al cambiar el estado de un documento a `Presentado` o `Archivado`, se compila una versión final con las variables resueltas como texto estático inmutable, protegiendo el valor legal histórico.
