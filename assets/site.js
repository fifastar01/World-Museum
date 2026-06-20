const RAW_DATA = {
  uiData: window.WM_UI,
  halls: window.WM_HALLS,
  units: window.WM_UNITS,
  clues: window.WM_CLUES
};

if (!RAW_DATA.uiData || !RAW_DATA.halls || !RAW_DATA.units || !RAW_DATA.clues) {
  throw new Error("World Museum data is missing. Load ui/halls/units/clues data before assets/site.js.");
}

const SUPPORTED_LANGS = ["zh", "en"];
let currentLang = detectLanguage();

function assembleContent() {
  const unitsByHall = new Map();
  RAW_DATA.units.forEach((unit) => {
    if (!unitsByHall.has(unit.hall)) unitsByHall.set(unit.hall, []);
    unitsByHall.get(unit.hall).push(unit);
  });
  unitsByHall.forEach((units) => units.sort((a, b) => a.index - b.index));

  const clueById = new Map(RAW_DATA.clues.map((clue) => [clue.id, clue]));
  const halls = RAW_DATA.halls.map((hall) => ({
    ...hall,
    units: hall.unitIds.map((id) => RAW_DATA.units.find((unit) => unit.id === id)).filter(Boolean),
    clues: hall.clueIds.map((id) => clueById.get(id)).filter(Boolean)
  }));

  return {
    ...RAW_DATA.uiData,
    halls,
    units: RAW_DATA.units,
    clues: RAW_DATA.clues
  };
}

const CONTENT = assembleContent();
const HALL_BY_SLUG = new Map(CONTENT.halls.map((hall) => [hall.slug, hall]));
const UNIT_BY_ID = new Map(CONTENT.units.map((unit) => [unit.id, unit]));
const CLUE_BY_ID = new Map(CONTENT.clues.map((clue) => [clue.id, clue]));
const CLUE_BY_SLUG = new Map(CONTENT.clues.map((clue) => [clue.slug, clue]));

function detectLanguage() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("lang");
  if (SUPPORTED_LANGS.includes(requested)) {
    storeLanguage(requested);
    return requested;
  }
  try {
    const stored = window.localStorage.getItem("wm-lang");
    if (SUPPORTED_LANGS.includes(stored)) return stored;
  } catch {
    // Persisting language is optional.
  }
  return "zh";
}

function storeLanguage(lang) {
  try {
    window.localStorage.setItem("wm-lang", lang);
  } catch {
    // Persisting language is optional.
  }
}

function ui(key) {
  return CONTENT.ui[currentLang][key];
}

function tr(value) {
  if (!value || typeof value !== "object") return value ?? "";
  return value[currentLang] ?? value.zh ?? "";
}

function html(strings, ...values) {
  return strings.reduce((out, part, index) => out + part + (values[index] ?? ""), "");
}

function depthPrefix() {
  if (document.body.dataset.depth === "unit") return "../../";
  if (document.body.dataset.depth) return "../";
  return "";
}

function addLangToUrl(url) {
  if (!url || url.startsWith("http") || url.startsWith("mailto:") || url.startsWith("#")) return url;
  const [withoutHash, hash = ""] = url.split("#");
  const [base, query = ""] = withoutHash.split("?");
  const params = new URLSearchParams(query);
  params.set("lang", currentLang);
  const queryString = params.toString();
  return `${base}${queryString ? `?${queryString}` : ""}${hash ? `#${hash}` : ""}`;
}

function rootUrl(path) {
  return addLangToUrl(`${depthPrefix()}${path}`);
}

function hallBySlug(slug) {
  return HALL_BY_SLUG.get(slug);
}

function clueBySlug(slug) {
  return CLUE_BY_SLUG.get(slug);
}

function hallUrl(hall) {
  return rootUrl(`halls/${hall.file}`);
}

function unitUrl(unit) {
  const hall = hallBySlug(unit.hall);
  return rootUrl(`units/${hall.id}-${hall.slug}/${unit.file}`);
}

function clueUrl(clue) {
  return rootUrl(`clues/${clue.file}`);
}

