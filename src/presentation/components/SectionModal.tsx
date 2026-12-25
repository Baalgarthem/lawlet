import React, { useState, useEffect } from 'react';
import { X, Sparkles, CheckCircle2, FileText, BookmarkPlus } from 'lucide-react';
import { LegalSection, Variable } from '../../domain/Entities';
import { VariableEngine } from '../../application/VariableEngine';
import { PREDEFINED_LEGAL_SECTIONS, PredefinedSectionTemplate } from '../../domain/PredefinedSections';

interface SectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  section: LegalSection | null;
  variables: Variable[];
  onSaveSection: (section: LegalSection) => void;
  isNew?: boolean;
}

export const SectionModal: React.FC<SectionModalProps> = ({
  isOpen,
  onClose,
  section,
  variables,
  onSaveSection,
  isNew = false
}) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState(section?.title || '');
  const [content, setContent] = useState(section?.content || '');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (section) {
      setTitle(section.title);
      setContent(section.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [section]);

  const handleApplyTemplate = (tpl: PredefinedSectionTemplate) => {
    setTitle(tpl.title);
    setContent(tpl.defaultContent);
  };

  const handleInsertVariable = (v: Variable) => {
    const token = `{{${v.title}}}`;
    setContent((prev) => (prev ? prev + ' ' : '') + token);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSaveSection({
      id: section?.id || 'sec_' + Date.now(),
      title: title.trim(),
      content: content,
      order: section?.order ?? 99
    });
    onClose();
  };

  const resolvedPreview = VariableEngine.resolve(content, variables);
  const filteredVars = variables.filter((v) =>
    v.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '720px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--color-primary)' }}>
              <FileText size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                {isNew ? 'Crear Nueva Sección Procesal' : `Editar Sección: ${section?.title || ''}`}
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Contenedor independiente de texto con soporte de variables dinámicas
              </span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Plantillas Procesales Forenses Predefinidas */}
        <div style={{ backgroundColor: '#F8FAFC', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem' }}>
            <BookmarkPlus size={15} color="var(--color-primary)" />
            <strong style={{ fontSize: '0.8rem', color: 'var(--color-secondary)' }}>Plantillas Forenses Predefinidas (Clic para auto-llenar):</strong>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {PREDEFINED_LEGAL_SECTIONS.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                className="btn btn-secondary"
                onClick={() => handleApplyTemplate(tpl)}
                style={{
                  fontSize: '0.75rem',
                  padding: '0.25rem 0.5rem',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #CBD5E1',
                  borderRadius: '4px',
                  fontWeight: 600
                }}
                title={`${tpl.category}: ${tpl.description}`}
              >
                + {tpl.title}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              Título de la Sección Procesal *
            </label>
            <input
              type="text"
              required
              placeholder="Ej. I. PROEMIO, II. HECHOS, III. PRUEBAS, CAPÍTULO DE SUSPENSIÓN..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', fontWeight: 600 }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Contenido del Contenedor
              </label>
              <textarea
                rows={9}
                placeholder="Escribe el texto de esta sección procesal. Puedes insertar variables dinámicas como {{abogado}}, {{cliente}}, {{juzgado}}..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', fontFamily: 'var(--font-editor)', fontSize: '0.95rem', lineHeight: '1.6' }}
              />
            </div>

            {/* Panel de Inserción de Variables */}
            <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: '#F8FAFC', border: '1px solid var(--color-border)', borderRadius: '6px', padding: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem' }}>
                <Sparkles size={15} color="var(--color-primary)" />
                <strong style={{ fontSize: '0.8rem', color: 'var(--color-secondary)' }}>Insertar Variables</strong>
              </div>
              <input
                type="text"
                placeholder="Buscar variable..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ padding: '0.3rem 0.5rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.75rem', marginBottom: '0.5rem' }}
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', overflowY: 'auto', maxHeight: '180px' }}>
                {filteredVars.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleInsertVariable(v)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.35rem 0.5rem',
                      border: '1px solid var(--color-border)',
                      borderRadius: '4px',
                      backgroundColor: '#FFFFFF',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <span className="variable-badge" style={{ fontSize: '0.75rem' }}>{v.trigger}{v.title}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '90px' }}>
                      {v.value}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Previsualización en Tiempo Real de la Sección */}
          <div style={{ padding: '0.65rem 0.85rem', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '6px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-primary)', display: 'block', marginBottom: '0.25rem' }}>
              Vista Previa con Variables Resueltas:
            </span>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', whiteSpace: 'pre-wrap', fontFamily: 'var(--font-editor)', maxHeight: '90px', overflowY: 'auto' }}>
              {resolvedPreview || <em style={{ color: 'var(--color-text-muted)' }}>Sin contenido</em>}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <CheckCircle2 size={16} /> Guardar Sección
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
