import shotInventory from '../../assets/work/jals/agente-inventario.webp';
import shotInventoryPhone from '../../assets/work/jals/agente-inventario-movil.webp';
import shotToke from '../../assets/work/jals/agente-toke.webp';
import logo from '../../assets/work/jals/logo-jals.svg';
import shotPanelPhone from '../../assets/work/jals/panel-inicio-movil.webp';
import shotPanel from '../../assets/work/jals/panel-inicio.webp';
import shotOrders from '../../assets/work/jals/panel-pedidos.webp';
import shotAssistant from '../../assets/work/jals/tienda-asistente.webp';
import shotCheckout from '../../assets/work/jals/tienda-checkout.webp';
import shotHome from '../../assets/work/jals/tienda-portada.webp';
import shotProduct from '../../assets/work/jals/tienda-producto.webp';
import { AI_TAG, type WorkCase } from './types';

/**
 * JALS case study. Colors come from the store's design tokens:
 * cream #FBF4E4, ink #3A2A1E, purple #4B2E83, deep purple #38206A.
 * Every capture is the real product running locally on fictitious data.
 */
export const jals: WorkCase = {
  slug: 'jals',
  name: 'JALS',
  listedIn: 'work',
  theme: {
    heroBg: '#FBF4E4',
    heroText: '#3A2A1E',
    heroMuted: '#6B5646',
    heroLine: 'rgb(58 42 30 / 0.2)',
    heroButtonBg: '#4B2E83',
    heroButtonBgHover: '#38206A',
    heroButtonText: '#FBF4E4',
    accent: '#CDBBF2',
    accentHover: '#E4D9FA',
    accentInk: '#38206A',
    mark: '#8E6AD8',
    cardBg: '#FBF4E4',
    cardText: '#3A2A1E',
    bandBg: '#4B2E83',
    bandText: '#FBF4E4',
    bandMuted: '#DDD0F3',
    displayFont: "'Poppins', var(--font-sans)",
    displayWeight: 700,
  },
  logo: { image: logo, width: 240, height: 152 },

  cardEyebrow: {
    en: 'Online store · AI agents',
    es: 'Tienda en línea · Agentes de IA',
  },
  cardSummary: {
    en: 'A live online store and the app that runs the business behind it. AI agents answer customers, spot what needs attention and prepare the fix; a person confirms it.',
    es: 'Una tienda en línea en funcionamiento y la app que opera el negocio detrás. Agentes de IA responden a clientes, detectan lo que necesita atención y preparan la solución; una persona la confirma.',
  },
  cardTags: [AI_TAG, 'Astro', 'React', 'TypeScript', 'Rust', 'PostgreSQL', 'MCP'],

  metaDescription: {
    en: 'Case study: JALS, a live online store in Guayaquil with a staff app and AI agents that propose changes a person confirms. Astro, React, Rust, PostgreSQL and MCP.',
    es: 'Caso: JALS, una tienda en línea de Guayaquil con app para el equipo y agentes de IA que proponen cambios y una persona confirma. Astro, React, Rust, PostgreSQL y MCP.',
  },
  pitch: {
    en: 'An online store whose daily work is prepared by AI agents.',
    es: 'Una tienda en línea con agentes de IA que preparan el trabajo diario.',
  },
  meta: [
    {
      label: { en: 'Role', es: 'Rol' },
      value: {
        en: 'Product, architecture and delivery, from the store to the servers, directing coding agents.',
        es: 'Producto, arquitectura y entrega, de la tienda a los servidores, dirigiendo agentes de código.',
      },
    },
    {
      label: { en: 'Status', es: 'Estado' },
      value: {
        en: 'The store is live at jals.store. The redesigned staff app and its agents are in testing.',
        es: 'La tienda está en línea en jals.store. La app del equipo rediseñada y sus agentes están en pruebas.',
      },
    },
    {
      label: { en: 'For', es: 'Para' },
      value: {
        en: 'A vape retailer in Guayaquil, Ecuador. Adults only (18+).',
        es: 'Un comercio de vapes de Guayaquil, Ecuador. Solo para mayores de 18 años.',
      },
    },
  ],
  links: [
    {
      label: { en: 'Visit the store (18+)', es: 'Visitar la tienda (+18)' },
      href: 'https://jals.store',
      external: true,
    },
  ],
  heroShots: [
    {
      image: shotHome,
      kind: 'wide',
      alt: {
        en: 'JALS store home page: the brand mascot lying on a cloud next to the headline “Buenos días, Guayaquil”.',
        es: 'Portada de la tienda JALS: la mascota recostada en una nube junto al título «Buenos días, Guayaquil».',
      },
    },
    {
      image: shotPanelPhone,
      kind: 'phone',
      alt: {
        en: 'The staff app on a phone, in dark mode: money collected today, orders, average order and what needs attention.',
        es: 'La app del equipo en un teléfono, en modo oscuro: lo cobrado hoy, los pedidos, el ticket medio y lo que hay que atender.',
      },
    },
  ],

  overview: {
    title: {
      en: 'The store is only the front door',
      es: 'La tienda es solo la entrada',
    },
    paragraphs: {
      en: [
        'JALS sold through WhatsApp with a PDF catalog. I built the store, and also what happens after the purchase: orders, stock, payments, deliveries, warranties and customers, in one app that works on a phone.',
        'An order placed on the web, taken over WhatsApp or sold at a fair becomes the same order and follows the same path to delivery. Stock is reserved once, whatever the channel.',
        'On top of that sit the agents. They read the same data the team sees, answer questions and leave changes ready to confirm.',
      ],
      es: [
        'JALS vendía por WhatsApp con un catálogo en PDF. Construí la tienda y también lo que pasa después de la compra: pedidos, stock, pagos, entregas, garantías y clientes, en una sola app que funciona en el celular.',
        'Un pedido hecho en la web, tomado por WhatsApp o vendido en una feria se vuelve el mismo pedido y sigue el mismo camino hasta la entrega. El stock se reserva una sola vez, sin importar el canal.',
        'Encima de eso están los agentes. Leen los mismos datos que ve el equipo, responden preguntas y dejan los cambios listos para confirmar.',
      ],
    },
    points: [
      {
        title: { en: 'Store', es: 'Tienda' },
        body: {
          en: 'Catalog, search, product comparison, cart, checkout and order tracking, behind an 18+ gate.',
          es: 'Catálogo, búsqueda, comparador, carrito, checkout y seguimiento del pedido, detrás de una puerta +18.',
        },
      },
      {
        title: { en: 'Staff app', es: 'App del equipo' },
        body: {
          en: 'Orders, products, stock, customers and promotions, with a home screen each person arranges to suit their work.',
          es: 'Pedidos, productos, stock, clientes y promociones, con un inicio que cada persona ordena a su medida.',
        },
      },
      {
        title: { en: 'Team agents', es: 'Agentes del equipo' },
        body: {
          en: 'Ten agents, each with its own job: inventory, orders, products, finance, deliveries and more.',
          es: 'Diez agentes, cada uno con su trabajo: inventario, pedidos, productos, finanzas, entregas y más.',
        },
      },
      {
        title: { en: 'Customer assistant', es: 'Asistente para clientes' },
        body: {
          en: 'Answers in the store chat and hands the conversation to a person when it should.',
          es: 'Responde en el chat de la tienda y pasa la conversación a una persona cuando corresponde.',
        },
      },
    ],
  },

  solves: {
    title: {
      en: 'From one phone to one system',
      es: 'De un solo teléfono a un solo sistema',
    },
    lead: {
      en: 'Everything went through one person and one chat. These are the jobs the product took over.',
      es: 'Todo pasaba por una persona y un chat. Estos son los trabajos que asumió el producto.',
    },
    beforeLabel: { en: 'Before', es: 'Antes' },
    nowLabel: { en: 'With JALS', es: 'Con JALS' },
    rows: [
      {
        before: {
          en: 'Each sale was a long chat: explaining products, asking for the address, working out shipping by hand.',
          es: 'Cada venta era un chat largo: explicar productos, pedir la dirección y calcular el envío a mano.',
        },
        now: {
          en: 'The customer picks, sees price and shipping, and orders alone. WhatsApp is still there for those who prefer it.',
          es: 'El cliente elige, ve precio y envío, y pide por su cuenta. WhatsApp sigue ahí para quien lo prefiera.',
        },
      },
      {
        before: {
          en: 'Orders, stock and customers lived in a phone and in one person’s memory.',
          es: 'Pedidos, stock y clientes vivían en un teléfono y en la memoria de una persona.',
        },
        now: {
          en: 'One record for every channel, with a history of who changed what.',
          es: 'Un solo registro para todos los canales, con historial de quién cambió qué.',
        },
      },
      {
        before: {
          en: 'A price change meant redoing the PDF catalog.',
          es: 'Cambiar un precio obligaba a rehacer el catálogo en PDF.',
        },
        now: {
          en: 'The price changes once. The store and the downloadable PDF both read it.',
          es: 'El precio se cambia una vez. La tienda y el PDF descargable leen el mismo dato.',
        },
      },
      {
        before: {
          en: 'Knowing what was urgent meant checking chat by chat.',
          es: 'Saber qué era urgente exigía revisar chat por chat.',
        },
        now: {
          en: 'The app opens on what is waiting: payments to check, orders to ship, products out of stock.',
          es: 'La app abre con lo que espera: pagos por revisar, pedidos por despachar, productos agotados.',
        },
      },
    ],
  },

  agents: {
    title: {
      en: 'The agent prepares, a person decides',
      es: 'El agente prepara, una persona decide',
    },
    lead: {
      en: 'This is one real task from start to finish: a flavor runs out, stock arrives, and it goes back on sale.',
      es: 'Esta es una tarea completa: un sabor se agota, llega mercadería y vuelve a la venta.',
    },
    steps: [
      {
        title: { en: 'It finds the problem', es: 'Encuentra el problema' },
        body: {
          en: 'The owner asks what needs attention today. Toke, the business agent, reads sales, orders and stock, and answers with a card: a flavor sold out after 17 units in two weeks. The next action is on the card.',
          es: 'El dueño pregunta qué necesita su atención hoy. Toke, el agente del negocio, lee ventas, pedidos y stock, y responde con una tarjeta: un sabor se agotó tras vender 17 unidades en dos semanas. La siguiente acción está en la misma tarjeta.',
        },
        shot: {
          image: shotToke,
          kind: 'wide',
          alt: {
            en: 'Chat with Toke: a card says a flavor sold out, recommends restocking it and offers the buttons “Ver producto” and “Registrar entrada”.',
            es: 'Chat con Toke: una tarjeta avisa que se agotó un sabor, recomienda reponerlo y ofrece los botones «Ver producto» y «Registrar entrada».',
          },
        },
      },
      {
        title: { en: 'It prepares the change', es: 'Prepara el cambio' },
        body: {
          en: 'That button opens the Inventory agent. “20 arrived” is enough: it finds the product and the flavor, and leaves the exact change ready, with stock going from 0 to 20.',
          es: 'Ese botón abre el agente Inventario. «Llegaron 20» es suficiente: ubica el producto y el sabor, y deja listo el cambio exacto, con el stock de 0 a 20.',
        },
        shot: {
          image: shotInventory,
          kind: 'wide',
          alt: {
            en: 'Chat with the Inventory agent: a proposal adds 20 units, stock 0 to 20, with the buttons “Revisar y aprobar” and “Descartar”.',
            es: 'Chat con el agente Inventario: una propuesta suma 20 unidades, stock de 0 a 20, con los botones «Revisar y aprobar» y «Descartar».',
          },
        },
      },
      {
        title: { en: 'A person approves', es: 'Una persona aprueba' },
        body: {
          en: 'Nothing changes until someone approves it, from the phone too. The engine checks that person’s permissions again and records the change. If nobody answers, the proposal expires in 24 hours.',
          es: 'Nada cambia hasta que alguien lo aprueba, también desde el celular. El motor vuelve a revisar los permisos de esa persona y registra el cambio. Si nadie responde, la propuesta vence en 24 horas.',
        },
        shot: {
          image: shotInventoryPhone,
          kind: 'phone',
          alt: {
            en: 'The same proposal on a phone, with the buttons to approve or discard it.',
            es: 'La misma propuesta en un teléfono, con los botones para aprobarla o descartarla.',
          },
        },
      },
    ],
    note: {
      en: 'Captured in a test environment. The data comes from the product’s own tools; the wording of the agents’ replies was scripted for the captures instead of coming from a live model.',
      es: 'Capturado en un entorno de prueba. Los datos salen de las herramientas del propio producto; el texto de las respuestas de los agentes se preparó para las capturas, sin un modelo en vivo.',
    },
  },

  engineering: {
    title: {
      en: 'One engine makes the rules',
      es: 'Un solo motor pone las reglas',
    },
    lead: {
      en: 'The store, the staff app and the agents all go through the same API. Prices, stock and permissions are decided there, never in the browser or by a model.',
      es: 'La tienda, la app del equipo y los agentes pasan por la misma API. Los precios, el stock y los permisos se deciden ahí, nunca en el navegador ni en un modelo.',
    },
    layers: [
      {
        label: { en: 'Interfaces', es: 'Interfaces' },
        nodes: [
          {
            title: { en: 'Store', es: 'Tienda' },
            detail: { en: 'Astro with server rendering and React islands', es: 'Astro con render en servidor e islas de React' },
          },
          {
            title: { en: 'Staff app', es: 'App del equipo' },
            detail: { en: 'React and Vite, installable PWA', es: 'React y Vite, PWA instalable' },
          },
          {
            title: { en: 'Other AIs', es: 'Otras IA' },
            detail: {
              en: 'Read-only MCP server for Claude, ChatGPT and others',
              es: 'Servidor MCP de solo lectura para Claude, ChatGPT y otras',
            },
          },
        ],
      },
      {
        label: { en: 'Agents', es: 'Agentes' },
        nodes: [
          {
            title: { en: 'Agent service', es: 'Servicio de agentes' },
            detail: {
              en: 'TypeScript on Node, with no access to the database',
              es: 'TypeScript sobre Node, sin acceso a la base de datos',
            },
          },
          {
            title: { en: 'Output guard', es: 'Guardia de salida' },
            detail: {
              en: 'Blocks invented figures, unknown links and health claims',
              es: 'Bloquea cifras inventadas, enlaces desconocidos y afirmaciones de salud',
            },
          },
        ],
      },
      {
        label: { en: 'Engine', es: 'Motor' },
        highlight: true,
        nodes: [
          {
            title: 'Rust · Axum',
            detail: {
              en: 'Business rules, permissions and an OpenAPI contract',
              es: 'Reglas del negocio, permisos y contrato OpenAPI',
            },
          },
          {
            title: { en: 'Audit trail', es: 'Registro de actividad' },
            detail: {
              en: 'Append-only history of people and machines',
              es: 'Historial de personas y máquinas que no se puede editar',
            },
          },
        ],
      },
      {
        label: { en: 'Data', es: 'Datos' },
        nodes: [
          {
            title: 'PostgreSQL 17',
            detail: {
              en: 'Stock as a ledger of movements, money in whole cents',
              es: 'Stock como libro de movimientos, dinero en centavos enteros',
            },
          },
        ],
      },
    ],
    metrics: [
      {
        value: { en: '2,800+', es: '2.800+' },
        caption: { en: 'automated tests in the repository', es: 'pruebas automatizadas en el repositorio' },
      },
      { value: '10', caption: { en: 'agents for the team', es: 'agentes para el equipo' } },
      {
        value: '21',
        caption: { en: 'read-only tools on the MCP server', es: 'herramientas de solo lectura en el servidor MCP' },
      },
      {
        value: '0',
        caption: {
          en: 'changes made by an agent without a person confirming',
          es: 'cambios que un agente aplica sin que una persona confirme',
        },
      },
    ],
    facts: [
      {
        title: { en: 'Permissions that intersect', es: 'Permisos que se cruzan' },
        body: {
          en: 'An agent can only do what its role allows and what the person using it could do alone.',
          es: 'Un agente solo puede hacer lo que permite su rol y lo que podría hacer por sí misma la persona que lo usa.',
        },
      },
      {
        title: { en: 'Prices the model cannot invent', es: 'Precios que el modelo no puede inventar' },
        body: {
          en: 'When it answers a customer, the model writes a placeholder and the engine fills in the real price.',
          es: 'Al responder a un cliente, el modelo escribe un marcador y el motor pone el precio real.',
        },
      },
      {
        title: { en: 'Safe failure', es: 'Falla segura' },
        body: {
          en: 'If the model fails, runs out of budget or does not understand, the conversation goes to a person.',
          es: 'Si el modelo falla, se acaba el presupuesto o no entiende, la conversación pasa a una persona.',
        },
      },
      {
        title: { en: 'Private by design', es: 'Privacidad desde el diseño' },
        body: {
          en: 'Customers’ contact details are encrypted in the database and masked before text reaches a model.',
          es: 'Los datos de contacto de los clientes se cifran en la base y se ocultan antes de que un texto llegue a un modelo.',
        },
      },
      {
        title: { en: 'Access without passwords', es: 'Acceso sin contraseñas' },
        body: {
          en: 'The team signs in with passkeys. An outside AI connects through OAuth, and its access can be revoked.',
          es: 'El equipo entra con passkeys. Una IA externa se conecta por OAuth y su acceso se puede revocar.',
        },
      },
      {
        title: { en: 'Built with agents too', es: 'También construido con agentes' },
        body: {
          en: 'I set the plan, the decisions and the limits. Coding agents write the code and run the tests, CI checks every change, and I approve each merge.',
          es: 'Yo defino el plan, las decisiones y los límites. Los agentes escriben el código y corren las pruebas, la CI revisa cada cambio y yo apruebo cada fusión.',
        },
      },
    ],
  },

  gallery: {
    title: { en: 'The store and the daily work', es: 'La tienda y el trabajo diario' },
    lead: {
      en: 'Real screens of the product running in a test environment. Every customer, order and sales figure is fictitious, and the interface is in Spanish.',
      es: 'Pantallas reales del producto en un entorno de prueba. Todos los clientes, pedidos y cifras de ventas son ficticios.',
    },
    shots: [
      {
        image: shotHome,
        kind: 'wide',
        alt: {
          en: 'Store home page with search, cart, the mascot on a cloud and the product categories below.',
          es: 'Portada de la tienda con buscador, carrito, la mascota en una nube y las categorías de productos debajo.',
        },
        caption: {
          en: 'The home page changes with the time of day and the season.',
          es: 'La portada cambia con la hora del día y la temporada.',
        },
      },
      {
        image: shotProduct,
        kind: 'wide',
        alt: {
          en: 'Product page: large photo, price, thirteen flavors with their stock and the button to add to the cart.',
          es: 'Ficha de producto: foto grande, precio, trece sabores con su stock y el botón para agregar al carrito.',
        },
        caption: {
          en: 'Each flavor shows its own stock.',
          es: 'Cada sabor muestra su propio stock.',
        },
      },
      {
        image: shotPanel,
        kind: 'wide',
        alt: {
          en: 'Staff app home in dark mode: money collected today, orders, average order, dispatches, Toke, a week of sales and lists of what to attend to.',
          es: 'Inicio de la app del equipo en modo oscuro: cobrado hoy, pedidos, ticket medio, despachos, Toke, ventas de la semana y listas de lo que hay que atender.',
        },
        caption: {
          en: 'The day at a glance, in light or dark mode.',
          es: 'El día de un vistazo, en modo claro u oscuro.',
        },
      },
      {
        image: shotOrders,
        kind: 'wide',
        alt: {
          en: 'Orders list: customer, products, channel, status and total, with filters by stage and totals for the day.',
          es: 'Lista de pedidos: cliente, productos, canal, estado y total, con filtros por etapa y los totales del día.',
        },
        caption: {
          en: 'Orders from the web, WhatsApp and typed in by hand, in one list.',
          es: 'Pedidos de la web, de WhatsApp y hechos a mano, en una sola lista.',
        },
      },
      {
        image: shotCheckout,
        kind: 'phone',
        alt: {
          en: 'Checkout on a phone in three steps: details, delivery and payment, with the option to continue as a guest.',
          es: 'Checkout en un teléfono en tres pasos: datos, entrega y pago, con opción de seguir como invitado.',
        },
        caption: {
          en: 'Checkout in three steps, with or without an account.',
          es: 'Checkout en tres pasos, con cuenta o sin ella.',
        },
      },
      {
        image: shotAssistant,
        kind: 'phone',
        alt: {
          en: 'Store assistant on a phone explaining national shipping, same-day delivery in Guayaquil and pickup, with a button to continue on WhatsApp.',
          es: 'Asistente de la tienda en un teléfono explicando el envío nacional, la entrega el mismo día en Guayaquil y el retiro, con un botón para seguir por WhatsApp.',
        },
        caption: {
          en: 'The assistant answers from the store’s policy. This reply was scripted for the capture.',
          es: 'El asistente responde con la política de la tienda. Esta respuesta se preparó para la captura.',
        },
      },
      {
        image: shotPanelPhone,
        kind: 'phone',
        alt: {
          en: 'Staff app home on a phone: four figures of the day and how many orders have shipped.',
          es: 'Inicio de la app del equipo en un teléfono: cuatro cifras del día y cuántos pedidos se han despachado.',
        },
        caption: {
          en: 'The same home screen, on the phone.',
          es: 'El mismo inicio, en el celular.',
        },
      },
    ],
  },

  stack: [
    {
      label: { en: 'Store and staff app', es: 'Tienda y app del equipo' },
      items: ['TypeScript', 'Astro', 'React', 'Vite', 'PWA'],
    },
    {
      label: { en: 'Engine and data', es: 'Motor y datos' },
      items: ['Rust', 'Axum', 'sqlx', 'PostgreSQL 17', 'OpenAPI'],
    },
    {
      label: { en: 'AI', es: 'IA' },
      items: [AI_TAG, 'Tool calling', 'MCP', 'OpenAI API', 'Coding agents'],
    },
    {
      label: { en: 'Operations', es: 'Operación' },
      items: ['Docker', 'Caddy', 'Cloudflare Tunnel', 'GitHub Actions', 'Playwright'],
    },
    {
      label: { en: 'Security', es: 'Seguridad' },
      items: ['Passkeys', 'OAuth 2 + PKCE', 'XChaCha20-Poly1305'],
    },
  ],
  note: {
    en: 'JALS sells age-restricted products. The store asks visitors to confirm they are 18 or older. Product names and brands belong to their owners.',
    es: 'JALS vende productos con restricción de edad. La tienda pide confirmar que se tiene 18 años o más. Los nombres y marcas de los productos pertenecen a sus dueños.',
  },
};
