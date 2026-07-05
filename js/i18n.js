/* =============================================================
   I18N.JS — control de idioma (Español / Inglés)
   ============================================================= */

const UI_TEXT = {
  es: {
    navSobreMi: "Sobre mí", navTech: "Tecnologías", navProyectos: "Proyectos",
    navPower: "Power Platform", navBlog: "Blog", navLab: "Lab", navContacto: "Contacto",
    heroHello: "¡Hola! Soy",
    labelTrayectoria: "Trayectoria", titleSobreMi: "Sobre mí",
    labelStack: "Stack", titleTech: "Tecnologías",
    labelTrabajo: "Trabajo", titleProyectos: "Proyectos",
    verCaso: "Ver caso de estudio",
    labelMicrosoft: "Microsoft Ecosystem", titlePower: "Power Platform",
    labelFormacion: "Formación", titleCert: "Certificaciones",
    labelEscritura: "Escritura", titleBlog: "Blog",
    labelExperimentos: "Experimentos", titleLab: "🧪 Lab",
    labLead: "Pruebas rápidas, ideas de IA y automatización que aún no son proyectos formales.",
    labelContacto: "Contacto", titleContacto: "¿Tienes un proyecto en mente?",
    contactoLead: "Disponible para freelance y oportunidades remotas.",
    formNombre: "Nombre", formEmail: "Email", formMensaje: "Mensaje", formEnviar: "Enviar mensaje",
    formSuccessTitle: "¡Mensaje enviado!", formSuccessBody: "Te responderé lo antes posible.",
    footerBuilt: "Construido con HTML, CSS &amp; JavaScript.",
    verDemo: "Ver Demo", verGithub: "GitHub",
    problema: "Problema", solucion: "Solución", arquitectura: "Arquitectura", aprendizajes: "Aprendizajes",
    vistaPrevia: "Vista previa de uso",
    proyectoInterno: "Proyecto interno — sin repositorio público",
    complejidad: "Complejidad", leerArticulo: "Leer artículo",
    buscarArticulos: "Buscar artículos...",
    sinProyectos: "Aún no hay proyectos en esta categoría.",
  },
  en: {
    navSobreMi: "About", navTech: "Tech Stack", navProyectos: "Projects",
    navPower: "Power Platform", navBlog: "Blog", navLab: "Lab", navContacto: "Contact",
    heroHello: "Hi! I'm",
    labelTrayectoria: "Background", titleSobreMi: "About me",
    labelStack: "Stack", titleTech: "Tech Stack",
    labelTrabajo: "Work", titleProyectos: "Projects",
    verCaso: "View case study",
    labelMicrosoft: "Microsoft Ecosystem", titlePower: "Power Platform",
    labelFormacion: "Education", titleCert: "Certifications",
    labelEscritura: "Writing", titleBlog: "Blog",
    labelExperimentos: "Experiments", titleLab: "🧪 Lab",
    labLead: "Quick tests, AI ideas, and automation experiments that aren't formal projects yet.",
    labelContacto: "Contact", titleContacto: "Have a project in mind?",
    contactoLead: "Available for freelance and remote opportunities.",
    formNombre: "Name", formEmail: "Email", formMensaje: "Message", formEnviar: "Send message",
    formSuccessTitle: "Message sent!", formSuccessBody: "I'll get back to you as soon as possible.",
    footerBuilt: "Built with HTML, CSS &amp; JavaScript.",
    verDemo: "View Demo", verGithub: "GitHub",
   problema: "Problem", solucion: "Solution", arquitectura: "Architecture", aprendizajes: "Learnings",
    vistaPrevia: "Usability preview",
    proyectoInterno: "Internal project — no public repository",
    complejidad: "Complexity", leerArticulo: "Read article",
    buscarArticulos: "Search articles...",
    sinProyectos: "No projects in this category yet.",
  },
};

// localStorage puede lanzar un error en algunos navegadores cuando el archivo
// se abre directamente con doble clic (protocolo file://). Estas funciones
// evitan que eso rompa el resto del sitio.
function safeGetLang() {
  try {
    return localStorage.getItem("portfolio_lang");
  } catch (e) {
    return null;
  }
}
function safeSetLang(lang) {
  try {
    localStorage.setItem("portfolio_lang", lang);
  } catch (e) {
    /* noop: si no se puede guardar, simplemente no persiste entre visitas */
  }
}

let currentLang = safeGetLang() || "en";

function t(key) {
  return UI_TEXT[currentLang][key] ?? key;
}

function setLang(lang) {
  currentLang = lang;
  safeSetLang(lang);
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-toggle button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  renderAll(); // defined in main.js
  initRoleCycler(SITE[currentLang].roles); // defined in animations.js
}
