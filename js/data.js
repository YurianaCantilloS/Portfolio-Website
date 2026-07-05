/* =============================================================
   DATA.JS — Todo tu contenido vive aquí, en español (es) e inglés (en).
   Para editar tu información, busca el campo que quieres cambiar
   y reemplaza el texto. No necesitas tocar ningún otro archivo.
   ============================================================= */

const SITE = {
  name: "Yuriana Cantillo",
  fullName: "Yuriana Cantillo Sabalza",
  es: {
    roles: ["Desarrolladora de Software", "Analista de Datos", "Desarrolladora Power Platform", "Full Stack Junior"],
    tagline: "Construyo productos digitales de negocio de principio a fin — del código a la operación real de una empresa.",
    ctaProjects: "Ver Proyectos",
    cvLabel: "CV",
  },
  en: {
    roles: ["Software Developer", "Data Analyst", "Power Platform Developer", "Junior Full Stack"],
    tagline: "I build business-ready digital products end to end — from code to a company's real day-to-day operation.",
    ctaProjects: "View Projects",
    cvLabel: "Resume",
  },
  contact: {
    phone: "+57 323 351 3326",
    email: "yuriana.cantillo0225@gmail.com",
    linkedin: "https://linkedin.com/in/yurianacantillo/",
    github: "https://github.com/yuyucasa25",
    location: "Cartagena, Bolívar, Colombia",
    tiktok: "", // pon aquí el link de tu cuenta de TikTok cuando la crees, ej: "https://tiktok.com/@tuusuario"
  },
 stats: [
    { value: { es: "Ing. Sistemas", en: "Systems Eng." }, es: "Profesión", en: "Profession" },
    { value: "4+", es: "Años de experiencia", en: "Years of experience" },
    { value: "100%", es: "Compromiso", en: "Commitment" },
  ],
  // Para que los mensajes del formulario de contacto te lleguen a tu correo:
  // 1. Entra a https://formspree.io y crea una cuenta gratis
  // 2. Crea un formulario nuevo, apuntando a tu email: yuriana.cantillo0225@gmail.com
  // 3. Copia el "Form endpoint" que te dan (se ve como https://formspree.io/f/xxxxxxxx)
  // 4. Pégalo aquí abajo, entre las comillas.
  formspreeEndpoint: "",
  cvFile: {
    es: "assets/cv/Yuriana-Cantillo-CV-ES.pdf",
    en: "assets/cv/Yuriana-Cantillo-CV-EN.pdf",
  },
  // Tu foto de perfil. Reemplaza este archivo en /assets/images/profile/
  profilePhoto: "assets/images/profile/foto-perfil.jpg",
};

/* ---------- SOBRE MÍ ---------- */
const ABOUT = {
  es: {
    paragraphs: [
      "Desarrolladora de Software Junior y Analista de Datos con formación en Ingeniería de Sistemas, enfocada en el desarrollo Full Stack, la automatización de procesos y el análisis de datos.",
      "Cuento con experiencia en Power BI, Power Apps, Power Automate, desarrollo de aplicaciones web e integración de modelos de IA y consumo de APIs.",
    ],
    highlight: "Busco aportar en proyectos de desarrollo de software e innovación tecnológica, combinando código con impacto real de negocio.",
  },
  en: {
    paragraphs: [
      "Junior Software Developer and Data Analyst with a background in Systems Engineering, focused on Full Stack development, process automation, and data analysis.",
      "Experienced in Power BI, Power Apps, Power Automate, web application development, and integrating AI models via API consumption.",
    ],
    highlight: "Looking to contribute to software development and technology innovation projects, combining code with real business impact.",
  },
};

