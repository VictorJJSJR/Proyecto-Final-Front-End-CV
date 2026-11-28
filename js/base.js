"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const data = window.CV_DATA;
  if (!data) return;

  function element(tag, text, className = "") {
    const node = document.createElement(tag);
    if (text !== undefined && text !== null) node.textContent = String(text);
    if (className) node.className = className;
    return node;
  }

  function addList(parent, items) {
    const list = element("ul");
    (Array.isArray(items) ? items : []).forEach(item => list.append(element("li", item)));
    parent.append(list);
  }

  function periodLabel(period) {
    if (!period) return "Periodo no especificado";
    if (!period.inicio && !period.fin && !period.actual) return "Periodo no especificado";
    if (period.inicio && !period.fin && !period.actual) return String(period.inicio);
    const start = period.inicio || "Inicio no especificado";
    const end = period.fin || (period.actual ? "Actualidad" : "Fin no especificado");
    return `${start} – ${end}`;
  }

  function renderProfile() {
    const profile = data.perfil || {};
    document.title = `CV | ${profile.nombre || "Currículum vitae"}`;
    document.getElementById("baseName").textContent = profile.nombre || "Currículum vitae";
    document.getElementById("baseHeadline").textContent = profile.titular || "";
    document.getElementById("baseTagline").textContent = (profile.roles || []).join(" y ");
    document.getElementById("baseSummary").textContent = profile.resumen || "";

    const photo = document.getElementById("basePhoto");
    const fallback = document.getElementById("basePhotoFallback");
    const nameParts = String(profile.nombre || "VJ").trim().split(/\s+/).filter(Boolean);
    fallback.textContent = nameParts.slice(0, 2).map(part => part[0]).join("").toUpperCase();
    photo.alt = `Fotografía de ${profile.nombre || "la persona titular del currículum"}`;
    photo.addEventListener("load", function () {
      if (photo.naturalWidth > 0) {
        photo.classList.remove("is-hidden");
        fallback.classList.add("is-hidden");
      }
    }, { once: true });
    photo.addEventListener("error", function () {
      photo.classList.add("is-hidden");
      fallback.classList.remove("is-hidden");
    }, { once: true });
    photo.src = profile.foto || "./IMG/FOTO1.jpg";

    const interestList = document.getElementById("baseInterestList");
    interestList.replaceChildren();
    (profile.intereses || []).forEach(interest => {
      const validLevel = Number.isInteger(interest.nivel) && interest.nivel >= 1 && interest.nivel <= 5;
      const level = validLevel ? interest.nivel : 0;
      const card = element("article", undefined, "interest-card");
      const heading = element("div", undefined, "interest-header");
      heading.append(element("strong", interest.nombre));
      heading.append(element("span", validLevel ? `${level}/5` : "No especificado", "interest-rating"));

      const meter = element("div", undefined, "interest-meter");
      meter.setAttribute("role", "progressbar");
      meter.setAttribute("aria-label", `Interés en ${interest.nombre}`);
      meter.setAttribute("aria-valuemin", "0");
      meter.setAttribute("aria-valuemax", "5");
      meter.setAttribute("aria-valuenow", String(level));
      const fill = element("div", undefined, "interest-meter-fill");
      fill.style.width = `${level * 20}%`;
      meter.append(fill);

      card.append(heading, meter);
      interestList.append(card);
    });
  }

  function renderExperience() {
    const projects = data.experiencia || [];
    const container = document.getElementById("baseExperience");
    container.replaceChildren();

    projects.forEach(project => {
      const article = element("article");
      article.append(element("h3", project.nombre));
      article.append(element("p", `Rol: ${(project.roles || []).join(" y ")}`));
      article.append(element("p", periodLabel(project.periodo), "muted"));
      article.append(element("h4", "Responsabilidades"));
      addList(article, project.responsabilidades);
      (project.descripcion || []).forEach(text => article.append(element("p", text)));
      if (project.tecnologias?.length) {
        article.append(element("h4", "Tecnologías"));
        addList(article, project.tecnologias);
      }
      container.append(article);
    });
  }

  function renderEducation() {
    const section = document.getElementById("formacion");
    const items = data.formacion || [];
    const oldArticles = section.querySelectorAll("article");
    oldArticles.forEach(article => article.remove());

    items.forEach(item => {
      const article = element("article");
      article.append(element("h3", item.grado));
      article.append(element("p", [item.institucion, item.campus].filter(Boolean).join(", ")));
      article.append(element("p", periodLabel(item.periodo), "muted"));
      article.append(element("p", `Áreas de enfoque: ${(item.enfoques || []).join(" y ")}`));
      section.append(article);
    });
  }

  function renderSkills() {
    const container = document.getElementById("baseSkills");
    container.replaceChildren();
    (data.habilidades || []).forEach(group => {
      const card = element("article", undefined, "skill-card");
      const heading = element("div", undefined, "skill-card-heading");
      heading.append(element("h3", group.categoria));
      if (group.imagen) {
        const image = element("img");
        image.src = group.imagen;
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        heading.append(image);
      }
      card.append(heading);
      addList(card, group.elementos);
      container.append(card);
    });
  }

  function renderCertifications() {
    const list = document.getElementById("baseCertifications");
    list.replaceChildren();
    (data.certificaciones || []).forEach(item => {
      list.append(element("li", `${item.nombre} — ${item.emisor} (${item.año})`));
    });
  }

  function renderTools() {
    const groups = data.herramientas || [];
    const container = document.getElementById("baseTools");
    container.replaceChildren();
    groups.forEach(group => {
      const card = element("article", undefined, "tool-category-card");
      card.append(element("h3", group.categoria));
      const list = element("ul", undefined, "tool-list");
      (group.elementos || []).forEach(item => {
        const tool = typeof item === "string" ? { nombre: item } : item;
        const row = element("li", undefined, "tool-item");
        if (tool.logo) {
          const logo = element("img");
          logo.src = tool.logo;
          logo.alt = "";
          logo.setAttribute("aria-hidden", "true");
          row.append(logo);
        }
        row.append(element("span", tool.nombre || "Herramienta"));
        list.append(row);
      });
      card.append(list);
      if (group.nota) card.append(element("p", group.nota, "muted"));
      container.append(card);
    });
  }

  function renderGallery() {
    const gallery = document.getElementById("baseGallery");
    gallery.replaceChildren();
    (data.experiencia || []).forEach(project => {
      const article = element("article");
      article.append(element("h3", project.nombre));
      article.append(element("p", (project.roles || []).join(" · "), "muted"));
      if (project.descripcion?.length) article.append(element("p", project.descripcion[0]));
      if (project.enlace) {
        const link = element("a", "Ver", "project-view-button");
        link.href = project.enlace;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `Ver ${project.nombre} en una nueva ventana`);
        article.append(link);
      }
      gallery.append(article);
    });
  }

  function renderContact() {
    const contact = data.contacto || {};
    const list = document.getElementById("baseContactDetails");
    list.replaceChildren();

    const emailItem = element("li");
    emailItem.append(element("strong", "Correo electrónico: "));
    const emailLink = element("a", contact.correo || "No especificado");
    if (contact.correo) emailLink.href = `mailto:${contact.correo}`;
    emailItem.append(emailLink);
    list.append(emailItem);

    const githubItem = element("li");
    githubItem.append(element("strong", "GitHub / Portafolio: "));
    const githubLink = element("a", (contact.github || "").replace(/^https?:\/\//i, "") || "No especificado");
    if (contact.github) {
      githubLink.href = contact.github;
      githubLink.target = "_blank";
      githubLink.rel = "noopener noreferrer";
    }
    githubItem.append(githubLink);
    list.append(githubItem);

    const locationItem = element("li");
    locationItem.append(element("strong", "Ubicación: "));
    locationItem.append(document.createTextNode(contact.ubicacion || "No especificada"));
    list.append(locationItem);
  }

  renderProfile();
  renderExperience();
  renderEducation();
  renderSkills();
  renderCertifications();
  renderTools();
  renderGallery();
  renderContact();

  document.getElementById("baseContactForm")?.addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("baseContactStatus").hidden = false;
  });
});
