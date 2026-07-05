/* =============================================================
   MAIN.JS — arma toda la página a partir de data.js + i18n.js
   No necesitas editar este archivo para cambiar contenido:
   edita js/data.js en su lugar.
   ============================================================= */

let activeCategory = "Todos";

function pick(field) {
  // Soporta tanto strings planos como objetos { es, en }
  if (typeof field === "string") return field;
  if (field && typeof field === "object") return field[currentLang] ?? field.es ?? "";
  return "";
}

// Íconos de redes sociales reutilizados en Contacto y Footer.
// TikTok solo aparece si ya pusiste el link en SITE.contact.tiktok (js/data.js).
function socialIconsHtml() {
  return `
    <a href="${SITE.contact.github}" target="_blank" rel="noopener" class="icon-btn" title="GitHub">${iconMask("github")}</a>
    <a href="${SITE.contact.linkedin}" target="_blank" rel="noopener" class="icon-btn" title="LinkedIn"><span style="font-weight:700;font-size:13px;">in</span></a>
    <a href="${SITE.contact.tiktok || '#'}" target="_blank" rel="noopener" class="icon-btn" title="TikTok">${iconMask("tiktok")}</a>
  `;
}

/* ---------- NAVBAR ---------- */
function renderNav() {
  const links = [
    ["#sobre-mi", "navSobreMi"], ["#tecnologias", "navTech"], ["#proyectos", "navProyectos"],
    ["#contacto", "navContacto"],
  ];
  const html = links.map(([href, key]) => `<a href="${href}">${t(key)}</a>`).join("");
  document.getElementById("navLinks").innerHTML = html;
  document.getElementById("mobileMenu").innerHTML = html;
  document.getElementById("cvLink").textContent = SITE[currentLang].cvLabel;
  document.getElementById("cvLink").href = SITE.cvFile[currentLang];
}

/* ---------- HERO ---------- */
function renderHero() {
  document.getElementById("heroHello").textContent = t("heroHello");
  document.getElementById("heroName").innerHTML = `${SITE.name.split(" ")[0]} <span class="grad-text">${SITE.name.split(" ").slice(1).join(" ")}</span>`;
  document.getElementById("heroTagline").textContent = SITE[currentLang].tagline;
  document.getElementById("heroCta").textContent = SITE[currentLang].ctaProjects;

  const statsHtml = SITE.stats.map((s) => `
    <div>
      <div class="stat-num" data-count="${pick(s.value)}">0</div>
      <div class="stat-label">${s[currentLang]}</div>
    </div>
  `).join("");
  document.getElementById("heroStats").innerHTML = statsHtml;

  const photoWrap = document.getElementById("photoInner");
  photoWrap.innerHTML = `<img src="${SITE.profilePhoto}" alt="${SITE.fullName}" onerror="this.parentElement.innerHTML='👩‍💻'">`;

  const heroGithub = document.getElementById("heroGithub");
  const heroLinkedin = document.getElementById("heroLinkedin");
  const heroTiktok = document.getElementById("heroTiktok");
  heroGithub.href = SITE.contact.github;
  heroGithub.innerHTML = iconMask("github");
  heroLinkedin.href = SITE.contact.linkedin;
  heroLinkedin.innerHTML = `<span style="font-weight:700;font-size:13px;">in</span>`;
  heroTiktok.href = SITE.contact.tiktok || "#";
  heroTiktok.innerHTML = iconMask("tiktok");

}

/* ---------- ABOUT ---------- */
function renderAbout() {
  document.getElementById("aboutLabel").textContent = t("labelTrayectoria");
  document.getElementById("aboutTitle").textContent = t("titleSobreMi");
  const a = ABOUT[currentLang];
  document.getElementById("aboutText").innerHTML =
    a.paragraphs.map((p) => `<p>${p}</p>`).join("") + `<p class="highlight">${a.highlight}</p>`;

  document.getElementById("timeline").innerHTML = TIMELINE.map((item) => `
    <div class="timeline-item" data-reveal-item>
      <span class="timeline-dot"></span>
      <p class="timeline-year">${pick(item.date)}${item.location ? " · " + pick(item.location) : ""}</p>
      <h3>${pick(item.title)}</h3>
      <ul>${item.bullets[currentLang].map((b) => `<li>${b}</li>`).join("")}</ul>
    </div>
  `).join("");
}

