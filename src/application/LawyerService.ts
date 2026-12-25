import { Lawyer } from '../domain/Entities';
import { ILawyerRepository } from '../domain/Repositories';

export class LawyerService {
  constructor(private lawyerRepo: ILawyerRepository) {}

  public async getLawyers(): Promise<Lawyer[]> {
    return this.lawyerRepo.getAll();
  }

  public async getPrincipal(): Promise<Lawyer | null> {
    return this.lawyerRepo.getPrincipal();
  }

  public async registerLawyer(data: Omit<Lawyer, 'id' | 'createdAt' | 'isPrincipal'>): Promise<Lawyer> {
    const existing = await this.lawyerRepo.getAll();
    const isFirst = existing.length === 0;

    const newLawyer: Lawyer = {
      ...data,
      id: 'lawyer_' + Date.now(),
      isPrincipal: isFirst,
      createdAt: new Date().toISOString()
    };

    await this.lawyerRepo.save(newLawyer);
    return newLawyer;
  }
}
