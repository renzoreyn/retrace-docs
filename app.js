const content = document.getElementById("content");
const toc = document.getElementById("toc-list");
const menuButton = document.getElementById("menu-button");
const mobileSheet = document.getElementById("mobile-sheet");
const controls = [...document.querySelectorAll("[data-doc]")];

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

function wrapSections(selector, className) {
  const headings = [...content.querySelectorAll(selector)];
  headings.forEach(heading => {
    if (heading.closest(`.${className}`)) return;
    const wrap = document.createElement("section");
    wrap.className = className;
    heading.parentNode.insertBefore(wrap, heading);
    let node = heading;
    while (node) {
      const next = node.nextSibling;
      if (node !== heading && node.nodeType === 1 && node.matches(selector)) break;
      if (
        node !== heading &&
        node.nodeType === 1 &&
        heading.tagName === "H3" &&
        (node.tagName === "H2" || node.tagName === "H3")
      ) break;
      if (
        node !== heading &&
        node.nodeType === 1 &&
        heading.tagName === "H2" &&
        node.tagName === "H2"
      ) break;
      wrap.appendChild(node);
      node = next;
    }
  });
}

function enhanceView(file) {
  content.dataset.view = routeFor(file);

  if (file === "FOUNDERS.md") {
    const intro = [...content.children].filter(el => el.tagName === "H1" || el.tagName === "P");
    wrapSections("h2", "founder-card");
  }

  if (file === "CHANGELOG.md") {
    wrapSections("h3", "release-card");

    const eras = [...content.querySelectorAll(":scope > h2")];
    if (eras.length) {
      const jump = document.createElement("div");
      jump.className = "version-jump";

      eras.forEach(h => {
        const id = h.id || slugify(h.textContent);
        h.id = id;
        const a = document.createElement("a");
        a.href = `#${id}`;
        a.textContent = h.textContent.split("·")[0].trim();
        jump.appendChild(a);
      });

      const first = content.querySelector("h1");
      if (first) first.insertAdjacentElement("afterend", jump);
    }
  }
}

function buildToc() {
  toc.innerHTML = "";
  const headings = [...content.querySelectorAll("h2, h3")];

  headings.forEach(heading => {
    const id = heading.id || slugify(heading.textContent);
    heading.id = id;

    const link = document.createElement("a");
    link.href = `#${id}`;
    link.textContent = heading.textContent;
    link.dataset.level = heading.tagName === "H3" ? "3" : "2";
    toc.appendChild(link);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      [...toc.querySelectorAll("a")].forEach(a => a.classList.remove("active"));
      toc.querySelector(`a[href="#${entry.target.id}"]`)?.classList.add("active");
    });
  }, { rootMargin: "-120px 0px -72% 0px" });

  headings.forEach(h => observer.observe(h));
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
      { opacity: 0, y: 9 },
      { opacity: 1, y: 0, duration: .34, stagger: .016, ease: "power2.out" }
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

gsap.from(".hero-mark", { opacity: 0, scale: .92, duration: .45 });
gsap.from(".hero .eyebrow", { opacity: 0, y: 7, duration: .35, delay: .06 });
gsap.from(".hero h1", { opacity: 0, y: 16, duration: .5, delay: .1, ease: "power3.out" });
gsap.from(".hero-copy", { opacity: 0, y: 10, duration: .38, delay: .18 });
gsap.from(".hero-actions", { opacity: 0, y: 8, duration: .35, delay: .24 });
