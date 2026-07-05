/* =============================================================
   ANIMATIONS.JS — motor de animaciones reutilizable
   No necesitas editar este archivo.
   ============================================================= */

/* --- Scroll progress bar --- */
function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = scrolled + "%";
  }, { passive: true });
}

/* --- Scroll reveal: fades/slides elements in when they enter viewport --- */
function initScrollReveal() {
  const targets = document.querySelectorAll("[data-reveal], [data-reveal-item]");
  if (!("IntersectionObserver" in window) || targets.length === 0) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });

  targets.forEach((el) => observer.observe(el));
}

/* --- Stagger helper: assigns incremental transition-delay to a group's children --- */
function staggerGroup(selector, step = 70) {
  document.querySelectorAll(selector).forEach((group) => {
    const items = group.querySelectorAll("[data-reveal-item]");
    items.forEach((item, i) => {
      item.style.transitionDelay = `${i * step}ms`;
    });
  });
}

/* --- Hero role cycler with a soft blur/slide swap transition --- */
let _roleCyclerInterval = null;
function initRoleCycler(roles) {
  const el = document.getElementById("roleText");
  if (!el || !roles || roles.length === 0) return;
  if (_roleCyclerInterval) clearInterval(_roleCyclerInterval);
  el.textContent = roles[0];
  let i = 0;
  _roleCyclerInterval = setInterval(() => {
    el.classList.add("role-out");
    setTimeout(() => {
      i = (i + 1) % roles.length;
      el.textContent = roles[i];
      el.classList.remove("role-out");
      el.classList.add("role-in");
      setTimeout(() => el.classList.remove("role-in"), 400);
    }, 250);
  }, 2600);
}

/* --- Animated number count-up for hero stats --- */
function initCountUp() {
  const targets = document.querySelectorAll("[data-count]");
  if (targets.length === 0) return;
  if (!("IntersectionObserver" in window)) {
    // Navegador muy antiguo sin soporte: solo muestra el número final, sin animar.
    targets.forEach((el) => { el.textContent = el.getAttribute("data-count"); });
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.getAttribute("data-count");
      const numMatch = raw.match(/^[\d.]+/);
      if (!numMatch) {
        // Valor no numérico (ej. "COTECMAR", "B2"): se muestra directo, sin animar.
        el.textContent = raw;
        observer.unobserve(el);
        return;
      }
      const target = parseFloat(numMatch[0]);
      const suffix = raw.replace(numMatch[0], "");
      const duration = 900;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target < 10 ? (target * eased).toFixed(0) : Math.floor(target * eased);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  targets.forEach((el) => observer.observe(el));
}

/* --- Mobile nav toggle --- */
function initMobileNav() {
  const btn = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("open")));
}
