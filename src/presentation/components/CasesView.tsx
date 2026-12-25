import React, { useState, useEffect } from 'react';

import {
  Briefcase,
  FolderOpen,
  Plus,
  FileText,
  Scale,
  User,
  Building2,
  Calendar,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Phone,
  Mail,
  Search,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Tag,
  Edit2,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import {
  Case,
  Client,
  LegalFile,
  ClientVisit,
  PersonType,
  MexicanLegalArea,
  InitialDiagnosisType
} from '../../domain/Entities';
import { IntakeData } from '../../application/IntakeService';

const DEFAULT_MEXICAN_LEGAL_AREAS: string[] = [
  'Mercantil',
  'Civil',
  'Familiar',
  'Laboral',
  'Penal',
  'Amparo / Constitucional',
  'Administrativo y Fiscal',
  'Corporativo y Notarial',
  'Inmobiliario y Arrendamiento',
  'Propiedad Intelectual'
];

interface CasesViewProps {
  cases: Case[];
  clients: Client[];
  legalFiles: LegalFile[];
  onCreateCase: (data: {
    title: string;
    clientId: string;
    legalArea: string;
    initialSituation: string;
    status: 'Activo' | 'En Pausa' | 'Concluido' | 'Archivado';
    openingDate: string;
    lawyerIds: string[];
  }) => Promise<void>;
  onAddLegalFile: (data: {
    caseId: string;
    fileNumber: string;
    courtAuthority: string;
    legalArea: string;
    procedureType: string;
    currentStage: string;
    status: string;
  }) => Promise<void>;
  onAddClientVisit?: (clientId: string, visitData: {
    reason: string;
    summary: string;
    agreedSteps: string;
    relatedCaseId?: string;
  }) => Promise<void>;
  onRegisterClient?: (data: IntakeData) => Promise<void>;
  onUpdateClient?: (client: Client) => Promise<void>;
  onDeleteClient?: (clientId: string) => Promise<void>;
}

export const CasesView: React.FC<CasesViewProps> = ({
  cases,
  clients,
  legalFiles,
  onCreateCase,
  onAddLegalFile,
  onAddClientVisit,
  onRegisterClient,
  onUpdateClient,
  onDeleteClient
}) => {
  const [selectedClientId, setSelectedClientId] = useState<string>(clients[0]?.id || '');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(cases[0]?.id || '');

  // Tabs internas
  const [activeSubTab, setActiveSubTab] = useState<'assistant' | 'cases_list'>('assistant');

  // Buscador de clientes
  const [clientSearchTerm, setClientSearchTerm] = useState('');

  // Materias legales personalizadas guardadas permanentemente
  const [customLegalAreas, setCustomLegalAreas] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lawlet_custom_legal_areas');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isAddingCustomArea, setIsAddingCustomArea] = useState(false);
  const [newCustomAreaName, setNewCustomAreaName] = useState('');

  // Persistir en localStorage
  useEffect(() => {
    try {
      localStorage.setItem('lawlet_custom_legal_areas', JSON.stringify(customLegalAreas));
    } catch (e) {
      console.error('Error al guardar materias legales personalizadas:', e);
    }
  }, [customLegalAreas]);

  const allLegalAreas = [...DEFAULT_MEXICAN_LEGAL_AREAS, ...customLegalAreas];

  // Estados de modales / formularios rápidos
  const [isQuickRegisterClientOpen, setIsQuickRegisterClientOpen] = useState(false);
  const [isAddingVisitOpen, setIsAddingVisitOpen] = useState(false);
  const [isCreatingCaseOpen, setIsCreatingCaseOpen] = useState(false);
  const [isAddingFileOpen, setIsAddingFileOpen] = useState(false);

  // Estados para Edición de Cliente
  const [isEditingClientOpen, setIsEditingClientOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [editFullName, setEditFullName] = useState('');
  const [editPersonType, setEditPersonType] = useState<PersonType>('Física');
  const [editRfc, setEditRfc] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editHasLawsuit, setEditHasLawsuit] = useState(false);
  const [editFileNumber, setEditFileNumber] = useState('');
  const [editCourt, setEditCourt] = useState('');
  const [editSelectedAreas, setEditSelectedAreas] = useState<MexicanLegalArea[]>([]);
  const [editInitialDiagnosis, setEditInitialDiagnosis] = useState<InitialDiagnosisType>('Consulta preventiva');
  const [editNotes, setEditNotes] = useState('');
  const [isAddingEditCustomArea, setIsAddingEditCustomArea] = useState(false);
  const [newEditCustomAreaName, setNewEditCustomAreaName] = useState('');

  // Estados para Eliminación en 2 Pasos (Estilo GitHub)
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
  const [deleteStep, setDeleteStep] = useState<1 | 2>(1);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  // Form states para Nueva Visita
  const [visitReason, setVisitReason] = useState('Consulta de seguimiento y estrategia legal');
  const [visitSummary, setVisitSummary] = useState('');
  const [visitAgreedSteps, setVisitAgreedSteps] = useState('');
  const [visitRelatedCaseId, setVisitRelatedCaseId] = useState('');

  // Form states para Registro Rápido de Cliente en Consulta
  const [quickFullName, setQuickFullName] = useState('');
  const [quickPersonType, setQuickPersonType] = useState<PersonType>('Física');
  const [quickRfc, setQuickRfc] = useState('');
  const [quickEmail, setQuickEmail] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickAddress, setQuickAddress] = useState('');
  const [quickHasLawsuit, setQuickHasLawsuit] = useState(false);
  const [quickFileNumber, setQuickFileNumber] = useState('');
  const [quickCourt, setQuickCourt] = useState('');
  const [quickSelectedAreas, setQuickSelectedAreas] = useState<MexicanLegalArea[]>(['Civil']);
  const [quickInitialDiagnosis, setQuickInitialDiagnosis] = useState<InitialDiagnosisType>('Consulta preventiva');
  const [quickNotes, setQuickNotes] = useState('');

  // Form states para Caso
  const [caseTitle, setCaseTitle] = useState('');
  const [caseLegalArea, setCaseLegalArea] = useState<MexicanLegalArea>('Civil');
  const [caseSituation, setCaseSituation] = useState('');

  // Form states para Expediente
  const [fileNumber, setFileNumber] = useState('');
  const [courtAuthority, setCourtAuthority] = useState('');
  const [procedureType, setProcedureType] = useState('Juicio Ordinario');
  const [currentStage, setCurrentStage] = useState('Demanda / Emplazamiento');

  // Cliente seleccionado actual
  const selectedClient = clients.find((c) => c.id === selectedClientId) || clients[0];
  const clientCases = cases.filter((c) => c.clientId === selectedClient?.id);
  const selectedCase = cases.find((c) => c.id === selectedCaseId) || clientCases[0] || cases[0];
  const relatedFiles = legalFiles.filter((f) => f.caseId === selectedCase?.id);
  const casesToDelete = clientToDelete ? cases.filter((c) => c.clientId === clientToDelete.id) : [];

  // Filtrado de clientes para la búsqueda
  const filteredClients = clients.filter(
    (c) =>
      c.fullName.toLowerCase().includes(clientSearchTerm.toLowerCase()) ||
      (c.rfc && c.rfc.toLowerCase().includes(clientSearchTerm.toLowerCase())) ||
      (c.phone && c.phone.includes(clientSearchTerm))
  );

  const toggleLegalArea = (area: string) => {
    if (quickSelectedAreas.includes(area)) {
      setQuickSelectedAreas(quickSelectedAreas.filter((a) => a !== area));
    } else {
      setQuickSelectedAreas([...quickSelectedAreas, area]);
    }
  };

  const handleAddCustomArea = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newCustomAreaName.trim();
    if (!trimmed) return;
    if (!allLegalAreas.includes(trimmed)) {
      setCustomLegalAreas((prev) => [...prev, trimmed]);
    }
    if (!quickSelectedAreas.includes(trimmed)) {
      setQuickSelectedAreas((prev) => [...prev, trimmed]);
    }
    setNewCustomAreaName('');
    setIsAddingCustomArea(false);
  };

  const handleDeleteCustomArea = (areaToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`¿Deseas eliminar la materia personalizada "${areaToDelete}"?`)) {
      setCustomLegalAreas((prev) => prev.filter((a) => a !== areaToDelete));
      setQuickSelectedAreas((prev) => prev.filter((a) => a !== areaToDelete));
      setEditSelectedAreas((prev) => prev.filter((a) => a !== areaToDelete));
    }
  };

  const handleOpenEditClient = (client: Client, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEditingClient(client);
    setEditFullName(client.fullName || '');
    setEditPersonType(client.personType || 'Física');
    setEditRfc(client.rfc || '');
    setEditEmail(client.email || '');
    setEditPhone(client.phone || '');
    setEditAddress(client.address || '');
    setEditHasLawsuit(client.hasExistingLawsuit ?? false);
    setEditFileNumber(client.existingFileNumber || '');
    setEditCourt(client.existingCourt || '');
    setEditSelectedAreas(client.suggestedAreas ? [...client.suggestedAreas] : ['Civil']);
    setEditInitialDiagnosis(client.initialDiagnosis || 'Consulta preventiva');
    setEditNotes(client.diagnosisNotes || '');
    setIsEditingClientOpen(true);
  };

  const toggleEditLegalArea = (area: string) => {
    if (editSelectedAreas.includes(area)) {
      setEditSelectedAreas(editSelectedAreas.filter((a) => a !== area));
    } else {
      setEditSelectedAreas([...editSelectedAreas, area]);
    }
  };

  const handleAddEditCustomArea = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newEditCustomAreaName.trim();
    if (!trimmed) return;
    if (!allLegalAreas.includes(trimmed)) {
      setCustomLegalAreas((prev) => [...prev, trimmed]);
    }
    if (!editSelectedAreas.includes(trimmed)) {
      setEditSelectedAreas((prev) => [...prev, trimmed]);
    }
    setNewEditCustomAreaName('');
    setIsAddingEditCustomArea(false);
  };

  const handleUpdateClientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClient || !editFullName.trim() || !onUpdateClient) return;

    const updated: Client = {
      ...editingClient,
      fullName: editFullName.trim(),
      personType: editPersonType,
      rfc: editRfc.trim() || undefined,
      email: editEmail.trim() || undefined,
      phone: editPhone.trim() || undefined,
      address: editAddress.trim() || undefined,
      hasExistingLawsuit: editHasLawsuit,
      existingFileNumber: editHasLawsuit ? editFileNumber.trim() : undefined,
      existingCourt: editHasLawsuit ? editCourt.trim() : undefined,
      suggestedAreas: editSelectedAreas,
      initialDiagnosis: editInitialDiagnosis,
      diagnosisNotes: editNotes.trim() || undefined
    };

    await onUpdateClient(updated);
    setIsEditingClientOpen(false);
    setEditingClient(null);
  };

  const handleOpenDeleteClient = (client: Client, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setClientToDelete(client);
    setDeleteStep(1);
    setDeleteConfirmText('');
  };

  const handleConfirmDeleteClient = async () => {
    if (!clientToDelete || !onDeleteClient) return;
    if (deleteConfirmText.trim() !== clientToDelete.fullName.trim()) return;

    const idToDelete = clientToDelete.id;
    await onDeleteClient(idToDelete);
    setClientToDelete(null);
    setDeleteStep(1);
    setDeleteConfirmText('');

    if (selectedClientId === idToDelete) {
      const remaining = clients.filter((c) => c.id !== idToDelete);
      if (remaining.length > 0) {
        setSelectedClientId(remaining[0].id);
      }
    }
  };


  const handleQuickRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickFullName.trim() || !onRegisterClient) return;

    await onRegisterClient({
      fullName: quickFullName.trim(),
      personType: quickPersonType,
      rfc: quickRfc.trim() || undefined,
      email: quickEmail.trim() || undefined,
      phone: quickPhone.trim() || undefined,
      address: quickAddress.trim() || undefined,
      hasExistingLawsuit: quickHasLawsuit,
      existingFileNumber: quickHasLawsuit ? quickFileNumber.trim() : undefined,
      existingCourt: quickHasLawsuit ? quickCourt.trim() : undefined,
      suggestedAreas: quickSelectedAreas,
      initialDiagnosis: quickInitialDiagnosis,
      diagnosisNotes: quickNotes.trim() || undefined
    });

    // Reset
    setQuickFullName('');
    setQuickRfc('');
    setQuickEmail('');
    setQuickPhone('');
    setQuickAddress('');
    setQuickHasLawsuit(false);
    setQuickFileNumber('');
    setQuickCourt('');
    setQuickNotes('');
    setIsQuickRegisterClientOpen(false);
  };

  const handleAddVisitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient || !onAddClientVisit || !visitSummary.trim()) return;

    await onAddClientVisit(selectedClient.id, {
      reason: visitReason.trim(),
      summary: visitSummary.trim(),
      agreedSteps: visitAgreedSteps.trim() || 'Seguimiento legal ordinario.',
      relatedCaseId: visitRelatedCaseId || undefined
    });

    setVisitReason('Consulta de seguimiento y estrategia legal');
    setVisitSummary('');
    setVisitAgreedSteps('');
    setIsAddingVisitOpen(false);
  };

  const handleCreateCaseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseTitle.trim() || !selectedClient) return;

    await onCreateCase({
      title: caseTitle.trim(),
      clientId: selectedClient.id,
      legalArea: caseLegalArea,
      initialSituation: caseSituation.trim() || 'Apertura de caso en consulta con el cliente.',
      status: 'Activo',
      openingDate: new Date().toISOString().split('T')[0],
      lawyerIds: []
    });

    setCaseTitle('');
    setCaseSituation('');
    setIsCreatingCaseOpen(false);
  };

  const handleAddFileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCase || !fileNumber.trim() || !courtAuthority.trim()) return;

    await onAddLegalFile({
      caseId: selectedCase.id,
      fileNumber: fileNumber.trim(),
      courtAuthority: courtAuthority.trim(),
      legalArea: selectedCase.legalArea,
      procedureType,
      currentStage,
      status: 'En Trámite'
    });

    setFileNumber('');
    setCourtAuthority('');
    setIsAddingFileOpen(false);
  };

  return (
    <div className="view-container">
      {/* Encabezado Pedagógico */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Briefcase size={26} color="var(--color-primary)" />
            Casos & Asistente de Clientes
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
            Punto de entrada para la atención en el despacho: captura el primer contacto del cliente, diagnostica si ya inició juicio, registra las visitas subsecuentes y abre sus casos.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className="btn"
            onClick={() => setActiveSubTab('assistant')}
            style={{
              backgroundColor: activeSubTab === 'assistant' ? 'var(--color-primary)' : 'var(--color-surface)',
              color: activeSubTab === 'assistant' ? '#FFFFFF' : 'var(--color-text)',
              border: '1px solid var(--color-border)',
              fontSize: '0.85rem'
            }}
          >
            <User size={15} /> Asistente de Consulta
          </button>
          <button
            className="btn"
            onClick={() => setActiveSubTab('cases_list')}
            style={{
              backgroundColor: activeSubTab === 'cases_list' ? 'var(--color-primary)' : 'var(--color-surface)',
              color: activeSubTab === 'cases_list' ? '#FFFFFF' : 'var(--color-text)',
              border: '1px solid var(--color-border)',
              fontSize: '0.85rem'
            }}
          >
            <FolderOpen size={15} /> Todos los Casos ({cases.length})
          </button>
        </div>
      </div>

      {activeSubTab === 'assistant' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1.25rem' }}>
          {/* Panel Izquierdo: Directorio de Clientes & Nuevo Registro */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <strong style={{ fontSize: '0.95rem', color: 'var(--color-secondary)' }}>
                Directorio ({clients.length})
              </strong>
              <button
                className="btn btn-primary"
                onClick={() => setIsQuickRegisterClientOpen(true)}
                style={{ fontSize: '0.75rem', padding: '0.3rem 0.5rem' }}
              >
                <Plus size={13} /> Nuevo Cliente
              </button>
            </div>

            {/* Buscador */}
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Buscar cliente, RFC o teléfono..."
                value={clientSearchTerm}
                onChange={(e) => setClientSearchTerm(e.target.value)}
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

              {/* Lista de Clientes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '550px', overflowY: 'auto' }}>
              {filteredClients.map((client) => {
                const isSelected = selectedClient?.id === client.id;
                const clientVisitsCount = client.visits?.length || 1;
                return (
                  <div
                    key={client.id}
                    onClick={() => {
                      setSelectedClientId(client.id);
                      const related = cases.filter((c) => c.clientId === client.id);
                      if (related.length > 0) setSelectedCaseId(related[0].id);
                    }}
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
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
                        <button
                          type="button"
                          title="Editar Cliente"
                          onClick={(e) => handleOpenEditClient(client, e)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '0.15rem 0.25rem',
                            color: '#64748B',
                            display: 'inline-flex',
                            alignItems: 'center',
                            borderRadius: '4px'
                          }}
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          type="button"
                          title="Eliminar Cliente"
                          onClick={(e) => handleOpenDeleteClient(client, e)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '0.15rem 0.25rem',
                            color: '#EF4444',
                            display: 'inline-flex',
                            alignItems: 'center',
                            borderRadius: '4px'
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                      <span>{client.phone || client.email || 'Sin contacto directo'}</span>
                      <span style={{ fontWeight: 600, color: 'var(--color-accent)' }}>
                        {clientVisitsCount} {clientVisitsCount === 1 ? 'visita' : 'visitas'}
                      </span>
                    </div>

                    {client.hasExistingLawsuit && (
                      <div style={{ marginTop: '0.3rem', fontSize: '0.7rem', color: '#B45309', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <AlertCircle size={11} /> Con juicio previo ({client.existingFileNumber || 'En juzgado'})
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredClients.length === 0 && (
                <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                  No se encontraron clientes con ese criterio.
                </div>
              )}
            </div>
          </div>

          {/* Panel Derecho: Perfil del Cliente, Historial de Visitas y Apertura de Casos */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {selectedClient ? (
              <>
                {/* Tarjeta de Ficha de Atención del Cliente */}
                <div className="card" style={{ borderLeft: '4px solid var(--color-primary)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            padding: '0.2rem 0.5rem',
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
                            RFC: <strong>{selectedClient.rfc}</strong>
                          </span>
                        )}
                      </div>

                      <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                        {selectedClient.fullName}
                      </h2>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      <button
                        className="btn btn-secondary"
                        onClick={(e) => handleOpenEditClient(selectedClient, e)}
                        style={{ fontSize: '0.8rem', padding: '0.4rem 0.75rem' }}
                        title="Editar datos del cliente"
                      >
                        <Edit2 size={14} /> Editar
                      </button>

                      <button
                        className="btn btn-secondary"
                        onClick={() => setIsAddingVisitOpen(true)}
                        style={{ fontSize: '0.8rem', padding: '0.4rem 0.75rem' }}
                      >
                        <Calendar size={14} /> + Registrar Visita ({selectedClient.visits?.length || 1}a)
                      </button>

                      <button
                        className="btn btn-primary"
                        onClick={() => setIsCreatingCaseOpen(true)}
                        style={{ fontSize: '0.8rem', padding: '0.4rem 0.75rem' }}
                      >
                        <Briefcase size={14} /> + Abrir Nuevo Caso
                      </button>
                    </div>
                  </div>

                  {/* Datos de Contacto y Domicilio Forense */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '0.75rem',
                      padding: '0.75rem',
                      backgroundColor: '#F8FAFC',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      marginBottom: '0.75rem'
                    }}
                  >
                    <div>
                      <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '0.75rem' }}>Teléfono</span>
                      <strong style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Phone size={13} color="var(--color-primary)" /> {selectedClient.phone || 'No registrado'}
                      </strong>
                    </div>

                    <div>
                      <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '0.75rem' }}>Correo Electrónico</span>
                      <strong style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Mail size={13} color="var(--color-primary)" /> {selectedClient.email || 'No registrado'}
                      </strong>
                    </div>

                    <div>
                      <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '0.75rem' }}>Domicilio Registrado</span>
                      <strong style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <MapPin size={13} color="var(--color-primary)" /> {selectedClient.address || 'Domicilio no especificado'}
                      </strong>
                    </div>
                  </div>

                  {/* Diagnóstico Inicial y Situación Procesal Previa */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.82rem' }}>
                    <div style={{ padding: '0.6rem 0.75rem', backgroundColor: '#FAF5FF', borderRadius: '6px', border: '1px solid #E9D5FF' }}>
                      <span style={{ color: '#7C3AED', fontWeight: 700, display: 'block', marginBottom: '0.2rem' }}>
                        Diagnóstico Inicial (1ª Visita):
                      </span>
                      <div>
                        <strong>{selectedClient.initialDiagnosis}</strong>
                        {selectedClient.diagnosisNotes && (
                          <div style={{ fontSize: '0.78rem', color: 'var(--color-text)', marginTop: '0.2rem' }}>
                            "{selectedClient.diagnosisNotes}"
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '0.6rem 0.75rem',
                        backgroundColor: selectedClient.hasExistingLawsuit ? '#FEF3C7' : '#ECFDF5',
                        borderRadius: '6px',
                        border: selectedClient.hasExistingLawsuit ? '1px solid #FDE68A' : '1px solid #A7F3D0'
                      }}
                    >
                      <span
                        style={{
                          color: selectedClient.hasExistingLawsuit ? '#92400E' : '#065F46',
                          fontWeight: 700,
                          display: 'block',
                          marginBottom: '0.2rem'
                        }}
                      >
                        Estado del Juicio / Litigio:
                      </span>
                      <div>
                        {selectedClient.hasExistingLawsuit ? (
                          <span>
                            <strong>Juicio Previo Iniciado</strong>
                            <div style={{ fontSize: '0.78rem', marginTop: '0.2rem' }}>
                              Expediente: <strong>{selectedClient.existingFileNumber || 'Por verificar'}</strong> • Juzgado: {selectedClient.existingCourt || 'Autoridad en turno'}
                            </div>
                          </span>
                        ) : (
                          <span style={{ color: '#047857' }}>
                            <strong>Sin litigio previo iniciado</strong> (Fase prejudicial, asesoría preventiva o demanda inicial).
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Ramas Legales Sugeridas */}
                  {selectedClient.suggestedAreas && selectedClient.suggestedAreas.length > 0 && (
                    <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>
                        Materias Aplicables:
                      </span>
                      {selectedClient.suggestedAreas.map((area) => (
                        <span
                          key={area}
                          style={{
                            fontSize: '0.72rem',
                            padding: '0.15rem 0.45rem',
                            borderRadius: '4px',
                            backgroundColor: '#E2E8F0',
                            color: '#334155',
                            fontWeight: 600
                          }}
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Historial de Visitas al Despacho (Timeline de Atención) */}
                <div className="card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
                      <Clock size={18} color="var(--color-primary)" />
                      <span>Historial de Visitas y Consultas en Despacho ({selectedClient.visits?.length || 1})</span>
                    </div>

                    <button
                      className="btn btn-secondary"
                      onClick={() => setIsAddingVisitOpen(true)}
                      style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}
                    >
                      <Plus size={13} /> Nueva Visita
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {(selectedClient.visits || [
                      {
                        id: 'vis_initial',
                        clientId: selectedClient.id,
                        visitNumber: 1,
                        date: selectedClient.createdAt.split('T')[0],
                        reason: `1ª Visita - ${selectedClient.initialDiagnosis}`,
                        summary: selectedClient.diagnosisNotes || 'Entrevista inicial con el cliente en el despacho. Se evaluó la viabilidad procesal.',
                        agreedSteps: selectedClient.hasExistingLawsuit
                          ? `Revisar expediente previo ${selectedClient.existingFileNumber || 'en juzgado'}.`
                          : 'Proyectar escrito o recabar documentación probatoria.',
                        createdAt: selectedClient.createdAt
                      }
                    ]).map((visit) => {
                      const isFirstVisit = visit.visitNumber === 1;
                      return (
                      <div
                        key={visit.id}
                        style={{
                          padding: '0.75rem',
                          border: '1px solid var(--color-border)',
                          borderRadius: '6px',
                          backgroundColor: '#FAFAFA',
                          position: 'relative',
                          borderLeft: isFirstVisit ? '3px solid #7C3AED' : '3px solid var(--color-accent)'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <span
                              style={{
                                padding: '0.15rem 0.4rem',
                                backgroundColor: isFirstVisit ? '#7C3AED' : 'var(--color-accent)',
                                color: '#FFFFFF',
                                borderRadius: '4px',
                                fontSize: '0.72rem',
                                fontWeight: 700
                              }}
                            >
                              {visit.visitNumber}ª Visita al Despacho
                            </span>
                            <strong style={{ fontSize: '0.88rem', color: 'var(--color-secondary)' }}>{visit.reason}</strong>
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                            📅 {visit.date}
                          </span>
                        </div>

                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text)', marginBottom: '0.35rem' }}>
                          <strong>Tratado en la sesión:</strong> {visit.summary}
                        </div>

                        <div style={{ fontSize: '0.78rem', color: '#166534', backgroundColor: '#F0FDF4', padding: '0.35rem 0.5rem', borderRadius: '4px' }}>
                          <strong>Acuerdos y Próximos Pasos:</strong> {visit.agreedSteps}
                        </div>
                      </div>
                    );
                  })}
                  </div>
                </div>

                {/* Casos Abiertos del Cliente */}
                <div className="card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
                      <Briefcase size={18} color="var(--color-primary)" />
                      <span>Casos Jurídicos del Cliente ({clientCases.length})</span>
                    </div>
                  </div>

                  {clientCases.length === 0 ? (
                    <div style={{ padding: '1rem', textAlign: 'center', backgroundColor: '#F8FAFC', borderRadius: '6px', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                      Este cliente aún no tiene casos jurídicos formalmente abiertos. Puedes abrir uno usando el botón superior <strong>+ Abrir Nuevo Caso</strong>.
                    </div>
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
                      {clientCases.map((c) => {
                        const files = legalFiles.filter((f) => f.caseId === c.id);
                        return (
                          <div
                            key={c.id}
                            style={{
                              padding: '0.75rem',
                              border: '1px solid var(--color-border)',
                              borderRadius: '6px',
                              backgroundColor: '#FFFFFF'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                              <strong style={{ fontSize: '0.9rem', color: 'var(--color-secondary)' }}>{c.title}</strong>
                              <span style={{ fontSize: '0.72rem', padding: '0.1rem 0.35rem', backgroundColor: '#E0E7FF', color: '#3730A3', borderRadius: '4px', fontWeight: 600 }}>
                                {c.legalArea}
                              </span>
                            </div>

                            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginBottom: '0.4rem' }}>
                              Apertura: {c.openingDate} • Estado: <strong>{c.status}</strong>
                            </div>

                            {c.initialSituation && (
                              <div style={{ fontSize: '0.75rem', color: 'var(--color-text)', marginBottom: '0.5rem' }}>
                                {c.initialSituation}
                              </div>
                            )}

                            <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '0.4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                              <span style={{ color: 'var(--color-text-muted)' }}>
                                📁 {files.length} {files.length === 1 ? 'expediente' : 'expedientes'}
                              </span>

                              <button
                                className="btn btn-secondary"
                                onClick={() => {
                                  setSelectedCaseId(c.id);
                                  setIsAddingFileOpen(true);
                                }}
                                style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem' }}
                              >
                                + Radicar Expediente
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                Selecciona un cliente de la lista o registra uno nuevo para comenzar la sesión de consulta.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Vista de Todos los Casos y Expedientes */
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '1.5rem' }}>
          {/* Lista de Casos */}
          <div className="card">
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Briefcase size={20} color="var(--color-primary)" />
                <span>Casos Registrados ({cases.length})</span>
              </div>
              <button className="btn btn-primary" onClick={() => setIsCreatingCaseOpen(true)} style={{ fontSize: '0.75rem', padding: '0.3rem 0.5rem' }}>
                <Plus size={13} /> Nuevo Caso
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {cases.map((c) => {
                const client = clients.find((cl) => cl.id === c.clientId);
                return (
                  <div
                    key={c.id}
                    onClick={() => setSelectedCaseId(c.id)}
                    style={{
                      padding: '0.85rem',
                      border: '1px solid',
                      borderColor: selectedCase?.id === c.id ? 'var(--color-primary)' : 'var(--color-border)',
                      borderRadius: '6px',
                      backgroundColor: selectedCase?.id === c.id ? '#EFF6FF' : 'var(--color-bg)',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <strong style={{ fontSize: '0.95rem' }}>{c.title}</strong>
                      <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.4rem', backgroundColor: '#E2E8F0', borderRadius: '4px' }}>
                        {c.legalArea}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      Cliente: <strong>{client?.fullName || 'Desconocido'}</strong>
                    </div>
                    {c.initialSituation && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text)', marginTop: '0.25rem' }}>
                        {c.initialSituation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detalle del Caso Seleccionado y Expedientes Asociados */}
          <div className="card">
            {selectedCase ? (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.2rem', color: 'var(--color-secondary)' }}>{selectedCase.title}</h2>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      Cliente: <strong>{clients.find((cl) => cl.id === selectedCase.clientId)?.fullName}</strong> • Apertura: {selectedCase.openingDate}
                    </span>
                  </div>
                  <button className="btn btn-secondary" onClick={() => setIsAddingFileOpen(true)} style={{ fontSize: '0.8rem' }}>
                    <Plus size={14} /> Asociar Expediente
                  </button>
                </div>

                {/* Lista de Expedientes Vinculados */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <h3 style={{ fontSize: '1rem', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <FolderOpen size={18} color="var(--color-primary)" /> Expedientes Radicados ({relatedFiles.length})
                  </h3>

                  {relatedFiles.length === 0 ? (
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
                      Este caso no tiene expedientes radicados ante juzgados todavía (fase prejudicial o consulta).
                    </p>
                  ) : (
                    relatedFiles.map((file) => (
                      <div
                        key={file.id}
                        style={{ padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: 'var(--color-bg)' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <strong style={{ fontSize: '0.9rem', color: 'var(--color-primary)' }}>Expediente: {file.fileNumber}</strong>
                          <span style={{ fontSize: '0.75rem', padding: '0.1rem 0.4rem', backgroundColor: '#ECFDF5', color: '#065F46', borderRadius: '4px', fontWeight: 600 }}>
                            {file.currentStage}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                          Autoridad: {file.courtAuthority}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <p style={{ color: 'var(--color-text-muted)' }}>Selecciona un caso para ver sus detalles y expedientes.</p>
            )}
          </div>
        </div>
      )}

      {/* Modal: Registro Rápido de Cliente en Consulta */}
      {isQuickRegisterClientOpen && (
        <div className="modal-overlay" onClick={() => setIsQuickRegisterClientOpen(false)}>
          <div className="modal-card" style={{ maxWidth: '650px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Alta de Cliente en Consulta Forense</h2>
              <button className="btn-icon" onClick={() => setIsQuickRegisterClientOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleQuickRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Nombre Completo o Razón Social *
                  </label>
                  <input
                    type="text"
                    required
                    value={quickFullName}
                    onChange={(e) => setQuickFullName(e.target.value)}
                    placeholder="Ej. Juan Pérez López o Inmobiliaria del Norte S.A."
                    style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Tipo de Persona
                  </label>
                  <select
                    value={quickPersonType}
                    onChange={(e) => setQuickPersonType(e.target.value as PersonType)}
                    style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                  >
                    <option value="Física">Persona Física</option>
                    <option value="Moral">Persona Moral</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>RFC</label>
                  <input
                    type="text"
                    value={quickRfc}
                    onChange={(e) => setQuickRfc(e.target.value.toUpperCase())}
                    placeholder="RFC (opcional)"
                    style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>Teléfono</label>
                  <input
                    type="text"
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value)}
                    placeholder="Teléfono móvil / oficina"
                    style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>Correo</label>
                  <input
                    type="email"
                    value={quickEmail}
                    onChange={(e) => setQuickEmail(e.target.value)}
                    placeholder="correo@cliente.com"
                    style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>Domicilio Procesal / Particular</label>
                <input
                  type="text"
                  value={quickAddress}
                  onChange={(e) => setQuickAddress(e.target.value)}
                  placeholder="Calle, Número, Colonia, Ciudad, Estado, C.P."
                  style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              {/* Litigio Previo Checkbox */}
              <div style={{ padding: '0.75rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                  <input
                    type="checkbox"
                    checked={quickHasLawsuit}
                    onChange={(e) => setQuickHasLawsuit(e.target.checked)}
                  />
                  <span>¿El cliente ya tiene un juicio o expediente judicial iniciado?</span>
                </label>

                {quickHasLawsuit && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <input
                      type="text"
                      placeholder="Número de Expediente (Ej. 520/2026)"
                      value={quickFileNumber}
                      onChange={(e) => setQuickFileNumber(e.target.value)}
                      style={{ padding: '0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.8rem' }}
                    />
                    <input
                      type="text"
                      placeholder="Juzgado / Autoridad (Ej. Juzgado 3° Civil)"
                      value={quickCourt}
                      onChange={(e) => setQuickCourt(e.target.value)}
                      style={{ padding: '0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.8rem' }}
                    />
                  </div>
                )}
              </div>

              {/* Materias Legales */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    Materias Legales Atribuibles al Contexto:
                  </label>
                  {!isAddingCustomArea && (
                    <button
                      type="button"
                      onClick={() => setIsAddingCustomArea(true)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-primary)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        padding: '0.1rem 0.35rem',
                        borderRadius: '4px'
                      }}
                      title="Agregar nueva materia legal personalizada"
                    >
                      <Plus size={13} /> Crear nueva
                    </button>
                  )}
                </div>

                {/* Formulario / Input inline para Crear Nueva Materia */}
                {isAddingCustomArea && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      marginBottom: '0.5rem',
                      padding: '0.4rem',
                      backgroundColor: '#EFF6FF',
                      borderRadius: '6px',
                      border: '1px solid #BFDBFE'
                    }}
                  >
                    <input
                      type="text"
                      autoFocus
                      placeholder="Nombre de la nueva materia (Ej. Agrario, Ambiental, Fiscal)..."
                      value={newCustomAreaName}
                      onChange={(e) => setNewCustomAreaName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomArea();
                        } else if (e.key === 'Escape') {
                          setIsAddingCustomArea(false);
                          setNewCustomAreaName('');
                        }
                      }}
                      style={{
                        flex: 1,
                        padding: '0.3rem 0.5rem',
                        fontSize: '0.78rem',
                        border: '1px solid var(--color-border)',
                        borderRadius: '4px',
                        backgroundColor: '#FFFFFF'
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleAddCustomArea()}
                      style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}
                    >
                      Guardar
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setIsAddingCustomArea(false);
                        setNewCustomAreaName('');
                      }}
                      style={{ fontSize: '0.75rem', padding: '0.3rem 0.5rem' }}
                    >
                      Cancelar
                    </button>
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {allLegalAreas.map((area) => {
                    const isSelected = quickSelectedAreas.includes(area);
                    const isCustom = customLegalAreas.includes(area);

                    return (
                      <div
                        key={area}
                        onClick={() => toggleLegalArea(area)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          border: isSelected ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                          backgroundColor: isSelected ? '#EFF6FF' : '#FFFFFF',
                          color: isSelected ? 'var(--color-primary)' : 'var(--color-text)',
                          fontWeight: isSelected ? 700 : 500,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <span>{isSelected ? '✓ ' : '+ '} {area}</span>

                        {/* Botón de eliminar solo para materias creadas por el usuario */}
                        {isCustom && (
                          <span
                            onClick={(e) => handleDeleteCustomArea(area, e)}
                            title="Eliminar materia personalizada"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '14px',
                              height: '14px',
                              borderRadius: '50%',
                              backgroundColor: '#FEE2E2',
                              color: '#DC2626',
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              marginLeft: '0.2rem',
                              cursor: 'pointer'
                            }}
                          >
                            ✕
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>


              {/* Diagnóstico Inicial */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Diagnóstico Inicial del Caso
                </label>
                <select
                  value={quickInitialDiagnosis}
                  onChange={(e) => setQuickInitialDiagnosis(e.target.value as InitialDiagnosisType)}
                  style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                >
                  <option value="Consulta preventiva">Consulta preventiva</option>
                  <option value="Sin procedimiento iniciado">Sin procedimiento iniciado</option>
                  <option value="Procedimiento por iniciar">Procedimiento por iniciar</option>
                  <option value="Procedimiento ya iniciado">Procedimiento ya iniciado</option>
                  <option value="Juicio existente">Juicio existente</option>
                  <option value="Problema administrativo">Problema administrativo</option>
                  <option value="Otro estado inicial">Otro estado inicial</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>Notas de la Consulta / Diagnóstico</label>
                <textarea
                  value={quickNotes}
                  onChange={(e) => setQuickNotes(e.target.value)}
                  rows={2}
                  placeholder="Resumen de los hechos narrados por el cliente..."
                  style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              <div className="modal-actions" style={{ marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsQuickRegisterClientOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Registrar Cliente & Diagnóstico</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Registrar Nueva Visita */}
      {isAddingVisitOpen && selectedClient && (
        <div className="modal-overlay" onClick={() => setIsAddingVisitOpen(false)}>
          <div className="modal-card" style={{ maxWidth: '550px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Registrar Visita al Despacho: {selectedClient.fullName}</h2>
              <button className="btn-icon" onClick={() => setIsAddingVisitOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleAddVisitSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Motivo de la Visita *
                </label>
                <input
                  type="text"
                  required
                  value={visitReason}
                  onChange={(e) => setVisitReason(e.target.value)}
                  placeholder="Ej. Revisión de contestación de demanda / firma de escrito"
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Resumen de lo Tratado en la Sesión *
                </label>
                <textarea
                  required
                  rows={3}
                  value={visitSummary}
                  onChange={(e) => setVisitSummary(e.target.value)}
                  placeholder="Puntos discutidos con el cliente, aclaraciones probatorias o acuerdos de honorarios..."
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Acuerdos y Próximos Pasos Procesales
                </label>
                <input
                  type="text"
                  value={visitAgreedSteps}
                  onChange={(e) => setVisitAgreedSteps(e.target.value)}
                  placeholder="Ej. Cliente entregará escrituras notariales el próximo lunes."
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              {clientCases.length > 0 && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Vincular al Caso (Opcional)
                  </label>
                  <select
                    value={visitRelatedCaseId}
                    onChange={(e) => setVisitRelatedCaseId(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                  >
                    <option value="">-- Sin caso específico --</option>
                    {clientCases.map((c) => (
                      <option key={c.id} value={c.id}>{c.title} ({c.legalArea})</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsAddingVisitOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Registrar Visita</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Apertura de Caso */}
      {isCreatingCaseOpen && selectedClient && (
        <div className="modal-overlay" onClick={() => setIsCreatingCaseOpen(false)}>
          <div className="modal-card" style={{ maxWidth: '550px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Apertura de Caso para: {selectedClient.fullName}</h2>
              <button className="btn-icon" onClick={() => setIsCreatingCaseOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleCreateCaseSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Título del Caso *
                </label>
                <input
                  type="text"
                  required
                  value={caseTitle}
                  onChange={(e) => setCaseTitle(e.target.value)}
                  placeholder="Ej. Juicio Ejecutivo Mercantil vs Corporación ABC"
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Materia Legal
                </label>
                <select
                  value={caseLegalArea}
                  onChange={(e) => setCaseLegalArea(e.target.value as MexicanLegalArea)}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                >
                  {allLegalAreas.map((area) => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>

              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Situación Inicial / Resumen
                </label>
                <textarea
                  rows={3}
                  value={caseSituation}
                  onChange={(e) => setCaseSituation(e.target.value)}
                  placeholder="Breve narración de la causa de pedir, monto reclamado o controversia..."
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsCreatingCaseOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Crear Caso</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Radicar Expediente Judicial */}
      {isAddingFileOpen && selectedCase && (
        <div className="modal-overlay" onClick={() => setIsAddingFileOpen(false)}>
          <div className="modal-card" style={{ maxWidth: '550px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Radicar Expediente Procesal</h2>
              <button className="btn-icon" onClick={() => setIsAddingFileOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleAddFileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                Caso: <strong>{selectedCase.title}</strong>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Número de Expediente *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. 1024/2026 ó 452/2026-III"
                  value={fileNumber}
                  onChange={(e) => setFileNumber(e.target.value)}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Juzgado / Autoridad Jurisdiccional *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Juzgado Quinto de Jurisdicción Concurrente del Primer Distrito"
                  value={courtAuthority}
                  onChange={(e) => setCourtAuthority(e.target.value)}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Tipo de Juicio / Vía
                  </label>
                  <input
                    type="text"
                    value={procedureType}
                    onChange={(e) => setProcedureType(e.target.value)}
                    placeholder="Ej. Juicio Oral Mercantil"
                    style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Etapa Procesal Actual
                  </label>
                  <select
                    value={currentStage}
                    onChange={(e) => setCurrentStage(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                  >
                    <option value="Demanda / Emplazamiento">Demanda / Emplazamiento</option>
                    <option value="Contestación / Fijación de Litis">Contestación / Fijación de Litis</option>
                    <option value="Ofrecimiento / Desahogo de Pruebas">Ofrecimiento / Desahogo de Pruebas</option>
                    <option value="Audiencia de Juicio / Alegatos">Audiencia de Juicio / Alegatos</option>
                    <option value="Sentencia Definitiva">Sentencia Definitiva</option>
                    <option value="Recurso de Apelación">Recurso de Apelación</option>
                    <option value="Juicio de Amparo">Juicio de Amparo</option>
                    <option value="Ejecución de Sentencia">Ejecución de Sentencia</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsAddingFileOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Radicar Expediente</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Editar Datos del Cliente */}
      {isEditingClientOpen && editingClient && (
        <div className="modal-overlay" onClick={() => setIsEditingClientOpen(false)}>
          <div className="modal-card" style={{ maxWidth: '650px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Editar Datos del Cliente</h2>
              <button className="btn-icon" onClick={() => setIsEditingClientOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleUpdateClientSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Nombre Completo o Razón Social *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFullName}
                    onChange={(e) => setEditFullName(e.target.value)}
                    placeholder="Ej. Juan Pérez López o Inmobiliaria del Norte S.A."
                    style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Tipo de Persona
                  </label>
                  <select
                    value={editPersonType}
                    onChange={(e) => setEditPersonType(e.target.value as PersonType)}
                    style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                  >
                    <option value="Física">Persona Física</option>
                    <option value="Moral">Persona Moral</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>RFC</label>
                  <input
                    type="text"
                    value={editRfc}
                    onChange={(e) => setEditRfc(e.target.value.toUpperCase())}
                    placeholder="RFC (opcional)"
                    style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>Teléfono</label>
                  <input
                    type="text"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    placeholder="Teléfono móvil / oficina"
                    style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>Correo</label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    placeholder="correo@cliente.com"
                    style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>Domicilio Procesal / Particular</label>
                <input
                  type="text"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  placeholder="Calle, Número, Colonia, Ciudad, Estado, C.P."
                  style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              {/* Litigio Previo Checkbox */}
              <div style={{ padding: '0.75rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                  <input
                    type="checkbox"
                    checked={editHasLawsuit}
                    onChange={(e) => setEditHasLawsuit(e.target.checked)}
                  />
                  <span>¿El cliente ya tiene un juicio o expediente judicial iniciado?</span>
                </label>

                {editHasLawsuit && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <input
                      type="text"
                      placeholder="Número de Expediente (Ej. 520/2026)"
                      value={editFileNumber}
                      onChange={(e) => setEditFileNumber(e.target.value)}
                      style={{ padding: '0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.8rem' }}
                    />
                    <input
                      type="text"
                      placeholder="Juzgado / Autoridad (Ej. Juzgado 3° Civil)"
                      value={editCourt}
                      onChange={(e) => setEditCourt(e.target.value)}
                      style={{ padding: '0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.8rem' }}
                    />
                  </div>
                )}
              </div>

              {/* Materias Legales */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    Materias Legales Atribuibles:
                  </label>
                  {!isAddingEditCustomArea && (
                    <button
                      type="button"
                      onClick={() => setIsAddingEditCustomArea(true)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-primary)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        padding: '0.1rem 0.35rem',
                        borderRadius: '4px'
                      }}
                      title="Agregar nueva materia legal personalizada"
                    >
                      <Plus size={13} /> Crear nueva
                    </button>
                  )}
                </div>

                {/* Formulario / Input inline para Crear Nueva Materia */}
                {isAddingEditCustomArea && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      marginBottom: '0.5rem',
                      padding: '0.4rem',
                      backgroundColor: '#EFF6FF',
                      borderRadius: '6px',
                      border: '1px solid #BFDBFE'
                    }}
                  >
                    <input
                      type="text"
                      autoFocus
                      placeholder="Nombre de la nueva materia..."
                      value={newEditCustomAreaName}
                      onChange={(e) => setNewEditCustomAreaName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddEditCustomArea();
                        } else if (e.key === 'Escape') {
                          setIsAddingEditCustomArea(false);
                          setNewEditCustomAreaName('');
                        }
                      }}
                      style={{
                        flex: 1,
                        padding: '0.3rem 0.5rem',
                        fontSize: '0.78rem',
                        border: '1px solid var(--color-border)',
                        borderRadius: '4px',
                        backgroundColor: '#FFFFFF'
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleAddEditCustomArea()}
                      style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}
                    >
                      Guardar
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setIsAddingEditCustomArea(false);
                        setNewEditCustomAreaName('');
                      }}
                      style={{ fontSize: '0.75rem', padding: '0.3rem 0.5rem' }}
                    >
                      Cancelar
                    </button>
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {allLegalAreas.map((area) => {
                    const isSelected = editSelectedAreas.includes(area);
                    const isCustom = customLegalAreas.includes(area);

                    return (
                      <div
                        key={area}
                        onClick={() => toggleEditLegalArea(area)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          border: isSelected ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                          backgroundColor: isSelected ? '#EFF6FF' : '#FFFFFF',
                          color: isSelected ? 'var(--color-primary)' : 'var(--color-text)',
                          fontWeight: isSelected ? 700 : 500,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <span>{isSelected ? '✓ ' : '+ '} {area}</span>

                        {isCustom && (
                          <span
                            onClick={(e) => handleDeleteCustomArea(area, e)}
                            title="Eliminar materia personalizada"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '14px',
                              height: '14px',
                              borderRadius: '50%',
                              backgroundColor: '#FEE2E2',
                              color: '#DC2626',
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              marginLeft: '0.2rem',
                              cursor: 'pointer'
                            }}
                          >
                            ✕
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Diagnóstico Inicial */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Diagnóstico Inicial del Caso
                </label>
                <select
                  value={editInitialDiagnosis}
                  onChange={(e) => setEditInitialDiagnosis(e.target.value as InitialDiagnosisType)}
                  style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                >
                  <option value="Consulta preventiva">Consulta preventiva</option>
                  <option value="Sin procedimiento iniciado">Sin procedimiento iniciado</option>
                  <option value="Procedimiento por iniciar">Procedimiento por iniciar</option>
                  <option value="Procedimiento ya iniciado">Procedimiento ya iniciado</option>
                  <option value="Juicio existente">Juicio existente</option>
                  <option value="Problema administrativo">Problema administrativo</option>
                  <option value="Otro estado inicial">Otro estado inicial</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>Notas de la Consulta / Diagnóstico</label>
                <textarea
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  rows={2}
                  placeholder="Resumen de los hechos narrados por el cliente..."
                  style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>

              <div className="modal-actions" style={{ marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsEditingClientOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Guardar Cambios</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Eliminación de Cliente en 2 Pasos (Estilo GitHub) */}
      {clientToDelete && (
        <div className="modal-overlay" onClick={() => setClientToDelete(null)}>
          <div
            className="modal-card"
            style={{ maxWidth: '500px', width: '95%', borderTop: '4px solid #DC2626' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 style={{ color: '#DC2626', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <AlertTriangle size={20} color="#DC2626" />
                {deleteStep === 1 ? '¿Eliminar Cliente?' : 'Confirmación de Seguridad (Paso 2)'}
              </h2>
              <button className="btn-icon" onClick={() => setClientToDelete(null)}>✕</button>
            </div>

            {deleteStep === 1 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div
                  style={{
                    padding: '0.85rem',
                    backgroundColor: '#FEF2F2',
                    border: '1px solid #FECACA',
                    borderRadius: '6px',
                    color: '#991B1B',
                    fontSize: '0.85rem',
                    lineHeight: '1.4'
                  }}
                >
                  <p style={{ margin: 0, marginBottom: '0.5rem' }}>
                    Estás a punto de eliminar permanentemente a:
                  </p>
                  <p style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#7F1D1D' }}>
                    {clientToDelete.fullName} ({clientToDelete.personType || 'Física'})
                  </p>
                </div>

                <p style={{ fontSize: '0.83rem', color: 'var(--color-text)', margin: 0 }}>
                  Esta acción no se puede deshacer. Se removerá al cliente y su ficha de atención del directorio del despacho.
                </p>

                {/* Listado de Casos Relacionados que se eliminarán */}
                {casesToDelete.length > 0 ? (
                  <div
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#FFFBEB',
                      border: '1px solid #FCD34D',
                      borderRadius: '6px',
                      fontSize: '0.82rem'
                    }}
                  >
                    <strong style={{ color: '#92400E', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.4rem' }}>
                      <AlertTriangle size={15} color="#B45309" />
                      También se eliminarán los siguientes {casesToDelete.length} caso(s) judicial(es) asociado(s):
                    </strong>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '140px', overflowY: 'auto' }}>
                      {casesToDelete.map((c) => {
                        const filesCount = legalFiles.filter((f) => f.caseId === c.id).length;
                        return (
                          <div
                            key={c.id}
                            style={{
                              padding: '0.35rem 0.5rem',
                              backgroundColor: '#FFFFFF',
                              border: '1px solid #FDE68A',
                              borderRadius: '4px',
                              fontSize: '0.78rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between'
                            }}
                          >
                            <span style={{ fontWeight: 600, color: '#78350F' }}>
                              💼 {c.title}
                            </span>
                            <span style={{ fontSize: '0.72rem', color: '#B45309' }}>
                              {c.legalArea} {filesCount > 0 && `• ${filesCount} exp.`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      padding: '0.5rem 0.75rem',
                      backgroundColor: '#F8FAFC',
                      border: '1px solid var(--color-border)',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      color: 'var(--color-text-muted)'
                    }}
                  >
                    ℹ️ Este cliente no tiene casos judiciales abiertos que eliminar.
                  </div>
                )}

                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: 0 }}>
                  ¿Deseas continuar hacia la confirmación definitiva?
                </p>

                <div className="modal-actions" style={{ marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setClientToDelete(null)}
                  >
                    No, Cancelar
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setDeleteStep(2)}
                    style={{ backgroundColor: '#DC2626', color: '#FFFFFF', fontWeight: 600 }}
                  >
                    Sí, Continuar (Paso 1 de 2) →
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div
                  style={{
                    padding: '0.75rem 0.85rem',
                    backgroundColor: '#FEF2F2',
                    border: '1px solid #FCA5A5',
                    borderRadius: '6px',
                    color: '#991B1B',
                    fontSize: '0.82rem',
                    lineHeight: '1.4'
                  }}
                >
                  Para confirmar la eliminación definitiva del cliente {casesToDelete.length > 0 && `y sus ${casesToDelete.length} caso(s) asociados`}, escribe exactamente el nombre del cliente a continuación:
                </div>

                <div
                  style={{
                    padding: '0.6rem 0.75rem',
                    backgroundColor: '#F3F4F6',
                    border: '1px dashed #9CA3AF',
                    borderRadius: '6px',
                    textAlign: 'center',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    color: '#1F2937',
                    userSelect: 'all'
                  }}
                >
                  {clientToDelete.fullName}
                </div>

                <div>
                  <input
                    type="text"
                    autoFocus
                    placeholder="Escribe el nombre exacto aquí..."
                    value={deleteConfirmText}
                    onChange={(e) => setDeleteConfirmText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && deleteConfirmText.trim() === clientToDelete.fullName.trim()) {
                        e.preventDefault();
                        handleConfirmDeleteClient();
                      }
                    }}
                    style={{
                      width: '100%',
                      padding: '0.55rem',
                      border: deleteConfirmText.trim() === clientToDelete.fullName.trim() ? '2px solid #059669' : '1px solid #DC2626',
                      borderRadius: '6px',
                      fontSize: '0.85rem'
                    }}
                  />
                  <div style={{ marginTop: '0.35rem' }}>
                    {deleteConfirmText.trim() === clientToDelete.fullName.trim() ? (
                      <span style={{ color: '#059669', fontSize: '0.75rem', fontWeight: 700 }}>
                        ✓ Confirmación correcta. Botón de eliminación desbloqueado.
                      </span>
                    ) : (
                      <span style={{ color: '#DC2626', fontSize: '0.75rem' }}>
                        Debes escribir exactamente <strong>"{clientToDelete.fullName}"</strong>
                      </span>
                    )}
                  </div>
                </div>

                <div className="modal-actions" style={{ marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setDeleteStep(1);
                      setDeleteConfirmText('');
                    }}
                  >
                    ← Volver
                  </button>
                  <button
                    type="button"
                    disabled={deleteConfirmText.trim() !== clientToDelete.fullName.trim()}
                    onClick={handleConfirmDeleteClient}
                    className="btn"
                    style={{
                      backgroundColor: deleteConfirmText.trim() === clientToDelete.fullName.trim() ? '#DC2626' : '#9CA3AF',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      cursor: deleteConfirmText.trim() === clientToDelete.fullName.trim() ? 'pointer' : 'not-allowed',
                      opacity: deleteConfirmText.trim() === clientToDelete.fullName.trim() ? 1 : 0.6
                    }}
                  >
                    Entiendo las consecuencias, eliminar cliente {casesToDelete.length > 0 && `y ${casesToDelete.length} caso(s)`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
