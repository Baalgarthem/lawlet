import React, { useState } from 'react';
import { Variable as VariableIcon, Plus, CheckCircle2, Sparkles } from 'lucide-react';
import { Variable, VariableScope } from '../../domain/Entities';

interface VariablesViewProps {
  variables: Variable[];
  onAddVariable: (data: {
    title: string;
    value: string;
    trigger: string;
    scope: VariableScope;
    category: string;
  }) => Promise<void>;
}

export const VariablesView: React.FC<VariablesViewProps> = ({ variables, onAddVariable }) => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [trigger, setTrigger] = useState('@');
  const [scope, setScope] = useState<VariableScope>('global');
  const [category, setCategory] = useState('general');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !value.trim()) return;

    await onAddVariable({
      title: title.trim().toLowerCase().replace(/\s+/g, '_'),
      value,
      trigger,
      scope,
      category
    });

    setMessage('Variable registrada con éxito.');
    setTitle('');
    setValue('');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="view-container">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
          Motor de Variables y Triggers Contextuales
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Configura variables dinámicas vivas asociadas a triggers (@, !, @!) para autocompletado en el editor.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '1.5rem' }}>
        {/* Formulario de Creación de Variable */}
        <div className="card">
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={18} color="var(--color-primary)" />
            <span>Registrar Nueva Variable</span>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '0.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>Trigger *</label>
                <select
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value)}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF', fontWeight: 700 }}
                >
                  <option value="@">@ (Abogado/Juzgado)</option>
                  <option value="!">! (Cliente/Expediente)</option>
                  <option value="@!">@! (Pagos/CLABE)</option>
                  <option value="$$">$$ (Financiero)</option>
                  <option value="#"># (Referencias)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>Nombre / Clave *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. cedula_titular"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>Valor de Reemplazo *</label>
              <textarea
                rows={3}
                required
                placeholder="Texto o dato exacto a sustituir en el documento..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>Alcance (Scope)</label>
                <select
                  value={scope}
                  onChange={(e) => setScope(e.target.value as VariableScope)}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px', backgroundColor: '#FFFFFF' }}
                >
                  <option value="global">Global (Todo el Despacho)</option>
                  <option value="case">Local a Caso</option>
                  <option value="client">Local a Cliente</option>
                  <option value="file">Local a Expediente</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>Categoría</label>
                <input
                  type="text"
                  placeholder="Ej. datos_bancarios"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
              {message && (
                <span style={{ fontSize: '0.85rem', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <CheckCircle2 size={16} /> {message}
                </span>
              )}
              <button type="submit" className="btn btn-primary" style={{ marginLeft: 'auto' }}>
                <Plus size={16} /> Guardar Variable
              </button>
            </div>
          </form>
        </div>

        {/* Listado de Variables Registradas */}
        <div className="card">
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={20} color="var(--color-primary)" />
            <span>Catálogo Activo de Variables ({variables.length})</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxHeight: '480px', overflowY: 'auto' }}>
            {variables.map((v) => (
              <div
                key={v.id}
                style={{
                  padding: '0.75rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '6px',
                  backgroundColor: 'var(--color-bg)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                  <span className="variable-badge">{v.trigger}{v.title}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    Alcance: <strong>{v.scope}</strong>
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text)', fontWeight: 500 }}>
                  {v.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
