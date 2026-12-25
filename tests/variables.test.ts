import { describe, it, expect } from 'vitest';
import { VariableEngine } from '../src/application/VariableEngine';
import { Variable } from '../src/domain/Entities';

describe('VariableEngine (Motor de Variables de Lawlet)', () => {
  const mockVariables: Variable[] = [
    {
      id: 'var_01',
      title: 'abogado',
      value: 'Lic. Roberto Garza',
      trigger: '@',
      scope: 'global',
      category: 'abogados',
      createdAt: '2026-09-04'
    },
    {
      id: 'var_02',
      title: 'cliente',
      value: 'Inmobiliaria del Norte S.A.',
      trigger: '!',
      scope: 'client',
      category: 'clientes',
      createdAt: '2026-09-04'
    }
  ];

  it('debe resolver variables dinámicas en formato {{id}} o {{title}}', () => {
    const rawText = 'Comparece {{abogado}} en representación de {{cliente}}.';
    const resolved = VariableEngine.resolve(rawText, mockVariables);
    expect(resolved).toBe('Comparece Lic. Roberto Garza en representación de Inmobiliaria del Norte S.A..');
  });

  it('debe congelar un snapshot inmutable para escritos presentados', () => {
    const rawDoc = 'Escrito promovido por {{abogado}}.';
    const snapshot = VariableEngine.freezeSnapshot(rawDoc, mockVariables);
    expect(snapshot).toBe('Escrito promovido por Lic. Roberto Garza.');
  });

  it('debe filtrar y devolver hasta 5 sugerencias en autocompletado', () => {
    const results = VariableEngine.search('Garza', '@', mockVariables);
    expect(results.length).toBe(1);
    expect(results[0].title).toBe('abogado');
  });
});
