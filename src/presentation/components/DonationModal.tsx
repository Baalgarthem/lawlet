import React, { useState } from 'react';
import { X, Heart, ExternalLink, ShieldCheck } from 'lucide-react';
import { donationService } from '../../application/DonationService';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const config = donationService.getConfig();
  const [customAmount, setCustomAmount] = useState<string>('100');

  const handleDonate = (amount?: number) => {
    const parsed = amount || Number(customAmount);
    donationService.openDonationUrl(parsed > 0 ? parsed : undefined);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Heart size={22} color="#0070BA" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
              Apoyar el Desarrollo de Lawlet
            </h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
          Lawlet es una herramienta diseñada con Clean Architecture para agilizar la labor jurídica. Tus donaciones voluntarias vía PayPal ayudan a mantener el software, financiar nuevas integraciones y mejorar el motor de variables.
        </p>

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            Selecciona un monto sugerido ({config.currency}):
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '0.75rem' }}>
            {config.suggestedAmounts.map((amt) => (
              <button
                key={amt}
                className="btn btn-secondary"
                style={{ justifyContent: 'center', fontWeight: 700 }}
                onClick={() => handleDonate(amt)}
              >
                ${amt}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Otro monto: $</span>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              style={{ padding: '0.4rem 0.6rem', border: '1px solid var(--color-border)', borderRadius: '6px', width: '120px' }}
            />
            <button
              className="btn-donate"
              style={{ flex: 1 }}
              onClick={() => handleDonate(Number(customAmount))}
            >
              Donar con PayPal <ExternalLink size={14} />
            </button>
          </div>
        </div>

        <div style={{ padding: '0.75rem', backgroundColor: '#F8FAFC', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck size={16} color="var(--color-accent)" />
          <span>La donación es 100% voluntaria y no sustituye ni altera el sistema de licencias Premium.</span>
        </div>
      </div>
    </div>
  );
};