/* ---------- EXPERIENCIA / TIMELINE ---------- */
const TIMELINE = [
  {
    date: { es: "Abril 2026 — Presente", en: "April 2026 — Present" },
    title: { es: "Apoyo Tecnológico (Pasantía) — COTECMAR", en: "Technology Support (Internship) — COTECMAR" },
    location: "Cartagena, Colombia",
    bullets: {
      es: [
        "Desarrollo de dashboards interactivos en Power BI para el análisis de desempeño empresarial.",
        "Automatización de procesos internos utilizando Power Automate.",
        "Desarrollo de aplicaciones empresariales en Power Apps para optimizar flujos de trabajo.",
        "Creación y optimización de reportes en Excel para análisis de datos operativos y financieros.",
      ],
      en: [
        "Built interactive Power BI dashboards for business performance analysis.",
        "Automated internal processes using Power Automate.",
        "Developed Power Apps business applications to optimize workflows and tracking.",
        "Created and optimized Excel reports for operational and financial data analysis.",
      ],
    },
  },
  {
    date: { es: "2024 — Presente", en: "2024 — Present" },
    title: { es: "Desarrolladora Full Stack Independiente", en: "Independent Full Stack Developer" },
    location: { es: "Freelance / Remoto", en: "Freelance / Remote" },
    bullets: {
      es: [
        "Diseño y desarrollo de proyectos propios de software (ERP, apps móviles, plataformas web).",
        "Manejo del ciclo completo: frontend, backend y bases de datos.",
        "Trabajo autónomo en la definición de arquitectura y toma de decisiones técnicas.",
      ],
      en: [
        "Designed and built my own software projects (ERP, mobile apps, web platforms).",
        "Handled the full cycle: frontend, backend, and databases.",
        "Worked independently on architecture decisions and technical direction.",
      ],
    },
  },
  {
    date: { es: "2019 — 2026", en: "2019 — 2026" },
    title: { es: "Ingeniería de Sistemas — Universidad de Cartagena", en: "Systems Engineering — Universidad de Cartagena" },
    location: "Cartagena, Colombia",
    bullets: {
      es: ["Formación en desarrollo de software, bases de datos, automatización de procesos y análisis de datos."],
      en: ["Trained in software development, databases, process automation, and data analysis."],
    },
  },
];

/* ---------- CATEGORÍAS DE PROYECTOS ---------- */
const CATEGORIES = [
  { key: "Todos", es: "Todos", en: "All" },
  { key: "Full Stack", es: "Full Stack", en: "Full Stack" },
  { key: "Mobile", es: "Móvil", en: "Mobile" },
  { key: "Power Platform", es: "Power Platform", en: "Power Platform" },
];