/* ---------- TECH ---------- */
function renderTech() {
  document.getElementById("techLabel").textContent = t("labelStack");
  document.getElementById("techTitle").textContent = t("titleTech");
  document.getElementById("techGrid").innerHTML = TECH.map((item) => `
    <div class="tech-card" data-reveal-item>
      ${smartTechIcon(item.icon)}
      <span>${pick(item.name)}</span>
    </div>
  `).join("");
}

/* ---------- PROJECTS ---------- */
function renderFilters() {
  document.getElementById("filters").innerHTML = CATEGORIES.map((c) => `
    <button class="filter-btn ${c.key === activeCategory ? 'active' : ''}" onclick="setFilter('${c.key}')">${c[currentLang]}</button>
  `).join("");
}

function renderProjects() {
  const list = activeCategory === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory);
  const grid = document.getElementById("projectGrid");
  if (list.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted);font-size:14px;">${t("sinProyectos")}</p>`;
    return;
  }
  grid.innerHTML = list.map((p) => `
    <div class="project-card hover-lift" data-reveal-item onclick="openModal('${p.id}')">
      ${p.featured ? '<span class="badge-featured">★</span>' : ''}
      <div class="project-thumb">
        <img src="${p.coverImage}" alt="${pick(p.es.title)}" onerror="this.remove()">
        ${iconMask("lucide-layout-template")}
      </div>
      <div class="project-body">
        <div class="project-meta">
          <span class="cat">${p.category}</span>
        </div>
        <h3>${p[currentLang].title}</h3>
        <p class="desc">${p[currentLang].desc}</p>
        <div class="stack-tags">${p.stack.map((s) => `<span class="stack-tag">${techIcon(s)}${s}</span>`).join("")}</div>
        <div class="view-more">${t("verCaso")} →</div>
      </div>
    </div>
  `).join("");
}

function setFilter(cat) {
  activeCategory = cat;
  renderFilters();
  renderProjects();
  staggerGroup("#projectGrid", 60);
  initScrollReveal();
}

