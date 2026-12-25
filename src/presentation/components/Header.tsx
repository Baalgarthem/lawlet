import React from 'react';
import { ShieldCheck, UserCheck, Heart, UserX, AlertTriangle } from 'lucide-react';
import { Lawyer } from '../../domain/Entities';

interface HeaderProps {
  principalLawyer: Lawyer | null;
  onOpenLawyerModal: () => void;
  onOpenDonation: () => void;
  onOpenFeatureAccess: () => void;
  onResetToEmptyState: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  principalLawyer,
  onOpenLawyerModal,
  onOpenDonation,
  onOpenFeatureAccess,
  onResetToEmptyState
}) => {
  return (
    <header className="top-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
          Modo: <strong style={{ color: 'var(--color-secondary)' }}>Editor-First</strong>
        </span>

        {/* Botón para alternar / simular estado vacío sin abogado */}
        <button
          onClick={onResetToEmptyState}
          className="btn btn-secondary"
          style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', color: '#64748B' }}
          title="Permite vaciar los datos para probar la aplicación desde cero con el candado inicial"
        >
          {principalLawyer ? <UserX size={13} /> : <UserCheck size={13} />}
          {principalLawyer ? 'Simular Estado Inicial Vacío' : 'Restablecer Datos de Demostración'}
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button
          onClick={onOpenDonation}
          className="btn btn-secondary"
          style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem', color: '#0070BA', borderColor: '#BFDBFE' }}
        >
          <Heart size={14} color="#0070BA" /> Donar (PayPal)
        </button>

        <button
          onClick={onOpenFeatureAccess}
          className="btn btn-secondary"
          style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
        >
          <ShieldCheck size={15} color="var(--color-primary)" /> Planes & Candados
        </button>

        {principalLawyer ? (
          <div
            className="header-lawyer-badge"
            onClick={onOpenLawyerModal}
            style={{ cursor: 'pointer' }}
            title="Haz clic para ver o editar el perfil del abogado titular"
          >
            <UserCheck size={15} />
            <span>Titular: <strong>{principalLawyer.fullName}</strong>{principalLawyer.professionalLicense ? ` (${principalLawyer.professionalLicense})` : ''}</span>
          </div>

        ) : (
          <div
            className="header-lawyer-badge"
            onClick={onOpenLawyerModal}
            style={{ backgroundColor: '#FEE2E2', color: '#991B1B', borderColor: '#FECACA', cursor: 'pointer' }}
            title="Haz clic para registrar al abogado titular y desbloquear la app"
          >
            <AlertTriangle size={15} color="#DC2626" />
            <span><strong>Abogado no registrado (App Bloqueada)</strong></span>
          </div>
        )}
      </div>
    </header>
  );
};
