/* ==========================================================================
   OFF-CANVAS HORIZONTAL SIDEBAR & SCROLL SPY LOGIC
   ========================================================================== */
const sideMenuDrawer = document.getElementById("side-menu-drawer");
const menuTriggerBtn = document.getElementById("menu-trigger-btn");
const sideMenuCloseBtn = document.getElementById("side-menu-close-btn");
const sideMenuBackdrop = document.getElementById("side-menu-backdrop");
const sideNavLinks = document.querySelectorAll(".side-nav-item");

function toggleSideMenu() {
  if (sideMenuDrawer) {
    if (sideMenuDrawer.classList.contains("open")) {
      closeSideMenu();
    } else {
      openSideMenu();
    }
  }
}

function openSideMenu() {
  if (sideMenuDrawer) {
    sideMenuDrawer.classList.add("open");
    sideMenuDrawer.setAttribute("aria-hidden", "false");
  }
}

function closeSideMenu() {
  if (sideMenuDrawer) {
    sideMenuDrawer.classList.remove("open");
    sideMenuDrawer.setAttribute("aria-hidden", "true");
  }
}

if (menuTriggerBtn) menuTriggerBtn.addEventListener("click", toggleSideMenu);
if (sideMenuCloseBtn) sideMenuCloseBtn.addEventListener("click", closeSideMenu);
if (sideMenuBackdrop) sideMenuBackdrop.addEventListener("click", closeSideMenu);

// Cerrar el drawer al hacer clic en cualquier enlace
sideNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeSideMenu();
  });
});

/* Scroll section active link (Scroll Spy) */
let sections = document.querySelectorAll("section");

window.onscroll = () => {
  let top = window.scrollY;

  sections.forEach((sec) => {
    let offset = sec.offsetTop - 180;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      sideNavLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + id) {
          link.classList.add("active");
        }
      });
    }
  });

  /* Sticky Header */
  let header = document.querySelector("header");
  if (header) {
    header.classList.toggle("sticky", window.scrollY > 50);
  }
};

/* ==========================================================================
   INSTANT DIRECT LANGUAGE SWITCH & I18N SYSTEM
   ========================================================================== */
const langSwitchBtn = document.getElementById("lang-switch-btn");
const langSwitchTrack = document.getElementById("lang-switch-track");
const optEs = document.querySelector(".opt-es");
const optEn = document.querySelector(".opt-en");

let currentLanguage = localStorage.getItem("portfolio_lang") || "es";
let typedInstance1 = null;
let typedInstance2 = null;

