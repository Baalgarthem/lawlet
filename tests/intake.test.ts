import { describe, it, expect } from 'vitest';
import { IntakeService } from '../src/application/IntakeService';
import { Client, Case, LegalFile } from '../src/domain/Entities';
import { IClientRepository, ICaseRepository, ILegalFileRepository } from '../src/domain/Repositories';

class MemoryClientRepository implements IClientRepository {
  private clients: Client[] = [];

  async getAll(): Promise<Client[]> {
    return [...this.clients];
  }

  async getById(id: string): Promise<Client | null> {
    return this.clients.find((c) => c.id === id) || null;
  }

  async save(client: Client): Promise<void> {
    const idx = this.clients.findIndex((c) => c.id === client.id);
    if (idx >= 0) {
      this.clients[idx] = client;
    } else {
      this.clients.push(client);
    }
  }

  async delete(id: string): Promise<void> {
    this.clients = this.clients.filter((c) => c.id !== id);
  }
}

class MemoryCaseRepository implements ICaseRepository {
  private cases: Case[] = [];

  async getAll(): Promise<Case[]> {
    return [...this.cases];
  }

  async getByClientId(clientId: string): Promise<Case[]> {
    return this.cases.filter((c) => c.clientId === clientId);
  }

  async getById(id: string): Promise<Case | null> {
    return this.cases.find((c) => c.id === id) || null;
  }

  async save(legalCase: Case): Promise<void> {
    const idx = this.cases.findIndex((c) => c.id === legalCase.id);
    if (idx >= 0) {
      this.cases[idx] = legalCase;
    } else {
      this.cases.push(legalCase);
    }
  }

  async delete(id: string): Promise<void> {
    this.cases = this.cases.filter((c) => c.id !== id);
  }
}

class MemoryLegalFileRepository implements ILegalFileRepository {
  private files: LegalFile[] = [];

  async getAll(): Promise<LegalFile[]> {
    return [...this.files];
  }

  async getByCaseId(caseId: string): Promise<LegalFile[]> {
    return this.files.filter((f) => f.caseId === caseId);
  }

  async getById(id: string): Promise<LegalFile | null> {
    return this.files.find((f) => f.id === id) || null;
  }

  async save(legalFile: LegalFile): Promise<void> {
    const idx = this.files.findIndex((f) => f.id === legalFile.id);
    if (idx >= 0) {
      this.files[idx] = legalFile;
    } else {
      this.files.push(legalFile);
    }
  }

  async delete(id: string): Promise<void> {
    this.files = this.files.filter((f) => f.id !== id);
  }
}

describe('IntakeService (Gestión y Asistente Forense de Clientes)', () => {
  it('debe registrar un nuevo cliente con visita inicial', async () => {
    const repo = new MemoryClientRepository();
    const service = new IntakeService(repo);

    const client = await service.registerIntake({
      fullName: 'Constructora Regiomontana S.A. de C.V.',
      personType: 'Moral',
      rfc: 'CRM900101XYZ',
      initialDiagnosis: 'Consulta preventiva'
    });

    expect(client.id).toBeDefined();
    expect(client.fullName).toBe('Constructora Regiomontana S.A. de C.V.');
    expect(client.personType).toBe('Moral');
    expect(client.visits?.length).toBe(1);
    expect(client.visits?.[0].visitNumber).toBe(1);

    const all = await service.getClients();
    expect(all.length).toBe(1);
  });

  it('debe actualizar los datos de un cliente existente', async () => {
    const repo = new MemoryClientRepository();
    const service = new IntakeService(repo);

    const client = await service.registerIntake({
      fullName: 'Ana Martínez Flores',
      personType: 'Física',
      initialDiagnosis: 'Sin procedimiento iniciado'
    });

    const updatedClient: Client = {
      ...client,
      fullName: 'Lic. Ana Martínez Flores',
      phone: '+52 81 1234 5678',
      email: 'ana.martinez@ejemplo.mx'
    };

    await service.updateClient(updatedClient);

    const fetched = await repo.getById(client.id);
    expect(fetched?.fullName).toBe('Lic. Ana Martínez Flores');
    expect(fetched?.phone).toBe('+52 81 1234 5678');
    expect(fetched?.email).toBe('ana.martinez@ejemplo.mx');
  });

  it('debe eliminar un cliente y sus casos relacionados en cascada', async () => {
    const clientRepo = new MemoryClientRepository();
    const caseRepo = new MemoryCaseRepository();
    const fileRepo = new MemoryLegalFileRepository();
    const service = new IntakeService(clientRepo, caseRepo, fileRepo);

    const client = await service.registerIntake({
      fullName: 'Cliente con Casos',
      personType: 'Física',
      initialDiagnosis: 'Consulta preventiva'
    });

    const case1: Case = {
      id: 'case_001',
      title: 'Juicio Ejecutivo Mercantil',
      clientId: client.id,
      legalArea: 'Mercantil',
      initialSituation: 'Pagaré impago',
      status: 'Activo',
      openingDate: '2026-09-04',
      lawyerIds: [],
      createdAt: '2026-09-04'
    };
    await caseRepo.save(case1);

    const file1: LegalFile = {
      id: 'file_001',
      caseId: case1.id,
      fileNumber: '550/2026',
      courtAuthority: 'Juzgado 1° Mercantil',
      legalArea: 'Mercantil',
      procedureType: 'Oral Mercantil',
      currentStage: 'Demanda',
      status: 'Activo',
      createdAt: '2026-09-04'
    };
    await fileRepo.save(file1);

    expect((await clientRepo.getAll()).length).toBe(1);
    expect((await caseRepo.getAll()).length).toBe(1);
    expect((await fileRepo.getAll()).length).toBe(1);

    // Ejecutar eliminación en cascada
    await service.deleteClient(client.id);

    expect((await clientRepo.getAll()).length).toBe(0);
    expect((await caseRepo.getAll()).length).toBe(0);
    expect((await fileRepo.getAll()).length).toBe(0);
  });
});
