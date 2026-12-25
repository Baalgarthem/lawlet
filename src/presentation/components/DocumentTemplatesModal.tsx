import React, { useState } from 'react';
import {
  FileText,
  BookmarkPlus,
  Save,
  Check,
  X,
  Trash2,
  FolderOpen,
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Document, DocumentFullTemplate, HeaderElement, LegalSection } from '../../domain/Entities';
import { PREDEFINED_DOCUMENT_TEMPLATES } from '../../domain/PredefinedSections';

interface DocumentTemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentDoc: Document | null;
  customTemplates: DocumentFullTemplate[];
  onApplyTemplate: (template: DocumentFullTemplate) => void;
  onSaveAsCustomTemplate: (name: string, description: string, legalArea: string) => void;
  onDeleteCustomTemplate: (templateId: string) => void;
}

export const DocumentTemplatesModal: React.FC<DocumentTemplatesModalProps> = ({
  isOpen,
  onClose,
  currentDoc,
  customTemplates,
  onApplyTemplate,
  onSaveAsCustomTemplate,
  onDeleteCustomTemplate
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'catalog' | 'save_current'>('catalog');
  const [templateName, setTemplateName] = useState(currentDoc ? `Plantilla: ${currentDoc.title}` : '');
  const [templateDescription, setTemplateDescription] = useState('');
  const [templateLegalArea, setTemplateLegalArea] = useState('Mercantil');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    PREDEFINED_DOCUMENT_TEMPLATES[0]?.id || ''
  );

  const allTemplates: DocumentFullTemplate[] = [
    ...PREDEFINED_DOCUMENT_TEMPLATES,
    ...customTemplates
  ];

  const selectedTemplate = allTemplates.find((t) => t.id === selectedTemplateId) || allTemplates[0];

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!templateName.trim()) return;
    onSaveAsCustomTemplate(templateName.trim(), templateDescription.trim(), templateLegalArea);
    setActiveTab('catalog');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '820px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
        {/* Encabezado del Modal */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--color-primary)' }}>
              <BookmarkPlus size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                Catálogo & Plantillas de Escritos Forenses
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Carga modelos completos o guarda tu escrito actual como una plantilla reutilizable
              </span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Pestañas de Navegación */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)', marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={() => setActiveTab('catalog')}
            style={{
              padding: '0.5rem 1rem',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'catalog' ? '2px solid var(--color-primary)' : '2px solid transparent',
              color: activeTab === 'catalog' ? 'var(--color-primary)' : 'var(--color-text-muted)',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <FolderOpen size={16} /> Catálogo de Plantillas ({allTemplates.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('save_current')}
            style={{
              padding: '0.5rem 1rem',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'save_current' ? '2px solid var(--color-primary)' : '2px solid transparent',
              color: activeTab === 'save_current' ? 'var(--color-primary)' : 'var(--color-text-muted)',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Save size={16} /> Guardar Escrito Actual como Plantilla
          </button>
        </div>

        {/* CONTENIDO TAB 1: CATÁLOGO DE PLANTILLAS */}
        {activeTab === 'catalog' && (
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '1.25rem', minHeight: '320px' }}>
            {/* Lista Lateral de Plantillas */}
            <div style={{ border: '1px solid var(--color-border)', borderRadius: '8px', overflowY: 'auto', maxHeight: '360px', backgroundColor: '#F8FAFC' }}>
              <div style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px', borderBottom: '1px solid var(--color-border)' }}>
                Plantillas Disponibles
              </div>
              {allTemplates.map((tpl) => {
                const isCustom = customTemplates.some((c) => c.id === tpl.id);
                return (
                  <div
                    key={tpl.id}
                    onClick={() => setSelectedTemplateId(tpl.id)}
                    style={{
                      padding: '0.65rem 0.75rem',
                      borderBottom: '1px solid var(--color-border)',
                      backgroundColor: selectedTemplate?.id === tpl.id ? '#EFF6FF' : '#FFFFFF',
                      borderLeft: selectedTemplate?.id === tpl.id ? '3px solid var(--color-primary)' : '3px solid transparent',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.35rem'
                    }}
                  >
                    <div style={{ overflow: 'hidden' }}>
                      <strong style={{ fontSize: '0.82rem', color: selectedTemplate?.id === tpl.id ? 'var(--color-primary)' : 'var(--color-secondary)', display: 'block', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                        {tpl.name}
                      </strong>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}>
                        <span style={{ fontSize: '0.68rem', padding: '0.1rem 0.35rem', backgroundColor: '#E2E8F0', borderRadius: '3px', fontWeight: 600 }}>
                          {tpl.legalArea}
                        </span>
                        {isCustom && (
                          <span style={{ fontSize: '0.68rem', color: 'var(--color-accent)', fontWeight: 600 }}>
                            Personalizada
                          </span>
                        )}
                      </div>
                    </div>

                    {isCustom && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`¿Deseas eliminar la plantilla "${tpl.name}"?`)) {
                            onDeleteCustomTemplate(tpl.id);
                          }
                        }}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', padding: '0.2rem' }}
                        title="Eliminar plantilla personalizada"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Vista Previa y Carga de la Plantilla */}
            {selectedTemplate ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', border: '1px solid var(--color-border)', borderRadius: '8px', padding: '1rem', backgroundColor: '#FFFFFF' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F1F5F9', paddingBottom: '0.5rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1rem', color: 'var(--color-secondary)' }}>{selectedTemplate.name}</h3>
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                      Materia: <strong>{selectedTemplate.legalArea}</strong> • {selectedTemplate.sections.length} secciones procesales
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      if (confirm(`¿Deseas cargar la plantilla "${selectedTemplate.name}" en el editor actual?`)) {
                        onApplyTemplate(selectedTemplate);
                        onClose();
                      }
                    }}
                    style={{ fontSize: '0.85rem' }}
                  >
                    <Check size={15} /> Aplicar al Escrito Actual
                  </button>
                </div>

                {selectedTemplate.description && (
                  <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', fontStyle: 'italic', margin: 0 }}>
                    {selectedTemplate.description}
                  </p>
                )}

                {/* Resumen de Secciones Incluidas en la Plantilla */}
                <div style={{ flex: 1, overflowY: 'auto', maxHeight: '200px', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                    Estructura Procesal de la Plantilla:
                  </span>
                  {selectedTemplate.sections.map((sec, idx) => (
                    <div key={sec.id || idx} style={{ padding: '0.45rem 0.6rem', backgroundColor: '#F8FAFC', borderRadius: '4px', border: '1px solid #E2E8F0', fontSize: '0.8rem' }}>
                      <strong style={{ color: 'var(--color-secondary)', display: 'block' }}>{sec.title}</strong>
                      <span style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>
                        {sec.content.substring(0, 90)}...
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
                Selecciona una plantilla del catálogo.
              </div>
            )}
          </div>
        )}

        {/* CONTENIDO TAB 2: GUARDAR ESCRITO ACTUAL COMO PLANTILLA */}
        {activeTab === 'save_current' && (
          <form onSubmit={handleSaveSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem', backgroundColor: '#F8FAFC', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-secondary)' }}>
              <Sparkles size={18} color="var(--color-primary)" />
              <strong style={{ fontSize: '0.95rem' }}>Guardar el Escrito Actual en tu Catálogo Personal</strong>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
              Se guardarán todas las secciones procesales, encabezados de destinatario y formatos forenses actuales para que puedas reutilizarlos en cualquier cliente o juicio futuro.
            </p>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Nombre de la Plantilla *
              </label>
              <input
                type="text"
                required
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Ej. Demanda de Amparo Indirecto Especial Despacho"
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600 }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Materia Legal
                </label>
                <select
                  value={templateLegalArea}
                  onChange={(e) => setTemplateLegalArea(e.target.value)}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                >
                  <option value="Mercantil">Mercantil</option>
                  <option value="Civil">Civil</option>
                  <option value="Familiar">Familiar</option>
                  <option value="Laboral">Laboral</option>
                  <option value="Penal">Penal</option>
                  <option value="Amparo">Amparo / Constitucional</option>
                  <option value="Administrativo">Administrativo y Fiscal</option>
                  <option value="Corporativo">Corporativo y Notarial</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Descripción u Observaciones (Opcional)
                </label>
                <input
                  type="text"
                  value={templateDescription}
                  onChange={(e) => setTemplateDescription(e.target.value)}
                  placeholder="Ej. Modelo utilizado para suspensiones urgentes..."
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', fontSize: '0.85rem' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('catalog')}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                <Save size={15} /> Guardar en Catálogo Permanente
              </button>
            </div>
          </form>
        )}

        {/* Pie del Modal */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
