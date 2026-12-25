import React, { useState } from 'react';
import { X, BookOpen, Plus, Save, Trash2, Check, FileText, Sparkles } from 'lucide-react';
import { LegalSection, SectionTemplate, Variable } from '../../domain/Entities';
import { VariableEngine } from '../../application/VariableEngine';

interface SectionTemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  section: LegalSection | null;
  variables: Variable[];
  onApplyTemplate: (templateContent: string) => void;
  onSaveNewTemplate: (templateName: string, templateContent: string) => void;
  onDeleteTemplate: (templateId: string) => void;
}

export const SectionTemplatesModal: React.FC<SectionTemplatesModalProps> = ({
  isOpen,
  onClose,
  section,
  variables,
  onApplyTemplate,
  onSaveNewTemplate,
  onDeleteTemplate
}) => {
  if (!isOpen || !section) return null;

  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateContent, setNewTemplateContent] = useState(section.content || '');
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(
    section.templates && section.templates.length > 0 ? section.templates[0].id : null
  );

  const templatesList: SectionTemplate[] = section.templates || [];
  const selectedTemplate = templatesList.find((t) => t.id === selectedTemplateId);

  const handleSaveCurrentAsTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTemplateName.trim()) return;
    onSaveNewTemplate(newTemplateName.trim(), newTemplateContent);
    setNewTemplateName('');
    setIsCreatingNew(false);
  };

  const handleApply = (content: string) => {
    onApplyTemplate(content);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '780px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
        {/* Cabecera del Modal */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--color-primary)' }}>
              <BookOpen size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                Plantillas para: {section.title}
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Gestiona y reutiliza redacciones especializadas para esta sección procesal
              </span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Formulario de Creación de Plantilla */}
        {isCreatingNew ? (
          <form onSubmit={handleSaveCurrentAsTemplate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem', padding: '1rem', backgroundColor: '#F8FAFC', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <strong style={{ fontSize: '0.9rem', color: 'var(--color-secondary)' }}>
                Guardar Nueva Plantilla para esta Sección
              </strong>
              <button type="button" className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => setIsCreatingNew(false)}>
                Cancelar
              </button>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Nombre de la Plantilla * (Ej. Proemio para Contratos, Demanda Ejecutiva Mercantil, Amparo en Revisión...)
              </label>
              <input
                type="text"
                required
                placeholder="Nombre descriptivo de la plantilla..."
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
                style={{ width: '100%', padding: '0.45rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 600 }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Texto Base de la Plantilla (admite variables vivas como {'{{actor}}'}, {'{{demandado}}'})
              </label>
              <textarea
                rows={6}
                required
                value={newTemplateContent}
                onChange={(e) => setNewTemplateContent(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontFamily: 'var(--font-editor)', fontSize: '0.9rem', lineHeight: '1.5' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button type="submit" className="btn btn-primary" style={{ fontSize: '0.85rem' }}>
                <Save size={15} /> Guardar en Catálogo de la Sección
              </button>
            </div>
          </form>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              Plantillas registradas: <strong>{templatesList.length}</strong>
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setNewTemplateContent(section.content || '');
                  setNewTemplateName(`Plantilla de ${section.title} (${new Date().toLocaleDateString()})`);
                  setIsCreatingNew(true);
                }}
                style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem' }}
                title="Guardar el texto actual de esta sección como una nueva plantilla reutilizable"
              >
                <Save size={14} /> Guardar sección actual como plantilla
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setNewTemplateContent('');
                  setNewTemplateName('');
                  setIsCreatingNew(true);
                }}
                style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem' }}
              >
                <Plus size={14} /> Crear plantilla desde cero
              </button>
            </div>
          </div>
        )}

        {/* Lista y Menú de Plantillas Disponibles */}
        {templatesList.length === 0 && !isCreatingNew ? (
          <div style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#F8FAFC', borderRadius: '8px', border: '1px dashed var(--color-border)' }}>
            <FileText size={32} color="#94A3B8" style={{ margin: '0 auto 0.5rem' }} />
            <p style={{ color: 'var(--color-text)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>
              No existen plantillas guardadas para esta sección
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
              Puedes guardar el texto actual de esta sección o crear una redacción especializada (ej. para demandas, convenios, recursos).
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setNewTemplateContent(section.content || '');
                setNewTemplateName(`Plantilla de ${section.title}`);
                setIsCreatingNew(true);
              }}
              style={{ fontSize: '0.85rem' }}
            >
              <Save size={15} /> Guardar sección actual como plantilla
            </button>
          </div>
        ) : (
          !isCreatingNew && (
            <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '1rem', minHeight: '260px' }}>
              {/* Menú Lateral de Plantillas */}
              <div style={{ border: '1px solid var(--color-border)', borderRadius: '6px', overflowY: 'auto', maxHeight: '300px', backgroundColor: '#F8FAFC' }}>
                {templatesList.map((tpl) => (
                  <div
                    key={tpl.id}
                    onClick={() => setSelectedTemplateId(tpl.id)}
                    style={{
                      padding: '0.6rem 0.75rem',
                      borderBottom: '1px solid var(--color-border)',
                      backgroundColor: selectedTemplateId === tpl.id ? '#EFF6FF' : '#FFFFFF',
                      borderLeft: selectedTemplateId === tpl.id ? '3px solid var(--color-primary)' : '3px solid transparent',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.35rem'
                    }}
                  >
                    <div style={{ overflow: 'hidden' }}>
                      <strong style={{ fontSize: '0.8rem', color: selectedTemplateId === tpl.id ? 'var(--color-primary)' : 'var(--color-secondary)', display: 'block', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                        {tpl.name}
                      </strong>
                      <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                        {new Date(tpl.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`¿Eliminar la plantilla "${tpl.name}"?`)) {
                          onDeleteTemplate(tpl.id);
                        }
                      }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', padding: '0.2rem' }}
                      title="Eliminar plantilla"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Vista Previa y Aplicación de la Plantilla Seleccionada */}
              {selectedTemplate ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', border: '1px solid var(--color-border)', borderRadius: '6px', padding: '0.75rem', backgroundColor: '#FFFFFF' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F1F5F9', paddingBottom: '0.4rem' }}>
                    <div>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--color-secondary)' }}>{selectedTemplate.name}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>
                        Texto original con variables vivas:
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleApply(selectedTemplate.content)}
                      style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem' }}
                    >
                      <Check size={14} /> Aplicar a esta Sección
                    </button>
                  </div>

                  <div style={{ flex: 1, maxHeight: '180px', overflowY: 'auto', padding: '0.5rem', backgroundColor: '#F8FAFC', borderRadius: '4px', border: '1px solid #E2E8F0', fontFamily: 'var(--font-editor)', fontSize: '0.85rem', lineHeight: '1.5', whiteSpace: 'pre-wrap' }}>
                    {selectedTemplate.content}
                  </div>

                  {/* Vista Previa Resuelta */}
                  <div style={{ padding: '0.4rem 0.6rem', backgroundColor: '#EFF6FF', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--color-primary)' }}>
                    <strong>Vista con variables vivas del caso:</strong>
                    <div style={{ marginTop: '0.2rem', color: '#1E293B', maxHeight: '60px', overflowY: 'auto', whiteSpace: 'pre-wrap' }}>
                      {VariableEngine.resolve(selectedTemplate.content, variables)}
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                  Selecciona una plantilla de la lista lateral para previsualizar y aplicar.
                </div>
              )}
            </div>
          )
        )}

        {/* Pie de Modal */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
