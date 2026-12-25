import React, { useState, useEffect } from 'react';
import { Sidebar, ActiveTab } from './presentation/components/Sidebar';
import { Header } from './presentation/components/Header';
import { DashboardView } from './presentation/components/DashboardView';
import { EditorView } from './presentation/components/EditorView';
import { IntakeView } from './presentation/components/IntakeView';
import { CasesView } from './presentation/components/CasesView';
import { VariablesView } from './presentation/components/VariablesView';
import { LawyerModal } from './presentation/components/LawyerModal';
import { ClientModal } from './presentation/components/ClientModal';
import { CaseModal } from './presentation/components/CaseModal';
import { DonationModal } from './presentation/components/DonationModal';
import { FeatureAccessModal } from './presentation/components/FeatureAccessModal';

import { repositories } from './infrastructure/StorageFactory';
import { LawyerService } from './application/LawyerService';
import { IntakeService, IntakeData } from './application/IntakeService';
import { CaseService } from './application/CaseService';
import { DocumentService } from './application/DocumentService';
import { Lawyer, Client, Case, LegalFile, Document, Variable, VariableScope, DocumentFullTemplate } from './domain/Entities';
import { DEFAULT_PROCEDURAL_SECTIONS } from './domain/PredefinedSections';

export const App: React.FC = () => {
  // Filosofía Editor-First: la aplicación inicia siempre en el Editor
  const [activeTab, setActiveTab] = useState<ActiveTab>('editor');

  // Estados de modales
  const [isLawyerModalOpen, setIsLawyerModalOpen] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isCaseModalOpen, setIsCaseModalOpen] = useState(false);
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isFeatureAccessOpen, setIsFeatureAccessOpen] = useState(false);

  // Estados de datos
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [principalLawyer, setPrincipalLawyer] = useState<Lawyer | null>(null);
  const [clients, setClients] = useState<Client[]>([]);
  const [cases, setCases] = useState<Case[]>([]);
  const [legalFiles, setLegalFiles] = useState<LegalFile[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [variables, setVariables] = useState<Variable[]>([]);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string>('');
  const [customDocumentTemplates, setCustomDocumentTemplates] = useState<DocumentFullTemplate[]>(() => {
    try {
      const saved = localStorage.getItem('lawlet_custom_doc_templates');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Instancias de servicios de aplicación
  const lawyerService = new LawyerService(repositories.lawyerRepo);
  const intakeService = new IntakeService(repositories.clientRepo, repositories.caseRepo, repositories.legalFileRepo);
  const caseService = new CaseService(repositories.caseRepo, repositories.legalFileRepo);
  const documentService = new DocumentService(repositories.documentRepo, repositories.variableRepo);

  const loadData = async () => {
    const loadedLawyers = await lawyerService.getLawyers();
    const loadedPrincipal = await lawyerService.getPrincipal();
    const loadedClients = await intakeService.getClients();
    const loadedCases = await caseService.getCases();
    const loadedFiles = await repositories.legalFileRepo.getAll();
    const loadedDocs = await documentService.getDocuments();
    const loadedVars = await repositories.variableRepo.getAll();

    setLawyers(loadedLawyers);
    setPrincipalLawyer(loadedPrincipal);
    setClients(loadedClients);
    setCases(loadedCases);
    setLegalFiles(loadedFiles);
    setDocuments(loadedDocs);
    setVariables(loadedVars);

    // Si no hay ningún abogado registrado, se abre obligatoriamente el modal
    if (!loadedPrincipal && loadedLawyers.length === 0) {
      setIsLawyerModalOpen(true);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Guardar plantillas en localStorage
  useEffect(() => {
    try {
      localStorage.setItem('lawlet_custom_doc_templates', JSON.stringify(customDocumentTemplates));
    } catch (e) {
      console.error('Error al persistir plantillas de documentos:', e);
    }
  }, [customDocumentTemplates]);

  // Manejador para registrar o actualizar abogado
  const handleSaveLawyer = async (data: Omit<Lawyer, 'id' | 'createdAt' | 'isPrincipal'>) => {
    await lawyerService.registerLawyer(data);
    await loadData();
    setIsLawyerModalOpen(false);
  };

  // Manejador para registrar cliente e intake
  const handleRegisterClient = async (data: IntakeData) => {
    await intakeService.registerIntake(data);
    await loadData();
  };

  // Manejador para registrar visitas al despacho
  const handleAddClientVisit = async (clientId: string, visitData: {
    reason: string;
    summary: string;
    agreedSteps: string;
    relatedCaseId?: string;
  }) => {
    await intakeService.addClientVisit(clientId, visitData);
    await loadData();
  };

  // Manejador para crear caso (relaciona cliente y abogado)
  const handleCreateCase = async (data: {
    title: string;
    clientId: string;
    legalArea: string;
    initialSituation: string;
    status: 'Activo' | 'En Pausa' | 'Concluido' | 'Archivado';
    openingDate: string;
    lawyerIds: string[];
  }) => {
    await caseService.createCase(data);
    await loadData();
  };

  // Manejador para actualizar cliente
  const handleUpdateClient = async (client: Client) => {
    await intakeService.updateClient(client);
    await loadData();
  };

  // Manejador para eliminar cliente
  const handleDeleteClient = async (clientId: string) => {
    await intakeService.deleteClient(clientId);
    await loadData();
  };

  // Manejador para asociar expediente
  const handleAddLegalFile = async (data: {
    caseId: string;
    fileNumber: string;
    courtAuthority: string;
    legalArea: string;
    procedureType: string;
    currentStage: string;
    status: string;
  }) => {
    await caseService.addLegalFile(data);
    await loadData();
  };

  // Manejadores de plantillas de documentos completos
  const handleSaveAsCustomTemplate = async (name: string, description: string, legalArea: string) => {
    const activeDoc = documents[0];
    if (!activeDoc) return;

    const newTpl: DocumentFullTemplate = {
      id: 'custom_doc_tpl_' + Date.now(),
      name,
      description,
      legalArea,
      headerElements: activeDoc.headerElements ? activeDoc.headerElements.map((h) => ({ ...h })) : [],
      sections: activeDoc.sections ? activeDoc.sections.map((s) => ({ ...s, templates: s.templates ? [...s.templates] : [] })) : [],
      createdAt: new Date().toISOString()
    };

    setCustomDocumentTemplates((prev) => [...prev, newTpl]);
  };

  const handleDeleteCustomTemplate = async (templateId: string) => {
    setCustomDocumentTemplates((prev) => prev.filter((t) => t.id !== templateId));
  };


  // Manejadores de documentos
  const handleSaveDocument = async (doc: Document) => {
    await documentService.saveDocument(doc);
    await loadData();
  };

  const handleFreezeDocument = async (docId: string) => {
    await documentService.freezeDocument(docId);
    await loadData();
  };

  const handleCreateNewDocument = async (title: string, caseId?: string) => {
    const newDoc: Document = {
      id: 'doc_' + Date.now(),
      title,
      content: '',
      headerElements: [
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
          content: 'C. JUEZ DE LO CIVIL / MERCANTIL EN TURNO\nDEL DISTRITO JUDICIAL CORRESPONDIENTE\nP R E S E N T E .',
          enabled: true,
          order: 2
        },
        {
          id: 'hdr_03',
          type: 'comparecencia',
          title: 'Quién Escribe / Comparecencia',
          content: '{{actor}}, por conducto de mi abogado patrono {{abogado}}, con cédula profesional {{cedula}}, señalando como domicilio procesal el ubicado en {{despacho}}, ante Usted con el debido respeto comparezco a exponer:',
          enabled: true,
          order: 3
        }
      ],
      sections: DEFAULT_PROCEDURAL_SECTIONS.map((s) => ({ ...s, templates: s.templates ? [...s.templates] : [] })),
      clientId: clients[0]?.id,
      caseId: caseId || cases[0]?.id,
      lawyerId: principalLawyer?.id,
      status: 'Borrador',
      isFrozen: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await documentService.saveDocument(newDoc);
    await loadData();
  };

  const handleAddVariable = async (data: {
    title: string;
    value: string;
    trigger: string;
    scope: VariableScope;
    category: string;
  }) => {
    const newVar: Variable = {
      ...data,
      id: 'var_' + Date.now(),
      createdAt: new Date().toISOString()
    };
    await repositories.variableRepo.save(newVar);
    await loadData();
  };

  // Función para simular estado vacío y probar el candado inicial
  const handleResetToEmptyState = async () => {
    if (principalLawyer) {
      // Vaciar
      const allLawyers = await repositories.lawyerRepo.getAll();
      for (const l of allLawyers) await repositories.lawyerRepo.delete(l.id);
      await loadData();
      setIsLawyerModalOpen(true);
    } else {
      // Re-crear demo
      await lawyerService.registerLawyer({
        fullName: 'Lic. Roberto Garza Treviño',
        professionalLicense: 'CED-8492019',
        lawFirm: 'Garza & Asociados',
        rfc: 'GATR850612ABC',
        email: 'roberto.garza@despacho.legal',
        phone: '+52 81 8345 6789',
        specializations: ['Civil', 'Mercantil', 'Amparo']
      });
      await loadData();
    }
  };

  const handleNavigateToEditor = (docId: string) => {
    setSelectedDocumentId(docId);
    setActiveTab('editor');
  };

  return (
    <div className="app-layout">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDonation={() => setIsDonationOpen(true)}
      />

      <div className="main-content">
        <Header
          principalLawyer={principalLawyer}
          onOpenLawyerModal={() => setIsLawyerModalOpen(true)}
          onOpenDonation={() => setIsDonationOpen(true)}
          onOpenFeatureAccess={() => setIsFeatureAccessOpen(true)}
          onResetToEmptyState={handleResetToEmptyState}
        />

        {activeTab === 'editor' && (
          <EditorView
            documents={documents}
            variables={variables}
            cases={cases}
            clients={clients}
            principalLawyer={principalLawyer}
            customDocumentTemplates={customDocumentTemplates}
            selectedDocumentId={selectedDocumentId}
            onSelectDocumentId={setSelectedDocumentId}
            onSaveDocument={handleSaveDocument}
            onFreezeDocument={handleFreezeDocument}
            onCreateNewDocument={handleCreateNewDocument}
            onSaveAsCustomTemplate={handleSaveAsCustomTemplate}
            onDeleteCustomTemplate={handleDeleteCustomTemplate}
            onOpenLawyerModal={() => setIsLawyerModalOpen(true)}
            onOpenClientModal={() => setIsClientModalOpen(true)}
            onOpenCaseModal={() => setIsCaseModalOpen(true)}
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            clients={clients}
            cases={cases}
            legalFiles={legalFiles}
            documents={documents}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'intake' && (
          <IntakeView
            clients={clients}
            cases={cases}
            legalFiles={legalFiles}
            documents={documents}
            variables={variables}
            principalLawyer={principalLawyer}
            onRegisterIntake={handleRegisterClient}
            onNavigateToEditor={handleNavigateToEditor}
          />
        )}

        {activeTab === 'cases' && (
          <CasesView
            cases={cases}
            clients={clients}
            legalFiles={legalFiles}
            onCreateCase={handleCreateCase}
            onAddLegalFile={handleAddLegalFile}
            onAddClientVisit={handleAddClientVisit}
            onRegisterClient={handleRegisterClient}
            onUpdateClient={handleUpdateClient}
            onDeleteClient={handleDeleteClient}
          />
        )}


        {activeTab === 'variables' && (
          <VariablesView
            variables={variables}
            onAddVariable={handleAddVariable}
          />
        )}
      </div>

      {/* Modales Independientes */}
      <LawyerModal
        isOpen={isLawyerModalOpen}
        onClose={() => setIsLawyerModalOpen(false)}
        principalLawyer={principalLawyer}
        onSaveLawyer={handleSaveLawyer}
        isMandatory={!principalLawyer}
      />

      <ClientModal
        isOpen={isClientModalOpen}
        onClose={() => setIsClientModalOpen(false)}
        onRegisterClient={handleRegisterClient}
      />

      <CaseModal
        isOpen={isCaseModalOpen}
        onClose={() => setIsCaseModalOpen(false)}
        clients={clients}
        lawyers={lawyers}
        onCreateCase={handleCreateCase}
      />

      <DonationModal
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
      />

      <FeatureAccessModal
        isOpen={isFeatureAccessOpen}
        onClose={() => setIsFeatureAccessOpen(false)}
      />
    </div>
  );
};
