import React, { useState, useEffect } from 'react';
import {
  Save,
  Lock,
  Printer,
  Sparkles,
  Pencil,
  BookOpen,
  Plus,
  UserCheck,
  UserPlus,
  Briefcase,
  ShieldAlert,
  FileText,
  GripVertical,
  Edit2,
  Trash2,
  Tag,
  CheckCircle2,
  Landmark,
  AlignRight,
  AlignLeft,
  BookmarkPlus,
  Stamp,
  FileSpreadsheet,
  Eye,
  EyeOff,
  Layers
} from 'lucide-react';
import { Document, Variable, Case, Lawyer, Client, LegalSection, HeaderElement, DocumentLogoConfig, DocumentWatermarkConfig, SectionTemplate, DocumentFullTemplate, PromotionType } from '../../domain/Entities';
import { VariableEngine } from '../../application/VariableEngine';
import { PREDEFINED_LEGAL_SECTIONS, PredefinedSectionTemplate } from '../../domain/PredefinedSections';
import { SectionModal } from './SectionModal';
import { HeaderEditModal } from './HeaderEditModal';
import { BrandingModal } from './BrandingModal';
import { SectionTemplatesModal } from './SectionTemplatesModal';
import { DocumentTemplatesModal } from './DocumentTemplatesModal';

export type PaperSize = 'carta' | 'oficio' | 'a4';

const PROMOTION_TYPES: PromotionType[] = [
  'Demanda Inicial',
  'Contestación de Demanda',
  'Ofrecimiento de Pruebas',
  'Alegatos',
  'Recurso de Apelación',
  'Recurso de Revocación',
  'Juicio de Amparo Indirecto',
  'Promoción de Término / Impulso',
  'Convenio Transaccional',
  'Solicitud de Copias / Desahogo',
  'Otro Escrito Judicial'
];

interface EditorViewProps {
  documents: Document[];
  variables: Variable[];
  cases: Case[];
  clients: Client[];
  principalLawyer: Lawyer | null;
  customDocumentTemplates?: DocumentFullTemplate[];
  selectedDocumentId?: string;
  onSelectDocumentId?: (id: string) => void;
  onSaveDocument: (doc: Document) => Promise<void>;
  onFreezeDocument: (docId: string) => Promise<void>;
  onCreateNewDocument: (title: string, caseId?: string) => Promise<void>;
  onSaveAsCustomTemplate?: (name: string, description: string, legalArea: string) => Promise<void>;
  onDeleteCustomTemplate?: (templateId: string) => Promise<void>;
  onOpenLawyerModal: () => void;
  onOpenClientModal: () => void;
  onOpenCaseModal: () => void;
}

