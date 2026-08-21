const content = document.getElementById("content");
const toc = document.getElementById("toc-list");
const menuButton = document.getElementById("menu-button");
const mobileSheet = document.getElementById("mobile-sheet");
const controls = [...document.querySelectorAll("[data-doc]")];
const modal = document.getElementById("modal-backdrop");
const modalContent = document.getElementById("modal-content");
const modalClose = document.getElementById("modal-close");

marked.setOptions({ gfm: true, breaks: false });

const routeFor = (file) => ({
  "README.md": "overview",
  "FOUNDERS.md": "founders",
  "CHANGELOG.md": "changelog",
  "DEVLOG.md": "devlog"
}[file] || "overview");

const fileForRoute = () => {
  const h = location.hash;
  if (h === "#founders") return "FOUNDERS.md";
  if (h === "#changelog") return "CHANGELOG.md";
  if (h === "#devlog") return "DEVLOG.md";
  return "README.md";
};

function setActive(file) {
  controls.forEach(el => el.classList.toggle("active", el.dataset.doc === file));
}

function collectSection(heading, stopTags) {
  const nodes = [heading];
  let node = heading.nextSibling;
  while (node) {
    if (node.nodeType === 1 && stopTags.includes(node.tagName)) break;
    nodes.push(node);
    node = node.nextSibling;
  }
  return nodes;
}

function openModalFromNodes(nodes) {
  modalContent.innerHTML = "";
  nodes.forEach(node => modalContent.appendChild(node.cloneNode(true)));
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  gsap.to(modal, { opacity: 1, duration: .18 });
  gsap.fromTo(".modal-panel", { y: 28 }, { y: 0, duration: .28, ease: "power3.out" });
}

