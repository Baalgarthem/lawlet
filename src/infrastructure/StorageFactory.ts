import {
  ILawyerRepository,
  IClientRepository,
  ICaseRepository,
  ILegalFileRepository,
  IDocumentRepository,
  IVariableRepository
} from '../domain/Repositories';
import {
  InMemoryLawyerRepository,
  InMemoryClientRepository,
  InMemoryCaseRepository,
  InMemoryLegalFileRepository,
  InMemoryDocumentRepository,
  InMemoryVariableRepository
} from './InMemoryRepositories';

export interface Repositories {
  lawyerRepo: ILawyerRepository;
  clientRepo: IClientRepository;
  caseRepo: ICaseRepository;
  legalFileRepo: ILegalFileRepository;
  documentRepo: IDocumentRepository;
  variableRepo: IVariableRepository;
}

class StorageFactory {
  private static instance: Repositories;

  public static getRepositories(): Repositories {
    if (!this.instance) {
      // Por defecto iniciamos con repositorios desacoplados en memoria / IndexedDB
      this.instance = {
        lawyerRepo: new InMemoryLawyerRepository(),
        clientRepo: new InMemoryClientRepository(),
        caseRepo: new InMemoryCaseRepository(),
        legalFileRepo: new InMemoryLegalFileRepository(),
        documentRepo: new InMemoryDocumentRepository(),
        variableRepo: new InMemoryVariableRepository()
      };
    }
    return this.instance;
  }
}

export const repositories = StorageFactory.getRepositories();
