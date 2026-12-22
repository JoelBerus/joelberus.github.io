import storefront from '../../assets/work/jals/storefront.webp';
import wordmark from '../../assets/work/jals/wordmark.svg';
import entry from '../../assets/work/jals/entry-desktop.webp';
import teamAccess from '../../assets/work/jals/team-access-phone.webp';
import activity from '../../assets/work/jals/team-activity-desktop.webp';
import type { WorkCase } from './types';

const l = (en: string, es: string) => ({ en, es });
const storefrontAlt = l('Original JALS website interface, shown from a project capture.', 'Interfaz original de la web JALS, mostrada en una captura del proyecto.');
const accessAlt = l('The team’s sign-in screen on mobile, with device authentication.', 'Pantalla de acceso del equipo desde el móvil con autenticación del dispositivo.');
const activityAlt = l('The activity screen in the admin panel, in its empty state.', 'Pantalla de actividad del panel de administración en su estado vacío.');

export const jals: WorkCase = {
  slug: 'jals',
  name: 'JALS',
  listedIn: 'work',
  theme: {
    heroBg: '#FBF4E4', heroText: '#3A2A1E', heroMuted: '#6B5646', heroLine: 'rgb(58 42 30 / .20)',
    heroButtonBg: '#4B2E83', heroButtonBgHover: '#38206A', heroButtonText: '#FFFFFF',
    accent: '#D5C0EA', accentHover: '#F4EAFD', accentInk: '#312247', mark: '#C6A8E7',
    cardBg: '#FBF4E4', cardText: '#3A2A1E', bandBg: '#312247', bandText: '#FBF8FF',
    bandMuted: '#E3D9EB', displayFont: 'var(--font-sans)', displayWeight: 700,
  },
  logo: { image: wordmark, width: 240, height: 152 },
  cardEyebrow: l('Client work · Retail operations', 'Proyecto para cliente · Gestión comercial'),
  cardSummary: l(
    'A web platform for a retailer in Guayaquil: a public storefront and a staff workspace for inventory, orders, deliveries and customer support.',
    'Plataforma web para un comercio de Guayaquil: una tienda en línea y un panel para gestionar inventario, pedidos, entregas y atención al cliente.',
  ),
  cardTags: ['Astro', 'React', 'TypeScript', 'Rust', 'PostgreSQL'],
  metaDescription: l('JALS case study: the product, staff workspace and software architecture behind a retail web platform built for a business in Guayaquil.', 'Caso JALS: producto, panel del equipo y arquitectura de una plataforma web de gestión comercial desarrollada para un negocio de Guayaquil.'),
  pitch: l('From a WhatsApp catalog to a web storefront and a workspace for the team.', 'De un catálogo por WhatsApp a una tienda web y un panel para el equipo.'),
  meta: [
    { label: l('Role', 'Rol'), value: l('Full-stack development and product architecture.', 'Desarrollo full-stack y arquitectura de producto.') },
    { label: l('Status', 'Estado'), value: l('Completed project.', 'Proyecto terminado.') },
    { label: l('For', 'Para'), value: l('A retail business in Guayaquil, Ecuador.', 'Un comercio de Guayaquil, Ecuador.') },
  ],
  links: [{ label: l('View interface', 'Ver interfaz'), href: l('work/jals/interface/', 'es/work/jals/interface/'), sitePath: true }],
  heroShots: [{ image: storefront, kind: 'wide', alt: storefrontAlt }, { image: teamAccess, kind: 'phone', alt: accessAlt }],
  overview: {
    title: l('What WhatsApp left out', 'Lo que no resolvía WhatsApp'),
    paragraphs: {
      en: [
        'JALS is a retailer in Guayaquil. Its team shared a catalog and handled sales on WhatsApp. The messages worked for talking to customers, but the team needed a separate place to see what was in stock, which orders were open and who was following up.',
        'I worked on the public storefront, the staff workspace and the API that connects them. Customers have a website to browse; the team has a shared view of inventory, orders, deliveries and support conversations.',
      ],
      es: [
        'JALS es un comercio de Guayaquil. El equipo compartía el catálogo y atendía las ventas por WhatsApp. El chat servía para conversar con el cliente, pero hacía falta otro lugar para consultar existencias, ver qué pedidos seguían abiertos y saber quién les daba seguimiento.',
        'Trabajé en la tienda web, el panel del equipo y la API que los conecta. El cliente tiene un sitio para consultar el catálogo; el equipo, una vista compartida de inventario, pedidos, entregas y conversaciones.',
      ],
    },
    points: [
      { title: l('Public storefront','Tienda pública'), body: l('A web interface for the catalog, separate from the team’s private tools.', 'Una interfaz web para el catálogo, separada de las herramientas privadas del equipo.') },
      { title: l('Staff workspace','Panel del equipo'), body: l('Staff can follow daily activity and customer inquiries from desktop or mobile, with role-based access.', 'Permite consultar la actividad diaria y dar seguimiento a las consultas desde escritorio o móvil, con acceso según el rol.') },
    ],
  },
  engineering: {
    title: l('Two frontends and a shared API', 'Dos interfaces y una API compartida'),
    lead: l('The store and staff app serve different people. They use a typed API client so neither frontend has to duplicate the backend’s rules.', 'La tienda y el panel están pensados para públicos distintos. Ambos consumen un cliente de API tipado, sin duplicar las reglas del backend en cada interfaz.'),
    layers: [
      { label:l('Interfaces','Interfaces'), nodes:[
        { title:'Astro + React', detail:l('Server-rendered public pages with React islands for interactive elements.', 'Páginas públicas renderizadas en el servidor, con componentes de React para la interacción.') },
        { title:'React + Vite', detail:l('The installable staff app adapts to desktop and mobile.', 'Aplicación web instalable del equipo, adaptable a escritorio y móvil.') },
      ]},
      { label:l('Contract and services','Contrato y servicios'), highlight:true, nodes:[
        { title:'OpenAPI + TypeScript',detail:l('A generated client gives both web apps the same request and response types.', 'Un cliente generado da a ambas aplicaciones los mismos tipos de petición y respuesta.') },
        { title:'Rust + Axum',detail:l('The API enforces business rules and checks permissions before accessing records.', 'La API aplica las reglas del negocio y comprueba los permisos antes de acceder a los registros.') },
      ]},
      { label:l('Storage and delivery','Datos y entrega'), nodes:[
        { title:'PostgreSQL + SQLx',detail:l('Operational records and schema changes managed through versioned migrations.', 'Registros operativos y cambios de esquema mediante migraciones versionadas.') },
        { title:'Docker + GitHub Actions',detail:l('Containerized services and automated checks for changes to the platform.', 'Servicios en contenedores y pruebas automáticas para los cambios de la plataforma.') },
      ]},
    ],
    facts: [
      { title:l('When a bot cannot answer','Cuando el bot no tiene respuesta'), body:l('The support bot consults approved reference material. When it cannot support an answer, the team can pick up the conversation instead.', 'El bot de atención consulta fuentes aprobadas. Si no encuentra respaldo para una respuesta, el equipo puede retomar la conversación.') },
      { title:l('How AI tools read data','Cómo consulta datos una herramienta de IA'), body:l('An MCP server exposes read-only tools with OAuth scopes. An authorized assistant can look up information without gaining permission to edit it.', 'Un servidor MCP expone herramientas de solo lectura con permisos OAuth. Así, un asistente autorizado puede consultar información sin adquirir permiso para modificarla.') },
    ], metrics: [],
  },
  gallery: {
    title:l('The product, on screen','El producto en pantalla'),
    lead:l('Original project captures. The public web is shown as a static view, without a purchase path. The staff screens contain no customer records.', 'Capturas originales del proyecto. La web pública se muestra como una vista estática, sin opción de compra. Las pantallas del panel no contienen registros de clientes.'),
    shots:[
      { image:storefront, kind:'wide', alt:storefrontAlt, caption:l('Public homepage · the original “Somos de Guayaquil” section. Commercial copy and actions are masked.', 'Portada original · sección «Somos de Guayaquil». El texto comercial y las acciones de compra están ocultos.') },
      { image:entry, kind:'wide', alt:l('Original public entry screen with its age check.', 'Pantalla pública original de entrada con control de edad.'), caption:l('Website entry · the age check as it appears before entering the catalog.', 'Entrada al sitio · el control de edad antes de acceder al catálogo.') },
      { image:activity, kind:'wide', alt:activityAlt, caption:l('Staff workspace · activity history before any events have been recorded.', 'Panel del equipo · historial de actividad cuando aún no hay eventos registrados.') },
      { image:teamAccess, kind:'phone', alt:accessAlt, caption:l('Team access · sign-in with the device’s passkey on mobile.', 'Acceso del equipo · inicio de sesión en el móvil con la llave del dispositivo.') },
    ],
  },
  stack: [
    { label:l('Web and staff app','Web y panel'),items:['Astro','React','Vite','TypeScript','PWA'] },
    { label:l('API and data','API y datos'),items:['Rust','Axum','OpenAPI','SQLx','PostgreSQL'] },
    { label:l('Assistance and integration','Asistencia e integración'),items:['Node.js','MCP','OAuth'] },
    { label:l('Delivery','Entrega'),items:['Docker','GitHub Actions','Vitest'] },
  ],
};