/* ---------- PROJECT MODAL ---------- */
function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  const c = p[currentLang];
  const gallery = (p.gallery && p.gallery.length > 0)
    ? `<div class="modal-gallery">${p.gallery.map((src) => `<img src="${src}" alt="">`).join("")}</div>`
    : "";
  document.getElementById("modalBox").innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-thumb">
      <img src="${p.coverImage}" alt="${c.title}" onerror="this.remove()">
      ${iconMask("lucide-layout-template")}
    </div>
    <div class="modal-content">
      <div class="modal-meta">
        <span class="cat">${p.category}</span>·<span>${p.date}</span>·<span>${t("complejidad")}: ${pick(p.complexity)}</span>
      </div>
      <h2>${c.title}</h2>
      <div class="modal-actions">
        ${p.demoUrl ? `<a href="${p.demoUrl}" target="_blank" rel="noopener" class="btn">↗ ${t("verDemo")}</a>` : ''}
        ${p.category === "Power Platform"
          ? `<span class="internal-badge">${iconMask("lucide-layout-template")} ${t("proyectoInterno")}</span>`
          : `<a href="${p.repoUrl || SITE.contact.github}" target="_blank" rel="noopener" class="btn btn-outline">${iconMask("github")} ${t("verGithub")}</a>`
        }
      </div>
      ${gallery}
      <div class="modal-section"><h4>${t("problema")}</h4><p>${c.problem}</p></div>
      <div class="modal-section"><h4>${t("solucion")}</h4><p>${c.solution}</p></div>
      ${c.usage ? `<div class="modal-section"><h4>${t("vistaPrevia")}</h4><ul class="modal-usage-list">${c.usage.map((u) => `<li>${u}</li>`).join("")}</ul></div>` : ''}
      <div class="modal-section"><h4>${t("arquitectura")}</h4><p>${c.architecture}</p></div>
      <div class="modal-section"><h4>${t("aprendizajes")}</h4><p>${c.learnings}</p></div>
      <div class="stack-tags">${p.stack.map((s) => `<span class="stack-tag">${techIcon(s)}${s}</span>`).join("")}</div>
    </div>
  `;
  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- CERTIFICATIONS ---------- */
function renderCerts() {
  document.getElementById("certLabel").textContent = t("labelFormacion");
  document.getElementById("certTitle").textContent = t("titleCert");
  document.getElementById("certList").innerHTML = CERTS.map((c, i) => `
    <div class="cert-item hover-lift" data-reveal-item onclick="openCertLightbox(${i})" style="cursor:pointer;">
      <div class="cert-icon">${iconMask("lucide-award")}</div>
      <div class="info">
        <h3>${pick(c.title)}</h3>
        <p>${c.org}</p>
      </div>
      <span class="year">${c.year}</span>
      <span class="cert-check">✓</span>
    </div>
  `).join("");
}

function openCertLightbox(index) {
  const c = CERTS[index];
  if (!c.image) return;
  document.getElementById("certLightboxImg").src = c.image;
  document.getElementById("certLightboxImg").alt = pick(c.title);
  document.getElementById("certLightboxOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCertLightbox() {
  document.getElementById("certLightboxOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- CONTACT ---------- */
function renderContact() {
  document.getElementById("contactLabel").textContent = t("labelContacto");
  document.getElementById("contactTitle").textContent = t("titleContacto");
  document.getElementById("contactLead").textContent = t("contactoLead");
  document.getElementById("contactInfo").innerHTML = `
    <div>${iconMask("lucide-mail")} ${SITE.contact.email}</div>
    <div>${iconMask("lucide-phone")} ${SITE.contact.phone}</div>
    <div>${iconMask("lucide-map-pin")} ${SITE.contact.location}</div>
  `;
  document.getElementById("contactSocial").innerHTML = socialIconsHtml();
  document.getElementById("fNombre").placeholder = t("formNombre");
  document.getElementById("fEmail").placeholder = t("formEmail");
  document.getElementById("fMensaje").placeholder = t("formMensaje");
  document.getElementById("fSubmit").innerHTML = `${t("formEnviar")} ➤`;
}

async function handleContactSubmit(e) {
  e.preventDefault();

  if (!SITE.formspreeEndpoint) {
    // Aún no configuraste Formspree — ver instrucciones en js/data.js (SITE.formspreeEndpoint)
    alert(currentLang === "es"
      ? "El formulario aún no está conectado a tu correo. Ve a js/data.js y sigue las instrucciones en 'formspreeEndpoint'."
      : "The form isn't connected to your email yet. Go to js/data.js and follow the 'formspreeEndpoint' instructions.");
    return;
  }

  const form = e.target;
  const submitBtn = document.getElementById("fSubmit");
  const originalLabel = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.innerHTML = currentLang === "es" ? "Enviando..." : "Sending...";

  try {
    const res = await fetch(SITE.formspreeEndpoint, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(form),
    });
    if (!res.ok) throw new Error("Formspree error");

    document.getElementById("contactFormWrap").innerHTML = `
      <div class="form-success">
        ${iconMask("lucide-sparkles")}
        <p style="color:white;font-weight:500;margin-bottom:4px;">${t("formSuccessTitle")}</p>
        <p style="color:var(--muted);font-size:14px;">${t("formSuccessBody")}</p>
      </div>
    `;
  } catch (err) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalLabel;
    alert(currentLang === "es"
      ? "No se pudo enviar el mensaje. Intenta de nuevo o escríbeme directo a " + SITE.contact.email
      : "Couldn't send the message. Please try again or email me directly at " + SITE.contact.email);
  }
}

/* ---------- FOOTER ---------- */
function renderFooter() {
  document.getElementById("footerName").textContent = SITE.fullName;
  document.getElementById("footerCopy").innerHTML = `© ${new Date().getFullYear()} — ${t("footerBuilt")}`;
  document.getElementById("footerSocial").innerHTML = socialIconsHtml();
}

/* ---------- MASTER RENDER ---------- */
function renderAll() {
  renderNav();
  renderHero();
  renderAbout();
  renderTech();
  renderFilters();
  renderProjects();
  renderCerts();
  renderContact();
  renderFooter();

  // re-run animation engines after DOM is repainted
  requestAnimationFrame(() => {
    initScrollReveal();
    staggerGroup("#projectGrid", 60);
    staggerGroup("#techGrid", 20);
    staggerGroup("#certList", 70);
    staggerGroup("#timeline", 90);
    initCountUp();
  });
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.lang = currentLang;
  document.querySelectorAll(".lang-toggle button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === currentLang);
  });
  renderAll();
  initRoleCycler(SITE[currentLang].roles);
  initScrollProgress();
  initMobileNav();

  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "modalOverlay") closeModal();
  });
 document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); closeCertLightbox(); }
  });
});