export const EditorView: React.FC<EditorViewProps> = ({
  documents,
  variables,
  cases,
  clients,
  principalLawyer,
  customDocumentTemplates = [],
  selectedDocumentId,
  onSelectDocumentId,
  onSaveDocument,
  onFreezeDocument,
  onCreateNewDocument,
  onSaveAsCustomTemplate,
  onDeleteCustomTemplate,
  onOpenLawyerModal,
  onOpenClientModal,
  onOpenCaseModal
}) => {
  const isLocked = !principalLawyer;

  const [selectedDocId, setSelectedDocId] = useState<string>(selectedDocumentId || documents[0]?.id || '');
  const [currentDoc, setCurrentDoc] = useState<Document | null>(() => {
    if (selectedDocumentId) {
      return documents.find((d) => d.id === selectedDocumentId) || documents[0] || null;
    }
    return documents[0] || null;
  });

  // Sincronizar cuando cambia selectedDocumentId desde afuera (ej. desde el histórico)
  useEffect(() => {
    if (selectedDocumentId) {
      setSelectedDocId(selectedDocumentId);
      const found = documents.find((d) => d.id === selectedDocumentId);
      if (found) setCurrentDoc({ ...found });
    }
  }, [selectedDocumentId]);

  // Modos de Vista: Modo Edición (Lápiz) vs Modo Lectura (Libro con Lentes)
  const [viewMode, setViewMode] = useState<'edit' | 'read'>('read');

  // Tamaño de Papel Forense Mexicano
  const [paperSize, setPaperSize] = useState<PaperSize>('carta');

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [saveMessage, setSaveMessage] = useState<string>('');
  const [isCreatingDoc, setIsCreatingDoc] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');

  // Modales
  const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<LegalSection | null>(null);
  const [isNewSection, setIsNewSection] = useState(false);

  const [isHeaderModalOpen, setIsHeaderModalOpen] = useState(false);
  const [editingHeaderElement, setEditingHeaderElement] = useState<HeaderElement | null>(null);

  const [isBrandingModalOpen, setIsBrandingModalOpen] = useState(false);
  const [isSectionTemplatesModalOpen, setIsSectionTemplatesModalOpen] = useState(false);
  const [sectionForTemplates, setSectionForTemplates] = useState<LegalSection | null>(null);

  const [isDocTemplatesModalOpen, setIsDocTemplatesModalOpen] = useState(false);

  // Drag and Drop
  const [draggedSectionIndex, setDraggedSectionIndex] = useState<number | null>(null);
  const [draggedHeaderIndex, setDraggedHeaderIndex] = useState<number | null>(null);


  const handleSaveBranding = (branding: { logo?: DocumentLogoConfig; watermark?: DocumentWatermarkConfig }) => {
    if (!currentDoc) return;
    const updatedDoc = {
      ...currentDoc,
      logo: branding.logo,
      watermark: branding.watermark
    };
    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
    setSaveMessage('Identidad visual actualizada.');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleToggleSectionVisibility = (sectionId: string) => {
    if (!currentDoc || !currentDoc.sections) return;
    const updated = currentDoc.sections.map((s) =>
      s.id === sectionId ? { ...s, enabled: s.enabled === false ? true : false } : s
    );
    const updatedDoc = { ...currentDoc, sections: updated };
    updatedDoc.content = composeFullDocument(updatedDoc);
    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
  };

  const handleOpenSectionTemplates = (section: LegalSection) => {
    setSectionForTemplates(section);
    setIsSectionTemplatesModalOpen(true);
  };

  const handleApplySectionTemplate = (content: string) => {
    if (!currentDoc || !sectionForTemplates || !currentDoc.sections) return;
    const updated = currentDoc.sections.map((s) =>
      s.id === sectionForTemplates.id ? { ...s, content } : s
    );
    const updatedDoc = { ...currentDoc, sections: updated };
    updatedDoc.content = composeFullDocument(updatedDoc);
    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
    setSaveMessage(`Plantilla aplicada a "${sectionForTemplates.title}".`);
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSaveNewSectionTemplate = (templateName: string, templateContent: string) => {
    if (!currentDoc || !sectionForTemplates || !currentDoc.sections) return;
    const newTpl: SectionTemplate = {
      id: 'tpl_' + Date.now(),
      name: templateName,
      content: templateContent,
      createdAt: new Date().toISOString()
    };
    const currentTemplates = sectionForTemplates.templates ? [...sectionForTemplates.templates] : [];
    const updatedTemplates = [...currentTemplates, newTpl];
    const updatedSection = { ...sectionForTemplates, templates: updatedTemplates };

    const updated = currentDoc.sections.map((s) =>
      s.id === sectionForTemplates.id ? updatedSection : s
    );
    const updatedDoc = { ...currentDoc, sections: updated };
    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
    setSectionForTemplates(updatedSection);
    setSaveMessage(`Plantilla "${templateName}" guardada.`);
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleDeleteSectionTemplate = (templateId: string) => {
    if (!currentDoc || !sectionForTemplates || !currentDoc.sections) return;
    const currentTemplates = sectionForTemplates.templates ? [...sectionForTemplates.templates] : [];
    const updatedTemplates = currentTemplates.filter((t) => t.id !== templateId);
    const updatedSection = { ...sectionForTemplates, templates: updatedTemplates };

    const updated = currentDoc.sections.map((s) =>
      s.id === sectionForTemplates.id ? updatedSection : s
    );
    const updatedDoc = { ...currentDoc, sections: updated };
    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
    setSectionForTemplates(updatedSection);
  };

  const handleApplyFullDocumentTemplate = (template: DocumentFullTemplate) => {
    if (!currentDoc) return;
    const updatedDoc: Document = {
      ...currentDoc,
      headerElements: template.headerElements.map((h) => ({ ...h })),
      sections: template.sections.map((s) => ({ ...s, templates: s.templates ? [...s.templates] : [] })),
      updatedAt: new Date().toISOString()
    };
    updatedDoc.content = composeFullDocument(updatedDoc);
    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
    setIsDocTemplatesModalOpen(false);
    setSaveMessage(`Modelo "${template.name}" aplicado al escrito.`);
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleCaseChange = (value: string) => {
    if (!currentDoc) return;
    if (value === '__general__') {
      const updated: Document = { ...currentDoc, caseId: undefined, isGeneral: true, updatedAt: new Date().toISOString() };
      setCurrentDoc(updated);
      onSaveDocument(updated);
    } else {
      const foundCase = cases.find((c) => c.id === value);
      const updated: Document = {
        ...currentDoc,
        caseId: value,
        clientId: foundCase?.clientId || currentDoc.clientId,
        isGeneral: false,
        updatedAt: new Date().toISOString()
      };
      setCurrentDoc(updated);
      onSaveDocument(updated);
    }
  };

  const handleClientChange = (clientId: string) => {
    if (!currentDoc) return;
    const updated: Document = {
      ...currentDoc,
      clientId: clientId || undefined,
      updatedAt: new Date().toISOString()
    };
    setCurrentDoc(updated);
    onSaveDocument(updated);
  };

  const handlePromotionTypeChange = (promo: PromotionType) => {
    if (!currentDoc) return;
    const updated: Document = { ...currentDoc, promotionType: promo, updatedAt: new Date().toISOString() };
    setCurrentDoc(updated);
    onSaveDocument(updated);
  };


  useEffect(() => {
    if (documents.length > 0) {
      const found = documents.find((d) => d.id === selectedDocId) || documents[0];
      setCurrentDoc({ ...found });
      if (!selectedDocId) setSelectedDocId(found.id);
    } else {
      setCurrentDoc(null);
    }
  }, [selectedDocId, documents]);

  // Encabezados por defecto con estándar forense mexicano
  const defaultHeaderElements: HeaderElement[] = [
    {
      id: 'hdr_01',
      type: 'rubro',
      title: 'Rubro Forense (Derecha)',
      content: 'EXPEDIENTE: {{expediente}}\nACTOR: {{actor}}\nDEMANDADO: {{demandado}}\nJUICIO: {{juicio}}',
      enabled: true,
      order: 1
    },
    {
      id: 'hdr_02',
      type: 'autoridad',
      title: 'Destinatario / Autoridad (Izquierda)',
      content: 'C. JUEZ DE LO MERCANTIL EN TURNO\nDEL PRIMER DISTRITO JUDICIAL DEL ESTADO\nP R E S E N T E .',
      enabled: true,
      order: 2
    },
    {
      id: 'hdr_03',
      type: 'comparecencia',
      title: 'Quién Escribe / Comparecencia',
      content: '{{demandado}}, por conducto de mi apoderado legal {{abogado}}, con cédula profesional {{cedula}}, señalando como domicilio para oír y recibir toda clase de notificaciones el ubicado en {{despacho}}, respetuosamente comparezco a exponer:',
      enabled: true,
      order: 3
    }
  ];

  const headerElementsList: HeaderElement[] =
    currentDoc?.headerElements && currentDoc.headerElements.length > 0
      ? [...currentDoc.headerElements].sort((a, b) => a.order - b.order)
      : defaultHeaderElements;

  // Componer el texto completo del documento para almacenamiento
  const composeFullDocument = (doc: Document): string => {
    const parts: string[] = [];
    const hdrs = doc.headerElements && doc.headerElements.length > 0 ? doc.headerElements : defaultHeaderElements;
    const sortedHdrs = [...hdrs].sort((a, b) => a.order - b.order);

    for (const h of sortedHdrs) {
      if (h.enabled && h.content) {
        parts.push(h.content);
      }
    }

    if (doc.sections && doc.sections.length > 0) {
      const sortedSecs = [...doc.sections].sort((a, b) => a.order - b.order);
      for (const s of sortedSecs) {
        if (s.enabled !== false && s.content) {
          parts.push(`${s.title}\n${s.content}`);
        }
      }
    }

    return parts.join('\n\n');
  };

  const handleContentChange = (newContent: string) => {
    if (isLocked || !currentDoc || currentDoc.isFrozen || viewMode !== 'edit') return;
    setCurrentDoc({ ...currentDoc, content: newContent });
  };

  const handleSave = async () => {
    if (isLocked || !currentDoc) return;
    await onSaveDocument(currentDoc);
    setSaveMessage('Documento guardado.');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleFreeze = async () => {
    if (isLocked || !currentDoc) return;
    if (confirm('¿Deseas presentar y congelar este escrito? Las variables quedarán resueltas e inmutables en un snapshot histórico.')) {
      await onFreezeDocument(currentDoc.id);
      setSaveMessage('Snapshot histórico congelado.');
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  const handleCreateDocSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle.trim()) return;
    await onCreateNewDocument(newDocTitle.trim());
    setNewDocTitle('');
    setIsCreatingDoc(false);
  };

  // Drag and Drop para Encabezado (Destinatario)
  const handleHeaderDragStart = (index: number) => {
    setDraggedHeaderIndex(index);
  };

  const handleHeaderDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleHeaderDrop = (targetIndex: number) => {
    if (draggedHeaderIndex === null || !currentDoc) return;
    const currentList = [...headerElementsList];
    const [draggedItem] = currentList.splice(draggedHeaderIndex, 1);
    currentList.splice(targetIndex, 0, draggedItem);

    const reordered = currentList.map((h, idx) => ({ ...h, order: idx + 1 }));
    const updatedDoc = { ...currentDoc, headerElements: reordered };
    updatedDoc.content = composeFullDocument(updatedDoc);

    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
    setDraggedHeaderIndex(null);
  };

  const handleToggleHeaderElement = (elementId: string) => {
    if (!currentDoc) return;
    const currentList = [...headerElementsList];
    const updated = currentList.map((h) => (h.id === elementId ? { ...h, enabled: !h.enabled } : h));
    const updatedDoc = { ...currentDoc, headerElements: updated };
    updatedDoc.content = composeFullDocument(updatedDoc);

    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
  };

  const handleOpenHeaderEdit = (element: HeaderElement) => {
    setEditingHeaderElement(element);
    setIsHeaderModalOpen(true);
  };

  const handleSaveHeaderElement = (element: HeaderElement) => {
    if (!currentDoc) return;
    const currentList = [...headerElementsList];
    const updated = currentList.map((h) => (h.id === element.id ? element : h));
    const updatedDoc = { ...currentDoc, headerElements: updated };
    updatedDoc.content = composeFullDocument(updatedDoc);

    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
  };

  // Drag and Drop para Secciones Procesales
  const handleSectionDragStart = (index: number) => {
    setDraggedSectionIndex(index);
  };

  const handleSectionDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleSectionDrop = (targetIndex: number) => {
    if (draggedSectionIndex === null || !currentDoc || !currentDoc.sections) return;
    const updatedSections = [...currentDoc.sections];
    const [draggedItem] = updatedSections.splice(draggedSectionIndex, 1);
    updatedSections.splice(targetIndex, 0, draggedItem);

    const reordered = updatedSections.map((s, idx) => ({ ...s, order: idx + 1 }));
    const updatedDoc = { ...currentDoc, sections: reordered };
    updatedDoc.content = composeFullDocument(updatedDoc);

    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
    setDraggedSectionIndex(null);
  };

  // Operaciones de Secciones
  const handleOpenCreateSection = () => {
    setEditingSection(null);
    setIsNewSection(true);
    setIsSectionModalOpen(true);
  };

  const handleOpenEditSection = (section: LegalSection) => {
    setEditingSection(section);
    setIsNewSection(false);
    setIsSectionModalOpen(true);
  };

  const handleSaveSection = (section: LegalSection) => {
    if (!currentDoc) return;
    const existing = currentDoc.sections || [];
    let updated: LegalSection[];

    if (isNewSection) {
      const nextOrder = existing.length + 1;
      updated = [...existing, { ...section, order: nextOrder }];
    } else {
      updated = existing.map((s) => (s.id === section.id ? section : s));
    }

    const updatedDoc = { ...currentDoc, sections: updated };
    updatedDoc.content = composeFullDocument(updatedDoc);
    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
  };

  const handleAddPredefinedSection = (tpl: PredefinedSectionTemplate) => {
    if (!currentDoc || currentDoc.isFrozen) return;
    const existing = currentDoc.sections || [];
    const nextOrder = existing.length + 1;
    const newSec: LegalSection = {
      id: 'sec_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      title: tpl.title,
      content: tpl.defaultContent,
      order: nextOrder
    };
    const updated = [...existing, newSec];
    const updatedDoc = { ...currentDoc, sections: updated };
    updatedDoc.content = composeFullDocument(updatedDoc);
    setCurrentDoc(updatedDoc);
    onSaveDocument(updatedDoc);
    setSaveMessage(`Sección "${tpl.title}" agregada.`);
    setTimeout(() => setSaveMessage(''), 2500);
  };

  const handleRenameSection = (section: LegalSection) => {
    const newTitle = prompt('Ingresa el nuevo título para la sección:', section.title);
    if (newTitle && newTitle.trim() && currentDoc?.sections) {
      const updated = currentDoc.sections.map((s) =>
        s.id === section.id ? { ...s, title: newTitle.trim() } : s
      );
      const updatedDoc = { ...currentDoc, sections: updated };
      updatedDoc.content = composeFullDocument(updatedDoc);
      setCurrentDoc(updatedDoc);
      onSaveDocument(updatedDoc);
    }
  };

  const handleDeleteSection = (sectionId: string) => {
    if (!currentDoc?.sections) return;
    if (confirm('¿Deseas eliminar este contenedor de sección procesal?')) {
      const updated = currentDoc.sections
        .filter((s) => s.id !== sectionId)
        .map((s, idx) => ({ ...s, order: idx + 1 }));
      const updatedDoc = { ...currentDoc, sections: updated };
      updatedDoc.content = composeFullDocument(updatedDoc);
      setCurrentDoc(updatedDoc);
      onSaveDocument(updatedDoc);
    }
  };

  const handleInsertVariable = (variable: Variable) => {
    if (isLocked || !currentDoc || currentDoc.isFrozen) return;
    const token = `{{${variable.title}}}`;
    const newContent = (currentDoc.content ? currentDoc.content + ' ' : '') + token;
    setCurrentDoc({ ...currentDoc, content: newContent });
  };

  const filteredVariables = variables.filter((v) =>
    v.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sectionsList = currentDoc?.sections?.slice().sort((a, b) => a.order - b.order) || [];
  const visibleSections = sectionsList.filter((s) => s.enabled !== false);

  // Lógica de Paginación Forense: Divide dinámicamente el documento en Fojas continuas
  // Foja 1: Encabezados (Rubro, Destinatario, Comparecencia) + Primeras 2 secciones visibles
  // Foja 2+: Siguientes bloques de hasta 3 secciones visibles por foja
  const pagesData: LegalSection[][] = [];
  if (visibleSections.length <= 2) {
    pagesData.push(visibleSections);
  } else {
    pagesData.push(visibleSections.slice(0, 2));
    for (let i = 2; i < visibleSections.length; i += 3) {
      pagesData.push(visibleSections.slice(i, i + 3));
    }
  }
  const totalPages = Math.max(pagesData.length, 1);

  const currentCase = cases.find((c) => c.id === currentDoc?.caseId);
  const currentClient = clients.find((cl) => cl.id === currentDoc?.clientId);

  return (
    <div className="view-container" style={{ paddingBottom: '0' }}>
      {/* Candado / Bloqueo si no hay abogado */}
      {isLocked && (
        <div style={{ padding: '1rem 1.25rem', backgroundColor: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShieldAlert size={26} color="#DC2626" />
            <div>
              <strong style={{ color: '#991B1B', fontSize: '0.95rem' }}>Suite Bloqueada: Se requiere registrar al Abogado Titular</strong>
              <p style={{ color: '#7F1D1D', fontSize: '0.85rem' }}>
                Para habilitar el editor, el registro de clientes, la apertura de casos y las variables vivas, registra primero los datos del abogado.
              </p>
            </div>
          </div>
          <button className="btn btn-primary" onClick={onOpenLawyerModal} style={{ backgroundColor: '#DC2626' }}>
            <UserCheck size={16} /> Registrar Abogado Titular
          </button>
        </div>
      )}

      {/* Barra de Herramientas del Editor */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {documents.length > 0 ? (
            <select
              value={selectedDocId}
              onChange={(e) => {
                setSelectedDocId(e.target.value);
                if (onSelectDocumentId) onSelectDocumentId(e.target.value);
              }}
              disabled={isLocked}
              style={{ padding: '0.45rem 0.75rem', borderRadius: '6px', border: '1px solid var(--color-border)', fontSize: '0.9rem', fontWeight: 600, maxWidth: '260px' }}
            >
              {documents.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title} ({d.status} {d.isFrozen ? '🔒' : '✏️'})
                </option>
              ))}
            </select>
          ) : (
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>Sin escritos activos</span>
          )}

          <button
            className="btn btn-secondary"
            onClick={() => setIsCreatingDoc(!isCreatingDoc)}
            disabled={isLocked}
            style={{ fontSize: '0.8rem', padding: '0.45rem 0.65rem' }}
          >
            <Plus size={14} /> Nuevo Escrito
          </button>

          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--color-border)', margin: '0 0.25rem' }} />

          {/* Selector de Tamaño de Hoja Forense Mexicana */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: '#F1F5F9', padding: '0.2rem 0.4rem', borderRadius: '6px' }}>
            <FileSpreadsheet size={14} color="#64748B" />
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Hoja:</span>
            <select
              value={paperSize}
              onChange={(e) => setPaperSize(e.target.value as PaperSize)}
              style={{ padding: '0.2rem 0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700, backgroundColor: '#FFFFFF' }}
            >
              <option value="carta">📄 Carta (21.59 x 27.94 cm)</option>
              <option value="oficio">📄 Oficio México (21.59 x 34 cm)</option>
              <option value="a4">📄 A4 (21.0 x 29.7 cm)</option>
            </select>
          </div>

          <button
            className="btn btn-secondary"
            onClick={onOpenClientModal}
            disabled={isLocked}
            style={{ fontSize: '0.8rem', padding: '0.45rem 0.65rem' }}
          >
            <UserPlus size={14} /> + Cliente ({clients.length})
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => setIsBrandingModalOpen(true)}
            disabled={isLocked || !currentDoc}
            style={{ fontSize: '0.8rem', padding: '0.45rem 0.65rem' }}
            title="Personalizar Logo / Membrete y Marca de Agua de Fondo"
          >
            <Stamp size={14} /> Membrete / Marca de Agua
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => setIsDocTemplatesModalOpen(true)}
            disabled={isLocked || !currentDoc}
            style={{ fontSize: '0.8rem', padding: '0.45rem 0.65rem', backgroundColor: '#EFF6FF', borderColor: '#BFDBFE', color: 'var(--color-primary)', fontWeight: 600 }}
            title="Catálogo de Modelos y Plantillas Forenses Completas"
          >
            <BookmarkPlus size={14} /> Modelos de Escrito
          </button>
        </div>

        {/* Alternador Lápiz vs Libro con Lentes */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ display: 'flex', backgroundColor: '#E2E8F0', borderRadius: '8px', padding: '0.2rem' }}>
            <button
              onClick={() => setViewMode('edit')}
              disabled={isLocked || currentDoc?.isFrozen}
              className="btn"
              style={{
                backgroundColor: viewMode === 'edit' ? '#FFFFFF' : 'transparent',
                color: viewMode === 'edit' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                boxShadow: viewMode === 'edit' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                padding: '0.35rem 0.65rem',
                fontSize: '0.8rem',
                border: 'none',
                fontWeight: 600
              }}
              title="Modo Edición Directa: Modifica el cuerpo completo del documento"
            >
              <Pencil size={15} /> Modo Edición
            </button>

            <button
              onClick={() => setViewMode('read')}
              disabled={isLocked}
              className="btn"
              style={{
                backgroundColor: viewMode === 'read' ? '#FFFFFF' : 'transparent',
                color: viewMode === 'read' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                boxShadow: viewMode === 'read' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                padding: '0.35rem 0.65rem',
                fontSize: '0.8rem',
                border: 'none',
                fontWeight: 600
              }}
              title="Modo Lectura / Vista Previa: Variables vivas resueltas y separación física de fojas"
            >
              <BookOpen size={15} /> Modo Lectura (Fojas)
            </button>
          </div>


          {saveMessage && (
            <span style={{ fontSize: '0.85rem', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
              <CheckCircle2 size={16} /> {saveMessage}
            </span>
          )}

          {!currentDoc?.isFrozen && (
            <button
              className="btn btn-primary"
              onClick={handleSave}
              disabled={isLocked || !currentDoc}
              style={{ fontSize: '0.8rem', padding: '0.45rem 0.75rem' }}
            >
              <Save size={14} /> Guardar
            </button>
          )}

          {!currentDoc?.isFrozen ? (
            <button
              className="btn btn-success"
              onClick={handleFreeze}
              disabled={isLocked || !currentDoc}
              style={{ fontSize: '0.8rem', padding: '0.45rem 0.75rem' }}
            >
              <Lock size={14} /> Presentar / Congelar
            </button>
          ) : (
            <button
              className="btn btn-secondary"
              onClick={() => window.print()}
              disabled={isLocked || !currentDoc}
              style={{ fontSize: '0.8rem', padding: '0.45rem 0.75rem' }}
            >
              <Printer size={14} /> Imprimir / PDF
            </button>
          )}
        </div>
      </div>

      {/* Barra de Contexto Legal & Vínculo Procesal del Escrito */}
      {currentDoc && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.45rem 0.75rem',
            backgroundColor: '#F8FAFC',
            border: '1px solid var(--color-border)',
            borderRadius: '6px',
            marginBottom: '0.75rem',
            fontSize: '0.8rem',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            {/* Vínculo a Caso / Escrito General */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Briefcase size={14} color="var(--color-primary)" />
              <span style={{ fontWeight: 600, color: 'var(--color-text-muted)' }}>Caso:</span>
              <select
                value={currentDoc.isGeneral || !currentDoc.caseId ? '__general__' : currentDoc.caseId}
                onChange={(e) => handleCaseChange(e.target.value)}
                disabled={isLocked || currentDoc.isFrozen}
                style={{ padding: '0.2rem 0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.78rem', backgroundColor: '#FFFFFF', fontWeight: 600 }}
              >
                <option value="__general__">📄 Escrito General (Sin caso vinculado)</option>
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    📁 {c.title} ({c.legalArea})
                  </option>
                ))}
              </select>
            </div>

            {/* Tipo de Promoción Forense */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Tag size={14} color="var(--color-accent)" />
              <span style={{ fontWeight: 600, color: 'var(--color-text-muted)' }}>Promoción:</span>
              <select
                value={currentDoc.promotionType || 'Otro Escrito Judicial'}
                onChange={(e) => handlePromotionTypeChange(e.target.value as PromotionType)}
                disabled={isLocked || currentDoc.isFrozen}
                style={{ padding: '0.2rem 0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.78rem', backgroundColor: '#FFFFFF' }}
              >
                {PROMOTION_TYPES.map((pt) => (
                  <option key={pt} value={pt}>{pt}</option>
                ))}
              </select>
            </div>

            {/* Cliente Titular */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <UserCheck size={14} color="var(--color-text-muted)" />
              <span style={{ fontWeight: 600, color: 'var(--color-text-muted)' }}>Cliente:</span>
              <select
                value={currentDoc.clientId || ''}
                onChange={(e) => handleClientChange(e.target.value)}
                disabled={isLocked || currentDoc.isFrozen}
                style={{ padding: '0.2rem 0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.78rem', backgroundColor: '#FFFFFF' }}
              >
                <option value="">-- Sin cliente --</option>
                {clients.map((cl) => (
                  <option key={cl.id} value={cl.id}>
                    {cl.fullName} ({cl.personType || 'Física'})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Badge de Estado del Escrito */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span
              style={{
                fontSize: '0.72rem',
                padding: '0.15rem 0.45rem',
                borderRadius: '4px',
                backgroundColor: currentDoc.isGeneral ? '#F1F5F9' : '#EFF6FF',
                color: currentDoc.isGeneral ? '#475569' : 'var(--color-primary)',
                fontWeight: 700
              }}
            >
              {currentDoc.isGeneral ? '📄 Escrito Independiente' : '📁 Vinculado a Expediente/Caso'}
            </span>
          </div>
        </div>
      )}

      {isCreatingDoc && (
        <form onSubmit={handleCreateDocSubmit} style={{ padding: '0.75rem 1rem', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '6px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <FileText size={18} color="var(--color-primary)" />
          <input
            type="text"
            required
            placeholder="Título del nuevo escrito (ej. Demanda de Amparo Indirecto)..."
            value={newDocTitle}
            onChange={(e) => setNewDocTitle(e.target.value)}
            style={{ flex: 1, padding: '0.4rem 0.6rem', border: '1px solid var(--color-border)', borderRadius: '4px' }}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}>Crear Escrito</button>
          <button type="button" className="btn btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }} onClick={() => setIsCreatingDoc(false)}>Cancelar</button>
        </form>
      )}

      {currentDoc?.isFrozen && (
        <div className="frozen-banner">
          <Lock size={18} />
          <span>
            <strong>Documento Congelado (Snapshot Inmutable):</strong> Este escrito fue marcado como presentado. Sus variables están fijadas de forma permanente para conservar su valor histórico.
          </span>
        </div>
      )}


      {/* Editor Principal y Paginador Forense */}
      <div className="editor-layout" style={{ opacity: isLocked ? 0.6 : 1, pointerEvents: isLocked ? 'none' : 'auto' }}>
        {/* Contenedor con Scroll de Fojas / Páginas Físicas Reales */}
        <div className="pages-scroll-container">
          {viewMode === 'read' || currentDoc?.isFrozen ? (
            <>
              {pagesData.map((pageSections, pageIdx) => {
                const pageNum = pageIdx + 1;
                const isFirstPage = pageNum === 1;

                return (
                  <React.Fragment key={`page_${pageNum}`}>
                    {pageIdx > 0 && (
                      <div className="page-break-divider">
                        <span>Fin de Foja {pageIdx} • Comienzo de Foja {pageNum}</span>
                      </div>
                    )}

                    <div className={`legal-sheet size-${paperSize}`}>
                      {/* Marca de Agua de Fondo Forense */}
                      {currentDoc?.watermark?.enabled && (
                        <div
                          className="sheet-watermark"
                          style={{
                            opacity: currentDoc.watermark.opacity,
                            transform: `translate(-50%, -50%) rotate(${currentDoc.watermark.rotationDeg}deg)`
                          }}
                        >
                          {currentDoc.watermark.type === 'text' ? (
                            <span style={{ fontSize: `${currentDoc.watermark.fontSizePt}pt`, letterSpacing: '4px' }}>
                              {currentDoc.watermark.text || 'CONFIDENCIAL'}
                            </span>
                          ) : (
                            currentDoc.watermark.imageUrl && (
                              <img src={currentDoc.watermark.imageUrl} alt="Marca de Agua" />
                            )
                          )}
                        </div>
                      )}

                      <div className="sheet-content-layer">
                        {/* Logo / Membrete Oficial del Despacho (en Foja 1 o en todas según posición) */}
                        {currentDoc?.logo?.enabled && currentDoc.logo.imageUrl && isFirstPage && (
                          <div className={`sheet-logo-container align-${currentDoc.logo.position}`}>
                            <img
                              src={currentDoc.logo.imageUrl}
                              alt="Logo Despacho"
                              style={{ height: `${currentDoc.logo.heightPx}px` }}
                            />
                          </div>
                        )}

                        {/* Encabezado de Foja */}
                        <div className="sheet-page-header">
                          <span>{currentDoc?.title} {pageNum > 1 ? '(Continuación)' : ''}</span>
                          <span>{currentCase?.title || 'Juicio Ordinario Mercantil'}</span>
                        </div>

                        {/* Contenido de la Foja */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          {/* En Foja 1 se renderiza el Encabezado Procesal (Rubro, Destinatario, Comparecencia) */}
                          {isFirstPage &&
                            headerElementsList.map((hdr) => {
                              if (!hdr.enabled || !hdr.content) return null;
                              const resolved = VariableEngine.resolve(hdr.content, variables);

                              if (hdr.type === 'rubro') {
                                return (
                                  <div
                                    key={hdr.id}
                                    style={{
                                      textAlign: 'right',
                                      fontWeight: 700,
                                      fontSize: '11pt',
                                      lineHeight: '1.15',
                                      whiteSpace: 'pre-wrap',
                                      color: '#1E293B',
                                      marginBottom: '0.5rem'
                                    }}
                                  >
                                    {resolved}
                                  </div>
                                );
                              }

                              if (hdr.type === 'autoridad') {
                                return (
                                  <div
                                    key={hdr.id}
                                    style={{
                                      textAlign: 'left',
                                      fontWeight: 700,
                                      fontSize: '12pt',
                                      lineHeight: '1.2',
                                      textTransform: 'uppercase',
                                      whiteSpace: 'pre-wrap',
                                      color: '#0F172A',
                                      marginBottom: '0.75rem'
                                    }}
                                  >
                                    {resolved}
                                  </div>
                                );
                              }

                              // Comparecencia
                              return (
                                <div
                                  key={hdr.id}
                                  style={{
                                    textAlign: 'justify',
                                    textIndent: '2.5rem',
                                    lineHeight: '1.5',
                                    whiteSpace: 'pre-wrap',
                                    color: '#1E293B',
                                    marginBottom: '0.75rem'
                                  }}
                                >
                                  {resolved}
                                </div>
                              );
                            })}

                          {/* Secciones Procesales asignadas a esta Foja */}
                          {pageSections.map((sec) => (
                            <div key={sec.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: isFirstPage ? '0.4rem' : '0' }}>
                              <div style={{ fontWeight: 700, fontSize: '12pt', color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                                {sec.title}
                              </div>
                              <div style={{ textAlign: 'justify', textIndent: '2.5rem', lineHeight: '1.5', whiteSpace: 'pre-wrap', color: '#1E293B' }}>
                                {VariableEngine.resolve(sec.content, variables)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Pie de Foja Forense */}
                      <div className="sheet-page-footer">
                        <span>Materia: {currentCase?.legalArea || 'Mercantil'}</span>
                        <span><strong>Foja {pageNum} de {totalPages}</strong></span>
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
            </>
          ) : (
            /* Modo Edición en Hoja Legal */
            <div className={`legal-sheet size-${paperSize}`} style={{ minHeight: '100%' }}>
              <textarea
                className="editor-textarea"
                value={currentDoc?.content || ''}
                onChange={(e) => handleContentChange(e.target.value)}
                placeholder="Modo Edición: Escribe directamente el texto completo del escrito..."
              />
            </div>
          )}
        </div>

        {/* Barra Lateral: Contenedores con Drag and Drop */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
          {/* CONTENEDOR 1: DESTINATARIO Y ENCABEZADO (DRAG AND DROP) */}
          <div className="card" style={{ padding: '1rem', backgroundColor: '#F8FAFC', border: '1px solid #CBD5E1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.4rem' }}>
              <Landmark size={18} color="var(--color-primary)" />
              <strong style={{ fontSize: '0.9rem', color: 'var(--color-secondary)' }}>Destinatario y Encabezado</strong>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {headerElementsList.map((hdr, idx) => (
                <div
                  key={hdr.id}
                  draggable={!currentDoc?.isFrozen}
                  onDragStart={() => handleHeaderDragStart(idx)}
                  onDragOver={handleHeaderDragOver}
                  onDrop={() => handleHeaderDrop(idx)}
                  style={{
                    padding: '0.55rem 0.65rem',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--color-border)',
                    borderRadius: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.3rem',
                    cursor: currentDoc?.isFrozen ? 'default' : 'grab'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', overflow: 'hidden' }}>
                      <GripVertical size={13} color="#94A3B8" />
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-secondary)' }}>
                        <input
                          type="checkbox"
                          checked={hdr.enabled}
                          onChange={() => handleToggleHeaderElement(hdr.id)}
                        />
                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{hdr.title}</span>
                      </label>
                    </div>

                    <button
                      className="btn btn-secondary"
                      style={{ padding: '0.15rem 0.35rem', fontSize: '0.65rem' }}
                      onClick={() => handleOpenHeaderEdit(hdr)}
                      disabled={currentDoc?.isFrozen}
                    >
                      <Edit2 size={11} /> Editar
                    </button>
                  </div>

                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {hdr.content ? VariableEngine.resolve(hdr.content, variables) : <em>Vacío</em>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CONTENEDOR 2: SECCIONES PROCESALES (DRAG AND DROP) */}
          <div className="card" style={{ padding: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <strong style={{ fontSize: '0.9rem', color: 'var(--color-secondary)' }}>Secciones Procesales</strong>
              <button
                onClick={handleOpenCreateSection}
                disabled={currentDoc?.isFrozen}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.2rem'
                }}
              >
                <Plus size={14} /> Crear nueva
              </button>
            </div>

            {/* Accesos rápidos a Secciones Comunes Predefinidas */}
            {!currentDoc?.isFrozen && (
              <div style={{ marginBottom: '0.75rem', backgroundColor: '#F8FAFC', padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.35rem' }}>
                  <BookmarkPlus size={13} color="var(--color-primary)" />
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                    + Secciones Comunes:
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                  {PREDEFINED_LEGAL_SECTIONS.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleAddPredefinedSection(tpl)}
                      className="btn btn-secondary"
                      style={{
                        padding: '0.15rem 0.4rem',
                        fontSize: '0.68rem',
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #CBD5E1',
                        borderRadius: '3px',
                        lineHeight: 1.2
                      }}
                      title={`Agregar al escrito: ${tpl.title}\n${tpl.description}`}
                    >
                      + {tpl.title.split(' ')[1] || tpl.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {sectionsList.length === 0 ? (
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
                  Sin secciones en este escrito. Haz clic en "+ Crear nueva" o selecciona una sección común arriba.
                </p>
              ) : (
                sectionsList.map((sec, idx) => (
                  <div
                    key={sec.id}
                    draggable={!currentDoc?.isFrozen}
                    onDragStart={() => handleSectionDragStart(idx)}
                    onDragOver={handleSectionDragOver}
                    onDrop={() => handleSectionDrop(idx)}
                    style={{
                      padding: '0.6rem 0.75rem',
                      border: '1px solid var(--color-border)',
                      borderRadius: '6px',
                      backgroundColor: 'var(--color-bg)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.4rem',
                      cursor: currentDoc?.isFrozen ? 'default' : 'grab'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', overflow: 'hidden' }}>
                        <GripVertical size={14} color="#94A3B8" />
                        <strong
                          style={{
                            fontSize: '0.8rem',
                            color: sec.enabled === false ? '#94A3B8' : 'var(--color-secondary)',
                            textDecoration: sec.enabled === false ? 'line-through' : 'none',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {sec.title}
                        </strong>
                      </div>

                      {!currentDoc?.isFrozen && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          {/* Botón 1: Editor */}
                          <div className="btn-tooltip-container">
                            <button
                              className="btn btn-secondary"
                              style={{ padding: '0.2rem 0.35rem', fontSize: '0.7rem' }}
                              onClick={() => handleOpenEditSection(sec)}
                            >
                              <Edit2 size={12} />
                            </button>
                            <span className="btn-tooltip-popup">Redactar / Editar Sección</span>
                          </div>

                          {/* Botón 2: Plantillas */}
                          <div className="btn-tooltip-container">
                            <button
                              className="btn btn-secondary"
                              style={{ padding: '0.2rem 0.35rem', fontSize: '0.7rem', color: 'var(--color-primary)' }}
                              onClick={() => handleOpenSectionTemplates(sec)}
                            >
                              <BookOpen size={12} />
                            </button>
                            <span className="btn-tooltip-popup">Plantillas de la Sección</span>
                          </div>

                          {/* Botón 3: Ocultar / Mostrar */}
                          <div className="btn-tooltip-container">
                            <button
                              className="btn btn-secondary"
                              style={{
                                padding: '0.2rem 0.35rem',
                                fontSize: '0.7rem',
                                color: sec.enabled === false ? '#94A3B8' : 'var(--color-text)'
                              }}
                              onClick={() => handleToggleSectionVisibility(sec.id)}
                            >
                              {sec.enabled === false ? <EyeOff size={12} /> : <Eye size={12} />}
                            </button>
                            <span className="btn-tooltip-popup">
                              {sec.enabled === false ? 'Mostrar en el cuerpo' : 'Ocultar del cuerpo'}
                            </span>
                          </div>

                          {/* Botón 4: Renombrar */}
                          <div className="btn-tooltip-container">
                            <button
                              className="btn btn-secondary"
                              style={{ padding: '0.2rem 0.35rem', fontSize: '0.7rem' }}
                              onClick={() => handleRenameSection(sec)}
                            >
                              <Tag size={12} />
                            </button>
                            <span className="btn-tooltip-popup">Renombrar Sección</span>
                          </div>

                          {/* Botón 5: Eliminar (SOLO para secciones creadas por el usuario, NO para secciones por defecto) */}
                          {!sec.isDefault && (
                            <div className="btn-tooltip-container">
                              <button
                                className="btn btn-secondary"
                                style={{ padding: '0.2rem 0.35rem', fontSize: '0.7rem', color: 'var(--color-danger)' }}
                                onClick={() => handleDeleteSection(sec.id)}
                              >
                                <Trash2 size={12} />
                              </button>
                              <span className="btn-tooltip-popup">Eliminar Sección</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div style={{ fontSize: '0.75rem', color: sec.enabled === false ? '#94A3B8' : 'var(--color-text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {sec.enabled === false ? (
                        <em style={{ color: '#94A3B8' }}>(Sección oculta del cuerpo del documento)</em>
                      ) : sec.content ? (
                        VariableEngine.resolve(sec.content, variables)
                      ) : (
                        <em>Contenedor vacío</em>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* CONTENEDOR 3: BUSCADOR DE VARIABLES VIVAS */}
          <div className="card" style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div className="card-title" style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Sparkles size={15} color="var(--color-primary)" />
              <span>Variables Vivas</span>
            </div>
            <input
              type="text"
              placeholder="Filtrar por @, !, @! o título..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: '0.35rem 0.5rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.75rem', marginBottom: '0.65rem' }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', overflowY: 'auto', flex: 1 }}>
              {filteredVariables.map((v) => (
                <div
                  key={v.id}
                  style={{
                    padding: '0.45rem',
                    border: '1px solid var(--color-border)',
                    borderRadius: '5px',
                    backgroundColor: 'var(--color-bg)',
                    cursor: currentDoc?.isFrozen ? 'default' : 'pointer'
                  }}
                  onClick={() => handleInsertVariable(v)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.15rem' }}>
                    <span className="variable-badge">{v.trigger}{v.title}</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>{v.scope}</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {v.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modales */}
      <SectionModal
        isOpen={isSectionModalOpen}
        onClose={() => setIsSectionModalOpen(false)}
        section={editingSection}
        variables={variables}
        onSaveSection={handleSaveSection}
        isNew={isNewSection}
      />

      <HeaderEditModal
        isOpen={isHeaderModalOpen}
        onClose={() => setIsHeaderModalOpen(false)}
        element={editingHeaderElement}
        variables={variables}
        onSave={handleSaveHeaderElement}
      />

      <BrandingModal
        isOpen={isBrandingModalOpen}
        onClose={() => setIsBrandingModalOpen(false)}
        logoConfig={currentDoc?.logo}
        watermarkConfig={currentDoc?.watermark}
        onSaveBranding={handleSaveBranding}
      />

      <SectionTemplatesModal
        isOpen={isSectionTemplatesModalOpen}
        onClose={() => setIsSectionTemplatesModalOpen(false)}
        section={sectionForTemplates}
        variables={variables}
        onApplyTemplate={handleApplySectionTemplate}
        onSaveNewTemplate={handleSaveNewSectionTemplate}
        onDeleteTemplate={handleDeleteSectionTemplate}
      />

      <DocumentTemplatesModal
        isOpen={isDocTemplatesModalOpen}
        onClose={() => setIsDocTemplatesModalOpen(false)}
        currentDoc={currentDoc}
        customTemplates={customDocumentTemplates}
        onApplyTemplate={handleApplyFullDocumentTemplate}
        onSaveAsCustomTemplate={(name, desc, area) => {
          if (onSaveAsCustomTemplate) {
            onSaveAsCustomTemplate(name, desc, area);
          }
          setSaveMessage(`Plantilla "${name}" guardada en catálogo.`);
          setTimeout(() => setSaveMessage(''), 3000);
        }}
        onDeleteCustomTemplate={(templateId) => {
          if (onDeleteCustomTemplate) {
            onDeleteCustomTemplate(templateId);
          }
        }}
      />
    </div>
  );
};
