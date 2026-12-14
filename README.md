# Portafolio — Yuriana Cantillo

Portafolio personal en **HTML, CSS y JavaScript puro**. No necesita instalación,
servidor, ni build. Se abre directamente en el navegador.

## Vista previa

![Portafolio — Yuriana Cantillo con datos de ejemplo](vista-previa.svg)

Vista ilustrada del software basada en su interfaz, con datos de ejemplo.

[Ver proyecto en línea](https://portfolio-website-alpha-black-91.vercel.app)

## 🚀 Cómo verlo

Haz doble clic en `index.html`. Ya está — se abre en tu navegador.

## 📁 Estructura de archivos

```
index.html              → estructura de la página (esqueleto, sin contenido)
css/
  base.css               → variables de color, tipografía, reset
  animations.css          → scroll-reveal, hover, transiciones
  layout.css              → navbar, hero
  components.css           → tarjetas de proyecto, timeline, modal, etc.
js/
  data.js                 → 🔴 TODO TU CONTENIDO VIVE AQUÍ (proyectos, bio, certificaciones...)
  i18n.js                  → textos de interfaz en español/inglés
  icons.js                  → helper para pintar los logos de tecnologías
  animations.js              → motor de animaciones (scroll reveal, contador, etc.)
  main.js                     → arma la página a partir de data.js
assets/
  icons/                    → logos de tecnologías (svg)
  images/
    profile/                 → tu foto de perfil
    projects/<id>/            → capturas de cada proyecto
  cv/                          → tu CV en PDF (español e inglés)
```

## ✏️ Cómo editar tu contenido (sin tocar diseño)

**Todo tu contenido — proyectos, bio, certificaciones, blog — vive en un solo
archivo: `js/data.js`.** Ábrelo con cualquier editor de texto (Notepad, VS Code, etc.)

### Agregar un proyecto nuevo

Dentro de `js/data.js`, busca el arreglo `PROJECTS` y copia uno de los bloques
`{ ... }` existentes, pégalo, y cambia los valores:

```js
{
  id: "mi-proyecto-nuevo",              // usado internamente, sin espacios ni tildes
  category: "Full Stack",                // debe coincidir con una de CATEGORIES
  stack: ["react", "supabase"],           // nombres de archivo en assets/icons/ (sin .svg)
  status: { es: "En desarrollo", en: "In development" },
  complexity: { es: "Media", en: "Medium" },
  date: "2026",
  featured: false,
  coverImage: "assets/images/projects/mi-proyecto-nuevo/cover.jpg",
  demoUrl: "",                            // link de demo, o "" si no tienes
  repoUrl: "",                             // link de GitHub, o "" si no tienes
  es: {
    title: "Mi Proyecto Nuevo",
    desc: "Descripción corta para la tarjeta.",
    problem: "¿Qué problema resuelve?",
    solution: "¿Cómo lo resolviste?",
    architecture: "Stack técnico y cómo se conecta.",
    learnings: "Qué aprendiste construyéndolo.",
  },
  en: {
    title: "My New Project",
    desc: "Short card description.",
    problem: "What problem does it solve?",
    solution: "How did you solve it?",
    architecture: "Tech stack and how it connects.",
    learnings: "What you learned building it.",
  },
},
```

Sube tu captura a `assets/images/projects/mi-proyecto-nuevo/cover.jpg` (o cambia
la ruta en `coverImage`).

### Dónde va cada cosa

| Quiero cambiar... | Voy a... |
|---|---|
| Mi foto de perfil | Reemplazar `assets/images/profile/foto-perfil.jpg` (mismo nombre) |
| Un proyecto | `js/data.js` → arreglo `PROJECTS` |
| Mi bio / "Sobre mí" | `js/data.js` → objeto `ABOUT` |
| Mi experiencia (timeline) | `js/data.js` → arreglo `TIMELINE` |
| Mis tecnologías | `js/data.js` → arreglo `TECH_GROUPS` |
| Certificaciones | `js/data.js` → arreglo `CERTS` |
| Blog | `js/data.js` → arreglo `BLOG_POSTS` |
| Lab / experimentos | `js/data.js` → arreglo `LAB_ITEMS` |
| Teléfono, email, redes | `js/data.js` → objeto `SITE.contact` |
| Mi CV en PDF | Sube el archivo a `assets/cv/` y actualiza `SITE.cvFile` en `data.js` |

**No necesitas tocar ningún archivo CSS ni el resto de los `.js`** — todos leen
desde `data.js` automáticamente, en los dos idiomas a la vez.

### Agregar el logo de una tecnología que no está

Si usas una tecnología que no tiene ícono en `assets/icons/`:
1. Busca su logo en [simpleicons.org](https://simpleicons.org) (formato SVG)
2. Descárgalo y ponlo en `assets/icons/nombre-tecnologia.svg`
3. Referencia `"nombre-tecnologia"` (sin `.svg`) en `data.js`

Los íconos se pintan automáticamente del color del sitio (gris → fucsia al pasar
el mouse), así que no importa de qué color sea el SVG original.

## 🎨 Paleta de colores

Definida en `css/base.css`:
- Fondo: `#0A0A0F`
- Fucsia primario: `#E9147C`
- Fucsia claro / gradiente: `#FF63B8`
- Texto secundario: `#9A96A6`

## 🌐 Publicarlo en internet (opcional, cuando quieras)

Este mismo proyecto, sin cambiar nada, se puede subir a **GitHub + Vercel**
(igual que tus otros proyectos) para tener un link público:

1. Sube esta carpeta a un repositorio de GitHub
2. Entra a [vercel.com/new](https://vercel.com/new) e impórtalo
3. Como es HTML puro, Vercel lo publica sin ninguna configuración adicional

## ✅ Pendientes antes de publicar

- [ ] Agregar tu foto en `assets/images/profile/foto-perfil.jpg`
- [ ] Agregar capturas de tus 3 proyectos en `assets/images/projects/<id>/cover.jpg`
- [ ] Agregar los links de demo/GitHub de cada proyecto en `data.js`
- [ ] Subir tu CV en PDF a `assets/cv/`
- [ ] Conectar el formulario de contacto a un servicio real (Formspree, EmailJS) en `js/main.js` → función `handleContactSubmit`
# Portfolio-Website
