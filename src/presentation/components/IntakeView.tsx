import React, { useState } from 'react';
import {
  UserPlus,
  Clock,
  FileText,
  CheckCircle2,
  Calendar,
  Briefcase,
  FolderOpen,
  User,
  Building2,
  Search,
  AlertCircle,
  Tag,
  Scale,
  Sparkles,
  Eye,
  Edit2,
  Printer,
  ArrowRight
} from 'lucide-react';
import {
  Client,
  InitialDiagnosisType,
  PersonType,
  MexicanLegalArea,
  Case,
  LegalFile,
  Document,
  Variable,
  Lawyer,
  ClientHistoryEvent,
  HeaderElement,
  LegalSection
} from '../../domain/Entities';
import { VariableEngine } from '../../application/VariableEngine';
import { IntakeData } from '../../application/IntakeService';

interface IntakeViewProps {
  clients: Client[];
  cases?: Case[];
  legalFiles?: LegalFile[];
  documents?: Document[];
  variables?: Variable[];
  principalLawyer?: Lawyer | null;
  onRegisterIntake: (data: IntakeData) => Promise<void>;
  onNavigateToEditor?: (docId: string) => void;
}

export const IntakeView: React.FC<IntakeViewProps> = ({
  clients,
  cases = [],
  legalFiles = [],
  documents = [],
  variables = [],
  principalLawyer,
  onRegisterIntake,
  onNavigateToEditor
}) => {
  const [selectedClientId, setSelectedClientId] = useState<string>(clients[0]?.id || '');
  const [searchTerm, setSearchTerm] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [viewingDocument, setViewingDocument] = useState<Document | null>(null);

  // Form states
  const [fullName, setFullName] = useState('');
  const [personType, setPersonType] = useState<PersonType>('Física');
  const [rfc, setRfc] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [hasExistingLawsuit, setHasExistingLawsuit] = useState(false);
  const [existingFileNumber, setExistingFileNumber] = useState('');
  const [existingCourt, setExistingCourt] = useState('');
  const [initialDiagnosis, setInitialDiagnosis] = useState<InitialDiagnosisType>('Consulta preventiva');
  const [diagnosisNotes, setDiagnosisNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const selectedClient = clients.find((c) => c.id === selectedClientId) || clients[0];

  const filteredClients = clients.filter(
    (c) =>
      c.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.rfc && c.rfc.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.phone && c.phone.includes(searchTerm))
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    setIsSubmitting(true);
    await onRegisterIntake({
      fullName: fullName.trim(),
      personType,
      rfc: rfc.trim() || undefined,
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      address: address.trim() || undefined,
      hasExistingLawsuit,
      existingFileNumber: hasExistingLawsuit ? existingFileNumber.trim() : undefined,
      existingCourt: hasExistingLawsuit ? existingCourt.trim() : undefined,
      initialDiagnosis,
      diagnosisNotes: diagnosisNotes.trim() || undefined
    });

    setMessage('Cliente e Intake registrados exitosamente.');
    setFullName('');
    setRfc('');
    setEmail('');
    setPhone('');
    setAddress('');
    setHasExistingLawsuit(false);
    setExistingFileNumber('');
    setExistingCourt('');
    setDiagnosisNotes('');
    setIsSubmitting(false);
    setIsRegistering(false);
    setTimeout(() => setMessage(''), 3500);
  };

  // Generar la línea de tiempo cronológica completa del cliente seleccionado
  const buildClientTimeline = (client: Client): ClientHistoryEvent[] => {
    const events: ClientHistoryEvent[] = [];

    // 1. Visitas al Despacho (la 1ª Visita integra el diagnóstico y primer contacto)
    const clientVisits = (client.visits && client.visits.length > 0)
      ? client.visits
      : [
          {
            id: `vis_init_${client.id}`,
            clientId: client.id,
            visitNumber: 1,
            date: client.createdAt.split('T')[0],
            reason: `1ª Visita - Diagnóstico: ${client.initialDiagnosis}`,
            summary: client.diagnosisNotes || 'Entrevista inicial y diagnóstico en el despacho.',
            agreedSteps: client.hasExistingLawsuit
              ? `Revisar expediente judicial previo ${client.existingFileNumber || ''}`
              : 'Seguimiento legal o integración probatoria.',
            createdAt: client.createdAt
          }
        ];

    clientVisits.forEach((v) => {
      events.push({
        id: `evt_vis_${v.id}`,
        clientId: client.id,
        date: v.date,
        type: 'visita_despacho',
        title: `${v.visitNumber}ª Visita al Despacho: ${v.reason}`,
        description: `${v.summary}${v.agreedSteps ? ` | Acuerdos: ${v.agreedSteps}` : ''}`,
        badge: `${v.visitNumber}ª Visita`,
        relatedCaseId: v.relatedCaseId
      });
    });

    // 2. Casos Jurídicos Aperturados
    const clientCases = cases.filter((c) => c.clientId === client.id);
    clientCases.forEach((c) => {
      events.push({
        id: `evt_case_${c.id}`,
        clientId: client.id,
        date: c.openingDate || c.createdAt.split('T')[0],
        type: 'caso_iniciado',
        title: `Apertura de Caso: ${c.title}`,
        description: `Materia: ${c.legalArea} • Situación Inicial: ${c.initialSituation || 'En trámite ordinario.'}`,
        badge: `Caso ${c.legalArea}`,
        relatedCaseId: c.id
      });

      // 4. Expedientes Radicados vinculados al caso
      const files = legalFiles.filter((f) => f.caseId === c.id);
      files.forEach((f) => {
        events.push({
          id: `evt_file_${f.id}`,
          clientId: client.id,
          date: f.createdAt.split('T')[0],
          type: 'expediente_radicado',
          title: `Radicación de Expediente Judicial ${f.fileNumber}`,
          description: `Autoridad: ${f.courtAuthority} • Vía: ${f.procedureType} • Etapa: ${f.currentStage}`,
          badge: 'Expediente',
          relatedCaseId: c.id
        });
      });
    });

    // 5. Escritos Forenses Elaborados vinculados al cliente o sus casos
    const clientCaseIds = new Set(clientCases.map((c) => c.id));
    const clientDocs = documents.filter((d) => d.clientId === client.id || (d.caseId && clientCaseIds.has(d.caseId)));
    clientDocs.forEach((d) => {
      events.push({
        id: `evt_doc_${d.id}`,
        clientId: client.id,
        date: d.createdAt.split('T')[0],
        type: 'escrito_elaborado',
        title: `Elaboración de Escrito: ${d.title}`,
        description: `Promoción: ${d.promotionType || 'Escrito General'} • Estado: ${d.status} ${d.isFrozen ? '(Congelado)' : ''}`,
        badge: d.promotionType ? 'Promoción' : 'Escrito',
        relatedDocId: d.id
      });
    });

    // Ordenar cronológicamente (más recientes primero o cronológico)
    return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const timeline = selectedClient ? buildClientTimeline(selectedClient) : [];

  return (
    <div className="view-container">
      {/* Encabezado */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Clock size={26} color="var(--color-primary)" />
            Histórico & Intake de Clientes
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
            Línea de tiempo forense integral: visualiza desde el primer contacto del cliente, su diagnóstico inicial, hasta cada visita, caso, expediente y escrito judicial elaborado.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setIsRegistering(!isRegistering)}
          style={{ fontSize: '0.85rem' }}
        >
          <UserPlus size={15} /> {isRegistering ? 'Ver Historial' : '+ Registrar Nuevo Intake'}
        </button>
      </div>

      {isRegistering ? (
        /* Formulario Completo de Intake */
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <UserPlus size={20} color="var(--color-primary)" />
            <span>Formulario de Primer Contacto / Intake Forense</span>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Nombre Completo o Razón Social *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ej. Inmobiliaria del Centro S.A. de C.V."
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Tipo de Persona
                </label>
                <select
                  value={personType}
                  onChange={(e) => setPersonType(e.target.value as PersonType)}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                >
                  <option value="Física">Persona Física</option>
                  <option value="Moral">Persona Moral</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>RFC</label>
                <input
                  type="text"
                  value={rfc}
                  onChange={(e) => setRfc(e.target.value.toUpperCase())}
                  placeholder="RFC (12 o 13 dígitos)"
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>Correo Electrónico</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contacto@cliente.com"
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>Teléfono de Contacto</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+52 81 0000 0000"
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Domicilio Forense / Notificaciones
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Calle, Número, Colonia, Municipio, Estado, C.P."
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>

            {/* Litigio previo */}
            <div style={{ padding: '0.75rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                <input
                  type="checkbox"
                  checked={hasExistingLawsuit}
                  onChange={(e) => setHasExistingLawsuit(e.target.checked)}
                />
                <span>¿El cliente ya cuenta con un expediente o juicio iniciado al momento de acudir?</span>
              </label>

              {hasExistingLawsuit && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Número de Expediente (Ej. 840/2026)"
                    value={existingFileNumber}
                    onChange={(e) => setExistingFileNumber(e.target.value)}
                    style={{ padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '4px' }}
                  />
                  <input
                    type="text"
                    placeholder="Juzgado / Autoridad (Ej. Juzgado 2° Oral Mercantil)"
                    value={existingCourt}
                    onChange={(e) => setExistingCourt(e.target.value)}
                    style={{ padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '4px' }}
                  />
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Diagnóstico Inicial Inmutable *
              </label>
              <select
                value={initialDiagnosis}
                onChange={(e) => setInitialDiagnosis(e.target.value as InitialDiagnosisType)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
              >
                <option value="Consulta preventiva">Consulta preventiva</option>
                <option value="Sin procedimiento iniciado">Sin procedimiento iniciado</option>
                <option value="Procedimiento por iniciar">Procedimiento por iniciar</option>
                <option value="Procedimiento ya iniciado">Procedimiento ya iniciado</option>
                <option value="Juicio existente">Juicio existente</option>
                <option value="Problema administrativo">Problema administrativo</option>
                <option value="Otro estado inicial">Otro estado inicial</option>
              </select>
              <small style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.2rem', display: 'block' }}>
                Este valor se conserva como registro fáctico inmutable de cómo llegó el cliente por primera vez.
              </small>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Notas del Diagnóstico Inicial
              </label>
              <textarea
                rows={3}
                value={diagnosisNotes}
                onChange={(e) => setDiagnosisNotes(e.target.value)}
                placeholder="Detalla brevemente la situación jurídica y motivo de consulta inicial..."
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setIsRegistering(false)}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                <UserPlus size={16} /> Registrar Intake
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Vista Principal: Selector de Clientes & Línea de Tiempo Integral */
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1.5rem' }}>
          {/* Panel Izquierdo: Directorio de Clientes */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <strong style={{ fontSize: '0.95rem', color: 'var(--color-secondary)' }}>
                Clientes ({clients.length})
              </strong>
              <button
                className="btn btn-primary"
                onClick={() => setIsRegistering(true)}
                style={{ fontSize: '0.72rem', padding: '0.25rem 0.45rem' }}
              >
                + Nuevo
              </button>
            </div>

            {/* Buscador */}
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Buscar cliente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.45rem 0.5rem 0.45rem 1.8rem',
                  fontSize: '0.82rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '6px'
                }}
              />
              <Search
                size={14}
                color="var(--color-text-muted)"
                style={{ position: 'absolute', left: '0.55rem', top: '50%', transform: 'translateY(-50%)' }}
              />
            </div>

            {/* Lista */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '560px', overflowY: 'auto' }}>
              {filteredClients.map((client) => {
                const isSelected = selectedClient?.id === client.id;
                return (
                  <div
                    key={client.id}
                    onClick={() => setSelectedClientId(client.id)}
                    style={{
                      padding: '0.65rem 0.75rem',
                      border: '1px solid',
                      borderColor: isSelected ? 'var(--color-primary)' : 'var(--color-border)',
                      backgroundColor: isSelected ? '#EFF6FF' : '#FFFFFF',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                      <strong style={{ fontSize: '0.88rem', color: isSelected ? 'var(--color-primary)' : 'var(--color-secondary)' }}>
                        {client.fullName}
                      </strong>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          padding: '0.1rem 0.35rem',
                          borderRadius: '4px',
                          backgroundColor: client.personType === 'Moral' ? '#FEF3C7' : '#E0E7FF',
                          color: client.personType === 'Moral' ? '#92400E' : '#3730A3',
                          fontWeight: 600
                        }}
                      >
                        {client.personType || 'Física'}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                      Diagnóstico: <strong>{client.initialDiagnosis}</strong>
                    </div>

                    <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                      📅 1ª Visita: {new Date(client.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Panel Derecho: Historial Cronológico Completo */}
          <div className="card">
            {selectedClient ? (
              <div>
                {/* Encabezado del Cliente */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.85rem', marginBottom: '1.25rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          padding: '0.15rem 0.45rem',
                          backgroundColor: '#EFF6FF',
                          color: 'var(--color-primary)',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 700
                        }}
                      >
                        {selectedClient.personType === 'Moral' ? <Building2 size={13} /> : <User size={13} />}
                        Persona {selectedClient.personType || 'Física'}
                      </span>
                      {selectedClient.rfc && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                          RFC: {selectedClient.rfc}
                        </span>
                      )}
                    </div>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                      Expediente Histórico: {selectedClient.fullName}
                    </h2>
                  </div>

                  <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    <div>{selectedClient.phone || 'Sin teléfono'}</div>
                    <div>{selectedClient.email || 'Sin correo'}</div>
                  </div>
                </div>

                {/* Timeline Visual */}
                <div style={{ position: 'relative', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {/* Línea vertical conectora */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '8px',
                      top: '10px',
                      bottom: '10px',
                      width: '2px',
                      backgroundColor: 'var(--color-border)'
                    }}
                  />

                  {timeline.map((event) => {
                    let dotColor = 'var(--color-primary)';
                    let badgeBg = '#EFF6FF';
                    let badgeColor = 'var(--color-primary)';

                    if (event.type === 'visita_despacho' && event.badge === '1ª Visita') {
                      dotColor = '#7C3AED'; // Morado para la 1ª Visita
                      badgeBg = '#F3E8FF';
                      badgeColor = '#6B21A8';
                    } else if (event.type === 'visita_despacho') {
                      dotColor = '#059669'; // Verde para visitas posteriores
                      badgeBg = '#ECFDF5';
                      badgeColor = '#065F46';
                    } else if (event.type === 'caso_iniciado') {
                      dotColor = '#2563EB';
                      badgeBg = '#EFF6FF';
                      badgeColor = '#1E40AF';
                    } else if (event.type === 'expediente_radicado') {
                      dotColor = '#D97706';
                      badgeBg = '#FEF3C7';
                      badgeColor = '#92400E';
                    } else if (event.type === 'escrito_elaborado') {
                      dotColor = '#0284C7';
                      badgeBg = '#E0F2FE';
                      badgeColor = '#0369A1';
                    }

                    return (
                      <div key={event.id} style={{ position: 'relative' }}>
                        {/* Nodo / Punto de la Línea */}
                        <div
                          style={{
                            position: 'absolute',
                            left: '-1.5rem',
                            top: '4px',
                            width: '14px',
                            height: '14px',
                            borderRadius: '50%',
                            backgroundColor: dotColor,
                            border: '2px solid #FFFFFF',
                            boxShadow: '0 0 0 2px ' + dotColor
                          }}
                        />

                        {/* Tarjeta del Evento */}
                        <div
                          style={{
                            padding: '0.85rem',
                            border: '1px solid var(--color-border)',
                            borderRadius: '6px',
                            backgroundColor: '#FFFFFF',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.03)'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                              <span
                                style={{
                                  fontSize: '0.72rem',
                                  padding: '0.15rem 0.45rem',
                                  borderRadius: '4px',
                                  backgroundColor: badgeBg,
                                  color: badgeColor,
                                  fontWeight: 700
                                }}
                              >
                                {event.badge}
                              </span>
                              <strong style={{ fontSize: '0.92rem', color: 'var(--color-secondary)' }}>
                                {event.title}
                              </strong>
                            </div>

                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                              📅 {event.date}
                            </span>
                          </div>

                          <div style={{ fontSize: '0.82rem', color: 'var(--color-text)', lineHeight: 1.45 }}>
                            {event.description}
                          </div>

                          {/* Acciones para Escritos Forenses: Ver Vista Previa & Editar en Editor */}
                          {event.type === 'escrito_elaborado' && event.relatedDocId && (
                            <div style={{ marginTop: '0.65rem', display: 'flex', gap: '0.5rem', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid #F1F5F9' }}>
                              <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => {
                                  const doc = documents.find((d) => d.id === event.relatedDocId);
                                  if (doc) setViewingDocument(doc);
                                }}
                                style={{
                                  fontSize: '0.75rem',
                                  padding: '0.25rem 0.55rem',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  fontWeight: 600
                                }}
                              >
                                <Eye size={13} color="var(--color-primary)" /> Ver Escrito (Vista Previa)
                              </button>

                              <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => {
                                  if (onNavigateToEditor && event.relatedDocId) {
                                    onNavigateToEditor(event.relatedDocId);
                                  }
                                }}
                                style={{
                                  fontSize: '0.75rem',
                                  padding: '0.25rem 0.55rem',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  fontWeight: 600
                                }}
                              >
                                <Edit2 size={13} /> Editar en Editor Forense
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                No hay clientes seleccionados.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal: Vista Previa Forense de Escrito */}
      {viewingDocument && (
        <div className="modal-overlay" onClick={() => setViewingDocument(null)}>
          <div
            className="modal-card"
            style={{
              maxWidth: '860px',
              width: '95%',
              maxHeight: '92vh',
              display: 'flex',
              flexDirection: 'column',
              padding: '0',
              overflow: 'hidden'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabecera del Modal de Vista Previa */}
            <div
              style={{
                padding: '0.85rem 1.25rem',
                borderBottom: '1px solid var(--color-border)',
                backgroundColor: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      padding: '0.15rem 0.45rem',
                      borderRadius: '4px',
                      backgroundColor: viewingDocument.isFrozen ? '#FEF3C7' : '#EFF6FF',
                      color: viewingDocument.isFrozen ? '#92400E' : 'var(--color-primary)',
                      fontWeight: 700
                    }}
                  >
                    {viewingDocument.isFrozen ? '🔒 Snapshot Congelado' : '📝 Borrador Editable'}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    • {viewingDocument.promotionType || 'Escrito General'}
                  </span>
                </div>
                <h2 style={{ fontSize: '1.15rem', margin: 0, color: 'var(--color-secondary)', fontWeight: 700 }}>
                  {viewingDocument.title}
                </h2>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => window.print()}
                  style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <Printer size={14} /> Imprimir / PDF
                </button>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const docId = viewingDocument.id;
                    setViewingDocument(null);
                    if (onNavigateToEditor) onNavigateToEditor(docId);
                  }}
                  style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <Edit2 size={14} /> Editar en Editor <ArrowRight size={13} />
                </button>

                <button
                  className="btn-icon"
                  onClick={() => setViewingDocument(null)}
                  style={{ marginLeft: '0.25rem' }}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Cuerpo de la Vista Previa: Hoja Forense Estilo Mexicano */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1.5rem',
                backgroundColor: '#E2E8F0',
                display: 'flex',
                justifyContent: 'center'
              }}
            >
              <div
                style={{
                  width: '100%',
                  maxWidth: '740px',
                  backgroundColor: '#FFFFFF',
                  padding: '3rem 3.2rem',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                  borderRadius: '2px',
                  fontFamily: '"Times New Roman", Times, Georgia, serif',
                  fontSize: '1.05rem',
                  lineHeight: '1.65',
                  color: '#111827',
                  position: 'relative',
                  minHeight: '800px'
                }}
              >
                {/* Membrete / Logo si está activo */}
                {viewingDocument.logo?.enabled && viewingDocument.logo.imageUrl && (
                  <div
                    style={{
                      textAlign: viewingDocument.logo.position === 'top-right' ? 'right' : viewingDocument.logo.position === 'top-center' ? 'center' : 'left',
                      marginBottom: '1.5rem'
                    }}
                  >
                    <img
                      src={viewingDocument.logo.imageUrl}
                      alt="Logo Membrete"
                      style={{ height: `${viewingDocument.logo.heightPx || 55}px`, objectFit: 'contain' }}
                    />
                  </div>
                )}

                {/* Marca de agua si está activa */}
                {viewingDocument.watermark?.enabled && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: `translate(-50%, -50%) rotate(${viewingDocument.watermark.rotationDeg || -45}deg)`,
                      fontSize: `${viewingDocument.watermark.fontSizePt || 48}pt`,
                      fontWeight: 800,
                      color: '#94A3B8',
                      opacity: viewingDocument.watermark.opacity || 0.12,
                      pointerEvents: 'none',
                      userSelect: 'none',
                      whiteSpace: 'nowrap',
                      zIndex: 0
                    }}
                  >
                    {viewingDocument.watermark.type === 'text' ? (
                      viewingDocument.watermark.text || 'CONFIDENCIAL'
                    ) : (
                      viewingDocument.watermark.imageUrl && (
                        <img src={viewingDocument.watermark.imageUrl} alt="Marca de Agua" />
                      )
                    )}
                  </div>
                )}

                <div style={{ position: 'relative', zIndex: 1 }}>
                  {/* Encabezados Forenses */}
                  {(() => {
                    const hdrs = (viewingDocument.headerElements && viewingDocument.headerElements.length > 0)
                      ? [...viewingDocument.headerElements].sort((a, b) => a.order - b.order)
                      : [
                          { id: '1', type: 'rubro', title: 'Rubro', content: 'EXPEDIENTE: {{expediente}}\nACTOR: {{actor}}\nDEMANDADO: {{demandado}}', enabled: true, order: 1 },
                          { id: '2', type: 'autoridad', title: 'Autoridad', content: 'C. JUEZ DE LO CIVIL / MERCANTIL EN TURNO\nP R E S E N T E .', enabled: true, order: 2 },
                          { id: '3', type: 'comparecencia', title: 'Comparecencia', content: 'Por mi propio derecho comparezco a exponer:', enabled: true, order: 3 }
                        ];

                    return hdrs.filter((h) => h.enabled).map((h) => {
                      const resolvedText = VariableEngine.resolve(h.content, variables);

                      if (h.type === 'rubro') {
                        return (
                          <div
                            key={h.id}
                            style={{
                              textAlign: 'right',
                              fontSize: '0.92rem',
                              fontWeight: 700,
                              lineHeight: '1.45',
                              marginBottom: '1.25rem',
                              whiteSpace: 'pre-wrap'
                            }}
                          >
                            {resolvedText}
                          </div>
                        );
                      }

                      if (h.type === 'autoridad') {
                        return (
                          <div
                            key={h.id}
                            style={{
                              textAlign: 'left',
                              fontSize: '1rem',
                              fontWeight: 700,
                              lineHeight: '1.4',
                              marginBottom: '1.5rem',
                              whiteSpace: 'pre-wrap',
                              letterSpacing: '0.5px'
                            }}
                          >
                            {resolvedText}
                          </div>
                        );
                      }

                      // Comparecencia / Proemio
                      return (
                        <div
                          key={h.id}
                          style={{
                            textAlign: 'justify',
                            fontSize: '1.02rem',
                            lineHeight: '1.6',
                            marginBottom: '1.5rem',
                            whiteSpace: 'pre-wrap',
                            textIndent: '2rem'
                          }}
                        >
                          {resolvedText}
                        </div>
                      );
                    });
                  })()}

                  {/* Secciones Procesales */}
                  {(() => {
                    const secs = viewingDocument.sections && viewingDocument.sections.length > 0
                      ? [...viewingDocument.sections].sort((a, b) => a.order - b.order)
                      : [];

                    if (secs.length === 0 && viewingDocument.content) {
                      return (
                        <div style={{ textAlign: 'justify', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                          {VariableEngine.resolve(viewingDocument.content, variables)}
                        </div>
                      );
                    }

                    return secs.filter((s) => s.enabled !== false).map((s) => {
                      const resolvedBody = VariableEngine.resolve(s.content || '', variables);
                      return (
                        <div key={s.id} style={{ marginBottom: '1.75rem' }}>
                          <h3
                            style={{
                              textAlign: 'center',
                              fontSize: '1.05rem',
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              letterSpacing: '1.5px',
                              margin: '1.25rem 0 0.75rem 0'
                            }}
                          >
                            {s.title}
                          </h3>
                          <div
                            style={{
                              textAlign: 'justify',
                              fontSize: '1.02rem',
                              lineHeight: '1.65',
                              whiteSpace: 'pre-wrap',
                              textIndent: '2rem'
                            }}
                          >
                            {resolvedBody}
                          </div>
                        </div>
                      );
                    });
                  })()}

                  {/* Cierre / Protesto lo Necesario */}
                  <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
                    <p style={{ fontWeight: 700, marginBottom: '2.5rem' }}>
                      P R O T E S T O &nbsp; L O &nbsp; N E C E S A R I O
                    </p>
                    <div style={{ display: 'inline-block', borderTop: '1px solid #111827', width: '260px', paddingTop: '0.4rem', fontSize: '0.92rem', fontWeight: 600 }}>
                      {principalLawyer ? principalLawyer.fullName : 'Firma del Promovente / Abogado'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

