import { Lawyer, Client, Case, LegalFile, Document, Variable } from '../domain/Entities';
import { DEFAULT_PROCEDURAL_SECTIONS } from '../domain/PredefinedSections';
import {
  ILawyerRepository,
  IClientRepository,
  ICaseRepository,
  ILegalFileRepository,
  IDocumentRepository,
  IVariableRepository
} from '../domain/Repositories';

export class InMemoryLawyerRepository implements ILawyerRepository {
  private lawyers: Map<string, Lawyer> = new Map();

  constructor() {
    // Abogado principal por defecto
    const defaultLawyer: Lawyer = {
      id: 'lawyer_001',
      fullName: 'Lic. Roberto Garza Treviño',
      professionalLicense: 'CED-8492019',
      lawFirm: 'Garza & Asociados - Despacho Jurídico',
      rfc: 'GATR850612ABC',
      email: 'roberto.garza@despacho.legal',
      phone: '+52 81 8345 6789',
      specializations: ['Derecho Civil', 'Derecho Mercantil', 'Amparo'],
      isPrincipal: true,
      createdAt: new Date().toISOString()
    };
    this.lawyers.set(defaultLawyer.id, defaultLawyer);
  }

  async getAll(): Promise<Lawyer[]> {
    return Array.from(this.lawyers.values());
  }
  async getById(id: string): Promise<Lawyer | null> {
    return this.lawyers.get(id) || null;
  }
  async getPrincipal(): Promise<Lawyer | null> {
    return Array.from(this.lawyers.values()).find((l) => l.isPrincipal) || null;
  }
  async save(lawyer: Lawyer): Promise<void> {
    this.lawyers.set(lawyer.id, lawyer);
  }
  async delete(id: string): Promise<void> {
    this.lawyers.delete(id);
  }
}

export class InMemoryClientRepository implements IClientRepository {
  private clients: Map<string, Client> = new Map();

  constructor() {
    const defaultClient: Client = {
      id: 'client_001',
      fullName: 'Inmobiliaria del Norte S.A. de C.V.',
      personType: 'Moral',
      rfc: 'INO980315TX1',
      email: 'contacto@inmobiliarianorte.com',
      phone: '+52 81 1234 5678',
      address: 'Av. Constitución 1450, Col. Obispado, Monterrey, N.L.',
      hasExistingLawsuit: true,
      existingFileNumber: '1042/2026',
      existingCourt: 'Juzgado Segundo de Jurisdicción Concurrente',
      suggestedAreas: ['Mercantil', 'Civil', 'Corporativo y Notarial'],
      initialDiagnosis: 'Juicio existente',
      diagnosisNotes: 'Demanda ordinaria mercantil recibida el 15 de agosto; contestación pendiente.',
      visits: [
        {
          id: 'vis_001',
          clientId: 'client_001',
          visitNumber: 1,
          date: new Date().toISOString().split('T')[0],
          reason: 'Primera Consulta - Análisis de emplazamiento y demanda mercantil',
          summary: 'Se revisó la demanda notificada por el actuario judicial. Plazo perentorio de 9 días.',
          agreedSteps: 'Preparar escrito de contestación de demanda y excepciones procesales.',
          relatedCaseId: 'case_001',
          createdAt: new Date().toISOString()
        }
      ],
      createdAt: new Date().toISOString()
    };
    this.clients.set(defaultClient.id, defaultClient);
  }

  async getAll(): Promise<Client[]> {
    return Array.from(this.clients.values());
  }
  async getById(id: string): Promise<Client | null> {
    return this.clients.get(id) || null;
  }
  async save(client: Client): Promise<void> {
    this.clients.set(client.id, client);
  }
  async delete(id: string): Promise<void> {
    this.clients.delete(id);
  }
}

export class InMemoryCaseRepository implements ICaseRepository {
  private cases: Map<string, Case> = new Map();

  constructor() {
    const defaultCase: Case = {
      id: 'case_001',
      title: 'Juicio Ordinario Mercantil vs Distribuidora Monterrey',
      clientId: 'client_001',
      lawyerIds: ['lawyer_001'],
      legalArea: 'Mercantil',
      initialSituation: 'Incumplimiento de contrato de suministro por $450,000 MXN',
      status: 'Activo',
      openingDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    };
    this.cases.set(defaultCase.id, defaultCase);
  }

  async getAll(): Promise<Case[]> {
    return Array.from(this.cases.values());
  }
  async getByClientId(clientId: string): Promise<Case[]> {
    return Array.from(this.cases.values()).filter((c) => c.clientId === clientId);
  }
  async getById(id: string): Promise<Case | null> {
    return this.cases.get(id) || null;
  }
  async save(legalCase: Case): Promise<void> {
    this.cases.set(legalCase.id, legalCase);
  }
  async delete(id: string): Promise<void> {
    this.cases.delete(id);
  }
}

export class InMemoryLegalFileRepository implements ILegalFileRepository {
  private files: Map<string, LegalFile> = new Map();

  constructor() {
    const defaultFile: LegalFile = {
      id: 'file_001',
      caseId: 'case_001',
      fileNumber: 'EXP-1420/2026',
      courtAuthority: 'Juzgado Tercero de Jurisdicción Concurrente del Primer Distrito Judicial',
      legalArea: 'Mercantil',
      procedureType: 'Juicio Ordinario Mercantil',
      currentStage: 'Emplazamiento y Contestación',
      status: 'En Trámite',
      createdAt: new Date().toISOString()
    };
    this.files.set(defaultFile.id, defaultFile);
  }

