/* =========================================================
   Omikron-World — configuration et comportements
   ========================================================= */

/* ---- À REMPLIR : tous les liens du site sont centralisés ici ----
   Laisser une chaîne vide tant que le lien n'existe pas :
   les boutons concernés s'affichent alors grisés (« Bientôt »). */
const CONFIG = {
  github:   "https://github.com/de-seingalt/omikron-world-project",
  sponsors: "",   // ex. "https://github.com/sponsors/pseudo"
  contact:  "",   // adresse e-mail de contact (vide = lien vers GitHub Discussions)

  // Builds de test. Vide = cherché automatiquement dans la dernière release GitHub
  // (fichier .x86_64 / .AppImage / « linux » ; .exe / « windows » ; .apk), sinon grisé.
  downloads: { linux: "", windows: "", android: "" },

  // Jauge de soutien mensuel, à mettre à jour à la main (en euros)
  goal: { current: 0, target: 200 },
};

// Dérivés automatiquement de l'adresse GitHub : forum (Discussions), tickets, releases
const GH = CONFIG.github.replace(/\/$/, "");
const REPO = (GH.match(/github\.com\/([^/]+\/[^/]+)/) || [])[1] || "";

const fr = () => document.documentElement.lang === "fr";

/* ---- Langue : FR / EN, mémorisée, détectée au premier passage ---- */
(function initLang() {
  const root = document.documentElement;
  const saved = localStorage.getItem("lang");
  const guess = (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
  // Titre d'onglet et description selon la langue (le HTML contient la version française)
  const META = {
    fr: {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
    },
    en: {
      title: "Omikron-World · the free remake of Omikron: The Nomad Soul",
      description: "Omikron-World is a free, open-source fan remake of Omikron: The Nomad Soul (1999). Rewritten with the Godot engine, built for online multiplayer, with LLM-driven NPCs and the original low-poly style. Free to play.",
    },
  };
  const setLang = (lang) => {
    root.lang = lang;
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", META[lang].description);
  };
  setLang(saved || guess);

  document.querySelector(".lang")?.addEventListener("click", () => {
    setLang(root.lang === "fr" ? "en" : "fr");
    localStorage.setItem("lang", root.lang);
  });
})();

/* ---- Liens centralisés ---- */
const LINKS = {
  github: GH,
  sponsors: CONFIG.sponsors,
  contact: CONFIG.contact ? "mailto:" + CONFIG.contact : GH && GH + "/discussions",
  discussions: GH && GH + "/discussions",
  issues: GH && GH + "/issues",
  "dl-linux": CONFIG.downloads.linux,
  "dl-windows": CONFIG.downloads.windows,
  "dl-android": CONFIG.downloads.android,
};

function applyLinks() {
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = LINKS[a.dataset.link];
    a.classList.toggle("is-pending", !url);
    if (url) {
      a.href = url;
      if (!url.startsWith("mailto:")) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      a.removeAttribute("aria-disabled");
      a.removeAttribute("title");
    } else {
      a.href = "#";
      a.setAttribute("aria-disabled", "true");
      a.title = fr() ? "Bientôt disponible" : "Coming soon";
    }
  });
}
document.addEventListener("click", (e) => {
  if (e.target.closest(".is-pending")) e.preventDefault();
});
applyLinks();

/* ---- Builds de test : dernière release GitHub ---- */
(async function initDownloads() {
  const d = CONFIG.downloads;
  if (!REPO || (d.linux && d.windows && d.android)) return;
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`);
    if (!res.ok) return;
    const rel = await res.json();
    const find = (re) => rel.assets?.find((a) => re.test(a.name))?.browser_download_url || "";
    LINKS["dl-linux"] ||= find(/linux|\.x86_64$|\.appimage$/i);
    LINKS["dl-windows"] ||= find(/windows|win64|\.exe$/i);
    LINKS["dl-android"] ||= find(/android|\.apk$/i);
    applyLinks();
    if (rel.tag_name) document.getElementById("dl-version").textContent = rel.tag_name;
  } catch {
    /* pas de release ou hors ligne : boutons grisés */
  }
})();

/* ---- Jauge de soutien ---- */
(function initGoal() {
  const { current, target } = CONFIG.goal;
  const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
  document.getElementById("goal-current").textContent = `${current} €`;
  document.getElementById("goal-target").textContent = `${target} €`;
  document.querySelector(".goal")?.setAttribute("aria-valuenow", String(pct));
  const bar = document.querySelector(".goal-bar");
  if (bar) requestAnimationFrame(() => (bar.style.width = pct + "%"));
})();

/* ---- Derniers commits depuis l'API publique GitHub ---- */
(async function initCommits() {
  if (!REPO) return;
  const list = document.getElementById("commits");
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/commits?per_page=6`);
    if (!res.ok) return;
    const commits = await res.json();
    if (!commits.length) return;
    list.replaceChildren(
      ...commits.map((c) => {
        const li = document.createElement("li");
        const date = new Date(c.commit.author.date);
        const time = document.createElement("time");
        time.dateTime = date.toISOString();
        time.textContent = date.toLocaleDateString(document.documentElement.lang, {
          day: "2-digit", month: "short", year: "numeric",
        });
        const a = document.createElement("a");
        a.href = c.html_url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = c.commit.message.split("\n")[0];
        li.append(time, a);
        return li;
      })
    );
  } catch {
    /* hors ligne ou quota API atteint : on garde le message par défaut */
  }
})();

/* ---- Captures : image provisoire si absente, visionneuse plein écran ---- */
const PLACEHOLDER = "assets/img/wip/placeholder.svg";

