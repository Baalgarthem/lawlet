// Servicio Central de Acceso a Funcionalidades (Feature Access & Premium)

export type FeaturePlan = 'free' | 'pro' | 'enterprise';

export interface FeatureDefinition {
  key: string;
  name: string;
  description: string;
  minPlan: FeaturePlan;
  enabled: boolean;
}

export class FeatureAccessService {
  private currentPlan: FeaturePlan = 'free';
  private features: Map<string, FeatureDefinition> = new Map();

  constructor() {
    this.registerDefaultFeatures();
  }

  private registerDefaultFeatures() {
    const defaultFeatures: FeatureDefinition[] = [
      { key: 'editor.basic', name: 'Editor Básico', description: 'Edición de textos jurídicos', minPlan: 'free', enabled: true },
      { key: 'editor.variables', name: 'Motor de Variables Vivas', description: 'Uso dinámico de variables y triggers', minPlan: 'free', enabled: true },
      { key: 'editor.snapshots', name: 'Congelación de Documentos', description: 'Creación de snapshots inmutables para documentos presentados', minPlan: 'free', enabled: true },
      { key: 'clients.manage', name: 'Gestión de Clientes e Intake', description: 'Registro de clientes y diagnóstico inicial', minPlan: 'free', enabled: true },
      { key: 'cases.manage', name: 'Gestión de Casos y Expedientes', description: 'Asuntos jurídicos y radicación procesal', minPlan: 'free', enabled: true },
      { key: 'export.pdf', name: 'Exportación a PDF', description: 'Impresión y generación de PDF', minPlan: 'free', enabled: true },
      { key: 'export.docx', name: 'Exportación a Word DOCX', description: 'Exportación enriquecida a formato Microsoft Word', minPlan: 'pro', enabled: true },
      { key: 'backup.automatic', name: 'Respaldos Automáticos', description: 'Generación programada de copias de seguridad', minPlan: 'pro', enabled: true },
      { key: 'donations.paypal', name: 'Donaciones con PayPal', description: 'Acceso al módulo voluntario de apoyo', minPlan: 'free', enabled: true }
    ];

    for (const feat of defaultFeatures) {
      this.features.set(feat.key, feat);
    }
  }

  public can(featureKey: string): boolean {
    const feat = this.features.get(featureKey);
    if (!feat || !feat.enabled) return false;

    if (feat.minPlan === 'free') return true;
    if (feat.minPlan === 'pro' && (this.currentPlan === 'pro' || this.currentPlan === 'enterprise')) return true;
    if (feat.minPlan === 'enterprise' && this.currentPlan === 'enterprise') return true;

    // En fase inicial permitimos acceso para evaluación si está habilitado
    return feat.enabled;
  }

  public getPlan(): FeaturePlan {
    return this.currentPlan;
  }

  public setPlan(plan: FeaturePlan) {
    this.currentPlan = plan;
  }

  public getAllFeatures(): FeatureDefinition[] {
    return Array.from(this.features.values());
  }
}

export const featureAccess = new FeatureAccessService();