function switchLanguageUrl(lang) {
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  return url.href;
}

function clueChip(clue) {
  return `<a class="pill clue-pill" href="${clueUrl(clue)}">${tr(clue.name)}</a>`;
}

function renderRichText(text) {
  return String(text || "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function navLink(label, href, key) {
  const page = document.body.dataset.page;
  const hall = document.body.dataset.hall;
  const current = page === key || hall === key || (page === "unit" && hall === key);
  return `<a class="nav-link" href="${href}"${current ? ' aria-current="page"' : ""}>${label}</a>`;
}

function localizeStaticLinks() {
  document.querySelectorAll("a[href]").forEach((link) => {
    if (link.classList.contains("lang-option")) return;
    link.setAttribute("href", addLangToUrl(link.getAttribute("href")));
  });
}

function updateLanguageSwitch() {
  const actions = document.querySelector(".topbar-actions");
  if (!actions) return;
  actions.querySelector(".language-switch")?.remove();
  const switcher = document.createElement("div");
  switcher.className = "language-switch";
  switcher.setAttribute("aria-label", "Language");
  switcher.innerHTML = `
    <a class="lang-option${currentLang === "zh" ? " active" : ""}" href="${switchLanguageUrl("zh")}">中</a>
    <a class="lang-option${currentLang === "en" ? " active" : ""}" href="${switchLanguageUrl("en")}">EN</a>
  `;
  actions.append(switcher);
}

function setPageTitle(title) {
  const site = ui("siteName");
  document.title = title === site ? site : `${title} | ${site}`;
  const topTitle = document.querySelector("#topbarTitle");
  if (topTitle) topTitle.textContent = title;
}

function renderChrome() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.querySelector(".brand-title").textContent = ui("siteName");
  document.querySelector(".brand-subtitle").textContent = ui("brandSubtitle");

  const nav = document.querySelector("#siteNav");
  nav.innerHTML = html`
    <div class="sidebar-section">${ui("overview")}</div>
    ${navLink(ui("home"), rootUrl("index.html"), "home")}
    ${navLink(ui("timeline"), rootUrl("routes.html"), "routes")}
    ${navLink(ui("clues"), rootUrl("nodes.html"), "nodes")}
    <div class="sidebar-section">${ui("halls")}</div>
    ${CONTENT.halls.map((hall) => navLink(`${hall.id} ${tr(hall.title)}`, hallUrl(hall), hall.slug)).join("")}
    <div class="sidebar-section">${ui("behind")}</div>
    ${navLink(ui("appendix"), rootUrl("appendix.html"), "appendix")}
  `;

  localizeStaticLinks();
  updateLanguageSwitch();
}

