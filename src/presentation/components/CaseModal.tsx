import React, { useState } from 'react';
import { X, Briefcase, CheckCircle2, User, Scale } from 'lucide-react';
import { Client, Lawyer } from '../../domain/Entities';

interface CaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  clients: Client[];
  lawyers: Lawyer[];
  onCreateCase: (data: {
    title: string;
    clientId: string;
    legalArea: string;
    initialSituation: string;
    status: 'Activo' | 'En Pausa' | 'Concluido' | 'Archivado';
    openingDate: string;
    lawyerIds: string[];
  }) => Promise<void>;
}

export const CaseModal: React.FC<CaseModalProps> = ({
  isOpen,
  onClose,
  clients,
  lawyers,
  onCreateCase
}) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [clientId, setClientId] = useState(clients[0]?.id || '');
  const [legalArea, setLegalArea] = useState('Civil');
  const [initialSituation, setInitialSituation] = useState('');
  const [selectedLawyerId, setSelectedLawyerId] = useState(lawyers[0]?.id || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !clientId) return;

    setIsSubmitting(true);
    await onCreateCase({
      title: title.trim(),
      clientId,
      legalArea,
      initialSituation: initialSituation.trim(),
      status: 'Activo',
      openingDate: new Date().toISOString().split('T')[0],
      lawyerIds: selectedLawyerId ? [selectedLawyerId] : []
    });

    setMessage('Caso aperturado exitosamente.');
    setIsSubmitting(false);
    setTimeout(() => {
      setMessage('');
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '560px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#F3E8FF', borderRadius: '8px', color: '#7E22CE' }}>
              <Briefcase size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                Apertura de Nuevo Caso
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Relaciona el asunto jurídico con un cliente y un abogado
              </span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              Título o Identificación del Asunto *
            </label>
            <input
              type="text"
              required
              placeholder="Ej. Juicio Especial Hipotecario vs Grupo Alfa"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Cliente Titular *
              </label>
              <select
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
              >
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Abogado Asignado *
              </label>
              <select
                value={selectedLawyerId}
                onChange={(e) => setSelectedLawyerId(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
              >
                {lawyers.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.fullName} {l.isPrincipal ? '(Titular)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              Materia Legal
            </label>
            <select
              value={legalArea}
              onChange={(e) => setLegalArea(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
            >
              <option value="Civil">Civil</option>
              <option value="Mercantil">Mercantil</option>
              <option value="Familiar">Familiar</option>
              <option value="Laboral">Laboral</option>
              <option value="Penal">Penal</option>
              <option value="Amparo">Amparo</option>
              <option value="Administrativo">Administrativo</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              Situación Inicial / Objeto del Asunto
            </label>
            <textarea
              rows={2}
              placeholder="Resumen del conflicto o pretensión..."
              value={initialSituation}
              onChange={(e) => setInitialSituation(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
            {message && (
              <span style={{ fontSize: '0.85rem', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
                <CheckCircle2 size={16} /> {message}
              </span>
            )}
            <div style={{ display: 'flex', gap: '0.5rem', marginLeft: 'auto' }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                <Briefcase size={16} /> Crear Caso
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
