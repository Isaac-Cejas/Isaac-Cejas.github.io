const projects = window.portfolioProjects || [];
const projectUrl = (id) => `project.html?id=${encodeURIComponent(id)}`;
const imageMarkup = (project, cls = "") => project.image
  ? `<img class="${cls}" src="${project.image}" alt="${project.alt}" loading="lazy">`
  : `<div class="concept-placeholder ${cls}" aria-hidden="true"><span>CONCEPT STUDY</span><b>Design direction<br>in development</b><i></i></div>`;


function renderHomeCards() {
  const grid = document.getElementById("project-preview-grid");
  if (!grid) return;
  const featured = projects.slice(0, 3);
  grid.innerHTML = featured.map((p) => `<a class="project-preview reveal" href="${projectUrl(p.id)}"><div><span class="preview-number">${p.number} / ${p.type.toUpperCase()}</span><h3>${p.shortTitle}</h3><p>${p.cardCopy}</p></div><div class="preview-foot"><span>${p.stage.toUpperCase()}</span><span class="preview-arrow" aria-hidden="true">↗</span></div></a>`).join("");
}


function renderProjectCards() {
  const grid = document.getElementById("all-projects-grid");
  if (!grid) return;
  grid.innerHTML = projects.map((p) => `<article class="project-card reveal"><a class="project-card-image" href="${projectUrl(p.id)}">${imageMarkup(p, p.id === "hiwin" || p.id === "conveyor" ? "concept-image" : "")}<span class="image-number">${p.number}</span></a><div class="project-card-body"><p class="project-meta-line">${p.type.toUpperCase()} · ${p.stage.toUpperCase()}</p><h3><a href="${projectUrl(p.id)}">${p.title}</a></h3><p>${p.cardCopy}</p><a class="project-card-foot" href="${projectUrl(p.id)}"><span>OPEN CASE STUDY</span><span class="preview-arrow" aria-hidden="true">↗</span></a></div></article>`).join("");
}


function initCarousel() {
  const image = document.getElementById("spotlight-image");
  if (!image || !projects.length) return;
  const title = document.getElementById("spotlight-title");
  const deck = document.getElementById("spotlight-deck");
  const link = document.getElementById("spotlight-link");
  const type = document.getElementById("spotlight-type");
  const count = document.getElementById("spotlight-count");
  const dots = document.getElementById("spotlight-dots");
  const frame = document.querySelector(".spotlight-frame");
  let current = 1;
  dots.innerHTML = projects.map((p, i) => `<button class="carousel-dot" type="button" aria-label="Show project ${i + 1}: ${p.shortTitle}" aria-current="${i === current ? "true" : "false"}" data-index="${i}"></button>`).join("");
  const update = (next) => {
    current = (next + projects.length) % projects.length;
    const p = projects[current];
    const outgoing = frame.querySelector(".spotlight-card");
    outgoing.classList.add("is-changing");