const translations = {
  es: {
    nav_title: "NAVEGACIÓN",
    nav_home: "HOME",
    nav_portfolio: "PORTFOLIO",
    nav_skills: "SKILLS",
    nav_contact: "CONTACT",
    role_subtitle: "Software Engineer & Game Developer",
    banner_title: "PORTAFOLIO PROFESIONAL 2026",
    banner_location: '<span class="live-dot"></span> ECUADOR & REMOTO',
    home_greeting: "Hola, mi nombre es",
    home_im: "Y soy ",
    typed_strings_1: ["Ingeniero de Software"],
    typed_strings_2: ["Desarrollador de Videojuegos"],
    home_desc:
      "Soy una persona comprometida con la excelencia técnica, apasionado por resolver desafíos complejos en arquitectura de software y desarrollo de videojuegos interactivos.",
    home_contact_p:
      '¡Bienvenido a mi portafolio! Contáctame al teléfono: <a style="color: chocolate" href="tel:+0995667373">0995667373</a>, o escríbeme a <a style="color: chocolate" href="mailto:leonardo.yaranga@gmail.com">leonardo.yaranga@gmail.com</a>.',
    portfolio_heading: "Últimos <span>Proyectos</span>",
    filter_all: '<i class="fa-solid fa-layer-group"></i> Todos',
    filter_game: '<i class="fa-solid fa-gamepad"></i> Videojuegos & Game Dev',
    filter_software:
      '<i class="fa-solid fa-laptop-code"></i> Software & Sistemas',
    skills_heading: "Habilidades <span>Técnicas</span>",
    skill_game_desc:
      "Arquitectura de gameplay, sistemas de estados (FSM), diseño de herramientas modulares e integración de recursos 2D/3D.",
    skill_software_desc:
      "Desarrollo backend robusto, frontend reactivo, diseño de APIs REST y arquitectura modular de software.",
    skill_db_desc:
      "Modelado de bases de datos relacionales y NoSQL, consultas estructuradas y persistencia asíncrona de datos.",
    skill_mgmt_desc:
      "Flujo colaborativo Git, integración ágil (Scrum/Kanban) y modelado BPMN.",
    edu_heading: "Educación",
    edu_degree: "Ingeniería de Software",
    edu_view_degree: "VER TÍTULO",
    degree_modal_title: "Certificado de Registro de Título",
    degree_modal_open_tab: "Abrir en pestaña",
    lang_heading: "Idiomas",
    lang_es_label: "Español:",
    lang_es_level: "Nativo",
    lang_en_label: "Inglés:",
    lang_en_level: "Intermedio / B1 (Instituto de Idiomas ESPE)",
    contact_heading: "<span>CONECTEMOS</span>",
    contact_subtitle:
      "Disponible para oportunidades presenciales en Ecuador o roles remotos en todo el mundo.",
    modal_role_label: "ROL DESEMPEÑADO",
    modal_stack_label: "STACK PRINCIPAL",
    modal_context_label: "Contexto & Visión General",
    modal_challenges_label: "Retos Superados & Aprendizajes",
    modal_challenge_tag: "Reto",
    modal_solution_tag: "Solución / Aprendizaje",
    modal_perspectives_title: "Arquitectura & Perspectivas",
    modal_gallery_title: "Evidencia Visual & Proceso",
    modal_btn_github: "Código en GitHub ↗",
    modal_btn_itchio: "Jugar en Itch.io ↗",
    modal_btn_live: "Ver Demo en Vivo ↗",
  },
  en: {
    nav_title: "NAVIGATION",
    nav_home: "HOME",
    nav_portfolio: "PORTFOLIO",
    nav_skills: "SKILLS",
    nav_contact: "CONTACT",
    role_subtitle: "Software Engineer & Game Developer",
    banner_title: "PROFESSIONAL PORTFOLIO 2026",
    banner_location: '<span class="live-dot"></span> ECUADOR & REMOTE',
    home_greeting: "Hi, my name is",
    home_im: "And I'm a ",
    typed_strings_1: ["Software Engineer"],
    typed_strings_2: ["Game Developer"],
    home_desc:
      "I am a person committed to building high-performance systems, clean modular architectures, and engaging gameplay experiences.",
    home_contact_p:
      'Welcome to my portfolio! Contact me via phone: <a style="color: chocolate" href="tel:+0995667373">0995667373</a>, or email me at <a style="color: chocolate" href="mailto:leonardo.yaranga@gmail.com">leonardo.yaranga@gmail.com</a>.',
    portfolio_heading: "Latest <span>Projects</span>",
    filter_all: '<i class="fa-solid fa-layer-group"></i> All',
    filter_game: '<i class="fa-solid fa-gamepad"></i> Video Games & Game Dev',
    filter_software:
      '<i class="fa-solid fa-laptop-code"></i> Software & Systems',
    skills_heading: "Technical <span>Skills</span>",
    skill_game_desc:
      "Gameplay architecture, finite state machines (FSM), modular tooling design, and 2D/3D asset integration.",
    skill_software_desc:
      "Robust backend development, reactive frontend, REST API design, and modular software architecture.",
    skill_db_desc:
      "Relational & NoSQL database modeling, structured queries, and asynchronous data persistence.",
    skill_mgmt_desc:
      "Collaborative Git workflow, agile development (Scrum/Kanban), and BPMN process modeling.",
    edu_heading: "Education",
    edu_degree: "Software Engineering",
    edu_view_degree: "VIEW DEGREE",
    degree_modal_title: "Official Degree Registration Certificate",
    degree_modal_open_tab: "Open in new tab",
    lang_heading: "Languages",
    lang_es_label: "Spanish:",
    lang_es_level: "Native",
    lang_en_label: "English:",
    lang_en_level: "Intermediate / B1 (ESPE Language Institute)",
    contact_heading: "LET'S <span>CONNECT</span>",
    contact_subtitle:
      "Available for on-site opportunities in Ecuador or remote roles worldwide.",
    modal_role_label: "ROLE PERFORMED",
    modal_stack_label: "TECH STACK",
    modal_context_label: "Context & Overview",
    modal_challenges_label: "Key Challenges & Solutions",
    modal_challenge_tag: "Challenge",
    modal_solution_tag: "Solution / Learning",
    modal_perspectives_title: "Architecture & Dual Perspectives",
    modal_gallery_title: "Visual Evidence & Process",
    modal_btn_github: "View on GitHub ↗",
    modal_btn_itchio: "Play on Itch.io ↗",
    modal_btn_live: "Live Demo ↗",
  },
};