function renderHome() {
  const app = document.querySelector("#app");
  setPageTitle(ui("siteName"));
  app.innerHTML = html`
    <section class="hero">
      <img class="hero-image" src="${CONTENT.homeImage}" alt="${tr(CONTENT.homeImageAlt)}" />
      <div class="hero-content">
        <div class="eyebrow">${ui("distributedMuseum")}</div>
        <h1>${ui("heroTitle")}<br><span>${ui("heroSubtitle")}</span></h1>
        <p>${ui("heroCopy")}</p>
        <div class="hero-links">
          <a class="button primary" href="#halls">${ui("enterHalls")}</a>
          <a class="button" href="${rootUrl("routes.html")}">${ui("browseTimeline")}</a>
          <a class="button" href="${rootUrl("nodes.html")}">${ui("openClues")}</a>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="statement">${ui("statement")}</div>
    </section>
    <section class="section" id="halls">
      <h2>${ui("halls")}</h2>
      <p class="section-lead">${ui("hallsLead")}</p>
      <div class="grid hall-grid">
        ${CONTENT.halls.map((hall) => html`
          <a class="card hall-card" href="${hallUrl(hall)}" style="--accent:${hall.accent}">
            <div class="hall-card-band"><b>${hall.id}</b><span>${tr(hall.subtitle)}</span></div>
            <div class="hall-card-body">
              <h3>${tr(hall.title)}</h3>
              <p>${tr(hall.thesis)}</p>
              <div class="meta-line">${hall.clues.slice(0, 3).map((clue) => `<span class="pill">${tr(clue.name)}</span>`).join("")}</div>
            </div>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function renderHall() {
  const hall = hallBySlug(document.body.dataset.hall);
  const app = document.querySelector("#app");
  if (!hall) {
    setPageTitle(ui("siteName"));
    app.innerHTML = `<div class="page-header"><h1 class="page-title">${currentLang === "zh" ? "展厅不存在" : "Hall not found"}</h1></div>`;
    return;
  }
  setPageTitle(`${hall.id} ${tr(hall.title)}`);
  const index = CONTENT.halls.indexOf(hall);
  const previous = CONTENT.halls[index - 1];
  const next = CONTENT.halls[index + 1];
  app.innerHTML = html`
    <header class="page-header hall-hero-grid">
      <div>
        <div class="page-kicker">${currentLang === "zh" ? `第 ${hall.id} 厅` : `Hall ${hall.id}`}</div>
        <h1 class="page-title">${tr(hall.title)}</h1>
        <p class="page-intro">${tr(hall.intro)}</p>
        <div class="meta-line"><span class="pill">${tr(hall.subtitle)}</span><span class="pill">${currentLang === "zh" ? "外部资料导览" : "external source guide"}</span><span class="pill">${currentLang === "zh" ? "双语展厅" : "bilingual hall"}</span></div>
      </div>
      <div class="visual-panel">
        <img src="${rootUrl(hall.image)}" alt="${tr(hall.imageAlt)}" />
      </div>
    </header>
    <section class="section">
      <div class="statement" style="border-left-color:${hall.accent};background:#fff4df">${tr(hall.thesis)}</div>
    </section>
    <section class="section">
      <h2>${ui("unitSection")}</h2>
      <div class="unit-list" style="--accent:${hall.accent}">
        ${hall.units.map((unit, idx) => html`
          <a class="unit unit-link" href="${unitUrl(unit)}">
            <div class="unit-num">${String(idx + 1).padStart(2, "0")}</div>
            <div>
              <h3>${tr(unit.title)}</h3>
              <p class="unit-summary">${tr(unit.summary)}</p>
              <p class="unit-body">${tr(unit.body)}</p>
              <span class="unit-cta">${ui("enterDetail")}</span>
            </div>
          </a>
        `).join("")}
      </div>
    </section>
    <section class="section">
      <h2>${ui("externalSources")}</h2>
      <div class="link-list">
        ${hall.links.map((link) => html`
          <a class="source-link" href="${link.url}" target="_blank" rel="noopener noreferrer">
            <strong>${link.title}</strong><span>${tr(link.type)} ↗</span>
          </a>
        `).join("")}
      </div>
    </section>
    <section class="section">
      <h2>${ui("exitQuestion")}</h2>
      <div class="statement" style="border-left-color:${hall.accent};background:#f8efe2">${tr(hall.exitQuestion)}</div>
      <p class="page-intro">${tr(hall.exitText)}</p>
    </section>
    <nav class="footer-nav">
      ${previous ? `<a href="${hallUrl(previous)}">${ui("previousHall")}<br><strong>${tr(previous.title)}</strong></a>` : `<a href="${rootUrl("index.html")}">${ui("backHome")}<br><strong>${ui("siteName")}</strong></a>`}
      ${next ? `<a href="${hallUrl(next)}">${ui("nextHall")}<br><strong>${tr(next.title)}</strong></a>` : `<a href="${rootUrl("routes.html")}">${ui("continueTimeline")}<br><strong>${ui("timeline")}</strong></a>`}
    </nav>
  `;
}

function renderUnit() {
  const hall = hallBySlug(document.body.dataset.hall);
  const app = document.querySelector("#app");
  const unitIndex = Number.parseInt(document.body.dataset.unit || "1", 10) - 1;
  const unit = hall?.units[unitIndex];
  if (!hall || !unit) {
    setPageTitle(ui("siteName"));
    app.innerHTML = `<div class="page-header"><h1 class="page-title">${currentLang === "zh" ? "单元不存在" : "Unit not found"}</h1></div>`;
    return;
  }
  const detail = unit.detail[currentLang];
  const previous = hall.units[unitIndex - 1];
  const next = hall.units[unitIndex + 1];
  const unitClues = unit.clueIds.map((id) => CLUE_BY_ID.get(id)).filter(Boolean);
  setPageTitle(`${hall.id}-${String(unitIndex + 1).padStart(2, "0")} ${tr(unit.title)}`);
  app.innerHTML = html`
    <header class="page-header hall-hero-grid">
      <div>
        <div class="page-kicker">${ui("unitKicker")} ${hall.id}-${String(unitIndex + 1).padStart(2, "0")} · <a href="${hallUrl(hall)}">${tr(hall.title)}</a></div>
        <h1 class="page-title">${tr(unit.title)}</h1>
        <p class="page-intro">${detail.opening}</p>
        <div class="meta-line"><span class="pill">${tr(hall.subtitle)}</span><span class="pill">${ui("detailScript")}</span><span class="pill">${ui("clues")}</span></div>
      </div>
      <div class="visual-panel">
        <img src="${rootUrl(hall.image)}" alt="${tr(hall.imageAlt)}" />
      </div>
    </header>
    <section class="section">
      <h2>${ui("coreIdea")}</h2>
      <div class="statement" style="border-left-color:${hall.accent};background:#fff4df">${detail.coreIdea}</div>
    </section>
    <section class="section">
      <h2>${ui("detailScript")}</h2>
      <article class="detail-article">
        ${renderRichText(detail.script)}
      </article>
    </section>
    ${unitClues.length ? html`<section class="section">
      <div class="card pad source-object-card">
        <h3>${ui("keyObjectSection")}</h3>
        ${detail.keyObjectLine ? `<p>${detail.keyObjectLine}</p>` : ""}
        <div class="meta-line">${unitClues.map(clueChip).join("")}</div>
      </div>
    </section>` : ""}
    <section class="section">
      <h2>${ui("exitQuestion")}</h2>
      <div class="statement" style="border-left-color:${hall.accent};background:#f8efe2">${detail.exitQuestion}</div>
    </section>
    <nav class="footer-nav">
      ${previous ? `<a href="${unitUrl(previous)}">${ui("previousUnit")}<br><strong>${tr(previous.title)}</strong></a>` : `<a href="${hallUrl(hall)}">${ui("backToHall")}<br><strong>${tr(hall.title)}</strong></a>`}
      <a href="${hallUrl(hall)}">${ui("backToHall")}<br><strong>${tr(hall.title)}</strong></a>
      ${next ? `<a href="${unitUrl(next)}">${ui("nextUnit")}<br><strong>${tr(next.title)}</strong></a>` : `<a href="${hallUrl(hall)}">${ui("backToHall")}<br><strong>${tr(hall.title)}</strong></a>`}
    </nav>
  `;
}

function renderNodes() {
  const app = document.querySelector("#app");
  setPageTitle(ui("clues"));
  const params = new URLSearchParams(window.location.search);
  const state = {
    sort: ["number", "hall", "name"].includes(params.get("sort")) ? params.get("sort") : "number",
    hall: params.get("hall") || "all",
    key: ["all", "key", "non-key"].includes(params.get("key")) ? params.get("key") : "all"
  };
  const visibleClues = CONTENT.clues
    .filter((clue) => state.hall === "all" || clue.hall === state.hall)
    .filter((clue) => state.key === "all" || (state.key === "key" ? clue.isKey : !clue.isKey))
    .sort((a, b) => {
      if (state.sort === "hall") {
        const hallA = hallBySlug(a.hall);
        const hallB = hallBySlug(b.hall);
        return `${hallA?.id || "99"}-${a.number}`.localeCompare(`${hallB?.id || "99"}-${b.number}`);
      }
      if (state.sort === "name") return tr(a.name).localeCompare(tr(b.name), currentLang === "zh" ? "zh-Hans-CN" : "en");
      return Number(a.number) - Number(b.number);
    });
  app.innerHTML = html`
    <header class="page-header">
      <div class="page-kicker">${ui("cluePageKicker")}</div>
      <h1 class="page-title">${ui("cluePageTitle")}</h1>
      <p class="page-intro">${ui("cluePageIntro")}</p>
    </header>
    <section class="section">
      <div class="filter-bar" role="search" aria-label="${ui("clues")}">
        <label class="filter-field">
          <span>${ui("sortLabel")}</span>
          <select id="nodeSort">
            <option value="number"${state.sort === "number" ? " selected" : ""}>${ui("sortNumber")}</option>
            <option value="hall"${state.sort === "hall" ? " selected" : ""}>${ui("sortHall")}</option>
            <option value="name"${state.sort === "name" ? " selected" : ""}>${ui("sortName")}</option>
          </select>
        </label>
        <label class="filter-field">
          <span>${ui("filterHallLabel")}</span>
          <select id="nodeHall">
            <option value="all"${state.hall === "all" ? " selected" : ""}>${ui("allHalls")}</option>
            ${CONTENT.halls.map((hall) => `<option value="${hall.slug}"${state.hall === hall.slug ? " selected" : ""}>${hall.id} ${tr(hall.title)}</option>`).join("")}
          </select>
        </label>
        <label class="filter-field">
          <span>${ui("filterKeyLabel")}</span>
          <select id="nodeKey">
            <option value="all"${state.key === "all" ? " selected" : ""}>${ui("allClues")}</option>
            <option value="key"${state.key === "key" ? " selected" : ""}>${ui("keyOnly")}</option>
            <option value="non-key"${state.key === "non-key" ? " selected" : ""}>${ui("nonKeyOnly")}</option>
          </select>
        </label>
      </div>
      <div class="grid node-grid">
        ${visibleClues.map((clue) => {
          const hall = hallBySlug(clue.hall);
          return html`
            <a class="card node-card" href="${clueUrl(clue)}" style="--accent:${hall?.accent || "#0f766e"}">
              <img class="clue-card-image" src="${rootUrl(clue.image)}" alt="${tr(clue.imageAlt)}" />
              <div class="node-top"><span class="node-id">${clue.number}</span><span class="pill">${hall ? tr(hall.title) : ui("cluePill")}</span></div>
              <h3>${tr(clue.name)}</h3>
              <p>${tr(clue.mechanism)}</p>
              <div class="meta-line"><span class="pill">${tr(clue.source)}</span><span class="pill">${tr(clue.status)}</span>${clue.isKey ? `<span class="pill">${ui("keyObject")}</span>` : ""}</div>
              <span class="unit-cta">${ui("openClue")}</span>
            </a>
          `;
        }).join("") || `<div class="empty-state">${ui("emptyClues")}</div>`}
      </div>
    </section>
  `;
  const updateFilter = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", currentLang);
    url.searchParams.set("sort", document.querySelector("#nodeSort").value);
    url.searchParams.set("hall", document.querySelector("#nodeHall").value);
    url.searchParams.set("key", document.querySelector("#nodeKey").value);
    window.history.replaceState({}, "", url);
    renderNodes();
  };
  document.querySelector("#nodeSort")?.addEventListener("change", updateFilter);
  document.querySelector("#nodeHall")?.addEventListener("change", updateFilter);
  document.querySelector("#nodeKey")?.addEventListener("change", updateFilter);
}

