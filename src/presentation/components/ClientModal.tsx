import React, { useState } from 'react';
import { X, UserPlus, CheckCircle2, Stethoscope } from 'lucide-react';
import { InitialDiagnosisType } from '../../domain/Entities';

interface ClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegisterClient: (data: {
    fullName: string;
    email?: string;
    phone?: string;
    initialDiagnosis: InitialDiagnosisType;
    diagnosisNotes?: string;
  }) => Promise<void>;
}

export const ClientModal: React.FC<ClientModalProps> = ({ isOpen, onClose, onRegisterClient }) => {
  if (!isOpen) return null;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [initialDiagnosis, setInitialDiagnosis] = useState<InitialDiagnosisType>('Consulta preventiva');
  const [diagnosisNotes, setDiagnosisNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    setIsSubmitting(true);
    await onRegisterClient({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      initialDiagnosis,
      diagnosisNotes: diagnosisNotes.trim()
    });

    setMessage('Cliente e Intake registrados correctamente.');
    setIsSubmitting(false);
    setTimeout(() => {
      setMessage('');
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '540px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--color-primary)' }}>
              <UserPlus size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                Nuevo Cliente & Intake
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Registro del cliente y captura de su diagnóstico inicial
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
              Nombre Completo o Razón Social *
            </label>
            <input
              type="text"
              required
              placeholder="Ej. Inmobiliaria del Centro S.A. de C.V."
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Correo Electrónico
              </label>
              <input
                type="email"
                placeholder="cliente@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Teléfono
              </label>
              <input
                type="text"
                placeholder="+52 81 0000 0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>
          </div>

          <div style={{ padding: '0.75rem', backgroundColor: '#F8FAFC', border: '1px solid var(--color-border)', borderRadius: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem', color: 'var(--color-secondary)' }}>
              <Stethoscope size={16} color="var(--color-primary)" />
              <strong style={{ fontSize: '0.85rem' }}>Diagnóstico Inicial (Primer Contacto)</strong>
            </div>

            <select
              value={initialDiagnosis}
              onChange={(e) => setInitialDiagnosis(e.target.value as InitialDiagnosisType)}
              style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '4px', backgroundColor: '#FFFFFF', marginBottom: '0.5rem' }}
            >
              <option value="Consulta preventiva">Consulta preventiva</option>
              <option value="Sin procedimiento iniciado">Sin procedimiento iniciado</option>
              <option value="Procedimiento por iniciar">Procedimiento por iniciar</option>
              <option value="Procedimiento ya iniciado">Procedimiento ya iniciado</option>
              <option value="Juicio existente">Juicio existente</option>
              <option value="Problema administrativo">Problema administrativo</option>
              <option value="Otro estado inicial">Otro estado inicial</option>
            </select>

            <textarea
              rows={2}
              placeholder="Notas del diagnóstico (cómo acudió el cliente en su primera consulta)..."
              value={diagnosisNotes}
              onChange={(e) => setDiagnosisNotes(e.target.value)}
              style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.8rem' }}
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
                <UserPlus size={16} /> Registrar Cliente
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
