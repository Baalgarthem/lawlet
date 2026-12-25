import { Client, InitialDiagnosisType, PersonType, MexicanLegalArea, ClientVisit } from '../domain/Entities';
import { IClientRepository, ICaseRepository, ILegalFileRepository } from '../domain/Repositories';

export interface IntakeData {
  fullName: string;
  personType?: PersonType;
  rfc?: string;
  email?: string;
  phone?: string;
  address?: string;
  hasExistingLawsuit?: boolean;
  existingFileNumber?: string;
  existingCourt?: string;
  suggestedAreas?: MexicanLegalArea[];
  initialDiagnosis: InitialDiagnosisType;
  diagnosisNotes?: string;
}

export class IntakeService {
  constructor(
    private clientRepo: IClientRepository,
    private caseRepo?: ICaseRepository,
    private legalFileRepo?: ILegalFileRepository
  ) {}

  public async getClients(): Promise<Client[]> {
    return this.clientRepo.getAll();
  }

  public async registerIntake(data: IntakeData): Promise<Client> {
    const client: Client = {
      id: 'client_' + Date.now(),
      fullName: data.fullName,
      personType: data.personType || 'Física',
      rfc: data.rfc,
      email: data.email,
      phone: data.phone,
      address: data.address,
      hasExistingLawsuit: data.hasExistingLawsuit ?? false,
      existingFileNumber: data.existingFileNumber,
      existingCourt: data.existingCourt,
      suggestedAreas: data.suggestedAreas || ['Civil'],
      initialDiagnosis: data.initialDiagnosis,
      diagnosisNotes: data.diagnosisNotes,
      visits: [
        {
          id: 'vis_' + Date.now(),
          clientId: 'client_' + Date.now(),
          visitNumber: 1,
          date: new Date().toISOString().split('T')[0],
          reason: `Primera Consulta - Diagnóstico: ${data.initialDiagnosis}`,
          summary: data.diagnosisNotes || 'Primera entrevista con el cliente en el despacho. Se levantó diagnóstico inicial.',
          agreedSteps: data.hasExistingLawsuit
            ? `Revisar expediente previo ${data.existingFileNumber || 'en juzgado'} y preparar estrategia procesal.`
            : 'Integrar documentos y proyectar demanda / escrito inicial.',
          createdAt: new Date().toISOString()
        }
      ],
      createdAt: new Date().toISOString()
    };

    // Ajustar el clientId de la primera visita al ID generado
    if (client.visits && client.visits.length > 0) {
      client.visits[0].clientId = client.id;
    }

    await this.clientRepo.save(client);
    return client;
  }

  public async addClientVisit(clientId: string, visitData: {
    reason: string;
    summary: string;
    agreedSteps: string;
    relatedCaseId?: string;
    relatedDocumentIds?: string[];
  }): Promise<Client | null> {
    const client = await this.clientRepo.getById(clientId);
    if (!client) return null;

    const currentVisits = client.visits || [];
    const nextVisitNumber = currentVisits.length + 1;

    const newVisit: ClientVisit = {
      id: 'vis_' + Date.now(),
      clientId: client.id,
      visitNumber: nextVisitNumber,
      date: new Date().toISOString().split('T')[0],
      reason: visitData.reason,
      summary: visitData.summary,
      agreedSteps: visitData.agreedSteps,
      relatedCaseId: visitData.relatedCaseId,
      relatedDocumentIds: visitData.relatedDocumentIds,
      createdAt: new Date().toISOString()
    };

    const updatedClient: Client = {
      ...client,
      visits: [...currentVisits, newVisit]
    };

    await this.clientRepo.save(updatedClient);
    return updatedClient;
  }

  public async updateClient(client: Client): Promise<void> {
    await this.clientRepo.save(client);
  }

  public async deleteClient(id: string): Promise<void> {
    if (this.caseRepo) {
      const clientCases = await this.caseRepo.getByClientId(id);
      for (const c of clientCases) {
        if (this.legalFileRepo) {
          const files = await this.legalFileRepo.getByCaseId(c.id);
          for (const f of files) {
            await this.legalFileRepo.delete(f.id);
          }
        }
        await this.caseRepo.delete(c.id);
      }
    }
    await this.clientRepo.delete(id);
  }
}