function closeModal() {
  gsap.to(modal, {
    opacity: 0,
    duration: .16,
    onComplete: () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  });
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
window.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

function enhanceFounders() {
  const h2s = [...content.querySelectorAll("h2")];
  const founderHeadings = h2s.filter(h => h.textContent !== "Before they woke up");
  const grid = document.createElement("div");
  grid.className = "founder-grid";

  founderHeadings.forEach((h2, index) => {
    const nodes = collectSection(h2, ["H2"]);
    const meta = nodes.find(n => n.nodeType === 1 && n.tagName === "P");
    const bodyPs = nodes.filter(n => n.nodeType === 1 && n.tagName === "P").slice(1);
    const hook = bodyPs[0]?.textContent || "";

    const tile = document.createElement("button");
    tile.className = "founder-tile";
    tile.innerHTML = `
      <div class="founder-topline">
        <span class="founder-index">FOUNDING ${String(index + 1).padStart(2, "0")}</span>
        <span class="founder-arrow"><i class="ph ph-arrow-up-right"></i></span>
      </div>
      <div>
        <h3 class="founder-name">${h2.textContent}</h3>
        <p class="founder-meta">${meta ? meta.textContent : ""}</p>
        <p class="founder-quote">${hook}</p>
      </div>
    `;
    tile.addEventListener("click", () => openModalFromNodes(nodes));
    grid.appendChild(tile);
    nodes.forEach(n => n.remove());
  });

  const title = content.querySelector("h1");
  let insertAfter = title;
  while (insertAfter.nextElementSibling && insertAfter.nextElementSibling.tagName === "P") {
    insertAfter = insertAfter.nextElementSibling;
  }
  insertAfter.insertAdjacentElement("afterend", grid);
}

function getEraInfo(version) {
  const map = {
    "0.5.x": ["Technology and engine", "Tools became physical, history became inspectable, and the runtime finally stopped being a maintenance hazard."],
    "0.4.x": ["Social life", "Promises, possession, influence, settlements, conflict, and social knowledge became local and subjective."],
    "0.3.x": ["World consequences", "Ecology, disease, sanitation, environmental causality, and the final founder cast came online."],
    "0.2.x": ["Generations", "Pregnancy, childhood, learning, family continuity, and the local biological calendar made long-term history possible."],
    "0.1.x": ["Foundations", "The first persistent Retrace world came online with cognition, memory, resources, weather, injury, death, building, and the scheduler."],
    "Before Retrace": ["Cardinal", "The earlier experiment that proved this idea was worth rebuilding properly."]
  };
  return map[version] || ["Release era", ""];
}

function enhanceChangelog() {
  const h2s = [...content.querySelectorAll("h2")];
  const title = content.querySelector("h1");
  let introEnd = title;
  while (introEnd.nextElementSibling && introEnd.nextElementSibling.tagName === "P") {
    introEnd = introEnd.nextElementSibling;
  }

  h2s.forEach(h2 => {
    const eraNodes = collectSection(h2, ["H2"]);
    const eraVersion = h2.textContent.trim();
    const [eraTitle, eraSummary] = getEraInfo(eraVersion);

    const h3s = eraNodes.filter(n => n.nodeType === 1 && n.tagName === "H3");
    const card = document.createElement("section");
    card.className = "release-era-card";

    const button = document.createElement("button");
    button.className = "release-era-button";
    button.innerHTML = `
      <div>
        <div class="release-era-version">${eraVersion}</div>
        <h2 class="release-era-title">${eraTitle}</h2>
        <p class="release-era-summary">${eraSummary}</p>
      </div>
      <span class="release-era-chevron"><i class="ph ph-caret-down"></i></span>
    `;

    const body = document.createElement("div");
    body.className = "release-era-body";

    if (h3s.length) {
      h3s.forEach(h3 => {
        const releaseNodes = collectSection(h3, ["H2", "H3"]);
        const raw = h3.textContent.trim();
        const parts = raw.split("·");
        const version = parts[0].trim();
        const releaseTitle = parts.slice(1).join("·").trim() || raw;
        const firstP = releaseNodes.find(n => n.nodeType === 1 && n.tagName === "P");

        const entry = document.createElement("div");
        entry.className = "release-entry";
        entry.innerHTML = `
          <span class="release-entry-version">${version}</span>
          <h3>${releaseTitle}</h3>
          <p>${firstP ? firstP.textContent : "Open release notes"}</p>
        `;
        entry.addEventListener("click", e => {
          e.stopPropagation();
          openModalFromNodes(releaseNodes);
        });
        body.appendChild(entry);
      });
    } else {
      const p = eraNodes.find(n => n.nodeType === 1 && n.tagName === "P");
      const entry = document.createElement("div");
      entry.className = "release-entry";
      entry.innerHTML = `<h3>${eraTitle}</h3><p>${p ? p.textContent : eraSummary}</p>`;
      entry.addEventListener("click", e => {
        e.stopPropagation();
        openModalFromNodes(eraNodes);
      });
      body.appendChild(entry);
    }

    button.addEventListener("click", () => {
      const wasOpen = card.classList.contains("open");
      document.querySelectorAll(".release-era-card.open").forEach(el => {
        if (el !== card) el.classList.remove("open");
      });
      card.classList.toggle("open", !wasOpen);
      if (!wasOpen) {
        gsap.fromTo(body, { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: .22 });
      }
    });

    card.appendChild(button);
    card.appendChild(body);
    introEnd.insertAdjacentElement("afterend", card);
    introEnd = card;

    eraNodes.forEach(n => n.remove());
  });
}

function buildToc() {
  toc.innerHTML = "";
  const headings = [...content.querySelectorAll(":scope > h2")];
  headings.forEach(heading => {
    const a = document.createElement("a");
    a.href = "javascript:void(0)";
    a.textContent = heading.textContent;
    a.addEventListener("click", () => {
      heading.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    toc.appendChild(a);
  });
}

async function loadDoc(file, push = true) {
  setActive(file);
  mobileSheet.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.innerHTML = '<i class="ph ph-list"></i>';

  content.innerHTML = `<div class="loading"><span></span><span></span><span></span></div>`;

  try {
    const response = await fetch(`./${file}?v=${Date.now()}`);
    if (!response.ok) throw new Error(`could not load ${file}`);

    content.innerHTML = marked.parse(await response.text());
    content.dataset.view = routeFor(file);

    if (file === "FOUNDERS.md") enhanceFounders();
    if (file === "CHANGELOG.md") enhanceChangelog();

    buildToc();

    if (push) history.pushState({ file }, "", `#${routeFor(file)}`);

    gsap.fromTo(
      content.children,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: .32, stagger: .016, ease: "power2.out" }
    );

    const section = document.querySelector(".section-shell");
    window.scrollTo({ top: section.offsetTop - 70, behavior: "smooth" });
  } catch (err) {
    content.innerHTML = `
      <h1>well, shit.</h1>
      <p>${err.message}.</p>
      <p>If you opened this straight from disk, use a static server. Browsers apparently hate fun.</p>
    `;
  }
}

controls.forEach(control => {
  control.addEventListener("click", event => {
    event.preventDefault();
    loadDoc(control.dataset.doc);
  });
});

menuButton?.addEventListener("click", () => {
  const open = !mobileSheet.classList.contains("open");
  mobileSheet.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.innerHTML = open ? '<i class="ph ph-x"></i>' : '<i class="ph ph-list"></i>';
});

window.addEventListener("popstate", () => loadDoc(fileForRoute(), false));

loadDoc(fileForRoute(), false);

gsap.from(".hero-brandline", { opacity: 0, y: 6, duration: .3 });
gsap.from(".hero h1", { opacity: 0, y: 14, duration: .5, delay: .05, ease: "power3.out" });
gsap.from(".hero-copy", { opacity: 0, y: 10, duration: .38, delay: .12 });
gsap.from(".hero-actions", { opacity: 0, y: 8, duration: .34, delay: .18 });
gsap.from(".hero-facts > div", { opacity: 0, y: 6, duration: .3, stagger: .05, delay: .24 });
