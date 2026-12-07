/* Builds the home page and project pages from PROJECTS / COURSEWORK in projects.js */

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const projectUrl = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;

/* Is the cover portrait-ish (tall) or landscape (wide)? Videos are wide. */
function coverShape(p) {
  if (p.cover.shape) return p.cover.shape;
  const first = p.media[0];
  if (first.video) return "wide";
  return first.w / first.h < 1.05 ? "tall" : "wide";
}

/* Strip helpers: buttons scroll one screen; a vertical mouse wheel scrolls sideways */
function wireStrip(strip, prevBtn, nextBtn) {
  const step = () => strip.clientWidth * 0.8;
  prevBtn?.addEventListener("click", () => strip.scrollBy({ left: -step(), behavior: "smooth" }));
  nextBtn?.addEventListener("click", () => strip.scrollBy({ left: step(), behavior: "smooth" }));
  strip.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;           // trackpad sideways swipe: leave it alone
    const atStart = strip.scrollLeft <= 0;
    const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
    if ((e.deltaY < 0 && atStart) || (e.deltaY > 0 && atEnd)) return; // let the page scroll at the ends
    e.preventDefault();
    strip.scrollLeft += e.deltaY;
  }, { passive: false });
}

function mediaHtml(m, eager) {
  if (m.video) {
    return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.video)}" title="${esc(m.title)}"
      loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
  }
  return `<img src="${esc(m.img)}" alt="${esc(m.alt)}" width="${m.w}" height="${m.h}"
    style="aspect-ratio:${m.w}/${m.h}" ${eager ? "" : 'loading="lazy"'}>`;
}

/* ── Home page ── */
function renderHome() {
  const strip = document.getElementById("cover-strip");
  strip.innerHTML = PROJECTS.map((p, i) => `
    <a class="cover ${coverShape(p)}" href="${projectUrl(p)}">
      <div class="cover-img"><img src="${esc(p.cover.img)}" alt="" style="object-position:${esc(p.cover.pos || "center")}" ${i > 3 ? 'loading="lazy"' : ""}></div>
      <figcaption><span>${esc(p.title)}</span><span class="muted">${esc(p.category)}</span></figcaption>
    </a>`).join("");
  wireStrip(strip, document.getElementById("cover-prev"), document.getElementById("cover-next"));

  const list = document.getElementById("work-list");
  const drawList = (cat) => {
    list.innerHTML = PROJECTS.filter((p) => cat === "All" || p.category === cat).map((p) => `
      <li><a class="work-card" href="${projectUrl(p)}">
        <div class="work-thumb"><img src="${esc(p.cover.img)}" alt="" loading="lazy" style="object-position:${esc(p.cover.pos || "center")}"></div>
        <div class="work-cap"><span>${esc(p.title)}</span><span class="muted">${esc(p.category)}</span></div>
        <p class="muted">${esc(p.subtitle)}</p>
      </a></li>`).join("");
  };
  const filters = document.getElementById("filters");
  const cats = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  filters.innerHTML = cats.map((c) => `<button type="button" aria-pressed="${c === "All"}">${c}</button>`).join("");
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    drawList(b.textContent);
  });
  drawList("All");

  document.getElementById("course-list").innerHTML = COURSEWORK.map((c) =>
    `<li><a href="${esc(c.href)}">${esc(c.title)}</a><span>${esc(c.tools)}</span></li>`).join("");
}

/* ── Project page ── */
function renderProject() {
  const slug = new URLSearchParams(location.search).get("p");
  const i = Math.max(0, PROJECTS.findIndex((p) => p.slug === slug));
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];

  document.title = `${p.title} | Juan D. Estrada`;
  const strip = document.getElementById("media-strip");
  strip.innerHTML = p.media.map((m, k) => mediaHtml(m, k === 0)).join("") + `
    <a class="next-panel" href="${projectUrl(next)}">
      <img src="${esc(next.cover.img)}" alt="" loading="lazy" style="object-position:${esc(next.cover.pos || "center")}">
      <span><span class="next-title">Next: ${esc(next.title)}</span><span class="next-sub">${esc(next.subtitle)}</span></span>
    </a>`;
  wireStrip(strip, document.getElementById("media-prev"), document.getElementById("media-next"));

  document.getElementById("p-title").textContent = p.title;
  document.getElementById("p-sub").textContent = p.subtitle;
  document.getElementById("p-details").innerHTML = [
    ["Category", p.category],
    ["Tools", p.tools.join(", ")],
    ["Notes", p.made]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  document.getElementById("p-text").innerHTML = p.text.map((t) => `<p>${esc(t)}</p>`).join("");
  const link = document.getElementById("p-link");
  if (p.link) { link.href = p.link.href; link.textContent = p.link.label; } else { link.remove(); }
  const prevLink = document.getElementById("p-prev");
  prevLink.href = projectUrl(prev);
  prevLink.innerHTML = `<span>Previous</span>${esc(prev.title)}`;
  const nextLink = document.getElementById("p-next");
  nextLink.href = projectUrl(next);
  nextLink.innerHTML = `<span>Next</span>${esc(next.title)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("cover-strip")) renderHome();
  if (document.getElementById("media-strip")) renderProject();
  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
});