/* ---------- PROYECTOS ----------
   Para agregar un proyecto nuevo: copia uno de estos bloques { ... },
   pégalo dentro del arreglo y cambia los valores.
   coverImage: ruta a la imagen en /assets/images/projects/<id>/cover.jpg
   demoUrl / repoUrl: dejar como "" si aún no tienes el link
*/
const PROJECTS = [
  {
    id: "erp",
    category: "Full Stack",
    stack: ["html5", "css", "javascript", "supabase"],
    status: { es: "En desarrollo", en: "In development" },
    complexity: { es: "Alta", en: "High" },
    date: "2026",
    featured: true,
    coverImage: "assets/images/projects/erp/cover.jpg",
    gallery: [],
    demoUrl: "",
    repoUrl: "",
    es: {
      title: "ERP — Sistema de Planificación de Recursos Empresariales",
      desc: "Sistema de gestión empresarial para pequeños negocios y emprendedores, con ventas, inventario, clientes, flujo de caja y facturación.",
      problem: "Los pequeños negocios y emprendedores gestionan ventas, inventario y flujo de caja en hojas de cálculo separadas, lo que genera errores y falta de visibilidad financiera en tiempo real.",
      solution: "Sistema de gestión empresarial con módulos de ventas, inventario, clientes, flujo de caja, facturación y dashboards financieros, todo integrado en una sola plataforma.",
      architecture: "HTML, CSS y JavaScript en el frontend, con Supabase (PostgreSQL, Auth y Storage) como backend.",
      learnings: "Diseño de modelos de datos relacionales para inventario y caja, y construcción de dashboards financieros en tiempo real.",
      usage: [
        "Se inicia sesión y se ve un dashboard con ventas, caja e inventario del día.",
        "Cada venta descuenta el stock automáticamente y actualiza la caja.",
        "Los reportes financieros se generan solos, sin exportar nada a mano.",
      ],
    },
    en: {
      title: "ERP — Enterprise Resource Planning System",
      desc: "Business management system for small businesses and entrepreneurs, with sales, inventory, clients, cash flow, and invoicing.",
      problem: "Small businesses and entrepreneurs manage sales, inventory, and cash flow in separate spreadsheets, causing errors and a lack of real-time financial visibility.",
      solution: "Business management system with sales, inventory, clients, cash flow, invoicing, and financial dashboard modules, all integrated into a single platform.",
      architecture: "HTML, CSS, and JavaScript on the frontend, with Supabase (PostgreSQL, Auth, and Storage) as the backend.",
      learnings: "Designed relational data models for inventory and cash management, and built real-time financial dashboards.",
    },
  },
  {
    id: "smartpos",
    category: "Mobile",
    stack: ["flutter", "postgresql", "sqlite"],
    status: { es: "En desarrollo", en: "In development" },
    complexity: { es: "Alta", en: "High" },
    date: "2026",
    featured: true,
    coverImage: "assets/images/projects/smartpos/cover.jpg",
    gallery: [],
    demoUrl: "",
    repoUrl: "",
    es: {
      title: "SmartPOS — Sistema de Punto de Venta Móvil",
      desc: "Aplicación móvil para ventas, inventario, gestión de clientes y facturación digital, con múltiples métodos de pago y funcionalidad offline.",
      problem: "Los vendedores necesitan un punto de venta portátil que funcione incluso sin conexión a internet y que reconozca productos rápidamente.",
      solution: "App móvil de punto de venta con soporte offline, múltiples métodos de pago, facturación digital y reconocimiento de productos asistido por IA.",
      architecture: "Flutter para la app móvil multiplataforma, con SQLite para almacenamiento local offline y PostgreSQL como base de datos central.",
      learnings: "Sincronización de datos entre almacenamiento local (SQLite) y base de datos remota (PostgreSQL) al recuperar la conexión.",
      usage: [
        "El vendedor escanea el producto con la cámara del celular.",
        "Cobra con el método de pago que el cliente prefiera, incluso sin internet.",
        "Al recuperar señal, todo se sincroniza solo con el servidor central.",
      ],
    },
    en: {
      title: "SmartPOS — Mobile Point of Sale System",
      desc: "Mobile app for sales, inventory, customer management, and digital invoicing, with multiple payment methods and offline functionality.",
      problem: "Sellers need a portable point of sale that keeps working without an internet connection and can recognize products quickly.",
      solution: "Mobile POS app with offline support, multiple payment methods, digital invoicing, and AI-assisted product recognition.",
      architecture: "Flutter for the cross-platform mobile app, SQLite for local offline storage, and PostgreSQL as the central database.",
      learnings: "Syncing data between local storage (SQLite) and the remote database (PostgreSQL) once connectivity is restored.",
      usage: [
        "The seller scans the product using the phone's camera.",
        "Charges with whatever payment method the customer prefers, even offline.",
        "Once back online, everything syncs automatically with the central server.",
      ],
    },
  },
  {
    id: "financial-planner",
    category: "Full Stack",
    stack: ["html5", "css", "javascript", "supabase"],
    status: { es: "En desarrollo", en: "In development" },
    complexity: { es: "Media", en: "Medium" },
    date: "2026",
    featured: false,
    coverImage: "assets/images/projects/financial-planner/cover.jpg",
    gallery: [],
    demoUrl: "",
    repoUrl: "",
    es: {
      title: "Financial Planner — Plataforma de Finanzas Personales",
      desc: "Aplicación web para gestión de finanzas personales: ingresos, gastos, presupuestos, metas de ahorro y dashboards interactivos.",
      problem: "Llevar el control de ingresos, gastos y metas de ahorro personales en herramientas dispersas dificulta tener una visión financiera clara.",
      solution: "Plataforma web centralizada para el control de ingresos y gastos, presupuestos, metas de ahorro y dashboards financieros interactivos.",
      architecture: "HTML, CSS y JavaScript en el frontend, con Supabase como backend para autenticación y almacenamiento de datos.",
      learnings: "Modelado de presupuestos y metas de ahorro con seguimiento de progreso visual en tiempo real.",
      usage: [
        "Registras tus ingresos y gastos del mes en segundos.",
        "Defines una meta de ahorro y ves el progreso en una barra visual.",
        "El dashboard te dice, de un vistazo, en qué se te está yendo el dinero.",
      ],
    },
    en: {
      title: "Financial Planner — Personal Finance Platform",
      desc: "Web app for personal finance management: income, expenses, budgets, savings goals, and interactive dashboards.",
      problem: "Tracking personal income, expenses, and savings goals across scattered tools makes it hard to get a clear financial picture.",
      solution: "Centralized web platform for tracking income and expenses, budgets, savings goals, and interactive financial dashboards.",
      architecture: "HTML, CSS, and JavaScript on the frontend, with Supabase as the backend for authentication and data storage.",
      learnings: "Modeled budgets and savings goals with real-time visual progress tracking.",
    },
  },
  {
    id: "power-bi-dashboards",
    category: "Power Platform",
    stack: ["lucide-barchart"],
    status: { es: "En producción", en: "In production" },
    complexity: { es: "Media", en: "Medium" },
    date: "2026",
    featured: false,
    coverImage: "assets/images/projects/power-bi-dashboards/cover.jpg",
    gallery: [],
    demoUrl: "",
    repoUrl: "",
    es: {
      title: "Dashboards de desempeño en Power BI",
      desc: "Tableros interactivos en Power BI para el análisis de desempeño empresarial en COTECMAR.",
      problem: "El equipo necesitaba visualizar indicadores de desempeño dispersos en varias hojas de Excel, sin una vista consolidada.",
      solution: "Dashboards interactivos en Power BI que consolidan los indicadores clave en un solo lugar, con filtros y drill-down por área.",
      architecture: "Power BI Desktop conectado a las fuentes de datos internas de COTECMAR, publicado en Power BI Service.",
      learnings: "Modelado de datos para reportes eficientes y diseño de visualizaciones claras para audiencias no técnicas.",
    },
    en: {
      title: "Power BI Performance Dashboards",
      desc: "Interactive Power BI dashboards for business performance analysis at COTECMAR.",
      problem: "The team needed to visualize performance indicators scattered across multiple spreadsheets, with no consolidated view.",
      solution: "Interactive Power BI dashboards that consolidate key indicators in one place, with filters and drill-down by area.",
      architecture: "Power BI Desktop connected to COTECMAR's internal data sources, published to Power BI Service.",
      learnings: "Data modeling for efficient reports and clear visualization design for non-technical audiences.",
    },
  },
  {
    id: "power-automate-flows",
    category: "Power Platform",
    stack: ["lucide-workflow"],
    status: { es: "En producción", en: "In production" },
    complexity: { es: "Media", en: "Medium" },
    date: "2026",
    featured: false,
    coverImage: "assets/images/projects/power-automate-flows/cover.jpg",
    gallery: [],
    demoUrl: "",
    repoUrl: "",
    es: {
      title: "Automatización de procesos con Power Automate",
      desc: "Automatización de procesos internos para reducir tareas manuales repetitivas en COTECMAR.",
      problem: "Varios procesos internos se hacían manualmente, consumiendo tiempo y generando errores humanos.",
      solution: "Flujos automatizados en Power Automate que ejecutan tareas repetitivas y notifican a los responsables sin intervención manual.",
      architecture: "Power Automate conectado a SharePoint, Outlook y Excel para disparar y ejecutar los flujos.",
      learnings: "Diseño de flujos condicionales y manejo de errores en automatizaciones de producción.",
    },
    en: {
      title: "Process Automation with Power Automate",
      desc: "Automated internal processes to reduce repetitive manual tasks at COTECMAR.",
      problem: "Several internal processes were done manually, consuming time and causing human errors.",
      solution: "Automated flows in Power Automate that run repetitive tasks and notify the right people without manual intervention.",
      architecture: "Power Automate connected to SharePoint, Outlook, and Excel to trigger and run the flows.",
      learnings: "Designing conditional flows and handling errors in production-grade automations.",
    },
  },
  {
    id: "power-apps-workflow",
    category: "Power Platform",
    stack: ["lucide-layout-template"],
    status: { es: "En producción", en: "In production" },
    complexity: { es: "Media", en: "Medium" },
    date: "2026",
    featured: false,
    coverImage: "assets/images/projects/power-apps-workflow/cover.jpg",
    gallery: [],
    demoUrl: "",
    repoUrl: "",
    es: {
      title: "App empresarial en Power Apps",
      desc: "Aplicación empresarial para optimizar flujos de trabajo y seguimiento de información en COTECMAR.",
      problem: "El seguimiento de información operativa se hacía en formularios físicos y hojas sueltas, difíciles de consolidar.",
      solution: "App Canvas en Power Apps para capturar y dar seguimiento a la información directamente desde el celular o computador.",
      architecture: "Power Apps Canvas conectada a SharePoint como fuente de datos, con Power Automate para las notificaciones.",
      learnings: "Diseño de formularios reutilizables y control de permisos por rol en Power Platform.",
    },
    en: {
      title: "Power Apps Business App",
      desc: "Business application to optimize workflows and information tracking at COTECMAR.",
      problem: "Operational information tracking was done on paper forms and loose spreadsheets, hard to consolidate.",
      solution: "Power Apps Canvas app to capture and track information directly from mobile or desktop.",
      architecture: "Power Apps Canvas connected to SharePoint as the data source, with Power Automate for notifications.",
      learnings: "Designing reusable forms and role-based permission control in Power Platform.",
    },
  },
];

