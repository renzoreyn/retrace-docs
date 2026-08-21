const content = document.getElementById("content");
const toc = document.getElementById("toc-list");
const menuButton = document.getElementById("menu-button");
const mobileSheet = document.getElementById("mobile-sheet");
const controls = [...document.querySelectorAll("[data-doc]")];

marked.setOptions({ gfm: true, breaks: false });

const routeFor = (file) => ({
  "README.md": "readme",
  "CHANGELOG.md": "changelog",
  "DEVLOG.md": "devlog"
}[file] || "readme");

const fileForRoute = () => {
  if (location.hash === "#changelog") return "CHANGELOG.md";
  if (location.hash === "#devlog") return "DEVLOG.md";
  return "README.md";
};

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/<[^>]*>/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function setActive(file) {
  controls.forEach(el => el.classList.toggle("active", el.dataset.doc === file));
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
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.innerHTML = '<i class="ph ph-list"></i>';

  content.innerHTML = `
    <div class="loading">
      <span></span><span></span><span></span>
    </div>
  `;

  try {
    const response = await fetch(`./${file}?v=${Date.now()}`);
    if (!response.ok) throw new Error(`could not load ${file}`);

    const markdown = await response.text();
    content.innerHTML = marked.parse(markdown);
    buildToc();

    if (push) {
      history.pushState({ file }, "", `#${routeFor(file)}`);
    }

    gsap.fromTo(
      content.children,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: .38, stagger: .018, ease: "power2.out" }
    );

    window.scrollTo({ top: document.querySelector(".section-shell").offsetTop - 70, behavior: "smooth" });
  } catch (err) {
    content.innerHTML = `
      <h1>well, shit.</h1>
      <p>${err.message}.</p>
      <p>If you're opening this straight from disk, use any static server. Browsers hate local fetches because apparently joy is illegal.</p>
    `;
  }
}

controls.forEach(control => {
  control.addEventListener("click", event => {
    event.preventDefault();
    loadDoc(control.dataset.doc);
  });
});

menuButton.addEventListener("click", () => {
  const open = !mobileSheet.classList.contains("open");
  mobileSheet.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.innerHTML = open
    ? '<i class="ph ph-x"></i>'
    : '<i class="ph ph-list"></i>';

  if (open) {
    gsap.fromTo(
      ".sheet-item",
      { opacity: 0, y: -5 },
      { opacity: 1, y: 0, duration: .25, stagger: .035, ease: "power2.out" }
    );
  }
});

window.addEventListener("popstate", () => loadDoc(fileForRoute(), false));

loadDoc(fileForRoute(), false);

gsap.from(".hero-mark", { opacity: 0, scale: .9, duration: .5, ease: "power2.out" });
gsap.from(".hero .eyebrow", { opacity: 0, y: 8, duration: .4, delay: .08 });
gsap.from(".hero h1", { opacity: 0, y: 18, duration: .58, delay: .12, ease: "power3.out" });
gsap.from(".hero-copy", { opacity: 0, y: 12, duration: .45, delay: .2 });
gsap.from(".hero-meta > div", { opacity: 0, y: 8, duration: .35, stagger: .06, delay: .28 });
