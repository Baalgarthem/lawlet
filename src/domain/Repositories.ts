import { Lawyer, Client, Case, LegalFile, Document, Variable } from './Entities';

export interface ILawyerRepository {
  getAll(): Promise<Lawyer[]>;
  getById(id: string): Promise<Lawyer | null>;
  getPrincipal(): Promise<Lawyer | null>;
  save(lawyer: Lawyer): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface IClientRepository {
  getAll(): Promise<Client[]>;
  getById(id: string): Promise<Client | null>;
  save(client: Client): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface ICaseRepository {
  getAll(): Promise<Case[]>;
  getByClientId(clientId: string): Promise<Case[]>;
  getById(id: string): Promise<Case | null>;
  save(legalCase: Case): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface ILegalFileRepository {
  getAll(): Promise<LegalFile[]>;
  getByCaseId(caseId: string): Promise<LegalFile[]>;
  getById(id: string): Promise<LegalFile | null>;
  save(legalFile: LegalFile): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface IDocumentRepository {
  getAll(): Promise<Document[]>;
  getById(id: string): Promise<Document | null>;
  getByCaseId(caseId: string): Promise<Document[]>;
  save(document: Document): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface IVariableRepository {
  getAll(): Promise<Variable[]>;
  getByTrigger(trigger: string): Promise<Variable[]>;
  getById(id: string): Promise<Variable | null>;
  save(variable: Variable): Promise<void>;
  delete(id: string): Promise<void>;
}
