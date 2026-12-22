import mark from '../../assets/work/jals/mark.svg';
import architecture from '../../assets/work/jals/architecture.png';
import review from '../../assets/work/jals/human-review.png';
import { AI_TAG, type WorkCase } from './types';

const l = (en: string, es: string) => ({ en, es });
const architectureAlt = l(
  'Illustrative architecture: web and team interfaces, a policy and service layer, and PostgreSQL.',
  'Esquema ilustrativo: interfaces web y de equipo, capa de servicios y permisos, y PostgreSQL.',
);
const reviewAlt = l(
  'Illustrative review flow: draft, human review, and activity log.',
  'Flujo ilustrativo: borrador, revisión humana y registro de actividad.',
);

export const jals: WorkCase = {
  slug: 'jals',
  name: 'JALS',
  listedIn: 'work',
  theme: {
    heroBg: '#163C37',
    heroText: '#F3FFF9',
    heroMuted: '#C8E4D8',
    heroLine: 'rgb(243 255 249 / 0.25)',
    heroButtonBg: '#D4F5E5',
    heroButtonBgHover: '#F3FFF9',
    heroButtonText: '#163C37',
    accent: '#A9E2C9',
    accentHover: '#E0FAED',
    accentInk: '#163C37',
    mark: '#84CAA9',
    cardBg: '#163C37',
    cardText: '#F3FFF9',
    bandBg: '#163C37',
    bandText: '#F3FFF9',
    bandMuted: '#C8E4D8',
    displayFont: 'var(--font-sans)',
    displayWeight: 700,
  },
  logo: { image: mark, width: 96, height: 96, text: 'JALS' },
  cardEyebrow: l('Client project · Full-stack engineering', 'Proyecto para cliente · Ingeniería full-stack'),
  cardSummary: l(
    'A web platform with a responsive team workspace, a Rust backend, and AI tools that distinguish reading data from proposing a change.',
    'Una plataforma web con un panel adaptable para el equipo, un backend en Rust y herramientas de IA que distinguen entre consultar datos y proponer un cambio.',
  ),
  cardTags: ['Rust', 'PostgreSQL', 'React', 'Astro', 'TypeScript', AI_TAG],
  metaDescription: l(
    'JALS engineering case study: product architecture, a responsive team workspace, Rust and PostgreSQL, and permissioned AI assistance.',
    'Caso de ingeniería de JALS: arquitectura de producto, panel adaptable para el equipo, Rust y PostgreSQL, y asistencia de IA con permisos.',
  ),
  pitch: l(
    'A web platform that brings the team’s work together without giving the assistant the keys to the system.',
    'Una plataforma web que reúne el trabajo del equipo sin darle al asistente las llaves del sistema.',
  ),
  meta: [
    { label: l('Role', 'Rol'), value: l('Full-stack engineering, product architecture and implementation coordination.', 'Ingeniería full-stack, arquitectura de producto y coordinación de la implementación.') },
    { label: l('Scope', 'Alcance'), value: l('Public web layer, team workspace, backend services and internal AI tools.', 'Capa web pública, panel del equipo, servicios de backend y herramientas internas de IA.') },
    { label: l('Stage', 'Etapa'), value: l('Web platform delivered in stages; agent capabilities continue through review and validation.', 'Plataforma web entregada por etapas; las capacidades de agentes siguen en revisión y validación.') },
  ],
  links: [],
  heroShots: [{ image: architecture, kind: 'wide', alt: architectureAlt }],
  overview: {
    title: l('One workspace, distinct responsibilities', 'Un espacio de trabajo, responsabilidades distintas'),
    paragraphs: {
      en: [
        'JALS is a client project built around two different experiences: a public web layer and a responsive workspace for the people running the business. My role covered technical design, full-stack implementation and coordination of changes across those surfaces.',
        'The team workspace is still a first-class interface. AI assistance is an optional way to find authorized information or prepare a task; it does not replace the screen the team already knows or the person responsible for the final decision.',
      ],
      es: [
        'JALS es un proyecto para un cliente con dos experiencias distintas: una capa web pública y un panel adaptable para quienes administran el negocio. Mi rol abarcó diseño técnico, implementación full-stack y coordinación de cambios entre estas superficies.',
        'El panel sigue siendo una interfaz principal. La asistencia de IA es una vía opcional para consultar información autorizada o preparar una tarea; no reemplaza la pantalla que el equipo ya conoce ni a la persona responsable de la decisión final.',
      ],
    },
    points: [
      { title: l('Team workspace', 'Panel del equipo'), body: l('Responsive administrative views keep operational records and pending tasks in one place.', 'Las vistas administrativas adaptables reúnen los registros operativos y las tareas pendientes.') },
      { title: l('Confirm before acting', 'Confirmar antes de actuar'), body: l('Internal specialists can prepare supported changes for human confirmation; the backend still checks permissions.', 'Los especialistas internos pueden preparar cambios admitidos para confirmación humana; el backend sigue comprobando los permisos.') },
      { title: l('Designed to evolve', 'Diseñado para evolucionar'), body: l('Toke is a proposed proactive coordinator for the specialists. It is a design direction, not a completed production capability.', 'Toke es una propuesta de coordinación proactiva de los especialistas. Es una línea de diseño, no una capacidad terminada en producción.') },
    ],
  },
  engineering: {
    title: l('The model does not decide permissions', 'El modelo no decide los permisos'),
    lead: l(
      'Public and internal interfaces share a service foundation but retain different access rules. The backend, not the model, is responsible for authorization and allowed changes.',
      'Las interfaces públicas e internas comparten una base de servicios, pero conservan distintas reglas de acceso. El backend, no el modelo, decide qué se autoriza y qué se puede cambiar.',
    ),
    layers: [
      { label: l('Interfaces', 'Interfaces'), nodes: [
        { title: 'Astro + React', detail: l('Public web layer.', 'Capa web pública.') },
        { title: 'React + Vite', detail: l('Responsive team and admin interfaces.', 'Interfaces adaptables para el equipo y administración.') },
      ] },
      { label: l('Services', 'Servicios'), highlight: true, nodes: [
        { title: 'Rust + Axum', detail: l('HTTP services, business rules and role-based access.', 'Servicios HTTP, reglas de negocio y acceso según el rol.') },
        { title: 'TypeScript + Node.js', detail: l('Agent service with scoped tools and a separate review path for changes.', 'Servicio de agentes con herramientas de alcance limitado y un flujo separado de revisión de cambios.') },
        { title: 'MCP + OAuth', detail: l('Scoped read-only integration.', 'Integración de solo lectura con alcances definidos.') },
      ] },
      { label: l('Data and delivery', 'Datos y entrega'), nodes: [
        { title: 'PostgreSQL + SQLx', detail: l('Operational records and versioned database migrations.', 'Registros operativos y migraciones versionadas de base de datos.') },
        { title: 'Docker + GitHub Actions', detail: l('Repeatable builds, automated checks and staged releases.', 'Construcciones repetibles, comprobaciones automáticas y entregas por etapas.') },
      ] },
    ],
    metrics: [],
    facts: [
      { title: l('Read access is still access', 'Solo lectura también es acceso'), body: l('MCP reads use explicit scopes. The integrations and human actions are reviewed separately from model response quality.', 'Las lecturas por MCP usan alcances explícitos. Las integraciones y las acciones humanas se revisan por separado de la calidad de las respuestas del modelo.') },
      { title: l('Know what was verified', 'Distinguir lo verificado'), body: l('A passing build is evidence about the code; it does not establish that a model is ready for customer-facing use. Automated checks and real-model evaluation are separate.', 'Una compilación exitosa aporta evidencia sobre el código, no demuestra que el modelo esté listo para atender al público. Las pruebas automáticas y la evaluación con modelo real son distintas.') },
    ],
  },
  gallery: {
    title: l('Architecture and review diagrams', 'Esquemas de arquitectura y revisión'),
    lead: l('Illustrations for this case study, not live product screens or customer records.', 'Ilustraciones para este caso de estudio, no pantallas reales ni registros de clientes.'),
    shots: [
      { image: architecture, kind: 'wide', alt: architectureAlt, caption: l('Interfaces, service boundaries and storage.', 'Interfaces, límites entre servicios y almacenamiento.') },
      { image: review, kind: 'wide', alt: reviewAlt, caption: l('Draft, review and activity trail. Illustrative flow.', 'Borrador, revisión y registro de actividad. Flujo ilustrativo.') },
    ],
  },
  stack: [
    { label: l('Web and admin', 'Web y administración'), items: ['Astro', 'React', 'Vite', 'TypeScript', 'Tailwind CSS'] },
    { label: l('Services and data', 'Servicios y datos'), items: ['Rust', 'Axum', 'Tokio', 'SQLx', 'PostgreSQL', 'Node.js'] },
    { label: l('Integration and delivery', 'Integración y entrega'), items: ['MCP', 'OAuth', 'Docker', 'GitHub Actions', 'Vitest'] },
  ],
};
