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
  if (location.hash.startsWith("#founders")) return "FOUNDERS.md";
  if (location.hash.startsWith("#changelog")) return "CHANGELOG.md";
  if (location.hash.startsWith("#devlog")) return "DEVLOG.md";
  return "README.md";
};

function slugify(text) {
  return text.toLowerCase().trim()
    .replace(/<[^>]*>/g, "")
    .replace(/[^\w\s.-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/\./g, "-");
}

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

  gsap.to(modal, { opacity: 1, duration: .2, ease: "power2.out" });
  gsap.fromTo(".modal-panel",
    { y: 34 },
    { y: 0, duration: .32, ease: "power3.out" }
  );
}

function closeModal() {
  gsap.to(modal, {
    opacity: 0,
    duration: .18,
    onComplete: () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  });
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});
window.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

function enhanceOverview() {
  const headings = [...content.querySelectorAll("h2")];

  headings.forEach(h2 => {
    const text = h2.textContent.trim();

    if (text === "The loop") {
      const h3s = [];
      let n = h2.nextElementSibling;
      while (n && n.tagName !== "H2") {
        if (n.tagName === "H3") h3s.push(n);
        n = n.nextElementSibling;
      }

      const stack = document.createElement("div");
      stack.className = "story-stack";

      h3s.forEach((h3, index) => {
        const nodes = collectSection(h3, ["H2", "H3"]);
        const card = document.createElement("div");
        card.className = "story-card";
        card.innerHTML = `<span class="story-number">0${index + 1}</span>`;
        nodes.forEach(node => card.appendChild(node.cloneNode(true)));
        stack.appendChild(card);
        nodes.forEach(node => node.remove());
      });

      h2.insertAdjacentElement("afterend", stack);
    }

    if (text === "What can go wrong?") {
      const h3s = [];
      let n = h2.nextElementSibling;
      while (n && n.tagName !== "H2") {
        if (n.tagName === "H3") h3s.push(n);
        n = n.nextElementSibling;
      }

      const grid = document.createElement("div");
      grid.className = "problem-grid";
      h3s.forEach(h3 => {
        const nodes = collectSection(h3, ["H2", "H3"]);
        const card = document.createElement("div");
        card.className = "problem-card";
        nodes.forEach(node => card.appendChild(node.cloneNode(true)));
        grid.appendChild(card);
        nodes.forEach(node => node.remove());
      });
      h2.insertAdjacentElement("afterend", grid);
    }
  });

  const impact = document.createElement("div");
  impact.className = "impact-strip";
  impact.innerHTML = `
    <div class="impact-row"><span>THE AI</span><strong>chooses what people try to do</strong></div>
    <div class="impact-row"><span>THE WORLD</span><strong>decides what actually happens</strong></div>
    <div class="impact-row"><span>THE PEOPLE</span><strong>remember whatever version of that they experienced</strong></div>
  `;
  const firstRule = [...content.querySelectorAll("h2")].find(h => h.textContent.includes("I build the world"));
  if (firstRule) firstRule.insertAdjacentElement("afterend", impact);
}