function prepareShot(img) {
  const fallback = () => {
    if (img.src.endsWith(PLACEHOLDER)) return;
    img.src = PLACEHOLDER;
    img.classList.add("is-placeholder");
    img.removeAttribute("tabindex");
    img.removeAttribute("role");
  };
  img.addEventListener("error", fallback);
  if (img.complete && img.naturalWidth === 0) fallback();
  if (!img.classList.contains("is-placeholder")) {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
  }
}
document.querySelectorAll("img.zoomable").forEach(prepareShot);

const lightbox = document.getElementById("lightbox");
function openShot(img) {
  if (!lightbox || img.classList.contains("is-placeholder")) return;
  const big = lightbox.querySelector("img");
  big.src = img.currentSrc || img.src;
  big.alt = img.alt;
  lightbox.showModal();
}
document.addEventListener("click", (e) => {
  const img = e.target.closest("img.zoomable");
  if (img) openShot(img);
});
document.addEventListener("keydown", (e) => {
  const img = e.target.closest?.("img.zoomable");
  if (img && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    openShot(img);
  }
});
lightbox?.addEventListener("click", () => lightbox.close());

/* ---- Feuille de route : points clés de la phase choisie ---- */
(function initRoadmap() {
  const panel = document.getElementById("phase-detail");
  const buttons = [...document.querySelectorAll(".phase")];
  if (!panel || !buttons.length) return;

  const VISIBLE = 3; // points affichés avant le bouton « plus anciens »
  const STATUTS = {
    "fait": ["Fait", "Done"],
    "en-cours": ["En cours", "In progress"],
    "a-venir": ["À venir", "Planned"],
  };
  const bi = (tag, frText, enText, cls = "") => {
    const frag = document.createDocumentFragment();
    [["fr", frText], ["en", enText]].forEach(([l, text]) => {
      const el = document.createElement(tag);
      el.dataset.l = l;
      if (cls) el.className = cls;
      el.textContent = text ?? "";
      frag.append(el);
    });
    return frag;
  };

  function show(btn) {
    const idx = btn.dataset.phase;
    const points = (window.ROADMAP || {})[idx] || [];
    buttons.forEach((b) => {
      b.setAttribute("aria-expanded", String(b === btn));
      b.closest("li").classList.toggle("is-open", b === btn);
    });

    const head = document.createElement("div");
    head.className = "phase-detail-head";
    const step = document.createElement("span");
    step.className = "step";
    step.textContent = `Phase ${idx}`;
    const title = document.createElement("h3");
    title.innerHTML = btn.querySelector(".phase-title").innerHTML;
    head.append(step, title);

    let body;
    if (!points.length) {
      body = document.createElement("p");
      body.className = "muted";
      body.append(bi("span",
        "Les points clés de cette phase seront publiés au fil de l'avancement.",
        "Key points for this phase will be published as work progresses."));
    } else {
      body = document.createElement("div");
      const list = document.createElement("ol");
      list.className = "milestones";
      // Du plus récent au plus ancien
      // (à date égale, le dernier écrit dans roadmap.js passe en premier)
      const sorted = points
        .map((pt, i) => [pt, i])
        .sort(([a, i], [b, j]) => (b.date || "").localeCompare(a.date || "") || j - i)
        .map(([pt]) => pt);
      sorted.forEach((pt, i) => {
        const li = document.createElement("li");
        li.className = `milestone is-${pt.statut || "a-venir"}`;
        if (i >= VISIBLE) li.classList.add("is-older");
        const img = document.createElement("img");
        img.className = "milestone-shot zoomable";
        img.src = pt.image || PLACEHOLDER;
        img.alt = pt.fr?.titre || "";
        img.loading = "lazy";
        prepareShot(img);
        const text = document.createElement("div");
        text.className = "milestone-text";
        const [sFr, sEn] = STATUTS[pt.statut] || STATUTS["a-venir"];
        const status = document.createElement("p");
        status.className = "milestone-status";
        status.append(bi("span", sFr, sEn));
        if (pt.date) {
          const [y, m] = pt.date.split("-").map(Number);
          const d = new Date(y, (m || 1) - 1, 1);
          const time = document.createElement("time");
          time.className = "milestone-date";
          time.dateTime = pt.date;
          time.append(bi("span",
            d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" }),
            d.toLocaleDateString("en-US", { month: "long", year: "numeric" })));
          status.append(time);
        }
        text.append(status, bi("h4", pt.fr?.titre, pt.en?.titre), bi("p", pt.fr?.texte, pt.en?.texte));
        li.append(img, text);
        list.append(li);
      });
      body.append(list);

      const older = sorted.length - VISIBLE;
      if (older > 0) {
        const more = document.createElement("button");
        more.type = "button";
        more.className = "milestones-more";
        more.setAttribute("aria-expanded", "false");
        const label = (open) => {
          more.replaceChildren(open
            ? bi("span", "Masquer les étapes précédentes", "Hide earlier milestones")
            : bi("span", `Afficher ${older} étape${older > 1 ? "s" : ""} précédente${older > 1 ? "s" : ""}`,
                         `Show ${older} earlier milestone${older > 1 ? "s" : ""}`));
        };
        label(false);
        more.addEventListener("click", () => {
          const open = list.classList.toggle("show-older");
          more.setAttribute("aria-expanded", String(open));
          label(open);
          if (!open) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
        body.append(more);
      }
    }
    panel.replaceChildren(head, body);
    panel.hidden = false;
  }

  buttons.forEach((b) => b.addEventListener("click", () => show(b)));
  // Ouvre la phase en cours par défaut
  show(document.querySelector(".roadmap .is-current .phase") || buttons[0]);
})();