// Función auxiliar para extraer el texto en el idioma activo
function getText(field) {
  if (!field) return "";
  if (typeof field === "object") {
    return field[currentLanguage] || field.es || field.en || "";
  }
  return field;
}

function applyLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem("portfolio_lang", lang);

  // 1. Actualizar interruptor visual
  if (lang === "en") {
    if (langSwitchTrack) langSwitchTrack.classList.add("en-selected");
    if (optEs) optEs.classList.remove("active");
    if (optEn) optEn.classList.add("active");
  } else {
    if (langSwitchTrack) langSwitchTrack.classList.remove("en-selected");
    if (optEs) optEs.classList.add("active");
    if (optEn) optEn.classList.remove("active");
  }

  // 2. Traducir elementos con data-i18n
  const dict = translations[lang] || translations.es;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // 3. Reiniciar Typed.js en paralelo con los dos títulos
  if (typedInstance1) {
    typedInstance1.destroy();
  }
  if (typedInstance2) {
    typedInstance2.destroy();
  }

  const el1 = document.querySelector(".multiple-text-1");
  const el2 = document.querySelector(".multiple-text-2");

  if (el1 && typeof Typed !== "undefined") {
    typedInstance1 = new Typed(".multiple-text-1", {
      strings: dict.typed_strings_1,
      typeSpeed: 75,
      backSpeed: 50,
      backDelay: 1500,
      loop: true,
    });
  }

  if (el2 && typeof Typed !== "undefined") {
    typedInstance2 = new Typed(".multiple-text-2", {
      strings: dict.typed_strings_2,
      typeSpeed: 75,
      backSpeed: 50,
      backDelay: 1500,
      loop: true,
    });
  }

  // 4. Re-renderizar tarjetas del portafolio con el idioma activo
  if (typeof renderProjects === "function") {
    const activeFilterBtn = document.querySelector(".filter-btn.active");
    const activeFilter = activeFilterBtn
      ? activeFilterBtn.getAttribute("data-filter")
      : "all";
    renderProjects(activeFilter);
  }

  // 5. Si el modal está abierto, refrescarlo con el idioma nuevo
  const modal = document.getElementById("project-modal");
  if (
    modal &&
    modal.classList.contains("active") &&
    window.currentOpenProjectId
  ) {
    openProjectModal(window.currentOpenProjectId);
  }
}

// Evento directo al hacer clic en el interruptor ES/EN
if (langSwitchBtn) {
  langSwitchBtn.addEventListener("click", () => {
    const nextLang = currentLanguage === "es" ? "en" : "es";
    applyLanguage(nextLang);
  });
}

/* Contact Form Email */
function sendEmail(event) {
  event.preventDefault();

  const name = document.getElementById("contact-name").value;
  const email = document.getElementById("contact-email").value;
  const phone = document.getElementById("contact-phone").value;
  const subject = document.getElementById("contact-subject").value;
  const body = document.getElementById("contact-body").value;

  const mailtoBody = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${body}`;
  const mailtoLink = `mailto:leonardo.yaranga@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

  window.location.href = mailtoLink;
}

