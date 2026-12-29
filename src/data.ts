export type DictamenType =
  | 'CUMPLE'
  | 'CUMPLE CON BRECHAS SUBSANABLES'
  | 'CUMPLIMIENTO PARCIAL / REQUIERE VALIDACIÓN'
  | 'NO CUMPLE';

export type CalificacionType = 'ALTA' | 'MEDIA' | 'BAJA';

export type CandidateTheme = 'gold' | 'emerald' | 'amber' | 'danger' | 'rose';

export interface Fortaleza {
  req: string;
  level: string;
  analysis?: string;
  ev: string;
}

export interface AreaOportunidad {
  title: string;
  desc: string;
}

export interface FitItem {
  label: string;
  score: string;
  desc: string;
}

export interface ScorecardSubItem {
  name?: string;
  text?: string;
  status?: string;
  val?: string;
  ob?: string;
}

export interface ScorecardRow {
  r: string;
  req: string;
  ob: string;
  subItems?: ScorecardSubItem[];
}

export interface CmmsSubItem {
  label: string;
  text: string;
}

export interface CmmsItem {
  title: string;
  desc: string;
  subItems?: CmmsSubItem[];
}

export interface CmmsConclusion {
  dictamen: string;
  text: string;
}

export interface CmmsData {
  interviewUrl?: string;
  items?: CmmsItem[];
  conclusion?: CmmsConclusion;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  year: string;
  note?: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
}

export interface HighlightItem {
  title: string;
  desc: string;
}

export interface Candidate {
  id: string;
  name: string;
  age?: string | number;
  location?: string;
  incorporation?: string;
  lastRole?: string;
  lastCompany?: string;
  experienceSummary?: string;
  academicSummary?: string;
  highlights?: HighlightItem[];
  integralAnalysis?: string;
  title: string;
  school?: string;
  sub?: string;
  avatar?: string;
  cv?: string;
  salarioActual?: string;
  expectativaSalarial?: string;
  theme?: CandidateTheme;
  dictamen?: DictamenType | string;
  badge?: string;
  status?: string;
  calificacion?: CalificacionType | string;
  score?: string;
  education?: EducationEntry[];
  experience?: ExperienceEntry[];
  fortalezas: Fortaleza[];
  areas?: AreaOportunidad[];
  fit: FitItem[];
  scorecard: ScorecardRow[];
  cmms?: CmmsData;
  gaps: string;
}

export interface CriteriaInfoItem {
  icon: string;
  badgeClass: string;
  description: string;
}

export interface CompetencyDimension {
  titulo: string;
  peso: string;
  puntos: number;
  descripcion: string;
  evidencias: string[];
}

export interface CompetencyLevel {
  nivel: string;
  titulo: string;
  rango: string;
  porcentaje: number;
  badgeClass: string;
  definicion: string;
  criterioDecision: string;
  ejemplo: string;
}

export interface MetodologiaCompetenciasInfo {
  dimensiones: CompetencyDimension[];
  niveles: CompetencyLevel[];
}

// ============================================================================
// CRITERIOS OFICIALES DE EVALUACIÓN (PRESERVADOS PARA NUEVOS CANDIDATOS)
// ============================================================================

export const DICTAMEN_INFO: Record<DictamenType, CriteriaInfoItem> = {
  CUMPLE: {
    icon: '●',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
    description:
      'El candidato acredita de manera documental y conductual todos los requisitos normativos, técnicos y administrativos indispensables del puesto, sin riesgos críticos de incorporación inmediata.',
  },
  'CUMPLE CON BRECHAS SUBSANABLES': {
    icon: '▲',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-300',
    description:
      'Cumple con la estructura principal del perfil, pero presenta vacíos puntuales en herramientas, certificaciones complementarias o contexto operativo que pueden cerrarse mediante inducción o acompañamiento planificado.',
  },
  'CUMPLIMIENTO PARCIAL / REQUIERE VALIDACIÓN': {
    icon: '◆',
    badgeClass: 'bg-orange-50 text-orange-800 border-orange-300',
    description:
      'Muestra afinidad relevante en parte del perfil, pero existen elementos críticos sin respaldo documental suficiente o pendientes de validación técnica directa (entrevista especializada, referencias o prueba práctica).',
  },
  'NO CUMPLE': {
    icon: '■',
    badgeClass: 'bg-red-50 text-red-800 border-red-300',
    description:
      'No alcanza los requisitos obligatorios mínimos del perfil o presenta brechas estructurales de experiencia, normativa o control operativo que representan un alto riesgo para la posición.',
  },
};

export const CALIFICACION_INFO: Record<CalificacionType, CriteriaInfoItem> = {
  ALTA: {
    icon: '●',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    description:
      'Alineación sobresaliente con el alcance, nivel de responsabilidad, cultura operativa y exigencias del puesto. Puede asumir tracción temprana con mínima curva de aprendizaje.',
  },
  MEDIA: {
    icon: '▲',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
    description:
      'Alineación funcional con el perfil buscado. Cubre la base esperada, aunque requiere curva de adaptación supervisada en procesos específicos, ritmo operativo o interlocución ejecutiva.',
  },
  BAJA: {
    icon: '■',
    badgeClass: 'bg-red-100 text-red-800 border-red-300',
    description:
      'Alineación limitada respecto a la madurez, alcance o especialización requerida para el puesto. Implica una brecha amplia entre la trayectoria comprobada y las responsabilidades esperadas.',
  },
};

export const METODOLOGIA_COMPETENCIAS_INFO: MetodologiaCompetenciasInfo = {
  dimensiones: [
    {
      titulo: '1. Evidencia Conductual STAR',
      peso: '30%',
      puntos: 30,
      descripcion:
        'Valora que el candidato exponga casos reales completos (Situación, Tarea, Acción, Resultado) donde ejecutó decisiones verificables bajo presión operativa.',
      evidencias: [
        'Relato concreto con rol asumido y contexto verificable',
        'Acciones propias diferenciadas de la labor del equipo',
        'Resultados medibles en costos, tiempos o continuidad',
      ],
    },
    {
      titulo: '2. Respaldo Documental y Normativo',
      peso: '30%',
      puntos: 30,
      descripcion:
        'Cotejo objetivo de las afirmaciones de entrevista contra evidencias físicas, libretas de mar, certificaciones vigentes e inspecciones de clase.',
      evidencias: [
        'Auditorías e inspecciones de clase (ABS, DNV, Lloyd’s)',
        'Certificaciones de astillero, seguridad y cumplimiento',
        'Entregables verificables, bitácoras y controles financieros',
      ],
    },
    {
      titulo: '3. Autonomía de Campo y Tramo de Control',
      peso: '25%',
      puntos: 25,
      descripcion:
        'Mide la capacidad de operar sin supervisión constante, coordinar cuadrillas o contratistas y sostener la disciplina administrativa en sitio.',
      evidencias: [
        'Toma de decisiones directa ante desviaciones en operación',
        'Supervisión efectiva de proveedores, compras y caja chica',
        'Coordinación transversal con mandos técnicos y corporativos',
      ],
    },
    {
      titulo: '4. Impacto Operativo y Continuidad',
      peso: '15%',
      puntos: 15,
      descripcion:
        'Evalúa la madurez para prevenir contingencias, asegurar trazabilidad documental y proteger la continuidad de la operación en entornos exigentes.',
      evidencias: [
        'Mitigación documentada de riesgos o paros no programados',
        'Cierre oportuno de hallazgos administrativos y contables',
        'Estabilidad y consistencia en entornos costa afuera o en sitio',
      ],
    },
  ],
  niveles: [
    {
      nivel: 'Nivel 1',
      titulo: 'Ejecución Supervisada / En Desarrollo',
      rango: '0 – 59 pts',
      porcentaje: 40,
      badgeClass: 'bg-red-50 text-red-800 border-red-300',
      definicion:
        'Comprende conceptos básicos y participa en actividades rutinarias siguiendo instrucciones precisas, pero requiere supervisión continua para resolver incidencias o sostener controles críticos.',
      criterioDecision:
        'Cuando el relato carece de resultados cuantificables, no muestra respaldo documental directo o depende de terceros para decidir en sitio.',
      ejemplo:
        'Captura requisiciones y archiva soportes operativos bajo dirección diaria, sin conducir cierres presupuestales ni atender inspecciones por cuenta propia.',
    },
    {
      nivel: 'Nivel 2',
      titulo: 'Operación Autónoma / Competente',
      rango: '60 – 84 pts',
      porcentaje: 75,
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-300',
      definicion:
        'Ejecuta con solvencia las funciones clave del puesto, mantiene disciplina documental y resuelve desviaciones habituales de manera independiente, escalando únicamente casos extraordinarios.',
      criterioDecision:
        'Cuando presenta ejemplos STAR completos con respaldo comprobable, gestiona recursos con autonomía y mantiene continuidad en escenarios cotidianos de operación.',
      ejemplo:
        'Administra fondo fijo, control de proveedores y nómina en sitio, integrando reportes mensuales precisos y atendiendo requerimientos de auditoría interna.',
    },
    {
      nivel: 'Nivel 3',
      titulo: 'Dominio Estratégico / Referente de Mando',
      rango: '85 – 100 pts',
      porcentaje: 100,
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      definicion:
        'Demuestra liderazgo técnico y administrativo consolidado, anticipa riesgos normativos o financieros, estandariza procesos y guía a otros equipos con impacto sostenido en la operación.',
      criterioDecision:
        'Cuando combina evidencia STAR de alto impacto, documentación rigurosa verificada y capacidad demostrada para gobernar frentes críticos en entornos de alta exigencia.',
      ejemplo:
        'Dirige la administración integral en sitio o flota costa afuera, implementa controles de gasto auditables, resuelve hallazgos de clase (ABS/DNV/Lloyd’s) y protege la continuidad operativa.',
    },
  ],
};

