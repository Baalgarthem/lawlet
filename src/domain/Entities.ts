// Entidades y Tipos del Dominio Jurídico de Lawlet

export interface Lawyer {
  id: string;
  fullName: string;
  professionalLicense?: string;
  lawFirm?: string;
  rfc?: string;
  email?: string;
  phone?: string;
  specializations?: string[];
  isPrincipal: boolean;
  createdAt: string;
}


export type InitialDiagnosisType =
  | 'Consulta preventiva'
  | 'Sin procedimiento iniciado'
  | 'Procedimiento por iniciar'
  | 'Procedimiento ya iniciado'
  | 'Juicio existente'
  | 'Problema administrativo'
  | 'Otro estado inicial';

export type PersonType = 'Física' | 'Moral';

export type MexicanLegalArea =
  | 'Mercantil'
  | 'Civil'
  | 'Familiar'
  | 'Laboral'
  | 'Penal'
  | 'Amparo / Constitucional'
  | 'Administrativo y Fiscal'
  | 'Corporativo y Notarial'
  | 'Inmobiliario y Arrendamiento'
  | 'Propiedad Intelectual'
  | (string & {});


export type PromotionType =
  | 'Demanda Inicial'
  | 'Contestación de Demanda'
  | 'Ofrecimiento de Pruebas'
  | 'Alegatos'
  | 'Recurso de Apelación'
  | 'Recurso de Revocación'
  | 'Juicio de Amparo Indirecto'
  | 'Promoción de Término / Impulso'
  | 'Convenio Transaccional'
  | 'Solicitud de Copias / Desahogo'
  | 'Otro Escrito Judicial';

export interface ClientVisit {
  id: string;
  clientId: string;
  visitNumber: number; // 1 (Primera Visita), 2, 3...
  date: string;
  reason: string;
  summary: string;
  agreedSteps: string;
  relatedCaseId?: string;
  relatedDocumentIds?: string[];
  createdAt: string;
}

export interface ClientHistoryEvent {
  id: string;
  clientId: string;
  date: string;
  type: 'intake_inicial' | 'visita_despacho' | 'caso_iniciado' | 'expediente_radicado' | 'escrito_elaborado' | 'escrito_presentado' | 'etapa_procesal';
  title: string;
  description: string;
  badge: string;
  relatedCaseId?: string;
  relatedDocId?: string;
}

export interface Client {
  id: string;
  fullName: string;
  personType: PersonType; // Persona Física o Moral
  rfc?: string;
  email?: string;
  phone?: string;
  address?: string; // Domicilio particular o procesal
  hasExistingLawsuit: boolean; // Si ya existe juicio o no
  existingFileNumber?: string; // Si ya hay expediente iniciado
  existingCourt?: string; // Juzgado si ya existe
  suggestedAreas: MexicanLegalArea[]; // Ramas legales aplicables al contexto
  initialDiagnosis: InitialDiagnosisType;
  diagnosisNotes?: string;
  visits?: ClientVisit[]; // Historial de visitas al despacho
  createdAt: string;
}

export type CaseStatus = 'Activo' | 'En Pausa' | 'Concluido' | 'Archivado';

export interface Case {
  id: string;
  title: string;
  clientId: string;
  lawyerIds: string[];
  legalArea: string;
  initialSituation: string;
  status: CaseStatus;
  openingDate: string;
  createdAt: string;
}

export interface LegalFile {
  id: string;
  caseId: string;
  fileNumber: string;
  courtAuthority: string;
  legalArea: string;
  procedureType: string;
  currentStage: string;
  status: string;
  createdAt: string;
}

export type DocumentStatus = 'Borrador' | 'En revisión' | 'Finalizado' | 'Presentado' | 'Archivado';

export interface SectionTemplate {
  id: string;
  name: string; // Ej: "Proemio para Demandas Mercantiles", "Proemio para Contratos"
  content: string;
  createdAt: string;
}

export interface LegalSection {
  id: string;
  title: string;
  content: string;
  order: number;
  enabled?: boolean; // Permite ocultar o mostrar del cuerpo del documento
  isDefault?: boolean; // Si es true, viene predefinida y no se puede eliminar
  templates?: SectionTemplate[]; // Plantillas guardadas por el abogado para esta sección
}

export type HeaderElementType = 'rubro' | 'autoridad' | 'comparecencia';

export interface HeaderElement {
  id: string;
  type: HeaderElementType;
  title: string;
  content: string;
  enabled: boolean;
  order: number;
}

export interface DocumentLogoConfig {
  enabled: boolean;
  imageUrl: string;
  position: 'top-left' | 'top-center' | 'top-right';
  heightPx: number;
}

export interface DocumentWatermarkConfig {
  enabled: boolean;
  type: 'text' | 'image';
  text?: string;
  imageUrl?: string;
  opacity: number; // 0.05 a 0.5
  rotationDeg: number; // -45 a 45
  fontSizePt: number;
}

export interface DocumentFullTemplate {
  id: string;
  name: string; // Ej. "Demanda Ejecutiva Mercantil Completa", "Amparo Indirecto Contra Orden de Aprehensión"
  description?: string;
  legalArea: string;
  headerElements: HeaderElement[];
  sections: LegalSection[];
  createdAt: string;
}

export interface Document {
  id: string;
  title: string;
  content: string;
  headerElements?: HeaderElement[];
  sections?: LegalSection[];
  clientId?: string;
  caseId?: string; // Si no tiene caseId, es un "Escrito General"
  legalFileId?: string;
  lawyerId?: string;
  status: DocumentStatus;
  isFrozen: boolean;
  frozenSnapshot?: string;
  promotionType?: PromotionType; // Tipo de promoción conforme a la ley mexicana
  isGeneral?: boolean; // True si es un escrito general no vinculado a caso
  logo?: DocumentLogoConfig;
  watermark?: DocumentWatermarkConfig;
  createdAt: string;
  updatedAt: string;
}

export type VariableScope = 'global' | 'case' | 'client' | 'file';

export interface Variable {
  id: string;
  title: string;
  value: string;
  trigger: string;
  scope: VariableScope;
  category: string;
  description?: string;
  createdAt: string;
}

export interface VariableCategory {
  id: string;
  name: string;
  trigger: string;
  description?: string;
}