function renderClue() {
  const clue = clueBySlug(document.body.dataset.clue);
  const app = document.querySelector("#app");
  if (!clue) {
    setPageTitle(ui("clues"));
    app.innerHTML = `<div class="page-header"><h1 class="page-title">${currentLang === "zh" ? "线索不存在" : "Clue not found"}</h1></div>`;
    return;
  }
  const hall = hallBySlug(clue.hall);
  const relatedUnits = CONTENT.units.filter((unit) => unit.clueIds.includes(clue.id));
  setPageTitle(tr(clue.name));
  app.innerHTML = html`
    <header class="page-header hall-hero-grid">
      <div>
        <div class="page-kicker">${ui("clueDetail")} ${clue.number}</div>
        <h1 class="page-title">${tr(clue.name)}</h1>
        <p class="page-intro">${tr(clue.mechanism)}</p>
        <div class="meta-line"><span class="pill">${ui("cluePill")}</span>${clue.isKey ? `<span class="pill">${ui("keyObject")}</span>` : ""}<span class="pill">${hall ? tr(hall.title) : ui("clues")}</span><span class="pill">${tr(clue.status)}</span></div>
      </div>
      <div class="visual-panel clue-visual-panel">
        <img src="${rootUrl(clue.image)}" alt="${tr(clue.imageAlt)}" />
      </div>
    </header>
    <section class="section detail-grid">
      <div class="card pad">
        <h3>${ui("relatedHall")}</h3>
        <p>${hall ? tr(hall.thesis) : ""}</p>
        ${hall ? `<a class="unit-cta" href="${hallUrl(hall)}">${tr(hall.title)}</a>` : ""}
      </div>
      <div class="card pad">
        <h3>${ui("clueSource")}</h3>
        <p>${tr(clue.source)}</p>
      </div>
      <div class="card pad">
        <h3>${ui("clueStatus")}</h3>
        <p>${tr(clue.status)}</p>
      </div>
      <div class="card pad">
        <h3>${ui("imageLicense")}</h3>
        <p>${tr(clue.license)}</p>
      </div>
    </section>
    <section class="section">
      <h2>${ui("relatedUnits")}</h2>
      <div class="unit-list">
        ${relatedUnits.map((unit) => html`
          <a class="unit unit-link" href="${unitUrl(unit)}">
            <div class="unit-num">${String(unit.index).padStart(2, "0")}</div>
            <div>
              <h3>${tr(unit.title)}</h3>
              <p class="unit-summary">${tr(unit.summary)}</p>
            </div>
          </a>
        `).join("")}
      </div>
    </section>
    <section class="section">
      <h2>${ui("externalSources")}</h2>
      <p class="section-lead">${tr(clue.note)}</p>
      <div class="link-list">
        ${(hall?.links || []).map((link) => html`
          <a class="source-link" href="${link.url}" target="_blank" rel="noopener noreferrer">
            <strong>${link.title}</strong><span>${tr(link.type)} ↗</span>
          </a>
        `).join("")}
      </div>
    </section>
    <nav class="footer-nav">
      <a href="${rootUrl("nodes.html")}">${ui("backToClues")}<br><strong>${ui("clues")}</strong></a>
      ${hall ? `<a href="${hallUrl(hall)}">${ui("backToHall")}<br><strong>${tr(hall.title)}</strong></a>` : ""}
    </nav>
  `;
}