  async getAll(): Promise<LegalFile[]> {
    return Array.from(this.files.values());
  }
  async getByCaseId(caseId: string): Promise<LegalFile[]> {
    return Array.from(this.files.values()).filter((f) => f.caseId === caseId);
  }
  async getById(id: string): Promise<LegalFile | null> {
    return this.files.get(id) || null;
  }
  async save(legalFile: LegalFile): Promise<void> {
    this.files.set(legalFile.id, legalFile);
  }
  async delete(id: string): Promise<void> {
    this.files.delete(id);
  }
}

export class InMemoryDocumentRepository implements IDocumentRepository {
  private documents: Map<string, Document> = new Map();

  constructor() {
    const initialDoc: Document = {
      id: 'doc_001',
      title: 'Contestación de Demanda y Excepciones',
      content: '',
      headerElements: [
        {
          id: 'hdr_01',
          type: 'rubro',
          title: 'Rubro Forense (Derecha)',
          content: 'EXPEDIENTE: {{expediente}}\nACTOR: {{actor}}\nDEMANDADO: {{demandado}}\nJUICIO: {{juicio}}',
          enabled: true,
          order: 1
        },
        {
          id: 'hdr_02',
          type: 'autoridad',
          title: 'Destinatario / Autoridad (Izquierda)',
          content: 'C. JUEZ DE LO MERCANTIL EN TURNO\nDEL PRIMER DISTRITO JUDICIAL DEL ESTADO\nP R E S E N T E .',
          enabled: true,
          order: 2
        },
        {
          id: 'hdr_03',
          type: 'comparecencia',
          title: 'Quién Escribe / Comparecencia',
          content: '{{demandado}}, por conducto de mi apoderado legal {{abogado}}, con cédula profesional {{cedula}}, señalando como domicilio para oír y recibir toda clase de notificaciones el ubicado en {{despacho}}, respetuosamente comparezco a exponer:',
          enabled: true,
          order: 3
        }
      ],
      sections: DEFAULT_PROCEDURAL_SECTIONS,
      clientId: 'client_001',
      caseId: 'case_001',
      legalFileId: 'file_001',
      lawyerId: 'lawyer_001',
      status: 'Borrador',
      isFrozen: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.documents.set(initialDoc.id, initialDoc);
  }

  async getAll(): Promise<Document[]> {
    return Array.from(this.documents.values());
  }
  async getById(id: string): Promise<Document | null> {
    return this.documents.get(id) || null;
  }
  async getByCaseId(caseId: string): Promise<Document[]> {
    return Array.from(this.documents.values()).filter((d) => d.caseId === caseId);
  }
  async save(document: Document): Promise<void> {
    this.documents.set(document.id, document);
  }
  async delete(id: string): Promise<void> {
    this.documents.delete(id);
  }
}

export class InMemoryVariableRepository implements IVariableRepository {
  private variables: Map<string, Variable> = new Map();

  constructor() {
    const initialVars: Variable[] = [
      { id: 'var_actor', title: 'actor', value: 'Distribuidora Monterrey S.A. de C.V.', trigger: '!', scope: 'case', category: 'partes', createdAt: new Date().toISOString() },
      { id: 'var_demandado', title: 'demandado', value: 'Inmobiliaria del Norte S.A. de C.V.', trigger: '!', scope: 'case', category: 'partes', createdAt: new Date().toISOString() },
      { id: 'var_juicio', title: 'juicio', value: 'ORDINARIO MERCANTIL', trigger: '!', scope: 'case', category: 'expedientes', createdAt: new Date().toISOString() },
      { id: 'var_expediente', title: 'expediente', value: '1420/2026', trigger: '!', scope: 'file', category: 'expedientes', createdAt: new Date().toISOString() },
      { id: 'var_abogado', title: 'abogado', value: 'Lic. Roberto Garza Treviño', trigger: '@', scope: 'global', category: 'abogados', createdAt: new Date().toISOString() },
      { id: 'var_cedula', title: 'cedula', value: 'CED-8492019', trigger: '@', scope: 'global', category: 'abogados', createdAt: new Date().toISOString() },
      { id: 'var_despacho', title: 'despacho', value: 'Av. Constitución #1200, Piso 8, Monterrey, N.L.', trigger: '@', scope: 'global', category: 'abogados', createdAt: new Date().toISOString() },
      { id: 'var_cliente', title: 'cliente', value: 'Inmobiliaria del Norte S.A. de C.V.', trigger: '!', scope: 'case', category: 'clientes', createdAt: new Date().toISOString() },
      { id: 'var_juzgado', title: 'juzgado', value: 'TERCERO DE LO MERCANTIL EN TURNO', trigger: '@', scope: 'global', category: 'autoridades', createdAt: new Date().toISOString() },
      { id: 'var_clabe', title: 'clabe_honorarios', value: '012580001345678901 (BBVA Bancomer)', trigger: '@!', scope: 'global', category: 'pagos', createdAt: new Date().toISOString() }
    ];

    for (const v of initialVars) {
      this.variables.set(v.id, v);
    }
  }

  async getAll(): Promise<Variable[]> {
    return Array.from(this.variables.values());
  }
  async getByTrigger(trigger: string): Promise<Variable[]> {
    return Array.from(this.variables.values()).filter((v) => v.trigger === trigger);
  }
  async getById(id: string): Promise<Variable | null> {
    return this.variables.get(id) || null;
  }
  async save(variable: Variable): Promise<void> {
    this.variables.set(variable.id, variable);
  }
  async delete(id: string): Promise<void> {
    this.variables.delete(id);
  }
}