function enhanceFounders() {
  const h2s = [...content.querySelectorAll("h2")];
  const grid = document.createElement("div");
  grid.className = "founder-grid";

  const founders = h2s.filter(h => h.textContent !== "Before the world");

  founders.forEach((h2, index) => {
    const nodes = collectSection(h2, ["H2"]);
    const firstP = nodes.find(n => n.nodeType === 1 && n.tagName === "P");
    const quote = nodes.find(n => n.nodeType === 1 && n.tagName === "BLOCKQUOTE");

    const tile = document.createElement("button");
    tile.className = "founder-tile";
    tile.innerHTML = `
      <div class="founder-topline">
        <span class="founder-index">FOUNDING ${String(index + 1).padStart(2, "0")}</span>
        <span class="founder-arrow"><i class="ph ph-arrow-up-right"></i></span>
      </div>
      <div>
        <h3 class="founder-name">${h2.textContent}</h3>
        <p class="founder-meta">${firstP ? firstP.textContent : ""}</p>
        <p class="founder-quote">${quote ? quote.textContent.trim() : ""}</p>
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

function eraFor(version) {
  if (version.startsWith("0.5")) return "0.5.x · Technology and engine";
  if (version.startsWith("0.4")) return "0.4.x · Social life";
  if (version.startsWith("0.3")) return "0.3.x · World consequences";
  if (version.startsWith("0.2")) return "0.2.x · Generations";
  if (version.startsWith("0.1")) return "0.1.x · Foundations";
  return "Before Retrace";
}

function enhanceChangelog() {
  const h2s = [...content.querySelectorAll("h2")];
  const title = content.querySelector("h1");
  let insertAfter = title;
  while (insertAfter.nextElementSibling && insertAfter.nextElementSibling.tagName === "P") {
    insertAfter = insertAfter.nextElementSibling;
  }

  let currentEra = null;
  let grid = null;

  h2s.forEach(h2 => {
    const nodes = collectSection(h2, ["H2"]);
    const raw = h2.textContent.trim();
    const version = raw.split("·")[0].trim();
    const titleText = raw.split("·").slice(1).join("·").trim() || raw;
    const era = eraFor(version);

    if (era !== currentEra) {
      currentEra = era;

      const label = document.createElement("div");
      label.className = "era-label";
      label.innerHTML = `<span>${era}</span>`;
      insertAfter.insertAdjacentElement("afterend", label);
      insertAfter = label;

      grid = document.createElement("div");
      grid.className = "release-grid";
      insertAfter.insertAdjacentElement("afterend", grid);
      insertAfter = grid;
    }

    const summaryNode = nodes.find(n => n.nodeType === 1 && n.tagName === "P");
    const tile = document.createElement("button");
    tile.className = "release-tile";
    tile.innerHTML = `
      <div class="release-topline">
        <span class="release-version">${version}</span>
        <span class="release-arrow"><i class="ph ph-arrow-up-right"></i></span>
      </div>
      <h3 class="release-title">${titleText}</h3>
      <p class="release-summary">${summaryNode ? summaryNode.textContent : "Open release notes"}</p>
    `;
    tile.addEventListener("click", () => openModalFromNodes(nodes));
    grid.appendChild(tile);

    nodes.forEach(n => n.remove());
  });
}

function enhanceDevlog() {
  const run = [...content.querySelectorAll("h2")].find(h => h.textContent.includes("Run 001"));
  if (!run) return;

  const nodes = collectSection(run, ["H2"]);
  const card = document.createElement("div");
  card.className = "story-card";
  nodes.forEach(n => card.appendChild(n.cloneNode(true)));
  run.insertAdjacentElement("beforebegin", card);
  nodes.forEach(n => n.remove());
}

function enhanceView(file) {
  content.dataset.view = routeFor(file);
  if (file === "README.md") enhanceOverview();
  if (file === "FOUNDERS.md") enhanceFounders();
  if (file === "CHANGELOG.md") enhanceChangelog();
  if (file === "DEVLOG.md") enhanceDevlog();
}

function buildToc() {
  toc.innerHTML = "";
  const headings = [...content.querySelectorAll("h2")];

  headings.forEach(heading => {
    const id = heading.id || slugify(heading.textContent);
    heading.id = id;
    const link = document.createElement("a");
    link.href = `#${id}`;
    link.textContent = heading.textContent;
    toc.appendChild(link);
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
    enhanceView(file);
    buildToc();

    if (push) history.pushState({ file }, "", `#${routeFor(file)}`);

    gsap.fromTo(
      content.children,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: .38, stagger: .018, ease: "power2.out" }
    );

    gsap.from(".founder-tile, .release-tile, .story-card, .problem-card", {
      opacity: 0,
      y: 10,
      duration: .32,
      stagger: .035,
      delay: .08,
      ease: "power2.out"
    });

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

gsap.from(".hero-mark", { opacity: 0, scale: .92, duration: .45 });
gsap.from(".hero .eyebrow", { opacity: 0, y: 7, duration: .35, delay: .06 });
gsap.from(".hero h1", { opacity: 0, y: 16, duration: .5, delay: .1, ease: "power3.out" });
gsap.from(".hero-copy", { opacity: 0, y: 10, duration: .38, delay: .18 });
gsap.from(".hero-actions", { opacity: 0, y: 8, duration: .35, delay: .24 });
