"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const main = document.getElementById("mainContent");
  const loadingMessage = document.getElementById("cvLoading");
  const loadError = document.getElementById("cvLoadError");

  function makeElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = String(text);
    return element;
  }

  function addBadges(parent, values, className = "badge rounded-pill text-bg-primary") {
    (Array.isArray(values) ? values : []).forEach(value => {
      parent.append(makeElement("span", `${className} me-2 mb-2`, value));
    });
  }

  function makeCardColumn(parent, columnClass = "col-12 col-md-6") {
    const column = makeElement("div", columnClass);
    const card = makeElement("article", "card h-100 shadow-sm");
    const body = makeElement("div", "card-body");
    card.append(body);
    column.append(card);
    parent.append(column);
    return body;
  }

  function addList(parent, values, className = "") {
    if (!Array.isArray(values) || values.length === 0) return;
    const list = makeElement("ul", className);
    values.forEach(value => list.append(makeElement("li", "mb-1", value)));
    parent.append(list);
  }

  function renderInterests(interests) {
    const list = document.getElementById("interestRows");
    list.replaceChildren();
    (Array.isArray(interests) ? interests : []).forEach(interest => {
      const validLevel = Number.isInteger(interest.nivel) && interest.nivel >= 1 && interest.nivel <= 5;
      const level = validLevel ? interest.nivel : 0;
      const card = makeElement("article", "interest-card");
      const heading = makeElement("div", "interest-header");
      heading.append(makeElement("strong", "", interest.nombre));
      heading.append(makeElement("span", "interest-rating", validLevel ? `${level}/5` : "No especificado"));

      const meter = makeElement("div", "interest-meter");
      meter.setAttribute("role", "progressbar");
      meter.setAttribute("aria-label", `Interés en ${interest.nombre}`);
      meter.setAttribute("aria-valuemin", "0");
      meter.setAttribute("aria-valuemax", "5");
      meter.setAttribute("aria-valuenow", String(level));
      const fill = makeElement("div", "interest-meter-fill");
      fill.style.width = `${level * 20}%`;
      meter.append(fill);

      card.append(heading, meter);
      list.append(card);
    });
  }

  function renderProfile(profile) {
    document.title = `CV | ${profile.nombre || "Currículum vitae"}`;
    document.getElementById("fullName").textContent = profile.nombre || "Currículum vitae";
    document.getElementById("profileHeadline").textContent = profile.titular || "";
    document.getElementById("profileSummary").textContent = profile.resumen || "";
    document.getElementById("profileDescription").textContent = profile.resumen || "";
    addBadges(document.getElementById("profileRoles"), profile.roles);

    const photo = document.getElementById("profilePhoto");
    const fallback = document.getElementById("photoFallback");
    const nameParts = String(profile.nombre || "VJ").trim().split(/\s+/).filter(Boolean);
    fallback.textContent = nameParts.slice(0, 2).map(part => part[0]).join("").toUpperCase();
    fallback.setAttribute("aria-label", `Fotografía no disponible. Iniciales ${fallback.textContent}`);
    photo.alt = `Fotografía de ${profile.nombre || "la persona titular del currículum"}`;

    photo.addEventListener("load", function () {
      if (photo.naturalWidth > 0) {
        photo.classList.remove("d-none");
        fallback.classList.add("d-none");
      }
    }, { once: true });
    photo.addEventListener("error", function () {
      photo.classList.add("d-none");
      fallback.classList.remove("d-none");
    }, { once: true });
    photo.src = profile.foto || "./IMG/FOTO1.jpg";

    renderInterests(profile.intereses);
  }

  function formatPeriod(period, isCurrent = false) {
    if (!period || (!period.inicio && !period.fin && !period.actual && !isCurrent)) return "Periodo no especificado";
    if (period.inicio && !period.fin && !period.actual && !isCurrent) return String(period.inicio);
    const start = period.inicio || "Inicio no especificado";
    const end = period.fin || (period.actual || isCurrent ? "Actualidad" : "Fin no especificado");
    return `${start} – ${end}`;
  }

  function renderExperience(experience) {
    const container = document.getElementById("experienceCards");
    (Array.isArray(experience) ? experience : []).forEach(project => {
      const body = makeCardColumn(container, "col-12 col-lg-6");
      body.classList.add("project-card-body");
      body.append(makeElement("h3", "h5 card-title", project.nombre));
      const roleBadges = makeElement("div", "d-flex flex-wrap");
      addBadges(roleBadges, project.roles);
      body.append(roleBadges);
      body.append(makeElement("p", "small text-secondary", formatPeriod(project.periodo)));

      if (Array.isArray(project.responsabilidades) && project.responsabilidades.length) {
        body.append(makeElement("h4", "h6", "Responsabilidades"));
        addList(body, project.responsabilidades);
      }
      if (Array.isArray(project.descripcion)) {
        project.descripcion.forEach(paragraph => body.append(makeElement("p", "", paragraph)));
      }
      let projectLink = null;
      if (project.enlace) {
        projectLink = makeElement("a", "btn btn-primary btn-sm project-view-button", "Ver");
        projectLink.href = project.enlace;
        projectLink.target = "_blank";
        projectLink.rel = "noopener noreferrer";
        projectLink.setAttribute("aria-label", `Ver ${project.nombre} en una nueva ventana`);
      }
      if (Array.isArray(project.tecnologias) && project.tecnologias.length) {
        body.append(makeElement("h4", "h6", "Tecnologías"));
        const technologyBadges = makeElement("div", "d-flex flex-wrap");
        addBadges(technologyBadges, project.tecnologias, "badge rounded-pill text-bg-light border text-dark");
        body.append(technologyBadges);
      }
      if (projectLink) body.append(projectLink);
    });
  }

  function renderEducation(education) {
    const container = document.getElementById("educationCards");
    (Array.isArray(education) ? education : []).forEach(item => {
      const body = makeCardColumn(container, "col-12");
      body.append(makeElement("h3", "h5 card-title", item.grado));
      body.append(makeElement("p", "mb-1", [item.institucion, item.campus].filter(Boolean).join(", ")));
      body.append(makeElement("p", "small text-secondary", formatPeriod(item.periodo, item.periodo?.actual)));
      if (Array.isArray(item.enfoques) && item.enfoques.length) {
        const focus = makeElement("p", "mb-0");
        focus.append(makeElement("strong", "", "Áreas de enfoque: "));
        focus.append(document.createTextNode(item.enfoques.join(" y ")));
        body.append(focus);
      }
    });
  }

  function renderSkills(skills) {
    const container = document.getElementById("skillCards");
    (Array.isArray(skills) ? skills : []).forEach(group => {
      const body = makeCardColumn(container, "col-12 col-lg-6");
      const heading = makeElement("div", "skill-card-heading");
      heading.append(makeElement("h3", "h5 card-title", group.categoria));
      if (group.imagen) {
        const image = makeElement("img", "skill-heading-image");
        image.src = group.imagen;
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        heading.append(image);
      }
      body.append(heading);
      const badges = makeElement("div", "d-flex flex-wrap gap-2");
      (Array.isArray(group.elementos) ? group.elementos : []).forEach(skill => {
        badges.append(makeElement("span", "badge text-bg-light border text-dark fw-normal", skill));
      });
      body.append(badges);
    });
  }

  function renderCertifications(certifications) {
    const container = document.getElementById("certificationCards");
    (Array.isArray(certifications) ? certifications : []).forEach(item => {
      const body = makeCardColumn(container, "col");
      body.append(makeElement("h3", "h5 card-title", item.nombre));
      body.append(makeElement("p", "mb-0 text-secondary", [item.emisor, item.año].filter(Boolean).join(" · ")));
    });
  }

  function renderTools(tools) {
    const container = document.getElementById("toolCards");
    (Array.isArray(tools) ? tools : []).forEach(group => {
      const body = makeCardColumn(container, "col");
      body.append(makeElement("h3", "h5 card-title", group.categoria));
      const badges = makeElement("div", "tool-items");
      (Array.isArray(group.elementos) ? group.elementos : []).forEach(tool => {
        const item = typeof tool === "string" ? { nombre: tool } : tool;
        const row = makeElement("div", "tool-item");
        if (item.logo) {
          const logo = makeElement("img", "tool-logo");
          logo.src = item.logo;
          logo.alt = "";
          logo.setAttribute("aria-hidden", "true");
          row.append(logo);
        }
        row.append(makeElement("span", "", item.nombre || "Herramienta"));
        badges.append(row);
      });
      body.append(badges);
      if (group.nota) body.append(makeElement("p", "small text-secondary mt-3 mb-0", group.nota));
    });
  }

  function addContactItem(list, label, value, href, external = false) {
    const item = makeElement("li", "mb-2");
    item.append(makeElement("strong", "me-1", `${label}:`));
    if (href) {
      const link = makeElement("a", "", value);
      link.href = href;
      if (external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      item.append(link);
    } else {
      item.append(document.createTextNode(value || "No especificado"));
    }
    list.append(item);
  }

  function renderContact(contact) {
    const list = document.getElementById("contactDetails");
    const email = contact.correo || "";
    const github = contact.github || "";
    let safeGithub = "";
    try {
      const url = new URL(github);
      if (url.protocol === "https:") safeGithub = url.href;
    } catch (error) {
      console.warn("La URL de GitHub del JSON no es válida.", error);
    }
    addContactItem(list, "Correo electrónico", email, email ? `mailto:${email}` : "");
    addContactItem(list, "GitHub / Portafolio", github.replace(/^https?:\/\//i, ""), safeGithub, true);
    addContactItem(list, "Ubicación", contact.ubicacion, "");
  }

  function renderCV(data) {
    renderProfile(data.perfil || {});
    renderExperience(data.experiencia);
    renderEducation(data.formacion);
    renderSkills(data.habilidades);
    renderCertifications(data.certificaciones);
    renderTools(data.herramientas);
    renderContact(data.contacto || {});
  }

  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", function (event) {
    event.preventDefault();
    const status = document.getElementById("contactStatus");
    status.textContent = "El formulario todavía no está conectado a un servicio de envío. Puedes escribirme por correo.";
    status.classList.remove("d-none");
  });

  document.querySelectorAll("#cvNav .nav-link").forEach(link => {
    link.addEventListener("click", function () {
      const menu = document.getElementById("cvNav");
      if (menu.classList.contains("show") && window.bootstrap?.Collapse) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  document.getElementById("currentYear").textContent = String(new Date().getFullYear());

  try {
    if (!window.CV_DATA) throw new Error("No se encontró el archivo local js/cv-data.js.");
    renderCV(window.CV_DATA);
    loadingMessage.classList.add("d-none");
    main.setAttribute("aria-busy", "false");
  } catch (error) {
    console.error("Error al inicializar el currículum:", error);
    loadingMessage.classList.add("d-none");
    loadError.textContent = "No se pudieron cargar los datos locales del currículum. Revisa que js/cv-data.js esté en la carpeta del proyecto.";
    loadError.classList.remove("d-none");
    main.setAttribute("aria-busy", "false");
  }
});
