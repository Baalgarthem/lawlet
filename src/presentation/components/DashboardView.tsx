import React from 'react';
import {
  Users,
  Briefcase,
  FolderOpen,
  FileText,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Compass,
  Layers
} from 'lucide-react';
import { Client, Case, LegalFile, Document } from '../../domain/Entities';

interface DashboardViewProps {
  clients: Client[];
  cases: Case[];
  legalFiles: LegalFile[];
  documents: Document[];
  onNavigate: (tab: 'editor' | 'intake' | 'cases' | 'variables') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  clients,
  cases,
  legalFiles,
  documents,
  onNavigate
}) => {
  return (
    <div className="view-container">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
          Panel de Control Jurídico
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Resumen general de clientes, expedientes, escritos y variables en activo.
        </p>
      </div>

      {/* Métricas Principales */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--color-primary)' }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{clients.length}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Clientes Registrados</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#F3E8FF', borderRadius: '8px', color: '#7E22CE' }}>
            <Briefcase size={24} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{cases.length}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Casos Activos</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#FEF3C7', borderRadius: '8px', color: '#B45309' }}>
            <FolderOpen size={24} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{legalFiles.length}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Expedientes Radicados</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#ECFDF5', borderRadius: '8px', color: 'var(--color-accent)' }}>
            <FileText size={24} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{documents.length}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Escritos Redactados</div>
          </div>
        </div>
      </div>

      {/* GUÍA DE INICIO Y MOTOR DE VARIABLES */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* BLOQUE 1: ¿CÓMO FUNCIONA Y CÓMO EMPEZAR? */}
        <div className="card" style={{ borderLeft: '4px solid var(--color-primary)' }}>
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Compass size={20} color="var(--color-primary)" />
            <span>Guía de Inicio: ¿Cómo funciona Lawlet y qué ver primero?</span>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--color-text)', lineHeight: '1.6', marginBottom: '1rem' }}>
            Lawlet está diseñado bajo la filosofía <strong>Editor-First</strong> y adaptado al rigor del foro judicial mexicano. Para aprovechar al máximo la suite, sigue este orden recomendado:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', padding: '0.65rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
              <div style={{ padding: '0.35rem 0.6rem', backgroundColor: '#DC2626', color: '#FFFFFF', borderRadius: '4px', fontWeight: 800, fontSize: '0.8rem' }}>
                1°
              </div>
              <div style={{ flex: 1 }}>
                <strong style={{ fontSize: '0.85rem', color: 'var(--color-secondary)' }}>Registrar al Abogado Titular (Paso Obligatorio)</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                  Si la base de datos está vacía, el sistema se bloquea por seguridad. Al dar de alta tu cédula profesional y despacho, se desbloquean automáticamente todas las funciones del editor.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', padding: '0.65rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
              <div style={{ padding: '0.35rem 0.6rem', backgroundColor: 'var(--color-primary)', color: '#FFFFFF', borderRadius: '4px', fontWeight: 800, fontSize: '0.8rem' }}>
                2°
              </div>
              <div style={{ flex: 1 }}>
                <strong style={{ fontSize: '0.85rem', color: 'var(--color-secondary)' }}>Sección de Clientes / Intake (Primer Contacto)</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                  Cada cliente nuevo inicia con un <em>Diagnóstico Inicial</em> inmutable (consulta preventiva, juicio existente, problema administrativo), preservando el estado original del asunto.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', padding: '0.65rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
              <div style={{ padding: '0.35rem 0.6rem', backgroundColor: '#7E22CE', color: '#FFFFFF', borderRadius: '4px', fontWeight: 800, fontSize: '0.8rem' }}>
                3°
              </div>
              <div style={{ flex: 1 }}>
                <strong style={{ fontSize: '0.85rem', color: 'var(--color-secondary)' }}>Apertura de Casos & Radicación de Expedientes</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                  Vincula al Cliente con el Abogado, define la materia (Mercantil, Civil, Amparo, Penal) y asocia el Juzgado y Número de Expediente oficial.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', padding: '0.65rem', backgroundColor: '#EFF6FF', borderRadius: '6px', border: '1px solid #BFDBFE' }}>
              <div style={{ padding: '0.35rem 0.6rem', backgroundColor: 'var(--color-accent)', color: '#FFFFFF', borderRadius: '4px', fontWeight: 800, fontSize: '0.8rem' }}>
                4°
              </div>
              <div style={{ flex: 1 }}>
                <strong style={{ fontSize: '0.85rem', color: 'var(--color-primary)' }}>Editor Jurídico: Secciones Drag-and-Drop & Fojas Reales</strong>
                <p style={{ fontSize: '0.8rem', color: '#1E293B', marginTop: '0.2rem' }}>
                  El corazón de Lawlet. Redacta mediante bloques independientes, aplica plantillas forenses, reordena arrastrando, alterna entre Modo Edición (✏️) y Modo Lectura (📖👓) y visualiza la separación física de fojas con membrete y marca de agua.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BLOQUE 2: MOTOR DE VARIABLES VIVAS & ALCANCES */}
        <div className="card" style={{ borderLeft: '4px solid var(--color-accent)' }}>
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={20} color="var(--color-accent)" />
            <span>Motor de Variables Vivas: Alcances & Triggers</span>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--color-text)', lineHeight: '1.6', marginBottom: '0.75rem' }}>
            Las variables son marcadores inteligentes que se reemplazan en tiempo real en tus escritos y encabezados según los datos reales del caso.
          </p>

          {/* Tipos y Triggers */}
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px', display: 'block', marginBottom: '0.4rem' }}>
              Triggers Rápidos del Teclado:
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div style={{ padding: '0.5rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                <span className="variable-badge" style={{ fontSize: '0.8rem' }}>@nombre</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                  <strong>Globales / Despacho:</strong> Cédula, abogado titular, firma, despacho.
                </p>
              </div>
              <div style={{ padding: '0.5rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                <span className="variable-badge" style={{ fontSize: '0.8rem', color: '#7E22CE', backgroundColor: '#FAF5FF', borderColor: '#E9D5FF' }}>!nombre</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                  <strong>Cliente / Caso:</strong> Actor, demandado, domicilio, RFC.
                </p>
              </div>
              <div style={{ padding: '0.5rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)', gridColumn: 'span 2' }}>
                <span className="variable-badge" style={{ fontSize: '0.8rem', color: '#B45309', backgroundColor: '#FFFBEB', borderColor: '#FDE68A' }}>@!nombre</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                  <strong>Expediente / Judicial:</strong> Número de expediente, juzgado radicado, juicio, secretaría.
                </p>
              </div>
            </div>
          </div>

          {/* Alcances y Snapshots */}
          <div style={{ backgroundColor: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '6px', padding: '0.65rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#065F46', fontWeight: 700, fontSize: '0.8rem', marginBottom: '0.25rem' }}>
              <Layers size={14} />
              <span>Snapshot Inmutable al Presentar:</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#047857', lineHeight: '1.4' }}>
              Cuando marcas un escrito como <strong>Presentado (🔒)</strong>, Lawlet congela el documento y fija permanentemente los valores de las variables en un snapshot histórico que nunca cambiará aunque modifiques los datos del cliente o expediente en el futuro.
            </p>
          </div>
        </div>
      </div>

      {/* Flujo de Fase 1 y Accesos Rápidos */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={18} color="var(--color-primary)" />
            <span>Accesos Rápidos a Módulos</span>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
            Navega directamente a las diferentes áreas de trabajo de la suite jurídica:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--color-bg)', borderRadius: '6px' }}>
              <div>
                <strong>1. Primer Contacto & Diagnóstico Inicial (Intake)</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Captura el cliente y su diagnóstico histórico inmutable.</p>
              </div>
              <button className="btn btn-secondary" onClick={() => onNavigate('intake')}>
                Ir a Intake <ArrowRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--color-bg)', borderRadius: '6px' }}>
              <div>
                <strong>2. Creación de Caso y Radicación de Expediente</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Asocia juzgados, autoridades y materias.</p>
              </div>
              <button className="btn btn-secondary" onClick={() => onNavigate('cases')}>
                Ver Casos <ArrowRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--color-bg)', borderRadius: '6px' }}>
              <div>
                <strong>3. Catálogo de Variables Vivas</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Crea y gestiona variables personalizadas para tus escritos.</p>
              </div>
              <button className="btn btn-secondary" onClick={() => onNavigate('variables')}>
                Ver Variables <ArrowRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: '#EFF6FF', borderRadius: '6px', border: '1px solid #BFDBFE' }}>
              <div>
                <strong style={{ color: 'var(--color-primary)' }}>4. Editor Jurídico Forense</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Redacción modular, secciones drag-and-drop y fojas mexicanas.</p>
              </div>
              <button className="btn btn-primary" onClick={() => onNavigate('editor')}>
                Abrir Editor <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldAlert size={18} color="var(--color-accent)" />
            <span>Garantías de Arquitectura</span>
          </div>
          <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><strong>Local-First:</strong> Privacidad total de expedientes y datos confidenciales.</li>
            <li><strong>Snapshots Inmutables:</strong> Fidelidad histórica asegurada para escritos presentados.</li>
            <li><strong>Feature Access:</strong> Candados modulares en 4 capas de seguridad.</li>
            <li><strong>Independencia de Donaciones:</strong> Soporte voluntario vía PayPal sin interferir en licencias.</li>
            <li><strong>Formato Forense Mexicano:</strong> 30mm de margen de costura, Arial 12pt, interlineado 1.5 y fojas continuas.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
