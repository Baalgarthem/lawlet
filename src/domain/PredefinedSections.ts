import { LegalSection, HeaderElement, DocumentFullTemplate } from './Entities';

export interface PredefinedSectionTemplate {
  id: string;
  category: 'Común' | 'Demanda' | 'Contestación' | 'Amparo' | 'Trámite';
  title: string;
  defaultContent: string;
  description: string;
}

export const PREDEFINED_LEGAL_SECTIONS: PredefinedSectionTemplate[] = [
  {
    id: 'tpl_proemio',
    category: 'Común',
    title: 'I. PROEMIO Y PERSONALIDAD',
    description: 'Acreditación de la personalidad y representación legal procesal.',
    defaultContent:
      'Que por medio del presente escrito, en mi carácter de apoderado legal debidamente acreditado en autos, comparezco a fin de promover en la vía y forma legal conducente el presente procedimiento.'
  },
  {
    id: 'tpl_prestaciones',
    category: 'Demanda',
    title: 'II. PRESTACIONES / ACCIONES',
    description: 'Enumeración clara y sucinta de lo que se reclama de la contraria.',
    defaultContent:
      'A) El pago inmediato de la cantidad de $0.00 MXN por concepto de suerte principal adeudada.\nB) El pago de los intereses moratorios generados al tipo legal hasta la total liquidación del adeudo.\nC) El pago de los gastos y costas procesales que se originen con motivo de la tramitación del presente juicio.'
  },
  {
    id: 'tpl_hechos',
    category: 'Común',
    title: 'III. CAPÍTULO DE HECHOS',
    description: 'Narrativa cronológica, clara y pormenorizada de los sucesos.',
    defaultContent:
      '1. En fecha [FECHA], la parte actora celebró con la parte demandada [ACTO O CONTRATO].\n2. Es el caso que a partir del día [FECHA INCUMPLIMIENTO], la demandada omitió el cumplimiento estipulado en la cláusula [CLÁUSULA].\n3. Habiéndose requerido extrajudicialmente el debido cumplimiento, la demandada se negó de forma injustificada.'
  },
  {
    id: 'tpl_derecho',
    category: 'Común',
    title: 'IV. FUNDAMENTOS DE DERECHO',
    description: 'Artículos sustantivos y adjetivos aplicables y jurisprudencia.',
    defaultContent:
      'I. En cuanto al fondo del asunto, son aplicables los artículos [ARTÍCULOS SUSTANTIVOS] y demás relativos del ordenamiento aplicable.\nII. Rigen el procedimiento las disposiciones normadas en los artículos [ARTÍCULOS ADJETIVOS / CÓDIGO PROCESAL] del Código de Procedimientos aplicable.'
  },
  {
    id: 'tpl_pruebas',
    category: 'Común',
    title: 'V. CAPÍTULO DE PRUEBAS',
    description: 'Oferta de pruebas: documental, testimonial, pericial, confesional, instrumental.',
    defaultContent:
      '1. DOCUMENTAL PRIVADA.- Consistente en el contrato base de la acción, que se acompaña como ANEXO 1.\n2. CONFESIONAL EXPRESA Y TÁCITA.- A cargo de la parte contraria, debiendo absolver posiciones al tenor del pliego respectivo.\n3. TESTIMONIAL.- A cargo de los testigos presenciales que se presentarán en la fecha que señale este juzgado.\n4. INSTRUMENTAL DE ACTUACIONES Y PRESUNCIONAL LEGAL Y HUMANA.- En todo lo que favorezca a los intereses de mi mandante.'
  },
  {
    id: 'tpl_suspension',
    category: 'Amparo',
    title: 'VI. CAPÍTULO DE SUSPENSIÓN',
    description: 'Solicitud de suspensión provisional y definitiva del acto reclamado.',
    defaultContent:
      'Con fundamento en los artículos 125, 128, 138 y 139 de la Ley de Amparo, solicito la SUSPENSIÓN PROVISIONAL y en su momento DEFINITIVA de los actos reclamados, toda vez que no se sigue perjuicio al interés social ni se contravienen disposiciones de orden público.'
  },
  {
    id: 'tpl_excepciones',
    category: 'Contestación',
    title: 'VII. EXCEPCIONES Y DEFENSAS',
    description: 'Oposición de excepciones de fondo, forma, prescripción o falta de acción.',
    defaultContent:
      '1. SINE ACTIONE AGIS (Falta de acción y derecho).- Toda vez que la actora no reúne los elementos constitutivos de la acción intentada.\n2. EXCEPCIÓN DE PLUS PETITIO.- En virtud de reclamarse cantidades exorbitantes y carentes de sustento contractual o jurídico.'
  },
  {
    id: 'tpl_petitorios',
    category: 'Común',
    title: 'VIII. PUNTOS PETITORIOS',
    description: 'Solicitudes concretas dirigidas al juzgador para el dictado de autos.',
    defaultContent:
      'PRIMERO.- Tenerme por presentado en tiempo y forma en los términos del presente escrito y documentos anexos.\nSEGUNDO.- Dar entrada a la presente solicitud y ordenar el emplazamiento de ley.\nTERCERO.- En su momento oportuno, dictar resolución definitiva favorable a mis representados.'
  },
  {
    id: 'tpl_protesta',
    category: 'Común',
    title: 'IX. PROTESTA Y FIRMA',
    description: 'Fórmula forense de cierre y firma del abogado postulante.',
    defaultContent:
      'PROTESTO LO NECESARIO EN DERECHO\nLugar y Fecha: [LUGAR], a [FECHA].\n\n\n________________________________________\nLIC. {{abogado}}\nCédula Profesional Núm. {{cedula}}'
  }
];

