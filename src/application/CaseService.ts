import { Case, LegalFile } from '../domain/Entities';
import { ICaseRepository, ILegalFileRepository } from '../domain/Repositories';

export class CaseService {
  constructor(
    private caseRepo: ICaseRepository,
    private legalFileRepo: ILegalFileRepository
  ) {}

  public async getCases(): Promise<Case[]> {
    return this.caseRepo.getAll();
  }

  public async getCasesByClient(clientId: string): Promise<Case[]> {
    return this.caseRepo.getByClientId(clientId);
  }

  public async createCase(data: Omit<Case, 'id' | 'createdAt'>): Promise<Case> {
    const legalCase: Case = {
      ...data,
      id: 'case_' + Date.now(),
      createdAt: new Date().toISOString()
    };
    await this.caseRepo.save(legalCase);
    return legalCase;
  }

  public async getLegalFilesByCase(caseId: string): Promise<LegalFile[]> {
    return this.legalFileRepo.getByCaseId(caseId);
  }

  public async addLegalFile(data: Omit<LegalFile, 'id' | 'createdAt'>): Promise<LegalFile> {
    const legalFile: LegalFile = {
      ...data,
      id: 'file_' + Date.now(),
      createdAt: new Date().toISOString()
    };
    await this.legalFileRepo.save(legalFile);
    return legalFile;
  }
}