function renderRoutes() {
  const app = document.querySelector("#app");
  setPageTitle(ui("timeline"));
  app.innerHTML = html`
    <header class="page-header">
      <div class="page-kicker">${ui("timeline")}</div>
      <h1 class="page-title">${ui("routeTitle")}</h1>
      <p class="page-intro">${ui("routeIntro")}</p>
    </header>
    <section class="section" id="timeline">
      <h2>${ui("routeH2")}</h2>
      <div class="route-line timeline-line">
        ${CONTENT.halls.map((hall) => html`
          <div class="route-step" id="hall-${hall.slug}" style="--accent:${hall.accent}">
            <div class="route-step-number">${hall.id}</div>
            <a class="route-step-body" href="${hallUrl(hall)}">
              <div class="route-era">${currentLang === "zh" ? `第 ${hall.id} 厅` : `Hall ${hall.id}`} · ${tr(hall.subtitle)}</div>
              <h3>${tr(hall.title)}</h3>
              <p>${tr(hall.thesis)}</p>
              <p class="route-detail">${tr(hall.timeline)}</p>
            </a>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function renderAppendix() {
  const app = document.querySelector("#app");
  setPageTitle(ui("appendix"));
  app.innerHTML = html`
    <header class="page-header">
      <div class="page-kicker">${ui("appendix")}</div>
      <h1 class="page-title">${currentLang === "zh" ? "幕后材料放在这里，不打扰正文阅读" : "Background material lives here so it does not interrupt the exhibition"}</h1>
      <p class="page-intro">${currentLang === "zh" ? "首页、展厅页、单元页和线索页直接进入世界博物馆叙事；去重、抓取、来源和整理原则统一放在附录。" : "The home, hall, unit, and clue pages move directly into the museum narrative; deduplication, extraction, sources, and editorial rules are kept in this appendix."}</p>
    </header>
    <section class="section">
      <h2>${currentLang === "zh" ? "去重结果" : "Deduplication Result"}</h2>
      <table class="table">
        <tbody>
          <tr><th>${currentLang === "zh" ? "原始分享页" : "Original share pages"}</th><td>11</td></tr>
          <tr><th>${currentLang === "zh" ? "抽取消息" : "Extracted messages"}</th><td>121</td></tr>
          <tr><th>${currentLang === "zh" ? "去重后" : "After deduplication"}</th><td>41</td></tr>
          <tr><th>${currentLang === "zh" ? "共同母本" : "Shared base"}</th><td>${currentLang === "zh" ? "大英博物馆策展思路 + 人类文明博物馆十厅总框架" : "British Museum curatorial framing + the ten-hall human civilization structure"}</td></tr>
          <tr><th>${currentLang === "zh" ? "独有内容" : "Unique content"}</th><td>${currentLang === "zh" ? "十个分厅展开：工具、农业、国家、宗教、战争、贸易、艺术、科学、资本、未来" : "Expanded hall discussions: tools, agriculture, state, religion, war, trade, art, science, capital, future"}</td></tr>
        </tbody>
      </table>
    </section>
    <section class="section">
      <h2>${currentLang === "zh" ? "原始分享链接" : "Original Share Links"}</h2>
      <div class="link-list">
        ${CONTENT.appendix.shareLinks.map((link) => `<a class="source-link" href="${link[2]}" target="_blank" rel="noopener noreferrer"><strong>${currentLang === "zh" ? link[0] : link[1]}</strong><span>ChatGPT ↗</span></a>`).join("")}
      </div>
    </section>
    <section class="section">
      <h2>${currentLang === "zh" ? "整理原则" : "Editorial Principles"}</h2>
      <div class="grid two">
        <div class="card pad"><h3>${currentLang === "zh" ? "保留" : "Keep"}</h3><p>${currentLang === "zh" ? "每厅独有策展论证、核心强句、文明机制、代表线索和出口问题。" : "Hall-specific arguments, strong claims, civilizational mechanisms, representative clues, and exit questions."}</p></div>
        <div class="card pad"><h3>${currentLang === "zh" ? "删除或后移" : "Remove or Move Back"}</h3><p>${currentLang === "zh" ? "重复母本、图片占位符、临时追问、未校验引用、抓取说明和去重报告。" : "Repeated base material, image placeholders, temporary follow-up prompts, unchecked citations, extraction notes, and deduplication reports."}</p></div>
        <div class="card pad"><h3>${currentLang === "zh" ? "改写" : "Rewrite"}</h3><p>${currentLang === "zh" ? "把“镇馆之宝”改写为“文明线索”，把“实体调展”想象改写为“外部链接导览”。" : "Rewrite treasure-language as civilization clues, and physical-display language as external link guidance."}</p></div>
        <div class="card pad"><h3>${currentLang === "zh" ? "待校验" : "To Verify"}</h3><p>${currentLang === "zh" ? "每条线索都需要继续补充官方链接、开放图片许可、争议说明和事实校验状态。" : "Every clue still needs official links, image license status, dispute notes, and verification state."}</p></div>
      </div>
    </section>
  `;
}

function boot() {
  renderChrome();
  const page = document.body.dataset.page;
  if (page === "home") renderHome();
  if (page === "hall") renderHall();
  if (page === "unit") renderUnit();
  if (page === "clue") renderClue();
  if (page === "nodes") renderNodes();
  if (page === "routes") renderRoutes();
  if (page === "appendix") renderAppendix();
  const footer = document.querySelector("#siteFooter");
  if (footer) footer.textContent = ui("footer");
  renderChrome();
}

document.addEventListener("DOMContentLoaded", boot);
