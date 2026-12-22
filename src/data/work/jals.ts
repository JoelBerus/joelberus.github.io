import storefront from '../../assets/work/jals/storefront-desktop.webp';
import mark from '../../assets/work/jals/mark.svg';
import inbox from '../../assets/work/jals/inbox-desktop.webp';
import admin from '../../assets/work/jals/admin-desktop.webp';
import activity from '../../assets/work/jals/activity-phone.webp';
import library from '../../assets/work/jals/library-desktop.webp';
import type { WorkCase } from './types';

const l = (en: string, es: string) => ({ en, es });
const storefrontAlt = l('Public storefront preview with a split hero and stationery categories, using fictional products.', 'Vista de la tienda pública con portada dividida y categorías de papelería, con productos ficticios.');
const inboxAlt = l('Team inbox with a conversation list and a sample support inquiry.', 'Bandeja de atención con lista de conversaciones y una consulta de soporte de muestra.');
const adminAlt = l('Desktop view of the JALS administration panel with tools for the team.', 'Vista de escritorio del panel de administración de JALS con herramientas del equipo.');
const activityAlt = l('Mobile activity log: a filter and entries grouped by day, with sample records.', 'Actividad en móvil: un filtro y entradas agrupadas por día, con registros de muestra.');
const libraryAlt = l('Team library with a title search, review states and sample internal documents.', 'Biblioteca del equipo con búsqueda por título, estados de revisión y documentos internos de muestra.');

export const jals: WorkCase = {
  slug: 'jals',
  name: 'JALS',
  listedIn: 'work',
  theme: {
    heroBg: '#312247', heroText: '#FBF8FF', heroMuted: '#E3D9EB', heroLine: 'rgb(248 240 255 / .25)',
    heroButtonBg: '#E8DEF4', heroButtonBgHover: '#FCF8FF', heroButtonText: '#312247',
    accent: '#D5C0EA', accentHover: '#F4EAFD', accentInk: '#312247', mark: '#C6A8E7',
    cardBg: '#312247', cardText: '#FBF8FF', bandBg: '#312247', bandText: '#FBF8FF',
    bandMuted: '#E3D9EB', displayFont: 'var(--font-sans)', displayWeight: 700,
  },
  logo: { image: mark, width: 96, height: 96, text: 'JALS' },
  cardEyebrow: l('Client work · Retail operations', 'Proyecto para cliente · Gestión comercial'),
  cardSummary: l(
    'A web platform for a retailer in Guayaquil: a public storefront and a staff workspace for inventory, orders, deliveries and customer support.',
    'Plataforma web para un comercio de Guayaquil: una tienda en línea y un panel para gestionar inventario, pedidos, entregas y atención al cliente.',
  ),
  cardTags: ['Astro', 'React', 'TypeScript', 'Rust', 'PostgreSQL'],
  metaDescription: l('JALS case study: the product, staff workspace and software architecture behind a retail web platform built for a business in Guayaquil.', 'Caso JALS: producto, panel del equipo y arquitectura de una plataforma web de gestión comercial desarrollada para un negocio de Guayaquil.'),
  pitch: l('An online store and staff workspace for a retailer in Guayaquil.', 'Tienda en línea y panel de gestión para un comercio de Guayaquil.'),
  meta: [
    { label: l('Role', 'Rol'), value: l('Full-stack development and product architecture.', 'Desarrollo full-stack y arquitectura de producto.') },
    { label: l('Status', 'Estado'), value: l('Completed project.', 'Proyecto terminado.') },
    { label: l('For', 'Para'), value: l('A retail business in Guayaquil, Ecuador.', 'Un comercio de Guayaquil, Ecuador.') },
  ],
  links: [{ label: l('View the storefront interface', 'Ver interfaz de la tienda'), href: l('demos/jals-store/en/', 'demos/jals-store/es/'), sitePath: true }],
  heroShots: [{ image: storefront, kind: 'wide', alt: storefrontAlt }, { image: activity, kind: 'phone', alt: activityAlt }],
  overview: {
    title: l('One business, two interfaces', 'Un negocio, dos interfaces'),
    paragraphs: {
      en: [
        'Customers see the web store. Staff see a different view of the same business: inventory, incoming orders, delivery status and conversations that need a reply.',
        'I worked on both interfaces and their connection to the backend. The public site stays separate from the team’s installable web app, where each person sees the tools their role allows.',
      ],
      es: [
        'El cliente ve la tienda. Del otro lado, el equipo consulta existencias, revisa pedidos, sigue entregas y retoma conversaciones que necesitan respuesta.',
        'Trabajé en las dos interfaces y en su conexión con el backend. La web pública está separada de la aplicación instalable del equipo, donde cada persona ve las herramientas que le corresponden por su rol.',
      ],
    },
    points: [
      { title: l('Daily operations','Operación diaria'), body: l('The daily view brings together pending work, inventory and delivery follow-up.', 'La vista del día reúne pendientes, existencias y seguimiento de entregas.') },
      { title: l('Customer support','Atención al cliente'), body: l('The team handles chats in a shared inbox and maintains an approved library of reference material.', 'El equipo atiende chats desde una bandeja compartida y mantiene una biblioteca de fuentes aprobadas para las consultas.') },
      { title: l('Administration','Administración'), body: l('Staff access, role permissions and a searchable activity log have their own views.', 'Los accesos del equipo, los permisos por rol y el historial de actividad tienen vistas propias.') },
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
    facts: [], metrics: [],
  },
  gallery: {
    title:l('The storefront and staff workspace','La tienda y el panel por dentro'),
    lead:l('These views reconstruct the implemented interface using sample records. No customer information or live business figures are shown.', 'Estas vistas recrean la interfaz implementada con datos de muestra. No contienen información de clientes ni cifras reales del negocio.'),
    shots:[
      { image:storefront, kind:'wide', alt:storefrontAlt, caption:l('Public storefront · homepage and categories with a fictional stationery collection.', 'Tienda pública · portada y categorías con una colección ficticia de papelería.') },
      { image:inbox, kind:'wide', alt:inboxAlt, caption:l('Customer support · the inbox and selected inquiry side by side.', 'Atención al cliente · la bandeja y el detalle de la consulta, lado a lado.') },
      { image:admin, kind:'wide', alt:adminAlt, caption:l('Administration · the team’s tools in one place.', 'Administración · herramientas del equipo reunidas en una sola vista.') },
      { image:library, kind:'wide', alt:libraryAlt, caption:l('Library · search internal documents and check their review status.', 'Biblioteca · búsqueda de documentos internos y consulta de su estado de revisión.') },
      { image:activity, kind:'phone', alt:activityAlt, caption:l('Activity on mobile · review changes by day and filter the record.', 'Actividad desde el móvil · cambios agrupados por día y filtro del historial.') },
    ],
  },
  stack: [
    { label:l('Web and staff app','Web y panel'),items:['Astro','React','Vite','TypeScript','PWA'] },
    { label:l('API and data','API y datos'),items:['Rust','Axum','OpenAPI','SQLx','PostgreSQL'] },
    { label:l('Delivery','Entrega'),items:['Docker','GitHub Actions','Vitest'] },
  ],
};
