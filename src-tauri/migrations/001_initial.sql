-- Migración Inicial para Lawlet: Creación de tablas de Dominio Jurídico

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS lawyers (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    professional_license TEXT,
    law_firm TEXT,
    rfc TEXT,
    email TEXT,
    phone TEXT,
    is_principal INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS clients (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    initial_diagnosis TEXT NOT NULL,
    notes TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS cases (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    client_id TEXT NOT NULL,
    legal_area TEXT NOT NULL,
    initial_situation TEXT,
    status TEXT NOT NULL DEFAULT 'Activo',
    opening_date TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS case_lawyers (
    case_id TEXT NOT NULL,
    lawyer_id TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'Titular',
    PRIMARY KEY (case_id, lawyer_id),
    FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE,
    FOREIGN KEY (lawyer_id) REFERENCES lawyers(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS legal_files (
    id TEXT PRIMARY KEY,
    case_id TEXT NOT NULL,
    file_number TEXT NOT NULL,
    court_authority TEXT NOT NULL,
    legal_area TEXT NOT NULL,
    procedure_type TEXT NOT NULL,
    current_stage TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'En Trámite',
    created_at TEXT NOT NULL,
    FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS documents (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    client_id TEXT,
    case_id TEXT,
    legal_file_id TEXT,
    lawyer_id TEXT,
    status TEXT NOT NULL DEFAULT 'Borrador',
    is_frozen INTEGER NOT NULL DEFAULT 0,
    frozen_snapshot TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE SET NULL,
    FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE SET NULL,
    FOREIGN KEY (legal_file_id) REFERENCES legal_files(id) ON DELETE SET NULL,
    FOREIGN KEY (lawyer_id) REFERENCES lawyers(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS variables (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    value TEXT NOT NULL,
    trigger TEXT NOT NULL,
    scope TEXT NOT NULL DEFAULT 'global',
    category TEXT NOT NULL DEFAULT 'general',
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS feature_access (
    feature_key TEXT PRIMARY KEY,
    enabled INTEGER NOT NULL DEFAULT 1,
    is_premium INTEGER NOT NULL DEFAULT 0,
    min_plan TEXT NOT NULL DEFAULT 'free'
);

CREATE TABLE IF NOT EXISTS settings (
    setting_key TEXT PRIMARY KEY,
    setting_value TEXT NOT NULL
);
