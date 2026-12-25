import React, { useState, useEffect } from 'react';
import { X, Sparkles, CheckCircle2, AlignRight, Landmark, UserCheck, BookOpen, Stamp, Building2 } from 'lucide-react';
import { Variable, HeaderElement } from '../../domain/Entities';
import { VariableEngine } from '../../application/VariableEngine';

interface HeaderEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  element: HeaderElement | null;
  variables: Variable[];
  onSave: (element: HeaderElement) => void;
}

export const HeaderEditModal: React.FC<HeaderEditModalProps> = ({
  isOpen,
  onClose,
  element,
  variables,
  onSave
}) => {
  if (!isOpen || !element) return null;

  const [title, setTitle] = useState(element.title);
  const [content, setContent] = useState(element.content);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (element) {
      setTitle(element.title);
      setContent(element.content);
    }
  }, [element, isOpen]);

  const getMeta = () => {
    switch (element.type) {
      case 'rubro':
        return {
          title: 'Rubro Forense (Esquina Superior Derecha)',
          desc: 'Se alinea a la derecha con interlineado sencillo (1.0). Incluye: Expediente, Actor, Demandado y Juicio.',
          icon: <AlignRight size={22} />,
          alignment: 'right',
          presets: [
            {
              name: 'Juicio Mercantil / Civil Estándar',
              text: 'EXPEDIENTE: {{expediente}}\nACTOR: {{actor}}\nDEMANDADO: {{demandado}}\nJUICIO: {{juicio}}'
            },
            {
              name: 'Juicio de Amparo Indirecto',
              text: 'JUICIO DE AMPARO: {{expediente}}\nQUEJOSO: {{actor}}\nAUTORIDAD RESPONSABLE: {{demandado}}\nTERCERO INTERESADO: {{cliente}}'
            },
            {
              name: 'Juicio Ejecutivo Mercantil',
              text: 'EXPEDIENTE: {{expediente}}\nACTOR: {{actor}}\nDEMANDADO: {{demandado}}\nJUICIO: EJECUTIVO MERCANTIL ORAL'
            }
          ]
        };
      case 'autoridad':
        return {
          title: 'Destinatario y Autoridad (Izquierda)',
          desc: 'En mayúsculas y negritas. Usa "C." para juzgados unipersonales, "H." para tribunales colegiados y "EN TURNO" si es escrito inicial.',
          icon: <Landmark size={22} />,
          alignment: 'left',
          presets: [
            {
              name: 'Juzgado Local Inicial (C. Juez ... EN TURNO)',
              text: 'C. JUEZ DE LO CIVIL EN TURNO\nDEL DISTRITO JUDICIAL DE {{ciudad}}\nP R E S E N T E .'
            },
            {
              name: 'Juzgado Local Radicado (Con Juzgado Asignado)',
              text: 'C. JUEZ {{juzgado}}\nDEL PRIMER DISTRITO JUDICIAL\nP R E S E N T E .'
            },
            {
              name: 'Juzgado de Distrito Federal / Amparo',
              text: 'C. JUEZ DE DISTRITO EN MATERIA CIVIL EN EL ESTADO DE {{estado}}\nEN TURNO\nP R E S E N T E .'
            },
            {
              name: 'Tribunal Colegiado / Pluripersonal (H.)',
              text: 'H. TRIBUNAL COLEGIADO EN MATERIA PENAL DEL {{distrito_judicial}}\nEN TURNO\nP R E S E N T E .'
            },
            {
              name: 'Fiscalía / Ministerio Público (C. Fiscal)',
              text: 'C. AGENTE DEL MINISTERIO PÚBLICO EN TURNO\nDE LA FISCALÍA GENERAL DE JUSTICIA\nP R E S E N T E .'
            }
          ]
        };
      case 'comparecencia':
        return {
          title: 'Comparecencia y Proemio (Quién Escribe)',
          desc: 'Texto justificado con sangría procesal de 2.5rem. Va 2 enters abajo de P R E S E N T E .',
          icon: <UserCheck size={22} />,
          alignment: 'justify',
          presets: [
            {
              name: 'Por Propio Derecho',
              text: '{{actor}}, por mi propio derecho, señalando como domicilio para oír y recibir toda clase de notificaciones el ubicado en {{despacho}}, respetuosamente comparezco a exponer:'
            },
            {
              name: 'Por Apoderado Legal / Representante',
              text: '{{demandado}}, por conducto de mi apoderado legal {{abogado}}, con cédula profesional {{cedula}}, señalando como domicilio procesal el ubicado en {{despacho}}, respetuosamente comparezco a exponer:'
            },
            {
              name: 'Abogado en Términos del Art. 1069 / 12',
              text: '{{abogado}}, promoviendo en mi carácter de abogado patrono en términos amplios de la parte demandada {{cliente}}, señalando domicilio procesal en {{despacho}}, comparezco a exponer:'
            }
          ]
        };
    }
  };

  const meta = getMeta();

  const handleInsertVariable = (v: Variable) => {
    const token = `{{${v.title}}}`;
    setContent((prev) => (prev ? prev + ' ' : '') + token);
  };

  const handleInsertSnippet = (snippet: string) => {
    setContent((prev) => (prev ? prev + ' ' + snippet : snippet));
  };

  const handleApplyPreset = (text: string) => {
    setContent(text);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...element,
      title: title.trim(),
      content: content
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
      <div className="modal-card" style={{ maxWidth: '780px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
        {/* Cabecera del Modal */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--color-primary)' }}>
              {meta.icon}
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                {meta.title}
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                {meta.desc}
              </span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Botones de Asistente Rápido y Reglas Forenses */}
        <div style={{ padding: '0.65rem 0.85rem', backgroundColor: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: '6px', marginBottom: '1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#92400E', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Stamp size={14} /> Fórmulas y Tratamientos Rápidos Forenses:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {element.type === 'autoridad' && (
              <>
                <button
                  type="button"
                  onClick={() => handleInsertSnippet('C. JUEZ')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF' }}
                  title="Ciudadano Juez (Unipersonal)"
                >
                  + "C. JUEZ"
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertSnippet('H. TRIBUNAL COLEGIADO')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF' }}
                  title="Honorable Tribunal (Órgano Pluripersonal)"
                >
                  + "H. TRIBUNAL"
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertSnippet('C. AGENTE DEL MINISTERIO PÚBLICO')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF' }}
                  title="Ciudadano Agente del MP"
                >
                  + "C. FISCAL / MP"
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertSnippet('EN TURNO')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF', color: '#B45309', fontWeight: 700 }}
                  title="Obligatorio para escrito inicial antes de asignación"
                >
                  + "EN TURNO"
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertSnippet('\nP R E S E N T E .')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF', fontWeight: 700 }}
                  title="Cierre tradicional formal"
                >
                  + "P R E S E N T E ."
                </button>
              </>
            )}

            {element.type === 'rubro' && (
              <>
                <button
                  type="button"
                  onClick={() => handleInsertSnippet('EXPEDIENTE: {{expediente}}')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF' }}
                >
                  + "EXPEDIENTE"
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertSnippet('ACTOR: {{actor}}')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF' }}
                >
                  + "ACTOR"
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertSnippet('DEMANDADO: {{demandado}}')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF' }}
                >
                  + "DEMANDADO"
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertSnippet('JUICIO: {{juicio}}')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF' }}
                >
                  + "JUICIO"
                </button>
              </>
            )}
          </div>
        </div>

        {/* Plantillas Forenses Pre-definidas en 1 Clic */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>
            Seleccionar Plantilla Forense de Práctica Mexicana:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {meta.presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleApplyPreset(p.text)}
                className="btn btn-secondary"
                style={{ fontSize: '0.72rem', padding: '0.25rem 0.5rem', backgroundColor: '#F1F5F9' }}
              >
                <BookOpen size={12} color="var(--color-primary)" /> {p.name}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.65fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                Texto con Variables Dinámicas
              </label>
              <textarea
                rows={7}
                placeholder="Escribe el texto aquí. Puedes usar variables como {{actor}}, {{demandado}}, {{expediente}}, {{juzgado}}..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '6px',
                  fontFamily: 'Arial, sans-serif',
                  fontSize: '11pt',
                  lineHeight: element.type === 'rubro' ? '1.15' : '1.5'
                }}
              />
            </div>

            {/* Inserción de Variables */}
            <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: '#F8FAFC', border: '1px solid var(--color-border)', borderRadius: '6px', padding: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem' }}>
                <Sparkles size={15} color="var(--color-primary)" />
                <strong style={{ fontSize: '0.8rem', color: 'var(--color-secondary)' }}>Variables Vivas</strong>
              </div>
              <input
                type="text"
                placeholder="Filtrar variables..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ padding: '0.3rem 0.5rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.75rem', marginBottom: '0.5rem' }}
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', overflowY: 'auto', maxHeight: '150px' }}>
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
                    <span className="variable-badge" style={{ fontSize: '0.72rem' }}>{v.trigger}{v.title}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '85px' }}>
                      {v.value}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Previsualización en Formato Forense Exacto */}
          <div style={{ padding: '0.75rem 1rem', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '6px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-primary)', display: 'block', marginBottom: '0.25rem' }}>
              Alineación Forense Automática ({meta.alignment === 'right' ? 'Derecha' : meta.alignment === 'justify' ? 'Justificada con Sangría' : 'Izquierda en Mayúsculas'}):
            </span>
            <div
              style={{
                fontSize: '11pt',
                color: '#0F172A',
                whiteSpace: 'pre-wrap',
                fontFamily: 'Arial, sans-serif',
                textAlign: meta.alignment as any,
                textIndent: meta.alignment === 'justify' ? '2.5rem' : '0',
                fontWeight: element.type === 'autoridad' ? 700 : 400,
                lineHeight: element.type === 'rubro' ? '1.15' : '1.5',
                maxHeight: '100px',
                overflowY: 'auto'
              }}
            >
              {resolvedPreview || <em style={{ color: 'var(--color-text-muted)' }}>Sin contenido</em>}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <CheckCircle2 size={16} /> Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
