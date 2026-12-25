import { Document, DocumentStatus, Variable } from '../domain/Entities';
import { IDocumentRepository, IVariableRepository } from '../domain/Repositories';
import { VariableEngine } from './VariableEngine';

export class DocumentService {
  constructor(
    private docRepo: IDocumentRepository,
    private varRepo: IVariableRepository
  ) {}

  public async getDocuments(): Promise<Document[]> {
    return this.docRepo.getAll();
  }

  public async getDocumentById(id: string): Promise<Document | null> {
    return this.docRepo.getById(id);
  }

  public async saveDocument(doc: Document): Promise<Document> {
    const updated: Document = {
      ...doc,
      updatedAt: new Date().toISOString()
    };
    await this.docRepo.save(updated);
    return updated;
  }

  public async freezeDocument(documentId: string): Promise<Document> {
    const doc = await this.docRepo.getById(documentId);
    if (!doc) throw new Error('Documento no encontrado');

    const variables = await this.varRepo.getAll();
    const snapshot = VariableEngine.freezeSnapshot(doc.content, variables);

    const frozenDoc: Document = {
      ...doc,
      status: 'Presentado' as DocumentStatus,
      isFrozen: true,
      frozenSnapshot: snapshot,
      updatedAt: new Date().toISOString()
    };

    await this.docRepo.save(frozenDoc);
    return frozenDoc;
  }
}
