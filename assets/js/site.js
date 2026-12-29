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
    window.setTimeout(() => {
      if (p.image) {
        image.src = p.image;
        image.alt = p.alt;
        image.style.objectPosition = p.id === "hiwin" ? "left center" : "center 48%";
        image.hidden = false;
      } else {
        image.hidden = true;
      }
      title.textContent = p.shortTitle;
      deck.textContent = p.cardCopy;
      type.textContent = p.id === "hiwin" ? "SENIOR DESIGN" : p.id === "ppe-patrol" ? "ROBOTICS PROTOTYPE" : p.type.split(" · ")[0].toUpperCase();
      count.textContent = `${p.number} / ${String(projects.length).padStart(2,"0")}`;
      link.href = projectUrl(p.id);
      link.setAttribute("aria-label", `View ${p.title} case study`);
      frame.dataset.project = p.id;
      dots.querySelectorAll(".carousel-dot").forEach((dot, i) => dot.setAttribute("aria-current", i === current ? "true" : "false"));
      outgoing.classList.remove("is-changing");
    }, 150);
  };
  update(current);
  document.getElementById("spotlight-prev").addEventListener("click", () => update(current - 1));
  document.getElementById("spotlight-next").addEventListener("click", () => update(current + 1));
  dots.addEventListener("click", (event) => { const button = event.target.closest("button[data-index]"); if (button) update(Number(button.dataset.index)); });
  frame.tabIndex = 0;
  let touchX = 0;
  frame.addEventListener("touchstart", (event) => { touchX = event.changedTouches[0].clientX; }, {passive:true});
  frame.addEventListener("touchend", (event) => { const delta = event.changedTouches[0].clientX - touchX; if (Math.abs(delta) > 45) update(current + (delta < 0 ? 1 : -1)); }, {passive:true});
  frame.addEventListener("wheel", (event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > 25) update(current + (event.deltaX > 0 ? 1 : -1)); }, {passive:true});
  window.addEventListener("keydown", (event) => { if (event.target.matches("input,textarea,select,[contenteditable=true]")) return; if (event.key === "ArrowLeft") update(current - 1); else if (event.key === "ArrowRight") update(current + 1); });
}

function renderProjectDetail() {
  const root = document.getElementById("project-detail");
  if (!root) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const index = projects.findIndex((p) => p.id === id);
  const p = projects[index];
  if (!p) {
    root.innerHTML = `<section class="project-not-found"><p class="eyebrow">PROJECT NOT FOUND</p><h1>Let’s find the work.</h1><a class="button button-dark" href="portfolio.html">Return to projects ↗</a></section>`;
    return;
  }
  document.title = `${p.title} — Isaac Cejas`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", p.deck);
  const next = projects[(index + 1) % projects.length];
  const visual = `<figure class="project-visual ${p.id === "hiwin" ? "image-hiwin" : ""} ${p.image ? "" : "concept-visual"}">${imageMarkup(p, "project-main-image")}<figcaption>${p.id === "hiwin" ? "Team workcell concept, first CAD view. My mechanical scope is described below." : p.alt || "Concept stage project. No current design image is shown."}</figcaption></figure>`;
  const gallery = p.gallery?.length ? `<div class="project-gallery">${p.gallery.map((item) => { const src = typeof item === "string" ? item : item.src; const alt = typeof item === "string" ? `${p.title} supporting image` : item.alt; const title = typeof item === "string" ? "" : item.title; const caption = typeof item === "string" ? "" : item.caption; return `<figure class="gallery-item"><img src="${src}" alt="${alt}" loading="lazy"><figcaption>${title ? `<strong>${title}</strong>` : ""}${caption ? ` ${caption}` : ""}</figcaption></figure>`; }).join("")}</div>` : "";
  const video = p.video ? `<figure class="project-video"><video controls playsinline preload="metadata" aria-label="${p.videoAlt}"><source src="${p.video}" type="video/mp4">Your browser may not play this video. <a class="video-download" href="${p.videoOriginal || p.video}" download>Download the original video</a>.</video><figcaption>${p.videoAlt} The original frame is preserved with no crop or color adjustment. <a class="video-download" href="${p.videoOriginal || p.video}" download>Download original video ↗</a></figcaption></figure>` : "";
  root.innerHTML = `<section class="project-hero"><a class="back-link" href="portfolio.html">← ALL PROJECTS</a><div class="project-hero-grid"><div><p class="eyebrow light-eyebrow">PROJECT ${p.number} / ${p.type.toUpperCase()}</p><h1>${p.title}</h1><p class="hero-deck">${p.deck}</p></div><div class="project-facts"><div class="project-fact"><p class="eyebrow light-eyebrow">ROLE</p><strong>${p.role}</strong></div><div class="project-fact"><p class="eyebrow light-eyebrow">STAGE</p><strong>${p.stage}</strong></div><div class="project-fact"><p class="eyebrow light-eyebrow">DISCIPLINE</p><strong>${p.discipline}</strong></div></div></div></section><div class="project-main">${visual}<article class="project-story"><section class="story-section"><h2>The challenge</h2><div><p>${p.problem}</p></div></section><section class="story-section"><h2>Design direction</h2><div><p>${p.approach}</p></div></section><section class="story-section"><h2>Current design</h2><div><p>${p.result}</p>${gallery}${video}</div></section><section class="story-section"><h2>My contribution</h2><div><p>${p.scope}</p></div></section><section class="story-section"><h2>Tools and systems</h2><div class="project-tool-list">${p.tools.map((tool) => `<span class="tool-chip">${tool}</span>`).join("")}</div></section></article><a class="next-project" href="${projectUrl(next.id)}"><span><small>NEXT CASE STUDY · ${next.number}</small><strong>${next.title}</strong></span><span class="round-arrow" aria-hidden="true">↗</span></a></div>`;
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), {threshold:.12,rootMargin:"0px 0px -25px 0px"});
  items.forEach((item) => observer.observe(item));
}

renderHomeCards();
renderProjectCards();
initCarousel();
renderProjectDetail();
initReveal();