// ============================================================================
// REGISTRO DE CANDIDATOS (SOLO CRITERIOS CUALITATIVOS — SIN PUNTAJES NUMÉRICOS)
// ============================================================================

export const candidates: Candidate[] = [
  {
    id: 'luis-alfredo-montiel-ceron',
    name: 'Luis Alfredo Montiel Cerón',
    cv: '/cv%20-%20lumon.pdf',
    age: '44 años',
    title: 'Jefe de Compras Internacionales',
    location: 'Villahermosa, Tabasco',
    incorporation: 'Inmediata',
    lastRole: 'Procurement Manager',
    lastCompany: 'Grupo LAMAT',
    school: 'Lic. en Comercio Internacional (UVM) y MBA (Instituto de Estudios Universitarios)',
    sub: 'Trayectoria consolidada en procura nacional e internacional del sector petróleo y gas; cuenta con Título y Cédula de Licenciatura y Maestría.',
    experienceSummary:
      'Amplia trayectoria continua liderando compras nacionales e internacionales, procura y logística en la industria de petróleo y gas.',
    academicSummary:
      'Licenciatura en Comercio Internacional (Universidad del Valle de México, 2005) y Maestría en Administración de Negocios — MBA (Instituto de Estudios Universitarios, 2021). Cuenta con Título y Cédula de Licenciatura y Maestría.',
    highlights: [
      {
        title: 'Procura y Liderazgo en Oil & Gas',
        desc: 'Dirección de equipos de compras (coordinador, supervisor, compradores y asistentes) para obras complementarias en pozos terrestres de Tabasco, tubería de alta presión y gas amargo, válvulas, motores, instrumentación y equipo de perforación.',
      },
      {
        title: 'Incoterms y Despachos Aduanales',
        desc: 'Coordinación puerta a puerta de importación y exportación de equipo petrolero bajo términos CPT, EXW y FOB, cartas de crédito y revisión de pedimentos ante agentes aduanales.',
      },
      {
        title: 'Control de Regímenes Aduaneros',
        desc: 'Seguimiento operativo a importaciones y exportaciones temporales y definitivas, diferenciando el régimen según renta o compra y vigilando vencimientos para renovación o retorno.',
      },
    ],
    integralAnalysis:
      'Muestra un dominio técnico sólido en la negociación y compra nacional e internacional de materiales y equipos para la industria petrolera —como tubería de alta presión y gas amargo, válvulas, motores, instrumentación y equipo de perforación—, así como experiencia práctica coordinando operaciones puerta a puerta bajo Incoterms (CPT, EXW y FOB), cartas de crédito, revisión de pedimentos y seguimiento a regímenes aduaneros temporales y definitivos para asegurar renovaciones o retornos oportunos. Sus brechas técnicas son subsanables y se concentran en actualizar su dominio vigente de la Ley Aduanera —dado que su operación directa de importación data de 2015—, profundizar en clasificación y restricciones arancelarias aplicables en México —al haberse apoyado principalmente en agencias aduanales— y fortalecer el seguimiento directo del cumplimiento fiscal aduanero más allá del envío de comprobantes de fondo y soportes contables.',
    theme: 'amber',
    dictamen: 'CUMPLE CON BRECHAS SUBSANABLES',
    calificacion: 'MEDIA',
    education: [
      {
        degree: 'Master of Business Administration (MBA)',
        institution: 'Instituto de Estudios Universitarios',
        year: '2021',
        note: 'Título y Cédula acreditados',
      },
      {
        degree: "Bachelor's Degree in International Trade (Licenciatura en Comercio Internacional)",
        institution: 'Universidad del Valle de México',
        year: '2005',
        note: 'Título y Cédula acreditados',
      },
    ],
    experience: [
      {
        company: 'Grupo LAMAT',
        role: 'Procurement Manager',
        period: 'Aug 2024 - Jul 2026',
      },
      {
        company: 'Huasteca Oil Energy',
        role: 'Purchasing Manager',
        period: 'Dec 2022 - Feb 2024',
      },
      {
        company: 'Surpetrol',
        role: 'Supply Manager',
        period: 'Oct 2018 - Mar 2022',
      },
      {
        company: 'Refaccionaria FAMOSA',
        role: 'Co-owner and Manager',
        period: '2010 - 2025',
      },
      {
        company: 'Mexoil',
        role: 'Senior Buyer',
        period: '21 may 2018 - 31 oct 2018',
      },
      {
        company: 'Panalpina',
        role: 'Customer Service',
        period: '23 feb 2015 - 31 dic 2015',
      },
      {
        company: 'ISI Mustang',
        role: 'Purchasing and Logistics Coordinator',
        period: '2013 - 2014',
      },
      {
        company: 'Weatherford',
        role: 'Senior Buyer',
        period: '2012 - 2013',
      },
      {
        company: 'Baker Hughes',
        role: 'Logistics Specialist 1',
        period: '2006 - 2010',
      },
    ],
    fortalezas: [
      {
        req: 'COMPETENCIA: NEGOCIACIÓN Y COMPRA EN LA INDUSTRIA DEL PETRÓLEO',
        level: 'NIVEL 3 — DOMINIO AUTÓNOMO (CUMPLE)',
        analysis:
          'Acredita una trayectoria sólida en la gestión integral de procura nacional e internacional para proyectos del sector petróleo y gas, lo que le permite asumir cobertura inmediata en la negociación con proveedores, el control de indicadores y el manejo de líneas de crédito.\n\nSu experiencia más reciente en Grupo LAMAT refuerza esta capacidad de mando al dirigir a un equipo multidisciplinario de compras y coordinar el abastecimiento para obras complementarias en pozos terrestres de Tabasco, incluyendo la estrategia de suministro de materiales críticos.',
        ev: 'Managed domestic and international purchases of drilling, fishing and milling equipment, line pipe, high-pressure and sour gas pipe, valves, motors, instrumentation, batteries and PPE.',
      },
      {
        req: 'COMPETENCIA: INCOTERMS Y DESPACHOS ADUANALES',
        level: 'NIVEL 2 — COMPETENTE (CUMPLE)',
        analysis:
          'Cuenta con experiencia práctica en la coordinación puerta a puerta de operaciones de importación y exportación de equipo petrolero, gestionando la relación directa con agentes aduanales, cartas de asignación, cartas de crédito y revisión previa de pedimentos bajo los términos CPT, EXW y FOB.\n\nEste conocimiento le da una base funcional clara para supervisar el despacho aduanal, aunque conviene considerar que su última operación directa de importación se remonta a 2015 y requiere una actualización práctica a los procesos actuales.',
        ev: 'Coordinated door-to-door import and export of oilfield equipment, mainly under CPT, EXW and FOB Incoterms. Coordinated customs clearance and reviewed import and export declarations (pedimentos) before approving them for the customs broker.',
      },
      {
        req: 'COMPETENCIA: REGÍMENES ADUANEROS',
        level: 'NIVEL 2 — COMPETENTE (CUMPLE)',
        analysis:
          'Demuestra comprensión operativa en el control de pedimentos de importación y exportación bajo regímenes temporales y definitivos, distinguiendo su aplicación según si la herramienta o equipo ingresa en renta o en compra.\n\nAsimismo, sostiene un seguimiento preventivo sobre las fechas de vencimiento de las importaciones temporales para gestionar renovaciones o retornos a tiempo y evitar contingencias operativas.',
        ev: 'yo revisaba los pedimentos, ya sea de importación si es temporal o definitiva, o si es exportación igual, y estaba pendiente por ejemplo en los temporales de darles seguimiento: oye, ya va a vencer, hay que renovarlo o va a regresar',
      },
      {
        req: 'DOCUMENTACIÓN OFICIAL Y FORMACIÓN ACADÉMICA',
        level: 'NIVEL 3 — DOMINIO AUTÓNOMO (CUMPLE)',
        analysis:
          'Presenta alineación directa con la especialidad requerida mediante la Licenciatura en Comercio Internacional (Universidad del Valle de México, 2005), fortalecida con una Maestría en Administración de Negocios — MBA (Instituto de Estudios Universitarios, 2021).\n\nCuenta con Título y Cédula tanto de la Licenciatura como de la Maestría, quedando únicamente pendiente acreditar el certificado oficial de dominio del idioma inglés.',
        ev: "Master of Business Administration (MBA) - Instituto de Estudios Universitarios | 2021 y Bachelor's Degree in International Trade - Universidad del Valle de México | 2005.",
      },
    ],
    areas: [
      {
        title: 'Conocimiento en la Ley Aduanera',
        desc: 'En entrevista reconoce desactualización operativa al señalar que no realiza importaciones directas desde 2015 ("tendría que revisar los últimos cambios que hayan hecho porque en la MAT no importaba... eso estoy hablando del 2015"). Requiere actualización normativa vigente.',
      },
      {
        title: 'Clasificación arancelaria',
        desc: 'Declara explícitamente apoyarse en la agencia aduanal ("No soy especialista técnico, me apoyaba mucho con la agencia aduanal" y "muy rara vez corregí pedimentos por una mala clasificación").',
      },
      {
        title: 'Restricciones arancelarias y Cumplimiento fiscal',
        desc: 'En restricciones arancelarias únicamente refiere prohibiciones comerciales de EE. UU. sin acreditar restricciones en México; en cumplimiento fiscal solo menciona el envío de comprobantes de fondo al agente aduanal y documentación emitida por contabilidad.',
      },
      {
        title: 'Cursos obligatorios y Certificado de Inglés',
        desc: 'Declara inglés avanzado y cursar reducción de acento, pero no acredita certificado oficial de inglés ni curso de inglés de negocios. Tampoco presenta constancia de cursos de Clasificación Arancelaria y Comunicación Efectiva.',
      },
      {
        title: 'Consideración operativa del proceso',
        desc: 'Mantiene un proceso competidor avanzado en Villahermosa que cubre sus expectativas económicas, aunque expresa disposición a reubicarse a Ciudad del Carmen y aceptación de la propuesta económica.',
      },
    ],
    fit: [
      {
        label: 'Compras Petroleras',
        score: 'Alto',
        desc: 'Sobresale por su capacidad para tomar el control inmediato de la procura nacional e internacional en el sector petróleo y gas, aportando liderazgo sobre equipos de compras, negociación con proveedores y seguimiento a líneas de crédito.',
      },
      {
        label: 'Confiabilidad del CV',
        score: 'Alto',
        desc: 'Mantiene plena consistencia entre la trayectoria presentada en su currículum y las precisiones de fechas, responsabilidades y motivos de salida compartidas durante la entrevista, lo que respalda la solidez de su perfil.',
      },
      {
        label: 'Escolaridad y Titulación',
        score: 'Excede',
        desc: 'Supera el nivel académico requerido al combinar una Licenciatura en Comercio Internacional directamente afín al puesto con una Maestría (MBA), contando con Título y Cédula de ambos grados.',
      },
      {
        label: 'Incoterms y Despachos',
        score: 'Medio-Alto',
        desc: 'Ofrece una base práctica confiable en la coordinación logística puerta a puerta, manejo de términos CPT, EXW y FOB, cartas de crédito y revisión de pedimentos junto con agentes aduanales.',
      },
      {
        label: 'Regímenes Aduaneros',
        score: 'Medio',
        desc: 'Muestra criterio operativo para diferenciar y controlar importaciones y exportaciones temporales y definitivas, dando seguimiento puntual a los vencimientos para asegurar renovaciones o retornos oportunos.',
      },
      {
        label: 'Normativa Aduanera y Fiscal',
        score: 'Requiere Actualización',
        desc: 'Sus principales áreas de mejora son de carácter subsanable y se enfocan en actualizar su dominio vigente de la Ley Aduanera, reforzar conocimientos técnicos en clasificación y restricciones arancelarias en México y profundizar en el control fiscal aduanero.',
      },
    ],
    scorecard: [
      {
        r: 'Escolaridad',
        req: 'Licenciatura',
        ob: 'Excede',
        subItems: [
          {
            name: 'Licenciatura en Comercio Internacional — UVM (2005)',
            status: 'Nivel mínimo requerido cubierto',
            ob: 'Cumple',
          },
          {
            name: 'Master of Business Administration (MBA) — IEU (2021)',
            status: 'Posgrado adicional concluido',
            ob: 'Excede',
          },
        ],
      },
      {
        r: 'Especialidad',
        req: 'Mecánica, Eléctrica, Industrial, Finanzas, Administración, Comercio Internacional, Negocios',
        ob: 'Cumple',
      },
      {
        r: 'Experiencia',
        req: 'Experiencia consolidada en puesto o similar (compras nacionales e internacionales Oil & Gas)',
        ob: 'Excede',
        subItems: [
          {
            name: 'Grupo LAMAT — Procurement Manager',
            status: 'Aug 2024 - Jul 2026',
            ob: 'Acreditado',
          },
          {
            name: 'Huasteca Oil Energy — Purchasing Manager',
            status: 'Dec 2022 - Feb 2024',
            ob: 'Acreditado',
          },
          {
            name: 'Surpetrol — Supply Manager',
            status: 'Oct 2018 - Mar 2022',
            ob: 'Acreditado',
          },
          {
            name: 'Mexoil — Senior Buyer',
            status: '21 may 2018 - 31 oct 2018',
            ob: 'Acreditado',
          },
        ],
      },
      {
        r: 'Documentos Obligatorios',
        req: 'Título, Cédula y Certificado de Inglés',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Título (Licenciatura y Maestría)',
            status: 'Cuenta con título de licenciatura y maestría',
            ob: 'Acreditado',
          },
          {
            name: 'Cédula Profesional (Licenciatura y Maestría)',
            status: 'Cuenta con cédula de licenciatura y maestría',
            ob: 'Acreditado',
          },
          {
            name: 'Certificado de Inglés',
            status: 'Sin certificado oficial acreditado en CV ni en entrevista',
            ob: 'No Comprobable',
          },
        ],
      },
      {
        r: 'Cursos Obligatorios',
        req: 'Inglés de negocios, Incoterms, Clasificación Arancelaria, Liderazgo efectivo, Comunicación efectiva, Básicos Universidad Protexa',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Incoterms',
            status: 'Cita CV: "Incoterms and Letters of Credit"',
            ob: 'Cumple',
          },
          {
            name: 'Liderazgo efectivo',
            status: 'Cita CV: "Effective Leadership"',
            ob: 'Cumple',
          },
          {
            name: 'Básicos de Universidad Protexa',
            status: 'Acreditado por instrucción interna',
            ob: 'Acreditado',
          },
          {
            name: 'Inglés de negocios (Nivel C1 CEFR o equivalente)',
            status: 'Declara nivel avanzado y curso de acento sin acreditar C1',
            ob: 'No Comprobable',
          },
          {
            name: 'Clasificación Arancelaria',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
          {
            name: 'Comunicación efectiva',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
        ],
      },
      {
        r: 'Competencias Técnicas',
        req: 'Compras petroleras, Ley Aduanera, restricciones y clasificación arancelaria, regímenes, Incoterms, despachos y cumplimiento fiscal',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Negociación y compra de materiales y equipos (industria petrolera)',
            status: 'Experiencia comprobada en Oil & Gas',
            ob: 'Cumple',
          },
          {
            name: 'Incoterms',
            status: 'Manejo de CPT, EXW, FOB y cartas de crédito',
            ob: 'Cumple',
          },
          {
            name: 'Despachos aduanales',
            status: 'Revisión de pedimentos y coordinación puerta a puerta',
            ob: 'Cumple',
          },
          {
            name: 'Regímenes aduaneros',
            status: 'Control de importaciones/exportaciones temporales y definitivas',
            ob: 'Cumple',
          },
          {
            name: 'Conocimiento en la Ley Aduanera',
            status: 'Requiere actualización operativa (última importación directa en 2015)',
            ob: 'No Comprobable',
          },
          {
            name: 'Conocimiento en restricciones arancelarias',
            status: 'Refiere solo prohibiciones de EE. UU., sin evidencia en México',
            ob: 'No Comprobable',
          },
          {
            name: 'Clasificación arancelaria',
            status: 'Apoyo principal en agencia aduanal; requiere fortalecimiento técnico',
            ob: 'No Comprobable',
          },
          {
            name: 'Cumplimiento fiscal',
            status: 'Solo menciona envío de comprobantes de fondo y soporte de contabilidad',
            ob: 'No Comprobable',
          },
        ],
      },
    ],
    gaps: 'El candidato cumple con brechas subsanables. Destaca en compras nacionales e internacionales del sector petróleo y gas, liderazgo de equipos y escolaridad completa en Comercio Internacional y MBA, contando con Título y Cédula de Licenciatura y Maestría. Sus principales brechas a subsanar son la actualización normativa en Ley Aduanera (sin operar importaciones directas desde 2015), fortalecimiento técnico en clasificación y restricciones arancelarias en México y cumplimiento fiscal aduanero, así como acreditar el certificado oficial de inglés y los cursos obligatorios pendientes (Inglés de negocios C1, Clasificación Arancelaria y Comunicación efectiva). Mantiene un proceso competidor avanzado en Villahermosa, pero manifiesta disposición a reubicarse a Ciudad del Carmen y aceptación de la propuesta económica.',
  },
  {
    id: 'angeles-diaz-berman',
    name: 'Ángeles Díaz Berman',
    cv: '/cv%20-%20anber.pdf',
    age: '38 años',
    location: 'Ciudad del Carmen, Campeche',
    incorporation: '1 semana',
    title: 'Jefe de Compras Internacionales',
    lastRole: 'Coordinadora de Compras',
    lastCompany: 'Técnicas Marítimas Avanzadas SA de CV',
    school: 'Lic. en Negocios Internacionales (UNACAR) · Maestría en Historia del Pensamiento (UP, candidata en tesis)',
    sub: 'Más de una década liderando compras nacionales e internacionales para flotas marítimas y proyectos de dique; inglés avanzado certificado (Cambridge C1).',
    experienceSummary:
      'Trayectoria continua especializada en estrategias de compra nacional e internacional, refacciones navales y licitaciones para flotas de embarcaciones costa afuera.',
    academicSummary:
      'Licenciatura en Negocios Internacionales (Universidad Autónoma del Carmen, 2008–2012), con Título y Cédula declarados pendientes de cotejo físico. Maestría en Historia del Pensamiento (Universidad Panamericana, 2024; candidata en tesis, grado no concluido). Cuenta con inglés avanzado C1 respaldado por Cambridge Advanced Certificate.',
    highlights: [
      {
        title: 'Procura Estratégica para Flotas Marítimas',
        desc: 'Dirección y ejecución de estrategias de compra nacional e internacional para embarcaciones, incluyendo barcos loderos, abastecedores, lanchas de pasajes y rondas de diques.',
      },
      {
        title: 'Refacciones Técnicas y Negociación de Contratos Marco',
        desc: 'Experiencia especializada en adquisición de refacciones para motores principales y auxiliares, sistemas hidráulicos, eléctricos y mecánicos, logrando ahorros mediante licitaciones y contratos marco.',
      },
      {
        title: 'Inglés Avanzado Certificado y Familiaridad en Incoterms',
        desc: 'Dominio del idioma inglés en nivel C1 respaldado por Cambridge Advanced Certificate y conocimiento actualizado de referencia en Incoterms versión 2020.',
      },
    ],
    integralAnalysis:
      'Presenta un dominio técnico sobresaliente en la negociación y compra nacional e internacional de materiales y refacciones especializadas para la industria marítima y petrolera, destacando en la gestión de abastecimiento para flotas de barcos loderos, abastecedores y lanchas, así como en la licitación de contratos marco con resultados tangibles en costos. Complementa este perfil con familiaridad práctica en la versión vigente de los Incoterms 2020 y un alto nivel de inglés de negocios certificado. Sus áreas de oportunidad técnicas son subsanables mediante capacitación y acompañamiento operativo, ya que en sus funciones actuales ha delegado a agencias aduanales la clasificación arancelaria y la operación directa del despacho, por lo que requiere fortalecer de manera autónoma el dominio de la Ley Aduanera, las restricciones arancelarias aplicables en México, el manejo de regímenes aduaneros y el seguimiento del cumplimiento fiscal.',
    theme: 'amber',
    dictamen: 'CUMPLE CON BRECHAS SUBSANABLES',
    calificacion: 'MEDIA',
    education: [
      {
        degree: 'Licenciatura en Negocios Internacionales',
        institution: 'Universidad Autónoma del Carmen',
        year: '2008 - 2012',
        note: 'Título y Cédula declarados (pendiente cotejo físico)',
      },
      {
        degree: 'Maestría en Historia del Pensamiento',
        institution: 'Universidad Panamericana',
        year: '2024',
        note: 'Candidata en tesis (grado no concluido)',
      },
    ],
    experience: [
      {
        company: 'Técnicas Marítimas Avanzadas SA de CV (actualmente Administradora de Instalaciones Marítimas y Técnicas Marítimas Avanzadas)',
        role: 'Coordinadora de compras',
        period: 'Mayo 2019 - Actualidad',
      },
      {
        company: 'Transportación Marítima Mexicana SA de CV',
        role: 'Jefa de compras',
        period: 'Abril 2013 - Mayo 2019',
      },
    ],
    fortalezas: [
      {
        req: 'COMPETENCIA: NEGOCIACIÓN Y COMPRA EN LA INDUSTRIA DEL PETRÓLEO',
        level: 'NIVEL 3 — DOMINIO AUTÓNOMO (CUMPLE)',
        analysis:
          'Acredita una sólida especialización en la gestión de compras nacionales e internacionales para flotas marítimas vinculadas al sector energético, abarcando refacciones críticas para motores principales y auxiliares, sistemas hidráulicos, eléctricos y mecánicos, así como abastecimiento para rondas de diques.\n\nSu experiencia conduciendo licitaciones y cerrando contratos marco refleja capacidad de negociación estratégica orientada a optimizar costos y asegurar la continuidad operativa de embarcaciones.',
        ev: '14 años de experiencia en la compra de refacciones para motores principales, motores auxiliares, sistemas hidráulicos, eléctricos y mecánicos, especialmente de barcos loderos, abastecedores y lanchas. Licitación y negociación de un contrato marco, lo que generó un descuento del 10% en compras al por mayor.',
      },
      {
        req: 'COMPETENCIA: INCOTERMS',
        level: 'NIVEL 2 — COMPETENTE (CUMPLE)',
        analysis:
          'Demuestra familiaridad actualizada con los términos internacionales de comercio en su versión más reciente, lo que le brinda un marco de referencia claro al coordinar compras internacionales y entregas con proveedores externos.\n\nPara consolidar esta competencia en la operación diaria, conviene complementar su base práctica con constancia formal de capacitación en Incoterms y validación aplicada en negociación de entregas complejas.',
        ev: 'estoy familiarizada con la última versión de los Incoterms en la versión 2020',
      },
      {
        req: 'COMPETENCIA: DOMINIO DE INGLÉS DE NEGOCIOS Y DOCUMENTACIÓN',
        level: 'NIVEL 3 — DOMINIO AUTÓNOMO (CUMPLE)',
        analysis:
          'Destaca por respaldar formalmente su nivel avanzado de inglés mediante una certificación internacional reconocida, lo que facilita la interlocución técnica y comercial con fabricantes y proveedores en el extranjero.\n\nEn paralelo, cuenta con formación universitaria directamente afín en Negocios Internacionales y declara posesión de Título y Cédula profesional, quedando únicamente pendiente su validación documental física.',
        ev: 'Inglés Avanzado (C1, respaldado por el Cambridge Advanced Certificate)',
      },
      {
        req: 'GESTIÓN DE ÓRDENES DE COMPRA Y CONTINUIDAD DE FLOTA',
        level: 'NIVEL 3 — DOMINIO AUTÓNOMO (CUMPLE)',
        analysis:
          'Muestra una trayectoria consistente y de largo plazo en la administración integral de órdenes de compra para múltiples embarcaciones, equilibrando demandas operativas de lanchas de pasajes, barcos abastecedores y buques loderos.\n\nEsta estabilidad laboral y conocimiento directo del ecosistema marítimo permiten una integración ágil en la planeación de suministros y atención a requerimientos técnicos de la flota.',
        ev: 'Encargada de desarrollar, liderar y ejecutar estrategias de compra nacional e internacional para las embarcaciones que actualmente componen la flota. Responsable de la correcta elaboración y gestión de las órdenes de compra de una flota de once barcos, entre lanchas de pasajes y abastecedores.',
      },
    ],
    areas: [
      {
        title: 'Clasificación arancelaria y despachos aduanales',
        desc: 'Durante la entrevista señala con transparencia que la clasificación arancelaria y el despacho aduanal se delegan a la agencia externa, limitando su participación a supervisar el llenado documental. Requiere formación práctica para fortalecer su criterio técnico autónomo.',
      },
      {
        title: 'Ley Aduanera, restricciones, regímenes y cumplimiento fiscal',
        desc: 'No se cuenta con evidencia suficiente sobre aplicación directa de la Ley Aduanera, restricciones arancelarias en México, control de regímenes aduaneros o cumplimiento fiscal vinculado a importaciones y exportaciones.',
      },
      {
        title: 'Cursos obligatorios y cotejo físico de documentos',
        desc: 'Permanece pendiente acreditar constancias de cursos en Incoterms, Clasificación Arancelaria, Liderazgo Efectivo y Comunicación Efectiva, así como realizar el cotejo físico de Título, Cédula Profesional y certificado Cambridge C1.',
      },
      {
        title: 'Alineación salarial',
        desc: 'Su percepción actual es menor a la propuesta neta ofrecida para la vacante, por lo que existe alineación favorable y quedaría a criterio de la empresa evaluar una mejora adicional en la oferta.',
      },
    ],
    fit: [
      {
        label: 'Compras Petroleras y Navales',
        score: 'Alto',
        desc: 'Sobresale por su amplia experiencia gestionando compras nacionales e internacionales de refacciones críticas, sistemas técnicos y contratos marco para flotas marítimas y proyectos de dique.',
      },
      {
        label: 'Confiabilidad del CV',
        score: 'Alto',
        desc: 'Mantiene coherencia y transparencia entre la información presentada en su currículum y lo expresado en la entrevista, aclarando con honestidad el alcance real de sus funciones aduanales y su expectativa económica.',
      },
      {
        label: 'Inglés de Negocios',
        score: 'Excede',
        desc: 'Respalda un dominio avanzado del idioma en nivel C1 mediante Cambridge Advanced Certificate, lo que fortalece la negociación directa con proveedores y fabricantes internacionales.',
      },
      {
        label: 'Escolaridad y Titulación',
        score: 'Cumple',
        desc: 'Alinea directamente su perfil académico con la Licenciatura en Negocios Internacionales, declarando Título y Cédula profesional pendientes de validación física; la maestría reportada permanece en etapa de tesis.',
      },
      {
        label: 'Incoterms',
        score: 'Medio',
        desc: 'Cuenta con familiaridad de referencia en la versión vigente de Incoterms 2020, aunque conviene reforzar la aplicación práctica con capacitación formal.',
      },
      {
        label: 'Normativa Aduanera y Fiscal',
        score: 'Requiere Actualización',
        desc: 'Sus brechas técnicas se concentran en operar directamente la clasificación arancelaria, los despachos aduanales, la Ley Aduanera, las restricciones arancelarias, los regímenes y el cumplimiento fiscal.',
      },
    ],
    scorecard: [
      {
        r: 'Escolaridad',
        req: 'Licenciatura',
        ob: 'Cumple',
        subItems: [
          {
            name: 'Licenciatura en Negocios Internacionales — Universidad Autónoma del Carmen (2008-2012)',
            status: 'Nivel mínimo requerido cubierto',
            ob: 'Cumple',
          },
          {
            name: 'Maestría en Historia del Pensamiento — Universidad Panamericana (2024)',
            status: 'Candidata en tesis (grado no concluido)',
            ob: 'No Comprobable',
          },
        ],
      },
      {
        r: 'Especialidad',
        req: 'Mecánica, Eléctrica, Industrial, Finanzas, Administración, Comercio Internacional, Negocios',
        ob: 'Cumple',
      },
      {
        r: 'Experiencia',
        req: 'Experiencia consolidada en puesto o similar (compras nacionales e internacionales)',
        ob: 'Excede',
        subItems: [
          {
            name: 'Técnicas Marítimas Avanzadas SA de CV — Coordinadora de compras',
            status: 'Mayo 2019 - Actualidad (actualmente Administradora de Instalaciones Marítimas y Técnicas Marítimas Avanzadas)',
            ob: 'Acreditado',
          },
          {
            name: 'Transportación Marítima Mexicana SA de CV — Jefa de compras',
            status: 'Abril 2013 - Mayo 2019',
            ob: 'Acreditado',
          },
        ],
      },
      {
        r: 'Documentos Obligatorios',
        req: 'Título, Cédula y Certificado de Inglés',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Título en Negocios Internacionales',
            status: 'Declarado en entrevista; pendiente de validación física',
            ob: 'Cumple Parcialmente',
          },
          {
            name: 'Cédula Profesional en Negocios Internacionales',
            status: 'Declarada en entrevista; pendiente de validación física',
            ob: 'Cumple Parcialmente',
          },
          {
            name: 'Certificado de Inglés (Cambridge Advanced Certificate C1)',
            status: 'Referido en CV; pendiente de validación física',
            ob: 'Cumple Parcialmente',
          },
        ],
      },
      {
        r: 'Cursos Obligatorios',
        req: 'Inglés de negocios, Incoterms, Clasificación Arancelaria, Liderazgo efectivo, Comunicación efectiva, Básicos Universidad Protexa',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Inglés de negocios (Nivel C1 CEFR o equivalente)',
            status: 'Respaldado por Cambridge Advanced Certificate (C1) en CV',
            ob: 'Cumple',
          },
          {
            name: 'Básicos de Universidad Protexa',
            status: 'Acreditado por instrucción interna',
            ob: 'Acreditado',
          },
          {
            name: 'Incoterms',
            status: 'Refiere familiaridad con versión 2020 sin constancia de curso',
            ob: 'No Comprobable',
          },
          {
            name: 'Clasificación Arancelaria',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
          {
            name: 'Liderazgo efectivo',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
          {
            name: 'Comunicación efectiva',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
        ],
      },
      {
        r: 'Competencias Técnicas',
        req: 'Compras petroleras, Ley Aduanera, restricciones y clasificación arancelaria, regímenes, Incoterms, despachos y cumplimiento fiscal',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Negociación y compra de materiales y equipos (industria petrolera y marítima)',
            status: 'Experiencia comprobada en refacciones navales y contratos marco',
            ob: 'Cumple',
          },
          {
            name: 'Incoterms',
            status: 'Familiaridad declarada con Incoterms 2020',
            ob: 'Cumple',
          },
          {
            name: 'Clasificación arancelaria',
            status: 'Función delegada a agencia aduanal externa',
            ob: 'No Comprobable',
          },
          {
            name: 'Despachos aduanales',
            status: 'Solo supervisión del llenado documental junto con agencia',
            ob: 'No Comprobable',
          },
          {
            name: 'Conocimiento en la Ley Aduanera',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
          {
            name: 'Conocimiento en restricciones arancelarias',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
          {
            name: 'Regímenes aduaneros',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
          {
            name: 'Cumplimiento fiscal',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
        ],
      },
    ],
    gaps: 'La candidata cumple con brechas subsanables (nota de identificación: precisa que su segundo nombre es Atipca, aunque habitualmente no lo utiliza). Destaca por su amplia trayectoria continua en compras nacionales e internacionales para flotas marítimas, negociación de contratos marco, inglés avanzado C1 (Cambridge) y formación afín en Negocios Internacionales. Sus principales áreas a subsanar consisten en fortalecer su ejecución autónoma en materia aduanera y fiscal (clasificación arancelaria, despachos, Ley Aduanera, restricciones arancelarias, regímenes y cumplimiento fiscal), completar los cursos obligatorios pendientes (Incoterms, Clasificación Arancelaria, Liderazgo Efectivo y Comunicación Efectiva) y realizar el cotejo físico de Título, Cédula y certificado de inglés. En el plano económico, su compensación actual se encuentra por debajo de la oferta neta planteada, quedando a decisión interna si se considera ofrecer un ajuste superior.',
  },
  {
    id: 'javier-diaz-ramos',
    name: 'Javier Díaz Ramos',
    cv: '/cv%20-%20jadi.pdf',
    age: '33 años',
    location: 'Ciudad del Carmen, Campeche',
    incorporation: '10 días hábiles',
    title: 'Jefe de Compras Internacionales',
    lastRole: 'Especialista de compras senior',
    lastCompany: 'Constructora Subacuática Diavaz S.A. de C.V.',
    school: 'Lic. en Negocios Internacionales (Universidad Autónoma del Carmen, 2012-2016)',
    sub: 'Sólida ejecución directa en compras petroleras offshore, regímenes aduaneros, despachos directos y actualización en Ley Aduanera.',
    experienceSummary:
      'Trayectoria continua combinando compras técnicas nacionales e internacionales, comercio exterior y gestión aduanera directa para proyectos marítimos y de hidrocarburos.',
    academicSummary:
      'Licenciatura en Negocios Internacionales (Universidad Autónoma del Carmen, 2012–2016). Declara contar con Título y Cédula profesional (pendiente de cotejo físico).',
    highlights: [
      {
        title: 'Procura Técnica en Hidrocarburos y Proyectos Offshore',
        desc: 'Adquisición de equipos especializados para planta de proceso, bombas y equipos de alta presión, válvulas, líneas superficiales (flowline) y negociaciones con fabricantes internacionales para sistemas de propulsión y posicionamiento dinámico en diques.',
      },
      {
        title: 'Operación Aduanera Directa y Regímenes',
        desc: 'Conducción integral de importaciones y exportaciones temporales y definitivas, defensa técnica de claves de pedimento y gestión directa con agentes aduanales y autoridades en la aduana de Veracruz.',
      },
      {
        title: 'Actualización en Ley Aduanera y Clasificación Arancelaria',
        desc: 'Formación reciente en Reformas a la Ley Aduanera 2026 y especialización en clasificación arancelaria de maquinaria (capítulo 84), complementada con cumplimiento de RRNAs y control fiscal de cuentas por pagar.',
      },
    ],
    integralAnalysis:
      'Destaca por un dominio técnico sobresaliente en la ejecución directa del ciclo completo de compras internacionales y comercio exterior para el sector marítimo e hidrocarburos. Acredita experiencia práctica negociando equipos de alta complejidad para planta de proceso y embarcaciones en dique, junto con autonomía real en el control de regímenes aduaneros temporales y definitivos, defensa de claves de pedimento y atención directa de despachos ante la aduana de Veracruz. Adicionalmente, mantiene actualización reciente en las Reformas a la Ley Aduanera 2026, especialización en clasificación arancelaria del capítulo 84 y bases sólidas en cumplimiento fiscal y facturación electrónica. Sus brechas técnicas son puntuales y subsanables: requiere evidenciar aplicación explícita de Incoterms en operación, distinguir restricciones arancelarias más allá de regulaciones no arancelarias (NOM y RRNAs) y fortalecer su nivel y certificación formal del idioma inglés.',
    theme: 'amber',
    dictamen: 'CUMPLE CON BRECHAS SUBSANABLES',
    calificacion: 'ALTA',
    education: [
      {
        degree: 'Licenciatura en Negocios Internacionales',
        institution: 'Universidad Autónoma del Carmen',
        year: '2012 - 2016',
        note: 'Título y Cédula declarados (pendiente cotejo físico)',
      },
    ],
    experience: [
      {
        company: 'Constructora Subacuática Diavaz S.A. de C.V.',
        role: 'Especialista de compras senior',
        period: '2026 - Actual',
      },
      {
        company: 'Ocean Marine S.A. de C.V.',
        role: 'Líder de compras y producto',
        period: '2024 - 2026',
      },
      {
        company: 'F Tapias Mexico II S.A. de C.V.',
        role: 'Comprador y Especialista en comercio exterior',
        period: '2020 - 2024',
      },
      {
        company: 'F Tapias Mexico II S.A. de C.V.',
        role: 'Comprador',
        period: '2016 - 2019',
      },
    ],
    fortalezas: [
      {
        req: 'COMPETENCIA: NEGOCIACIÓN Y COMPRA EN LA INDUSTRIA DEL PETRÓLEO',
        level: 'NIVEL 3 — DOMINIO AUTÓNOMO (CUMPLE)',
        analysis:
          'Acredita experiencia sólida en la procura técnica nacional e internacional de materiales y equipos críticos para la industria de hidrocarburos y proyectos costa afuera, incluyendo bombas de alta presión, equipos de planta de proceso, válvulas y líneas superficiales.\n\nEn entrevista respalda además negociaciones directas con fabricantes especializados en sistemas de propulsión y posicionamiento dinámico para embarcaciones en dique, demostrando capacidad de interlocución técnica y comercial de alto nivel.',
        ev: 'Suministro de equipos especializados para planta de proceso... Bombas y equipos de alta presión para hidrocarburos... Válvulas y lineas superficiales (flowline); negociaciones con Konsberg para propulsión y posicionamiento dinámico en diques.',
      },
      {
        req: 'COMPETENCIA: REGÍMENES ADUANEROS Y DESPACHOS ADUANALES',
        level: 'NIVEL 3 — DOMINIO AUTÓNOMO (CUMPLE)',
        analysis:
          'Sobresale por ejercer control operativo directo sobre todo el flujo de comercio exterior, desde la negociación y recolección en origen hasta la programación logística y la conclusión del despacho aduanal.\n\nHa defendido técnicamente la factibilidad de importaciones temporales bajo claves de pedimento específicas y atendido gestiones directas junto al agente aduanal ante la autoridad en la aduana de Veracruz, evidenciando autonomía real para destrabar operaciones críticas.',
        ev: 'básicamente todas las importaciones tanto temporales como las definitivas todas pasaban por mí; defender bajo varios argumentos la factibilidad de la importación temporal bajo el régimen que se estaba pidiendo y con la clave de pedimento que se propuso... hacer viajar al agente aduanal también para pues ya tratar directamente con el director de la aduana de Veracruz.',
      },
      {
        req: 'COMPETENCIA: LEY ADUANERA Y CLASIFICACIÓN ARANCELARIA',
        level: 'NIVEL 3 — DOMINIO AUTÓNOMO (CUMPLE)',
        analysis:
          'Mantiene vigencia normativa destacada al contar con capacitación en las Reformas a la Ley Aduanera 2026 y experiencia aplicando exenciones y numerales de normas oficiales mexicanas en casos reales.\n\nComplementa esta base con especialización específica en clasificación arancelaria del capítulo 84, lo que fortalece su criterio propio al validar fracciones de maquinaria y equipo técnico sin depender exclusivamente de terceros.',
        ev: 'Amanac - Reformas a la Ley Aduanera 2026; Taller especialización de clasificación arancelaria del capítulo 84.; buscar en las exenciones de la ley... bajo qué numeral... al 5 ter de la NOM.',
      },
      {
        req: 'COMPETENCIA: CUMPLIMIENTO FISCAL Y CONTROL ADMINISTRATIVO',
        level: 'NIVEL 2 — COMPETENTE (CUMPLE)',
        analysis:
          'Cuenta con formación en facturación electrónica (CFDI) y experiencia en el manejo y control de cuentas por pagar vinculadas a operaciones de compra, lo que favorece una trazabilidad ordenada entre la adquisición, el soporte documental y el área contable.',
        ev: 'La nueva facturación electrónica (CFDI) y sus últimas modificaciones 2017. Manejo y control de cuentas por pagar.',
      },
    ],
    areas: [
      {
        title: 'Certificado y nivel de idioma inglés',
        desc: 'Durante la entrevista confirma no contar con certificado oficial de inglés y declara un nivel intermedio B2, por debajo del nivel C1 solicitado para el puesto. Representa una brecha documental y de dominio subsanable mediante capacitación y certificación formal.',
      },
      {
        title: 'Incoterms y restricciones arancelarias',
        desc: 'No se obtuvo evidencia explícita sobre aplicación práctica de Incoterms en entrevista ni constancia de curso. En restricciones arancelarias refiere regulaciones no arancelarias (RRNAs y exenciones NOM), quedando pendiente validar restricciones arancelarias específicas.',
      },
      {
        title: 'Cursos obligatorios y cotejo físico de documentos',
        desc: 'Falta acreditar constancias formales en Incoterms, Liderazgo Efectivo, Comunicación Efectiva e Inglés de Negocios, así como realizar el cotejo físico de su Título y Cédula Profesional declarados en entrevista.',
      },
      {
        title: 'Consideración operativa del proceso',
        desc: 'En entrevista señala probabilidad de contrapropuesta en su empleo actual y plantea su expectativa económica dentro del rango neto a evaluar, por lo que conviene dar seguimiento ágil al cierre del proceso.',
      },
    ],
    fit: [
      {
        label: 'Aduanas y Regímenes',
        score: 'Alto',
        desc: 'Sobresale por su autonomía real para conducir importaciones temporales y definitivas, sustentar claves de pedimento y resolver despachos complejos directamente ante la autoridad aduanera.',
      },
      {
        label: 'Compras Petroleras Offshore',
        score: 'Alto',
        desc: 'Aporta cobertura técnica inmediata en la adquisición de equipos especializados de alta presión, válvulas, líneas de flujo y negociaciones internacionales para proyectos en dique.',
      },
      {
        label: 'Ley Aduanera y Clasificación',
        score: 'Alto',
        desc: 'Destaca por su actualización reciente en reformas de la Ley Aduanera y especialización en clasificación arancelaria de maquinaria, lo que reduce la dependencia de agencias externas.',
      },
      {
        label: 'Confiabilidad del CV',
        score: 'Alto',
        desc: 'Mantiene coherencia entre su historial laboral y los casos técnicos detallados en entrevista sobre operaciones en diques, exenciones de NOM y gestión en la aduana de Veracruz.',
      },
      {
        label: 'Cumplimiento Fiscal',
        score: 'Medio-Alto',
        desc: 'Cuenta con bases prácticas en control de cuentas por pagar y facturación electrónica vinculadas a procesos de compra, favoreciendo el orden administrativo y contable.',
      },
      {
        label: 'Inglés e Incoterms',
        score: 'Requiere Fortalecimiento',
        desc: 'Presenta nivel intermedio B2 sin certificado oficial y requiere evidenciar aplicación explícita de Incoterms y restricciones arancelarias para completar el perfil integral.',
      },
    ],
    scorecard: [
      {
        r: 'Escolaridad',
        req: 'Licenciatura',
        ob: 'Cumple',
        subItems: [
          {
            name: 'Licenciatura en Negocios Internacionales — Universidad Autónoma del Carmen (2012-2016)',
            status: 'Nivel mínimo requerido cubierto',
            ob: 'Cumple',
          },
        ],
      },
      {
        r: 'Especialidad',
        req: 'Mecánica, Eléctrica, Industrial, Finanzas, Administración, Comercio Internacional, Negocios',
        ob: 'Cumple',
      },
      {
        r: 'Experiencia',
        req: 'Experiencia consolidada en puesto o similar (compras nacionales/internacionales y comercio exterior)',
        ob: 'Excede',
        subItems: [
          {
            name: 'Constructora Subacuática Diavaz S.A. de C.V. — Especialista de compras senior',
            status: '2026 - Actual',
            ob: 'Acreditado',
          },
          {
            name: 'Ocean Marine S.A. de C.V. — Líder de compras y producto',
            status: '2024 - 2026',
            ob: 'Acreditado',
          },
          {
            name: 'F Tapias Mexico II S.A. de C.V. — Comprador y Especialista en comercio exterior',
            status: '2020 - 2024',
            ob: 'Acreditado',
          },
          {
            name: 'F Tapias Mexico II S.A. de C.V. — Comprador',
            status: '2016 - 2019',
            ob: 'Acreditado',
          },
        ],
      },
      {
        r: 'Documentos Obligatorios',
        req: 'Título, Cédula y Certificado de Inglés',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Título en Negocios Internacionales',
            status: 'Declarado en entrevista; pendiente de validación física',
            ob: 'Cumple Parcialmente',
          },
          {
            name: 'Cédula Profesional en Negocios Internacionales',
            status: 'Declarada en entrevista; pendiente de validación física',
            ob: 'Cumple Parcialmente',
          },
          {
            name: 'Certificado de Inglés',
            status: 'Confirma en entrevista no contar con certificado oficial',
            ob: 'No Comprobable',
          },
        ],
      },
      {
        r: 'Cursos Obligatorios',
        req: 'Inglés de negocios, Incoterms, Clasificación Arancelaria, Liderazgo efectivo, Comunicación efectiva, Básicos Universidad Protexa',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Clasificación Arancelaria',
            status: 'Taller especialización de clasificación arancelaria del capítulo 84',
            ob: 'Cumple',
          },
          {
            name: 'Básicos de Universidad Protexa',
            status: 'Acreditado por instrucción interna',
            ob: 'Acreditado',
          },
          {
            name: 'Inglés de negocios (Nivel C1 CEFR o equivalente)',
            status: 'Declara nivel intermedio B2 (inferior al nivel C1 requerido)',
            ob: 'No Comprobable',
          },
          {
            name: 'Incoterms',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
          {
            name: 'Liderazgo efectivo',
            status: 'Dato no encontrado',
            ob: 'No Comprobable',
          },
          {
            name: 'Comunicación efectiva',
            status: 'Solo refiere "Comunicación" en habilidades, sin constancia de curso',
            ob: 'No Comprobable',
          },
        ],
      },
      {
        r: 'Competencias Técnicas',
        req: 'Compras petroleras, Ley Aduanera, restricciones y clasificación arancelaria, regímenes, Incoterms, despachos y cumplimiento fiscal',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Negociación y compra de materiales y equipos (industria petrolera)',
            status: 'Experiencia en equipos de alta presión, válvulas y proyectos en dique',
            ob: 'Cumple',
          },
          {
            name: 'Conocimiento en la Ley Aduanera',
            status: 'Actualización en Reformas a la Ley Aduanera 2026 y exenciones NOM',
            ob: 'Cumple',
          },
          {
            name: 'Clasificación arancelaria',
            status: 'Taller de especialización del capítulo 84',
            ob: 'Cumple',
          },
          {
            name: 'Regímenes aduaneros',
            status: 'Control directo de importaciones temporales y definitivas',
            ob: 'Cumple',
          },
          {
            name: 'Despachos aduanales',
            status: 'Gestión directa ante agentes aduanales y aduana de Veracruz',
            ob: 'Cumple',
          },
          {
            name: 'Cumplimiento fiscal',
            status: 'Formación en facturación electrónica (CFDI) y control de cuentas por pagar',
            ob: 'Cumple',
          },
          {
            name: 'Conocimiento en restricciones arancelarias',
            status: 'Refiere vigilancia de RRNAs y exenciones NOM sin detallar restricciones arancelarias',
            ob: 'No Comprobable',
          },
          {
            name: 'Incoterms',
            status: 'Sin evidencia explícita de aplicación en entrevista',
            ob: 'No Comprobable',
          },
        ],
      },
    ],
    gaps: 'El candidato cumple con brechas subsanables y presenta el perfil técnico aduanero más sólido del comparativo. Destaca en compras petroleras offshore, operación directa de importaciones temporales y definitivas, despachos ante la aduana de Veracruz, clasificación arancelaria (capítulo 84), actualización en Reformas a la Ley Aduanera 2026 y control fiscal. Sus brechas a subsanar se concentran en la ausencia de certificado oficial de inglés y su nivel intermedio B2 (frente al C1 solicitado), la validación práctica de Incoterms y restricciones arancelarias, los cursos obligatorios pendientes (Inglés de Negocios C1, Incoterms, Liderazgo Efectivo y Comunicación Efectiva) y el cotejo físico de Título y Cédula Profesional. Conviene considerar en el seguimiento una posible contrapropuesta de su empleo actual.',
  },
];

