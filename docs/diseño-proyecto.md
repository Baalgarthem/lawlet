# Diseño del Proyecto y Arquitectura — Lawlet

Este documento describe el diseño técnico, estructural y de datos del sistema **Lawlet** bajo la norma **ISO/IEC/IEEE 42010**.

---

## 1. Vista Lógica y Componentes del Sistema

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                      CAPA DE PRESENTACIÓN (React 19)                    │
│   Dashboard  │  Editor  │  Clientes  │  Casos  │  Expedientes  │ Ajustes│
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ Invoca
┌────────────────────────────────────▼────────────────────────────────────┐
│                    CAPA DE APLICACIÓN (Casos de Uso)                    │
│ • CreateCaseService                • ResolveVariableService             │
│ • FreezeDocumentSnapshotService    • FeatureGuardService                │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ Coordina
┌────────────────────────────────────▼────────────────────────────────────┐
│                     DOMINIO JURÍDICO (Lawlet Core)                      │
│ • Entidades: Lawyer, Client, Case, LegalFile, Document, Variable        │
│ • Contratos: ILawyerRepo, IClientRepo, ICaseRepo, IDocumentRepo         │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ Implementa
┌────────────────────────────────────▼────────────────────────────────────┐
│                     INFRAESTRUCTURA Y PLATAFORMA                        │
│   [Web Adapter: IndexedDB]        │     [Desktop Adapter: Tauri v2]     │
│   (Dexie / idb en navegador)      │     (IPC Commands -> rusqlite SQLite│
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Modelo de Entidad-Relación y Esquema Relacional

```mermaid
erDiagram
    LAWYER ||--o{ CASE_LAWYER : participates
    LAWYER {
        string id PK
        string full_name
        string professional_license
        string rfc
        string email
        string phone
        boolean is_principal
    }

    CLIENT ||--o{ CASE : owns
    CLIENT {
        string id PK
        string full_name
        string email
        string phone
        string initial_diagnosis
        datetime created_at
    }

    CASE ||--o{ CASE_LAWYER : relates
    CASE ||--o{ LEGAL_FILE : contains
    CASE ||--o{ DOCUMENT : has
    CASE {
        string id PK
        string title
        string client_id FK
        string legal_area
        string initial_situation
        string status
        datetime created_at
    }

    LEGAL_FILE ||--o{ DOCUMENT : files
    LEGAL_FILE {
        string id PK
        string case_id FK
        string file_number
        string court_authority
        string procedure_type
        string current_stage
    }

    DOCUMENT ||--o{ DOCUMENT_VERSION : versions
    DOCUMENT {
        string id PK
        string case_id FK
        string legal_file_id FK
        string title
        string raw_content
        string status
        boolean is_frozen
        datetime updated_at
    }

    VARIABLE {
        string id PK
        string title
        string value
        string trigger
        string scope
        string category_id
    }
```
