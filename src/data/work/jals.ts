import mark from '../../assets/work/jals/mark.svg';
import plate from '../../assets/work/jals/decision-plate.svg';
import { type WorkCase } from './types';

const l = (en: string, es: string) => ({ en, es });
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
  cardEyebrow: l('Client work · Platform engineering', 'Proyecto para cliente · Ingeniería de plataforma'),
  cardSummary: l(
    'Where should an assistant stop? A look inside the team workspace I helped build, from a specialist’s draft to a decision a person can stand behind.',
    '¿Hasta dónde debe llegar un asistente? Así diseñé el paso entre el borrador de un especialista y la decisión de la persona que lo revisa.',
  ),
  cardTags: ['React', 'Rust / Axum', 'PostgreSQL', 'MCP'],
  metaDescription: l(
    'Inside the JALS team workspace: Joel Bermúdez on designing human review, scoped tools and access rules across React and Rust.',
    'Dentro del panel de JALS: cómo Joel Bermúdez trabajó la revisión humana, las herramientas de alcance limitado y los permisos con React y Rust.',
  ),
  pitch: l('The agent proposes. The team decides.', 'El agente propone. El equipo decide.'),
  meta: [
    { label: l('My role', 'Mi rol'), value: l('Full-stack engineering and product architecture', 'Ingeniería full-stack y arquitectura de producto') },
    { label: l('Surface', 'Interfaz'), value: l('Web and team workspace', 'Web y panel del equipo') },
    { label: l('Delivery', 'Entrega'), value: l('Staged pilot', 'Piloto por etapas') },
  ],
  links: [],
  heroShots: [{ image: plate, kind: 'wide', alt: l('Engraved paths meet at a single review point.', 'Trazos grabados se encuentran en un punto de revisión.') }],
  overview: {
    title: l('Two ways in. One set of rules.', 'Dos formas de trabajar. Los mismos permisos.'),
    paragraphs: {
      en: [
        'The JALS team can work in a web panel or ask a specialist for help. That raised a design question: if a person cannot make a change in the panel, should an assistant be able to make it for them?',
        'I worked on the React workspace and its boundary with the Rust services. We kept the panel as a first-class tool and gave the assistants a narrower job: retrieve information within scope, or prepare a draft for someone to review.',
      ],
      es: [
        'El equipo de JALS puede trabajar desde el panel web o pedir ayuda a un especialista. Eso planteó una pregunta: si alguien no tiene permiso para hacer un cambio en el panel, ¿debería poder hacerlo a través de un asistente?',
        'Trabajé en el panel React y en su integración con los servicios en Rust. Mantuvimos el panel como herramienta principal y acotamos el trabajo de los asistentes: consultar información permitida o preparar un borrador para que alguien lo revise.',
      ],
    },
    points: [],
  },
  engineering: {
    title: l('What sits behind the panel', 'Qué hay detrás del panel'),
    lead: l('Each layer answers a different question. The model is never the authority on access.', 'Cada capa responde a una pregunta distinta. El modelo no decide quién tiene acceso.'),
    layers: [
      { label: l('Interface', 'Interfaz'), nodes: [{ title: 'Astro / React / TypeScript', detail: l('Astro serves the public web. React and TypeScript power the responsive workspace where the team inspects records and reviews proposals.', 'Astro sirve la web pública. React y TypeScript dan forma al panel adaptable donde el equipo consulta registros y revisa propuestas.') }] },
      { label: l('Permission', 'Permisos'), nodes: [{ title: 'Rust / Axum / PostgreSQL', detail: l('The API checks the actor’s role before allowing an operation. SQLx connects the service to PostgreSQL; versioned migrations keep data changes explicit.', 'La API comprueba el rol antes de permitir una operación. SQLx conecta el servicio con PostgreSQL y las migraciones versionadas dejan explícitos los cambios de esquema.') }] },
      { label: l('Integration', 'Integración'), nodes: [{ title: 'Node.js / MCP / OAuth', detail: l('Specialists use a limited set of tools. Read-only MCP access is scoped separately: permission to retrieve a record does not grant permission to change it.', 'Los especialistas tienen un conjunto limitado de herramientas. El acceso de solo lectura por MCP tiene alcances propios: poder consultar un registro no da permiso para modificarlo.') }] },
      { label: l('Delivery', 'Entrega'), nodes: [{ title: 'Docker / GitHub Actions', detail: l('Repeatable builds and automated checks test the software. Evaluating a real model is a separate gate, not a result inferred from a green build.', 'Las compilaciones reproducibles y las pruebas automáticas verifican el software. Evaluar un modelo real es un control aparte: no basta con que pase la compilación.') }] },
    ],
    metrics: [],
    facts: [],
  },
  gallery: { title: l('Decision study', 'Estudio de una decisión'), lead: l('Editorial illustration', 'Ilustración editorial'), shots: [] },
  stack: [],
};