/* ---------- TECNOLOGÍAS ----------
   Lista única con todo lo que manejas (sin subcategorías).
   icon: nombre del ícono en ICON_LIBRARY (js/icons.js)
*/
const TECH = [
  { name: "JavaScript", icon: "javascript" },
  { name: "Python", icon: "python" },
  { name: "Java", icon: "lucide-coffee" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css" },
  { name: "Django", icon: "django" },
  { name: "React", icon: "react" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "Flutter", icon: "flutter" },
  { name: "Power BI", icon: "lucide-barchart" },
  { name: "Power Apps", icon: "lucide-layout-template" },
  { name: "Power Automate", icon: "lucide-workflow" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MySQL", icon: "mysql" },
  { name: "Supabase", icon: "supabase" },
  { name: "SQLite", icon: "sqlite" },
  { name: { es: "Modelos de IA", en: "AI Models" }, icon: "lucide-sparkles" },
  { name: { es: "APIs REST", en: "REST APIs" }, icon: "lucide-network" },
  { name: "Figma", icon: "figma" },
  { name: "Adobe XD", icon: "lucide-layers" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Jira", icon: "jira" },
  { name: { es: "Excel Avanzado", en: "Advanced Excel" }, icon: "lucide-file-spreadsheet" },
];

/* ---------- CERTIFICACIONES ---------- */
const CERTS = [
  { year: "2025", title: { es: "Power Apps + Excel", en: "Power Apps + Excel" }, org: "Udemy", image: "assets/images/certs/power-apps-excel.jpg" },
  { year: "2025", title: { es: "Dashboard en Power BI", en: "Power BI Dashboards" }, org: "Udemy", image: "assets/images/certs/dashboard-power-bi.jpg" },
  { year: "2025", title: { es: "Curso de Power BI", en: "Power BI Course" }, org: "Edutin Academy", image: "assets/images/certs/curso-power-bi.jpg" },
  { year: "2022", title: { es: "Programación Básica", en: "Basic Programming" }, org: "Platzi", image: "assets/images/certs/programacion-basica.jpg" },
  { year: "2022", title: { es: "Curso de HTML y CSS", en: "HTML & CSS Course" }, org: "Platzi", image: "assets/images/certs/html-css.jpg" },
];