/* Web Component for Social Media Links */
class SocialMediaLinks extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <div class="social-media">
            <a href="https://wyes-lje.itch.io/" target="_blank" title="Itch.io"><i class="fa-brands fa-itch-io"></i></a>
            <a href="https://github.com/LeonardoYaranga" target="_blank" title="GitHub"><i class="fa-brands fa-github"></i></a>
            <a href="https://www.linkedin.com/in/leonardo-yaranga-0a5447220/" target="_blank" title="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="https://www.instagram.com/wyes_lje/" target="_blank" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="https://x.com/wyes_lje" target="_blank" title="X (Twitter)"><i class="fa-brands fa-x-twitter"></i></a>   
        </div>
        `;
  }
}
customElements.define("social-media-links", SocialMediaLinks);

/* ==========================================================================
   DYNAMIC PROJECTS & MODAL LOGIC
   ========================================================================== */

// Renderizar tarjetas de proyectos según filtro
function renderProjects(categoryFilter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid || typeof projectsData === "undefined") return;

  const filtered =
    categoryFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === categoryFilter);

  grid.innerHTML = filtered
    .map(
      (project) => `
        <article class="project-card" onclick="openProjectModal('${project.id}')" tabindex="0" role="button" aria-label="Ver detalles de ${project.title}">
            <div class="card-image-wrap">
                <img src="${project.thumbnail}" alt="${project.title}" loading="lazy" />
                <div class="card-badge" title="${getText(project.badgeLabel)}">
                    <i class="${project.badgeIcon}"></i>
                </div>
            </div>
            <div class="card-body">
                <div class="card-tags">
                    ${project.technologies
                      .slice(0, 3)
                      .map((tech) => `<span class="tech-tag">${tech}</span>`)
                      .join("")}
                </div>
                <h3 class="card-title">${project.title}</h3>
                <p class="card-tagline">${getText(project.tagline)}</p>
            </div>
        </article>
    `,
    )
    .join("");
}

// Abrir Modal de Proyecto
function openProjectModal(projectId) {
  if (typeof projectsData === "undefined") return;
  const project = projectsData.find((p) => p.id === projectId);
  if (!project) return;

  window.currentOpenProjectId = projectId;

  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content");
  if (!modal || !modalContent) return;

  const dict = translations[currentLanguage] || translations.es;

  // Construir links de acción
  let linksHtml = "";
  if (project.links.github && !project.links.githubPrivate) {
    linksHtml += `<a href="${project.links.github}" target="_blank" class="modal-link-btn"><i class="fa-brands fa-github"></i> ${dict.modal_btn_github}</a>`;
  }
  if (project.links.itchio) {
    linksHtml += `<a href="${project.links.itchio}" target="_blank" class="modal-link-btn itchio-btn"><i class="fa-brands fa-itch-io"></i> ${dict.modal_btn_itchio}</a>`;
  }
  if (project.links.live) {
    linksHtml += `<a href="${project.links.live}" target="_blank" class="modal-link-btn live-btn"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${dict.modal_btn_live}</a>`;
  }

  // Puntos de perspectiva de ingeniería
  const engineeringPoints = (
    project.details.engineeringPerspective?.points || []
  )
    .map((pt) => {
      const title = getText(pt.title || pt.label);
      const desc = getText(pt.desc || pt.text);
      return `<li><strong>${title}</strong> ${desc}</li>`;
    })
    .join("");

  // Puntos de perspectiva de juego / producto
  const gamePoints = (project.details.gamePerspective?.points || [])
    .map((pt) => {
      const title = getText(pt.title || pt.label);
      const desc = getText(pt.desc || pt.text);
      return `<li><strong>${title}</strong> ${desc}</li>`;
    })
    .join("");

  // Galería
  let galleryHtml = "";
  const galleryList = project.details.gallery || [];
  if (galleryList.length > 0) {
    galleryHtml = galleryList
      .map(
        (img) => `
            <div class="gallery-item">
                <img src="${img.src}" alt="${getText(img.caption)}" loading="lazy" />
                <span class="media-caption">${getText(img.caption)}</span>
            </div>
        `,
      )
      .join("");
  }

  // Desafíos y Aprendizajes
  const challengesList =
    project.details.challengesAndLearnings || project.details.challenges || [];
  const challengesHtml = challengesList
    .map((ch) => {
      const challengeText = getText(ch.challenge);
      const solutionText = getText(ch.learning || ch.solution);
      return `
        <div class="challenge-item">
            <div class="challenge-box">
                <span class="challenge-label"><i class="fa-solid fa-triangle-exclamation"></i> ${dict.modal_challenge_tag}</span>
                <p>${challengeText}</p>
            </div>
            <div class="learning-box">
                <span class="learning-label"><i class="fa-solid fa-lightbulb"></i> ${dict.modal_solution_tag}</span>
                <p>${solutionText}</p>
            </div>
        </div>
      `;
    })
    .join("");

  const heroImgSrc =
    project.details.mainMedia?.src ||
    project.details.heroMedia ||
    project.thumbnail;
  const heroCaption = getText(project.details.mainMedia?.caption);
  const overviewText = getText(
    project.details.summary || project.details.overview || project.tagline,
  );

  modalContent.innerHTML = `
        <div class="modal-grid">
            <!-- COLUMNA IZQUIERDA: Contexto, Specs, Acciones -->
            <div class="modal-sidebar">
                <div class="sidebar-category-pill">
                    <i class="${project.badgeIcon}"></i> ${getText(project.badgeLabel)}
                </div>
                
                <h2 class="modal-title">${project.title}</h2>
                
                <div class="sidebar-meta-block">
                    <span class="meta-label">${dict.modal_role_label}</span>
                    <span class="role-value">${getText(project.role)}</span>
                </div>

                <!-- Stack Tecnológico -->
                <div class="sidebar-meta-block">
                    <span class="meta-label">${dict.modal_stack_label}</span>
                    <div class="modal-tech-tags">
                        ${project.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
                    </div>
                </div>

                <!-- Resumen / Contexto -->
                <div class="sidebar-meta-block">
                    <span class="meta-label">${dict.modal_context_label}</span>
                    <div class="sidebar-summary-text">${overviewText}</div>
                </div>

                <!-- Retos y Aprendizajes -->
                ${
                  challengesHtml
                    ? `
                <div class="sidebar-meta-block">
                    <span class="meta-label">${dict.modal_challenges_label}</span>
                    <div class="challenges-list">
                        ${challengesHtml}
                    </div>
                </div>
                `
                    : ""
                }

                <!-- Botones de Acción -->
                <div class="sidebar-actions">
                    ${linksHtml}
                </div>
            </div>

            <!-- COLUMNA DERECHA: Hero Media & Doble Perspectiva -->
            <div class="modal-main-content">
                <!-- Media Principal -->
                <div class="modal-hero-media">
                    <img src="${heroImgSrc}" alt="Captura principal de ${project.title}" />
                    ${heroCaption ? `<span class="media-caption">${heroCaption}</span>` : ""}
                </div>

                <!-- DOBLE PERSPECTIVA: Ingeniería vs Game Design/Producto -->
                <section class="modal-section">
                    <h3 class="section-subtitle"><i class="fa-solid fa-layer-group"></i> ${dict.modal_perspectives_title}</h3>
                    
                    <div class="perspectives-container">
                        <!-- Perspectiva Técnica -->
                        <div class="perspective-card engineering">
                            <h4><i class="${project.details.engineeringPerspective?.icon || "fa-solid fa-code"}"></i> ${getText(project.details.engineeringPerspective?.title) || "Engineering Perspective"}</h4>
                            <ul class="spec-bullets">
                                ${engineeringPoints}
                            </ul>
                        </div>
                        
                        <!-- Perspectiva Creativa / Producto -->
                        <div class="perspective-card creative">
                            <h4><i class="${project.details.gamePerspective?.icon || "fa-solid fa-gamepad"}"></i> ${getText(project.details.gamePerspective?.title) || "Creative Perspective"}</h4>
                            <ul class="spec-bullets">
                                ${gamePoints}
                            </ul>
                        </div>
                    </div>
                </section>

                <!-- Galería y Proceso -->
                ${
                  galleryHtml
                    ? `
                <section class="modal-section">
                    <h3 class="section-subtitle"><i class="fa-solid fa-images"></i> ${dict.modal_gallery_title}</h3>
                    <div class="modal-gallery-grid">
                        ${galleryHtml}
                    </div>
                </section>
                `
                    : ""
                }
            </div>
        </div>
    `;

  modal.classList.remove("hidden");
  requestAnimationFrame(() => {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
}

// Cerrar Modal de Proyecto
function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.remove("active");
  window.currentOpenProjectId = null;
  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }, 250);
}

// Abrir Modal de Certificado de Título
function openDegreeModal() {
  const modal = document.getElementById("degree-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  requestAnimationFrame(() => {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
}

// Cerrar Modal de Certificado de Título
function closeDegreeModal() {
  const modal = document.getElementById("degree-modal");
  if (!modal || modal.classList.contains("hidden")) return;
  modal.classList.remove("active");
  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }, 250);
}

// Inicialización de filtros y listeners
document.addEventListener("DOMContentLoaded", () => {
  // 1. Aplicar idioma guardado o por defecto (renderiza proyectos y actualiza textos)
  applyLanguage(currentLanguage);

  // 2. Eventos de los botones de filtro
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filterValue = btn.getAttribute("data-filter");
      renderProjects(filterValue);
    });
  });

  // 3. Evento botón cerrar modal
  const closeBtn = document.getElementById("modal-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeProjectModal);
  }

  // 4. Cerrar al hacer clic en el backdrop oscuro
  const backdrop = document.getElementById("modal-backdrop");
  if (backdrop) {
    backdrop.addEventListener("click", closeProjectModal);
  }

  // 5. Modal de Certificado de Título
  const openDegreeBtn = document.getElementById("open-degree-modal-btn");
  if (openDegreeBtn) {
    openDegreeBtn.addEventListener("click", openDegreeModal);
  }
  const closeDegreeBtn = document.getElementById("degree-modal-close-btn");
  if (closeDegreeBtn) {
    closeDegreeBtn.addEventListener("click", closeDegreeModal);
  }
  const degreeBackdrop = document.getElementById("degree-modal-backdrop");
  if (degreeBackdrop) {
    degreeBackdrop.addEventListener("click", closeDegreeModal);
  }

  // 6. Cerrar con tecla Escape (Cierra cualquier modal o drawer abierto)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeDegreeModal();
      closeSideMenu();
    }
  });
});