// Plantilla JSON de referencia para pegar nuevos candidatos (sin puntajes numéricos)
export const CANDIDATE_JSON_TEMPLATE: Candidate = {
  id: 'nuevo-candidato-01',
  name: 'Nombre Completo del Candidato',
  age: '35 años',
  location: 'Ciudad, Estado',
  incorporation: 'Inmediata',
  lastRole: 'Puesto Actual o Último',
  lastCompany: 'Empresa',
  title: 'Jefe de Compras Internacionales',
  school: 'Licenciatura / Institución Académica',
  sub: 'Resumen ejecutivo de una línea sobre la trayectoria y enfoque del perfil.',
  experienceSummary: 'Descripción cualitativa de la trayectoria continua relevante.',
  academicSummary: 'Licenciatura, institución y estado de título y cédula.',
  highlights: [
    {
      title: 'Área clave de experiencia',
      desc: 'Descripción breve del alcance operativo y logros comprobados.',
    },
  ],
  integralAnalysis:
    'Síntesis ejecutiva cualitativa del perfil, fortalezas clave y brechas subsanables.',
  avatar: '',
  cv: '',
  theme: 'amber',
  dictamen: 'CUMPLE CON BRECHAS SUBSANABLES',
  calificacion: 'MEDIA',
  fortalezas: [
    {
      req: 'COMPETENCIA: NOMBRE DE LA COMPETENCIA',
      level: 'NIVEL 2 — COMPETENTE (CUMPLE)',
      analysis: 'Análisis técnico basado en entrevista STAR y evidencia documental.',
      ev: 'Cita o evidencia textual verificada del expediente.',
    },
  ],
  areas: [
    {
      title: 'Área de oportunidad o brecha detectada',
      desc: 'Descripción objetiva del riesgo operativo o requisito pendiente de validación.',
    },
  ],
  fit: [
    {
      label: 'Alineación Operativa',
      score: 'Alto',
      desc: 'Evaluación cualitativa de adaptabilidad, autonomía y tracción.',
    },
  ],
  scorecard: [
    {
      r: 'Escolaridad',
      req: 'Licenciatura',
      ob: 'Cumple',
      subItems: [
        {
          name: 'Grado académico',
          status: 'Evidencia documental revisada',
          ob: 'Cumple',
        },
      ],
    },
  ],
  gaps: 'Síntesis cualitativa de brechas subsanables, áreas de oportunidad y validaciones pendientes.',
};

