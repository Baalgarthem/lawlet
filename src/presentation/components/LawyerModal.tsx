import React, { useState, useEffect } from 'react';
import { X, UserCheck, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Lawyer } from '../../domain/Entities';

interface LawyerModalProps {
  isOpen: boolean;
  onClose: () => void;
  principalLawyer: Lawyer | null;
  onSaveLawyer: (data: Omit<Lawyer, 'id' | 'createdAt' | 'isPrincipal'>) => Promise<void>;
  isMandatory?: boolean;
}

export const LawyerModal: React.FC<LawyerModalProps> = ({
  isOpen,
  onClose,
  principalLawyer,
  onSaveLawyer,
  isMandatory = false
}) => {
  if (!isOpen) return null;

  const [fullName, setFullName] = useState(principalLawyer?.fullName || '');
  const [professionalLicense, setProfessionalLicense] = useState(principalLawyer?.professionalLicense || '');
  const [lawFirm, setLawFirm] = useState(principalLawyer?.lawFirm || '');
  const [rfc, setRfc] = useState(principalLawyer?.rfc || '');
  const [email, setEmail] = useState(principalLawyer?.email || '');
  const [phone, setPhone] = useState(principalLawyer?.phone || '');
  const [specializations, setSpecializations] = useState(principalLawyer?.specializations?.join(', ') || 'Civil, Mercantil, Amparo');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (principalLawyer) {
      setFullName(principalLawyer.fullName || '');
      setProfessionalLicense(principalLawyer.professionalLicense || '');
      setLawFirm(principalLawyer.lawFirm || '');
      setRfc(principalLawyer.rfc || '');
      setEmail(principalLawyer.email || '');
      setPhone(principalLawyer.phone || '');
      setSpecializations(principalLawyer.specializations?.join(', ') || 'Civil, Mercantil, Amparo');
    }
  }, [principalLawyer]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    setIsSubmitting(true);
    await onSaveLawyer({
      fullName: fullName.trim(),
      professionalLicense: professionalLicense.trim() ? professionalLicense.trim().toUpperCase() : undefined,
      lawFirm: lawFirm.trim() || undefined,
      rfc: rfc.trim() ? rfc.trim().toUpperCase() : undefined,
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      specializations: specializations.trim() ? specializations.split(',').map((s) => s.trim()).filter(Boolean) : []
    });

    setMessage('Abogado registrado exitosamente. La suite ha sido desbloqueada.');
    setIsSubmitting(false);
    setTimeout(() => {
      setMessage('');
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={isMandatory ? undefined : onClose}>
      <div className="modal-card" style={{ maxWidth: '580px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--color-primary)' }}>
              <UserCheck size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                {principalLawyer ? 'Perfil del Abogado Titular' : 'Registro del Primer Abogado (Titular)'}
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                {principalLawyer ? 'Datos profesionales para proemios y firmas' : 'Solo se requiere el nombre para desbloquear la suite'}
              </span>
            </div>
          </div>
          {!isMandatory && (
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
              <X size={20} />
            </button>
          )}
        </div>

        {isMandatory && (
          <div style={{ padding: '0.75rem 1rem', backgroundColor: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: '6px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#92400E' }}>
            <ShieldAlert size={20} color="#D97706" />
            <span>
              <strong>Candado de Seguridad:</strong> Registra al abogado titular (solo se requiere su nombre) para activar el editor, casos, clientes y variables.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Nombre Completo del Abogado *
              </label>
              <input
                type="text"
                required
                placeholder="Ej. Lic. Roberto Garza Treviño"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Cédula Profesional (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej. CED-8492019"
                value={professionalLicense}
                onChange={(e) => setProfessionalLicense(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Despacho / Firma Jurídica (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej. Garza & Asociados"
                value={lawFirm}
                onChange={(e) => setLawFirm(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                RFC (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej. GATR850612ABC"
                value={rfc}
                onChange={(e) => setRfc(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>
          </div>


          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Correo Electrónico
              </label>
              <input
                type="email"
                placeholder="abogado@despacho.legal"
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
                placeholder="+52 81 8345 6789"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              Especialidades (separadas por comas)
            </label>
            <input
              type="text"
              placeholder="Derecho Civil, Mercantil, Amparo, Familiar"
              value={specializations}
              onChange={(e) => setSpecializations(e.target.value)}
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
              {!isMandatory && (
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  Cerrar
                </button>
              )}
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                <UserCheck size={16} /> {principalLawyer ? 'Guardar Cambios' : 'Registrar y Desbloquear App'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
