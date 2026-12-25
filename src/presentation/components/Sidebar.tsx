import React from 'react';
import {
  Scale,
  LayoutDashboard,
  FileEdit,
  UserPlus,
  Briefcase,
  Variable as VariableIcon,
  HeartHandshake
} from 'lucide-react';

export type ActiveTab = 'dashboard' | 'editor' | 'intake' | 'cases' | 'variables';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenDonation: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenDonation
}) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Scale size={28} color="#60A5FA" />
        <div>
          <div className="brand-title">Lawlet</div>
          <span className="brand-badge">Suite Jurídica</span>
        </div>
      </div>

      <ul className="nav-list">
        <li
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <LayoutDashboard size={18} />
          <span>Panel General</span>
        </li>

        <li
          className={`nav-item ${activeTab === 'cases' ? 'active' : ''}`}
          onClick={() => setActiveTab('cases')}
        >
          <Briefcase size={18} />
          <span>Casos & Asistente de Clientes</span>
        </li>

        <li
          className={`nav-item ${activeTab === 'intake' ? 'active' : ''}`}
          onClick={() => setActiveTab('intake')}
        >
          <UserPlus size={18} />
          <span>Histórico & Intake de Clientes</span>
        </li>

        <li
          className={`nav-item ${activeTab === 'editor' ? 'active' : ''}`}
          onClick={() => setActiveTab('editor')}
        >
          <FileEdit size={18} />
          <span>Editor de Escritos Forenses</span>
        </li>

        <li
          className={`nav-item ${activeTab === 'variables' ? 'active' : ''}`}
          onClick={() => setActiveTab('variables')}
        >
          <VariableIcon size={18} />
          <span>Motor de Variables</span>
        </li>
      </ul>

      <div className="sidebar-footer">
        <button className="btn-donate" onClick={onOpenDonation}>
          <HeartHandshake size={18} />
          <span>Apoyar el Desarrollo</span>
        </button>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 500 }}>
            Creado por Arturo R.
          </span>
          <span style={{ fontSize: '0.7rem', color: '#64748B' }}>
            v0.1.0 • Clean Architecture
          </span>
        </div>
      </div>
    </aside>
  );
};