export function getDictamenStyle(dictamen: string) {
  switch (dictamen) {
    case 'CUMPLE':
      return {
        classes: 'bg-emerald-50 text-emerald-800 border-emerald-300',
        dotClass: 'bg-emerald-600',
        textClass: 'text-emerald-700',
        symbol: '●',
      };
    case 'CUMPLE CON BRECHAS SUBSANABLES':
      return {
        classes: 'bg-amber-50 text-amber-800 border-amber-300',
        dotClass: 'bg-amber-500',
        textClass: 'text-amber-700',
        symbol: '▲',
      };
    case 'CUMPLIMIENTO PARCIAL / REQUIERE VALIDACIÓN':
      return {
        classes: 'bg-orange-50 text-orange-800 border-orange-300',
        dotClass: 'bg-orange-500',
        textClass: 'text-orange-700',
        symbol: '◆',
      };
    case 'NO CUMPLE':
    default:
      return {
        classes: 'bg-red-50 text-red-800 border-red-300',
        dotClass: 'bg-red-600',
        textClass: 'text-red-700',
        symbol: '■',
      };
  }
}

export function getCalificacionStyle(calificacion: string) {
  switch (calificacion) {
    case 'ALTA':
      return {
        classes: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        textClass: 'text-emerald-800',
        symbol: '●',
      };
    case 'MEDIA':
      return {
        classes: 'bg-amber-100 text-amber-800 border-amber-300',
        textClass: 'text-amber-800',
        symbol: '▲',
      };
    case 'BAJA':
    default:
      return {
        classes: 'bg-red-100 text-red-800 border-red-300',
        textClass: 'text-red-800',
        symbol: '■',
      };
  }
}

export function getThemeClasses(theme?: CandidateTheme) {
  switch (theme) {
    case 'danger':
    case 'rose':
      return {
        text: 'text-red-700',
        border: 'border-red-300',
        bgIndicator: 'bg-red-600',
        boxBg: 'bg-red-50/40',
        boxBorder: 'border-red-300',
      };
    case 'amber':
      return {
        text: 'text-amber-700',
        border: 'border-amber-300',
        bgIndicator: 'bg-amber-500',
        boxBg: 'bg-amber-50/40',
        boxBorder: 'border-amber-300',
      };
    case 'emerald':
      return {
        text: 'text-emerald-700',
        border: 'border-emerald-300',
        bgIndicator: 'bg-emerald-600',
        boxBg: 'bg-emerald-50/40',
        boxBorder: 'border-emerald-300',
      };
    case 'gold':
    default:
      return {
        text: 'text-[#8C6D14]',
        border: 'border-[#D4AF37]/60',
        bgIndicator: 'bg-[#D4AF37]',
        boxBg: 'bg-amber-50/30',
        boxBorder: 'border-[#D4AF37]/40',
      };
  }
}