export const DEFAULT_PROCEDURAL_SECTIONS: LegalSection[] = [
  {
    id: 'sec_01',
    title: 'I. PROEMIO Y CONTESTACIÓN',
    content:
      'Que por medio del presente escrito, vengo en tiempo y forma a dar formal contestación a la improcedente demanda instaurada en contra de mi representada...',
    order: 1,
    enabled: true,
    isDefault: true,
    templates: [
      {
        id: 'tpl_proemio_demanda',
        name: 'Proemio para Demanda Inicial',
        content: 'Que por medio del presente escrito, en la vía ordinaria mercantil y en ejercicio de la acción de pago, vengo a demandar a {{demandado}}...',
        createdAt: new Date().toISOString()
      },
      {
        id: 'tpl_proemio_contestacion',
        name: 'Proemio para Contestación de Demanda',
        content: 'Que por medio del presente escrito, vengo en tiempo y forma a dar formal contestación a la improcedente demanda instaurada en contra de mi representada...',
        createdAt: new Date().toISOString()
      },
      {
        id: 'tpl_proemio_contrato',
        name: 'Proemio Especial de Transacción / Convenio',
        content: 'Que por medio del presente ocurso, comparecemos ambas partes a fin de someter a la debida ratificación judicial el convenio transaccional anexo...',
        createdAt: new Date().toISOString()
      }
    ]
  },
  {
    id: 'sec_02',
    title: 'II. ANTECEDENTES Y HECHOS',
    content:
      '1. Es parcialmente cierto el hecho correlativo que se contesta...\n2. En cuanto al segundo hecho, se aclara que la obligación fue satisfecha oportunamente.',
    order: 2,
    enabled: true,
    isDefault: true,
    templates: [
      {
        id: 'tpl_hechos_mercantil',
        name: 'Hechos de Incumplimiento Contractual Mercantil',
        content: '1. En fecha determinada, mi representada y la contraria celebraron contrato mercantil de suministro.\n2. La parte demandada incurrió en mora a partir de la fecha estipulada.',
        createdAt: new Date().toISOString()
      }
    ]
  },
  {
    id: 'sec_03',
    title: 'III. DERECHO Y EXCEPCIONES',
    content:
      'Opongo formalmente la excepción de falta de acción y derecho, sustentada en la legislación mercantil vigente.',
    order: 3,
    enabled: true,
    isDefault: true,
    templates: [
      {
        id: 'tpl_derecho_mercantil',
        name: 'Fundamentos de Derecho Mercantil General',
        content: 'Fundan el presente ocurso los artículos 1049, 1054, 1377 y demás relativos del Código de Comercio.',
        createdAt: new Date().toISOString()
      }
    ]
  },
  {
    id: 'sec_04',
    title: 'IV. PUNTOS PETITORIOS',
    content:
      'PRIMERO.- Tenerme por presentado en tiempo y forma con la personalidad acreditada.\nSEGUNDO.- Admitir las excepciones opuestas.\nTERCERO.- En su oportunidad, dictar sentencia absolutoria a favor de mi mandante.',
    order: 4,
    enabled: true,
    isDefault: true,
    templates: [
      {
        id: 'tpl_petitorios_standard',
        name: 'Petitorios Tipo de Contestación',
        content: 'PRIMERO.- Tenerme por presentado en tiempo y forma.\nSEGUNDO.- Dar vista a la contraria y en su momento dictar sentencia favorable.',
        createdAt: new Date().toISOString()
      }
    ]
  },
  {
    id: 'sec_05',
    title: 'V. PROTESTA Y FIRMA',
    content:
      'PROTESTO LO NECESARIO EN DERECHO\n\n{{abogado}}\nCédula Profesional: {{cedula}}',
    order: 5,
    enabled: true,
    isDefault: true,
    templates: [
      {
        id: 'tpl_firma_titular',
        name: 'Fórmula de Protesta y Cédula Profesional',
        content: 'PROTESTO LO NECESARIO EN DERECHO\n\nLIC. {{abogado}}\nCédula Profesional: {{cedula}}',
        createdAt: new Date().toISOString()
      }
    ]
  }
];

