import { describe, it, expect } from 'vitest';
import { FeatureAccessService } from '../src/application/FeatureAccessService';

describe('FeatureAccessService (Candados y Capacidades)', () => {
  it('debe permitir funcionalidades básicas en el plan gratuito', () => {
    const service = new FeatureAccessService();
    expect(service.can('editor.basic')).toBe(true);
    expect(service.can('editor.variables')).toBe(true);
    expect(service.can('editor.snapshots')).toBe(true);
  });

  it('debe respetar los niveles de planes configurados', () => {
    const service = new FeatureAccessService();
    service.setPlan('free');
    expect(service.getPlan()).toBe('free');
  });
});
