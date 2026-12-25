import React, { useState } from 'react';
import { X, ShieldCheck, Check, Lock, Sparkles } from 'lucide-react';
import { featureAccess, FeaturePlan } from '../../application/FeatureAccessService';

interface FeatureAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FeatureAccessModal: React.FC<FeatureAccessModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [currentPlan, setCurrentPlan] = useState<FeaturePlan>(featureAccess.getPlan());
  const features = featureAccess.getAllFeatures();

  const handlePlanChange = (plan: FeaturePlan) => {
    featureAccess.setPlan(plan);
    setCurrentPlan(plan);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '640px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={22} color="var(--color-primary)" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
              Feature Access & Candados Premium
            </h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
          La arquitectura de Lawlet verifica permisos a nivel de UI, servicios, comandos y persistencia mediante <code>featureKey</code>.
        </p>

        {/* Selector de Plan para demostración */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: '#EFF6FF', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #BFDBFE' }}>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-primary)' }}>Plan Activo Simulado:</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Cambia de plan para probar los candados en tiempo real:</div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {(['free', 'pro', 'enterprise'] as FeaturePlan[]).map((plan) => (
              <button
                key={plan}
                className={`btn ${currentPlan === plan ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem', textTransform: 'uppercase' }}
                onClick={() => handlePlanChange(plan)}
              >
                {plan}
              </button>
            ))}
          </div>
        </div>

        {/* Tabla de Funcionalidades y Estado */}
        <div style={{ maxHeight: '300px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {features.map((feat) => {
            const isUnlocked = featureAccess.can(feat.key);
            return (
              <div
                key={feat.key}
                style={{
                  padding: '0.65rem 0.85rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: isUnlocked ? '#FFFFFF' : '#F8FAFC'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{feat.name}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>({feat.key})</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{feat.description}</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', borderRadius: '4px', backgroundColor: '#E2E8F0', textTransform: 'uppercase' }}>
                    Min: {feat.minPlan}
                  </span>
                  {isUnlocked ? (
                    <span style={{ color: 'var(--color-accent)', display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem', fontWeight: 600 }}>
                      <Check size={14} /> Habilitado
                    </span>
                  ) : (
                    <span style={{ color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem', fontWeight: 600 }}>
                      <Lock size={14} /> Bloqueado
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