export const PREDEFINED_DOCUMENT_TEMPLATES: DocumentFullTemplate[] = [
  {
    id: 'doc_tpl_demanda_mercantil',
    name: 'Demanda Inicial de Juicio Ordinario Mercantil',
    description: 'Estructura procesal completa para demanda de pago de pesos por incumplimiento contractual.',
    legalArea: 'Mercantil',
    headerElements: [
      {
        id: 'hdr_01',
        type: 'rubro',
        title: 'Rubro Forense (Derecha)',
        content: 'EXPEDIENTE: {{expediente}}\nACTOR: {{actor}}\nDEMANDADO: {{demandado}}\nJUICIO: ORDINARIO MERCANTIL',
        enabled: true,
        order: 1
      },
      {
        id: 'hdr_02',
        type: 'autoridad',
        title: 'Destinatario / Autoridad (Izquierda)',
        content: 'C. JUEZ DE LO MERCANTIL EN TURNO\nDEL DISTRITO JUDICIAL CORRESPONDIENTE\nP R E S E N T E .',
        enabled: true,
        order: 2
      },
      {
        id: 'hdr_03',
        type: 'comparecencia',
        title: 'Quién Escribe / Comparecencia',
        content: '{{actor}}, por mi propio derecho, señalando como domicilio para oír y recibir toda clase de notificaciones el ubicado en {{despacho}}, y autorizando en los más amplios términos del artículo 1069 del Código de Comercio al Licenciado {{abogado}}, con cédula profesional {{cedula}}, ante Usted con el debido respeto comparezco a exponer:',
        enabled: true,
        order: 3
      }
    ],
    sections: [
      {
        id: 'sec_01',
        title: 'I. PROEMIO Y ACCIÓN INTENTADA',
        content: 'Que por medio del presente ocurso, en la vía Ordinaria Mercantil y en ejercicio de la acción de cobro de pesos, vengo a demandar a {{demandado}}...',
        order: 1,
        enabled: true,
        isDefault: true
      },
      {
        id: 'sec_02',
        title: 'II. PRESTACIONES RECLAMADAS',
        content: 'A) El pago inmediato de la cantidad adeudada.\nB) El pago de intereses moratorios al tipo legal.\nC) Gastos y costas del juicio.',
        order: 2,
        enabled: true,
        isDefault: true
      },
      {
        id: 'sec_03',
        title: 'III. CAPÍTULO DE HECHOS',
        content: '1. En fecha determinada las partes celebraron acto mercantil.\n2. La parte demandada incurrió en mora de pago.',
        order: 3,
        enabled: true,
        isDefault: true
      },
      {
        id: 'sec_04',
        title: 'IV. FUNDAMENTOS DE DERECHO',
        content: 'Fundan la presente demanda los artículos 1049, 1054, 1377 y demás relativos del Código de Comercio.',
        order: 4,
        enabled: true,
        isDefault: true
      },
      {
        id: 'sec_05',
        title: 'V. OFRECIMIENTO DE PRUEBAS',
        content: '1. Documental Privada.\n2. Confesional.\n3. Instrumental de Actuaciones y Presuncional.',
        order: 5,
        enabled: true,
        isDefault: true
      },
      {
        id: 'sec_06',
        title: 'VI. PUNTOS PETITORIOS',
        content: 'PRIMERO.- Tenerme por presentado con este escrito de demanda.\nSEGUNDO.- Emplazar a la parte demandada.\nTERCERO.- Dictar sentencia definitiva condenatoria.',
        order: 6,
        enabled: true,
        isDefault: true
      },
      {
        id: 'sec_07',
        title: 'VII. PROTESTA Y FIRMA',
        content: 'PROTESTO LO NECESARIO EN DERECHO\n\nLIC. {{abogado}}\nCédula Profesional: {{cedula}}',
        order: 7,
        enabled: true,
        isDefault: true
      }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'doc_tpl_promocion_tramite',
    name: 'Promoción de Trámite / Impulso Procesal',
    description: 'Escrito formal para solicitar dictado de autos, impulso de etapa o copias certificadas.',
    legalArea: 'Común',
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
        content: 'C. JUEZ DE LA CAUSA EN TURNO\nP R E S E N T E .',
        enabled: true,
        order: 2
      },
      {
        id: 'hdr_03',
        type: 'comparecencia',
        title: 'Quién Escribe / Comparecencia',
        content: 'LIC. {{abogado}}, con la personalidad debidamente acreditada y reconocida en autos del expediente al rubro indicado, respetuosamente comparezco a exponer:',
        enabled: true,
        order: 3
      }
    ],
    sections: [
      {
        id: 'sec_01',
        title: 'I. MANIFESTACIONES Y SOLICITUD',
        content: 'Que por medio del presente ocurso y toda vez que ha fenecido el término de ley concedido a la contraparte, solicito se declare la correspondiente preclusión y se continúe con la siguiente etapa procesal.',
        order: 1,
        enabled: true,
        isDefault: true
      },
      {
        id: 'sec_02',
        title: 'II. PUNTOS PETITORIOS',
        content: 'ÚNICO.- Acordar de conformidad lo solicitado por encontrarse ajustado a derecho.',
        order: 2,
        enabled: true,
        isDefault: true
      },
      {
        id: 'sec_03',
        title: 'III. PROTESTA Y FIRMA',
        content: 'PROTESTO LO NECESARIO EN DERECHO\n\nLIC. {{abogado}}\nCédula Profesional: {{cedula}}',
        order: 3,
        enabled: true,
        isDefault: true
      }
    ],
    createdAt: new Date().toISOString()
  }
];
