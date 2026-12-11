/* =====================================================================
   Portfolio BTS SIO SISR — rendu et interactions
   Le contenu vient de js/data.js : pas besoin de modifier ce fichier.
   ===================================================================== */
(() => {
  "use strict";

  const D = PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Index du référentiel : code -> { label, bloc, couleur }
  const COMP = {};
  REFERENTIEL.forEach((b) => b.competences.forEach(([code, label]) => (COMP[code] = { label, bloc: b, couleur: b.couleur })));

  const fullName = `${D.profil.prenom} ${D.profil.nom}`;
  const initials = (D.profil.prenom[0] || "") + (D.profil.nom[0] || "");
  const cleanInitials = initials.replace(/[\[\]]/g, "") || "SIO";

  /* ---------------- Thème ---------------- */
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  else if (matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
  $("#theme-toggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  /* ---------------- Navigation ---------------- */
  const burger = $("#burger"), links = $("#nav-links");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  $$("a", links).forEach((a) => a.addEventListener("click", () => { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

  const nav = $("#nav"), progress = $("#progress");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 10);
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Lien actif selon la section visible
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) $$("a", links).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section").forEach((s) => navObs.observe(s));

  /* ---------------- Hero ---------------- */
  document.title = `${fullName.replace(/[\[\]]/g, "")} — Portfolio BTS SIO SISR`;
  $("#nav-initials").textContent = cleanInitials.toLowerCase();
  $("#hero-name").textContent = fullName;
  $("#hero-pitch").textContent = D.profil.pitch;
  $("#hero-status").innerHTML = `<span class="dot"></span> ${esc(D.profil.statut)}`;
  const cv = $("#cv-link");
  if (D.profil.cv) cv.href = D.profil.cv; else cv.remove();

  // Effet machine à écrire sur les rôles
  (function typer() {
    const el = $("#typed"), roles = D.profil.roles;
    if (reduced) { el.textContent = roles[0]; return; }
    let r = 0, i = 0, del = false;
    (function tick() {
      const word = roles[r];
      el.textContent = word.slice(0, i);
      if (!del && i < word.length) { i++; setTimeout(tick, 55); }
      else if (!del) { del = true; setTimeout(tick, 1800); }
      else if (i > 0) { i--; setTimeout(tick, 25); }
      else { del = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
    })();
  })();

  // Terminal animé
  (function terminal() {
    const el = $("#terminal");
    const user = (D.profil.prenom.replace(/[\[\]]/g, "") || "admin").toLowerCase();
    const host = "srv-portfolio";
    $("#term-title").textContent = `${user}@${host}: ~`;
    const prompt = `<span class="p">${esc(user)}@${host}</span>:<span class="k">~</span>$ `;
    const nbReal = D.realisations.length;
    const tags = [...new Set(D.realisations.flatMap((r) => r.tags))].filter((t) => !t.startsWith("[")).slice(0, 6);
    const script = [
      ["whoami", `${esc(fullName)} — BTS SIO option SISR`],
      ["cat competences.txt", tags.map((t) => "  ✓ " + esc(t)).join("\n")],
      ["ls ~/realisations | wc -l", String(nbReal)],
      ["systemctl status motivation", `<span class="k">● motivation.service — active (running)</span>\n   Since: le premier jour du BTS`],
      ["ping -c 2 jury.bts-sio.fr", `64 bytes from jury: icmp_seq=1 ttl=64 time=0.42 ms\n64 bytes from jury: icmp_seq=2 ttl=64 time=0.39 ms\n<span class="w">--- prêt pour l'épreuve E5 ---</span>`],
    ];
    if (reduced) {
      el.innerHTML = script.map(([c, o]) => `${prompt}<span class="c">${esc(c)}</span>\n<span class="o">${o}</span>`).join("\n") + "\n" + prompt;
      return;
    }
    let html = "", s = 0;
    const render = (extra = "") => { el.innerHTML = html + extra + '<span class="caret">▋</span>'; el.scrollTop = el.scrollHeight; };
    function typeCmd() {
      if (s >= script.length) { setTimeout(() => { html = ""; s = 0; typeCmd(); }, 5000); return; }
      const [cmd, out] = script[s];
      let i = 0;
      html += prompt;
      (function k() {
        render(`<span class="c">${esc(cmd.slice(0, i))}</span>`);
        if (i++ < cmd.length) setTimeout(k, 40 + Math.random() * 50);
        else setTimeout(() => {
          html += `<span class="c">${esc(cmd)}</span>\n<span class="o">${out}</span>\n`;
          render(); s++; setTimeout(typeCmd, 700);
        }, 350);
      })();
    }
    setTimeout(typeCmd, 600);
  })();

  // Fond réseau animé (nœuds reliés)
  (function network() {
    const cv = $("#net-bg"); if (!cv || reduced) return;
    const ctx = cv.getContext("2d");
    let W, H, nodes, raf;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.offsetWidth; H = cv.offsetHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(70, Math.floor((W * H) / 18000));
      nodes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }));
    };
    const color = () => getComputedStyle(root).getPropertyValue("--accent").trim() || "#22d3ee";
    let c = color();
    new MutationObserver(() => (c = color())).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const p of nodes) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      ctx.strokeStyle = c; ctx.fillStyle = c;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 140) { ctx.globalAlpha = (1 - d / 140) * .35; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
      }
      ctx.globalAlpha = .8;
      for (const p of nodes) { ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill(); }
      raf = requestAnimationFrame(draw);
    }
    resize(); draw();
    addEventListener("resize", () => { cancelAnimationFrame(raf); resize(); draw(); });
    // Pause quand le hero n'est plus visible
    new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) draw(); }).observe(cv);
  })();

  /* ---------------- Statistiques ---------------- */
  const allCodes = Object.keys(COMP);
  const covered = new Set(D.realisations.flatMap((r) => r.competences));
  const b1Codes = REFERENTIEL[0].competences.map(([c]) => c);
  const b1Covered = b1Codes.filter((c) => covered.has(c)).length;
  const certOk = D.certifications.filter((c) => c.statut === "ok").length;
  const stats = [
    [D.realisations.length, "", "réalisations documentées"],
    [b1Covered, `/${b1Codes.length}`, "compétences du bloc 1 couvertes"],
    [covered.size, `/${allCodes.length}`, "compétences du référentiel mobilisées"],
    [D.stages.length, "", "stages en entreprise"],
  ];
  $("#stats").innerHTML = stats.map(([n, s, l]) => `<div class="stat"><div class="stat__n"><span data-count="${n}">0</span><small>${s}</small></div><div class="stat__l">${l}</div></div>`).join("");

  /* ---------------- Profil ---------------- */
  $("#avatar").innerHTML = D.profil.photo ? `<img src="${esc(D.profil.photo)}" alt="Photo de ${esc(fullName)}">` : esc(cleanInitials.toUpperCase());
  $("#about").innerHTML = D.profil.apropos.map((p) => `<p>${p}</p>`).join(""); // HTML autorisé (contenu écrit par toi)
  $("#timeline").innerHTML = D.parcours.map((p) => `
    <li class="${p.current ? "current" : ""}">
      <div class="tl__date">${esc(p.date)}</div>
      <div class="tl__title">${esc(p.titre)}</div>
      <div class="tl__place">${esc(p.lieu)}</div>
      ${p.desc ? `<div class="tl__desc">${esc(p.desc)}</div>` : ""}
    </li>`).join("");

  /* ---------------- Compétences ---------------- */
  const lvl = ["", "Notions", "Débutant", "Intermédiaire", "Confirmé", "Avancé"];
  $("#skills").innerHTML = D.competencesTech.map((c) => `
    <article class="skillcard reveal">
      <div class="skillcard__head"><div class="skillcard__icon">${c.icon}</div><h3>${esc(c.cat)}</h3></div>
      ${c.items.map(([n, l]) => `
        <div class="skill">
          <div class="skill__top"><span>${esc(n)}</span><span class="skill__lvl">${lvl[l] || ""}</span></div>
          <div class="bar" role="meter" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${l}" aria-label="${esc(n)}"><i data-w="${l * 20}"></i></div>
        </div>`).join("")}
    </article>`).join("");

  const countFor = (code) => D.realisations.filter((r) => r.competences.includes(code)).length;
  $("#blocs").innerHTML = REFERENTIEL.map((b) => {
    const codes = b.competences.map(([c]) => c);
    const done = codes.filter((c) => covered.has(c)).length;
    const pct = Math.round((done / codes.length) * 100);
    return `
    <article class="bloc reveal" style="--c:${b.couleur}">
      <div class="bloc__tag">${esc(b.court)}</div>
      <h4>${esc(b.nom)}</h4>
      ${b.competences.map(([code, label]) => {
        const n = countFor(code);
        return `<button class="comp" data-comp="${code}"><span class="comp__code">${code}</span><span>${esc(label)}</span><span class="comp__n ${n ? "" : "zero"}" title="${n} réalisation(s)">${n}</span></button>`;
      }).join("")}
      <div class="bloc__bar"><div class="bar"><i data-w="${pct}"></i></div><div class="bloc__pct">${done}/${codes.length} compétences couvertes — ${pct} %</div></div>
    </article>`;
  }).join("");

  // Clic sur une compétence -> filtre les réalisations
  $("#blocs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-comp]"); if (!b) return;
    applyFilter("comp:" + b.dataset.comp);
    $("#realisations").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });

  /* ---------------- Réalisations ---------------- */
  // Badge : draft: true -> EXEMPLE ; draft: "à vérifier" -> À VÉRIFIER
  const badge = (x) => x.draft ? `<span class="draft-badge">${x.draft === true ? "EXEMPLE" : esc(x.draft).toUpperCase()}</span>` : "";
  const compChips = (codes) => codes.map((c) => `<span class="ccode" style="--c:${COMP[c]?.couleur || "var(--muted)"}" title="${esc(COMP[c]?.label || "Code inconnu")}">${esc(c)}</span>`).join("");

  $("#cards").innerHTML = D.realisations.map((r) => `
    <button class="card reveal" data-id="${esc(r.id)}" data-cat="${esc(r.categorie)}" data-comps="${esc(r.competences.join(" "))}" aria-label="Voir le détail : ${esc(r.titre)}">
      ${badge(r)}
      <div class="card__top"><span class="card__icon">${r.icon || "📁"}</span><span class="card__ctx">${esc(r.contexte)} · ${esc(r.periode)}</span></div>
      <h3>${esc(r.titre)}</h3>
      <p>${esc(r.resume)}</p>
      <div class="card__tags">${r.tags.slice(0, 5).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      <div class="card__comps">${compChips(r.competences)}</div>
      <span class="card__more" aria-hidden="true">→</span>
    </button>`).join("");

  const cats = ["Tous", ...D.categories, ...(D.realisations.some((r) => r.contexte.startsWith("Stage")) ? ["Stages"] : [])];
  const catCount = (c) => c === "Tous" ? D.realisations.length : c === "Stages" ? D.realisations.filter((r) => r.contexte.startsWith("Stage")).length : D.realisations.filter((r) => r.categorie === c).length;
  const renderFilters = (active, extra) => {
    $("#filters").innerHTML = cats.map((c) => `<button class="filter ${active === c ? "active" : ""}" data-f="${esc(c)}" role="tab" aria-selected="${active === c}">${esc(c)}<span class="n">${catCount(c)}</span></button>`).join("")
      + (extra ? `<button class="filter active" data-f="Tous" title="Retirer le filtre">${esc(extra)} ✕</button>` : "");
  };
  function applyFilter(f) {
    let fn, extra = null, active = f;
    if (f.startsWith("comp:")) {
      const code = f.slice(5); extra = `Compétence ${code}`; active = null;
      fn = (el) => el.dataset.comps.split(" ").includes(code);
    } else if (f === "Tous") fn = () => true;
    else if (f === "Stages") fn = (el) => D.realisations.find((r) => r.id === el.dataset.id).contexte.startsWith("Stage");
    else fn = (el) => el.dataset.cat === f;
    $$(".card").forEach((el) => { el.classList.toggle("hide", !fn(el)); el.classList.add("in"); });
    renderFilters(active, extra);
  }
  $("#filters").addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (b) applyFilter(b.dataset.f); });
  renderFilters("Tous");

  $("#cards").addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) openProject(c.dataset.id); });

  /* ---------------- Modal ---------------- */
  const modal = $("#modal");
  let lastFocus = null;
  function openProject(id) {
    const r = D.realisations.find((x) => x.id === id); if (!r) return;
    const list = (a) => (a && a.length ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "<p class='muted'>—</p>");
    const table = (head, rows) => `<div class="m__table"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const section = (title, html) => `<div class="m__section"><h4>${title}</h4>${html}</div>`;
    const schema = r.schema && window.SCHEMAS?.[r.schema];
    $("#modal-content").innerHTML = `
      <div class="m__meta"><span class="chip chip--accent">${esc(r.contexte)}</span><span class="chip">${esc(r.periode)}</span><span class="chip">${esc(r.categorie)}</span></div>
      ${r.contexte.startsWith("Stage") && D.stages[0]?.logo ? `<img class="m__logo" src="${esc(D.stages[0].logo)}" alt="Logo ${esc(D.stages[0].entreprise)}">` : ""}
      <h2 class="m__title" id="modal-title">${r.icon || ""} ${esc(r.titre)}</h2>
      ${r.besoin ? `<div class="m__besoin"><span class="m__besoin-k mono">Le besoin</span><p>${esc(r.besoin)}</p></div>` : ""}
      <p class="lead">${esc(r.resume)}</p>
      ${schema ? `<figure class="m__schema">${schema.svg}<figcaption>${esc(schema.legende)}</figcaption></figure>` : ""}
      <div class="m__grid">
        <div class="m__box"><h4>Objectifs</h4>${list(r.objectifs)}</div>
        <div class="m__box"><h4>Environnement technique</h4>${list(r.environnement)}</div>
      </div>
      ${r.termes?.length ? section("Les termes expliqués", `<dl class="m__terms">${r.termes.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>`) : ""}
      ${r.choix?.length ? section("Choix techniques justifiés", table(["Choix", "Pourquoi", "Alternative écartée"], r.choix)) : ""}
      ${r.etapes?.length ? section("Mise en œuvre", `<ol class="steps">${r.etapes.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`) : ""}
      ${r.images?.length ? section("Captures", r.images.map((im) => { const src = im.src || im, cap = im.legende || ""; return `<figure class="m__fig"><a href="${esc(src)}" target="_blank" rel="noopener"><img class="m__img" src="${esc(src)}" alt="${esc(cap || "Capture — " + r.titre)}" loading="lazy"></a>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>`; }).join("")) : ""}
      ${r.tests?.length ? section("Tests et preuves", table(["Test", "Attendu", "Obtenu"], r.tests)) : ""}
      ${r.difficultes?.length ? section("Difficultés rencontrées", table(["Problème", "Analyse et solution"], r.difficultes)) : ""}
      ${r.resultats ? section("Résultats", `<p>${esc(r.resultats)}</p>`) : ""}
      ${r.limites?.length ? section("Limites et améliorations", list(r.limites)) : ""}
      <div class="m__section"><h4>Compétences mobilisées</h4><div class="m__comps">
        ${r.competences.map((c) => `<div class="m__comp">${compChips([c])}<span>${esc(COMP[c]?.label || "")}</span></div>`).join("")}
      </div></div>
      <div class="m__section"><h4>Technologies</h4><div class="card__tags">${r.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>
      ${r.docs?.length ? `<div class="m__section"><h4>Documentation</h4><div class="m__docs">${r.docs.map((d) => `<a class="btn btn--ghost btn--sm" href="${esc(d.url)}" target="_blank" rel="noopener">📄 ${esc(d.label)}</a>`).join("")}</div></div>` : ""}
    `;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $(".modal__panel").scrollTop = 0;
    $(".modal__close").focus();
    history.replaceState(null, "", "#r-" + r.id);
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname + location.search);
    lastFocus?.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") { // piège du focus dans la modale
      const f = $$('a[href], button, [tabindex]:not([tabindex="-1"])', modal);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Lien direct vers une réalisation : index.html#r-ad-ds
  if (location.hash.startsWith("#r-")) setTimeout(() => openProject(location.hash.slice(3)), 300);

  /* ---------------- Tableau de synthèse ---------------- */
  const tip = $("#tooltip");
  function renderSynth(all) {
    const blocs = all ? REFERENTIEL : [REFERENTIEL[0]];
    const cols = blocs.flatMap((b) => b.competences.map(([c], i) => ({ code: c, bloc: b, first: i === 0 })));
    const head1 = `<tr><th rowspan="2">Réalisation</th>${blocs.map((b) => `<th class="group" colspan="${b.competences.length}" style="--c:${b.couleur}">${esc(b.court)}</th>`).join("")}</tr>`;
    const head2 = `<tr>${cols.map((c) => `<th class="${c.first ? "bloc-start" : ""}" style="--c:${c.bloc.couleur}" data-tip="${esc(c.code + " — " + COMP[c.code].label)}">${c.code}</th>`).join("")}</tr>`;
    const body = D.realisations.map((r) => `<tr data-id="${esc(r.id)}"><td><span class="r-title">${esc(r.titre)}</span><span class="r-ctx">${esc(r.contexte)} · ${esc(r.periode)}</span></td>${cols.map((c) =>
      `<td class="${c.first ? "bloc-start" : ""}" style="--c:${c.bloc.couleur}" ${r.competences.includes(c.code) ? `data-tip="${esc(r.titre + " → " + c.code + " : " + COMP[c.code].label)}"><span class="tick">✓</span>` : ">"}</td>`).join("")}</tr>`).join("");
    const foot = `<tr><td>Total</td>${cols.map((c) => `<td class="${c.first ? "bloc-start" : ""}" style="--c:${c.bloc.couleur}">${countFor(c.code)}</td>`).join("")}</tr>`;
    $("#synth").innerHTML = `<thead>${head1}${head2}</thead><tbody>${body}</tbody><tfoot>${foot}</tfoot>`;
  }
  renderSynth(false);
  $("#synth-all").addEventListener("change", (e) => renderSynth(e.target.checked));
  $("#synth").addEventListener("click", (e) => { const tr = e.target.closest("tbody tr"); if (tr) openProject(tr.dataset.id); });
  $("#synth").addEventListener("mousemove", (e) => {
    const t = e.target.closest("[data-tip]");
    if (!t) { tip.hidden = true; return; }
    tip.textContent = t.dataset.tip; tip.hidden = false;
    const x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 10);
    tip.style.left = x + "px"; tip.style.top = e.clientY + 16 + "px";
  });
  $("#synth").addEventListener("mouseleave", () => (tip.hidden = true));
  $("#print-synth").addEventListener("click", () => {
    document.body.classList.add("print-synth");
    print();
    document.body.classList.remove("print-synth");
  });

  /* ---------------- Stages ---------------- */
  $("#stages-list").innerHTML = D.stages.map((s) => `
    <article class="stage reveal">
      ${badge(s)}
      <div class="stage__head">
        <div class="stage__logo${s.logo ? " has-img" : ""}">${s.logo ? `<img src="${esc(s.logo)}" alt="Logo ${esc(s.entreprise)}">` : esc((s.entreprise.replace(/[\[\]]/g, "")[0] || "?").toUpperCase())}</div>
        <div><h3>${esc(s.entreprise)}</h3><div class="stage__sub">${esc(s.secteur)} · ${esc(s.lieu)}</div></div>
      </div>
      <div class="stage__meta"><span class="chip chip--accent">${esc(s.annee)}</span>${s.poste ? `<span class="chip chip--accent">${esc(s.poste)}</span>` : ""}<span class="chip">${esc(s.periode)}</span><span class="chip">${esc(s.duree)}</span>${s.tuteur ? `<span class="chip">Tuteur : ${esc(s.tuteur)}</span>` : ""}</div>
      <ul>${s.missions.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
      <div class="stage__env">${s.environnement.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
    </article>`).join("");

  /* ---------------- Veille ---------------- */
  const V = D.veille;
  $("#veille-title").textContent = V.sujet;
  $("#veille-intro").textContent = V.intro;
  $("#veille-method").innerHTML = `
    <h4>Méthode</h4><p class="muted" style="font-size:.9rem">${esc(V.methode)}</p>
    ${V.outils.length ? `<h4>Outils</h4><ul>${V.outils.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>` : ""}
    ${V.sources.length ? `<h4>Sources</h4><ul>${V.sources.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>` : ""}`;
  const months = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  $("#veille-feed").innerHTML = [...V.articles].sort((a, b) => b.date.localeCompare(a.date)).map((a) => {
    const d = new Date(a.date + "T12:00:00");
    const okDate = !isNaN(d);
    return `
    <article class="article reveal" style="position:relative">
      ${badge(a)}
      <div class="article__date">${okDate ? `<b>${d.getDate()}</b>${months[d.getMonth()]} ${d.getFullYear()}` : esc(a.date)}</div>
      <div>
        <h4>${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.titre)} ↗</a>` : esc(a.titre)}</h4>
        <p>${esc(a.resume)}</p>
        <div class="article__foot"><span class="article__src">${esc(a.source)}</span>${(a.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        ${a.impact ? `<div class="article__impact"><b>Impact pour une organisation :</b> ${esc(a.impact)}</div>` : ""}
      </div>
    </article>`;
  }).join("");

  /* ---------------- Certifications ---------------- */
  if (!D.certifications.length) { $("#certifications").remove(); $('a[href="#certifications"]')?.remove(); }
  else $("#certs").innerHTML = D.certifications.map((c) => `
    <article class="cert reveal">
      ${badge(c)}
      <div class="cert__icon">${c.icon || "🏅"}</div>
      <h3>${esc(c.titre)}</h3>
      <div class="cert__org">${esc(c.org)}${c.date ? " · " + esc(c.date) : ""}</div>
      <span class="cert__status ${c.statut === "ok" ? "ok" : "wip"}">${c.statut === "ok" ? "✓ Obtenue" : "◔ En cours"}</span>
      ${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">Voir l'attestation →</a>` : ""}
    </article>`).join("");

  /* ---------------- Contact ---------------- */
  $("#contact-text").textContent = D.profil.contact || `Je recherche ${D.profil.statut.replace(/^Disponible\s*[—-]\s*/i, "une opportunité : ")}. N'hésitez pas à me contacter.`;
  const cl = [];
  if (D.profil.email) cl.push(`<a href="mailto:${esc(D.profil.email)}">✉️ ${esc(D.profil.email)}</a>`);
  if (D.profil.linkedin) cl.push(`<a href="${esc(D.profil.linkedin)}" target="_blank" rel="noopener">💼 LinkedIn</a>`);
  if (D.profil.github) cl.push(`<a href="${esc(D.profil.github)}" target="_blank" rel="noopener">🐙 GitHub</a>`);
  if (D.profil.cv) cl.push(`<a href="${esc(D.profil.cv)}" download>📄 CV (PDF)</a>`);
  $("#contact-links").innerHTML = cl.join("");
  $("#footer-text").textContent = `© ${new Date().getFullYear()} ${fullName} — BTS SIO option SISR`;

  /* ---------------- Bandeau « exemples restants » ---------------- */
  const drafts = [...D.realisations, ...D.stages, ...D.veille.articles, ...D.certifications].filter((x) => x.draft).length;
  if (drafts) $("#draft-banner").hidden = false;

  /* ---------------- Animations d'apparition ---------------- */
  const animateIn = (el) => {
    el.classList.add("in");
    $$("[data-w]", el).forEach((b) => (b.style.width = b.dataset.w + "%"));
    $$("[data-count]", el).forEach((n) => {
      const target = +n.dataset.count;
      if (reduced || !target) { n.textContent = target; return; }
      const t0 = performance.now();
      (function step(t) { const p = Math.min((t - t0) / 1000, 1); n.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0);
    });
  };
  const revObs = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { animateIn(e.target); revObs.unobserve(e.target); } }), { threshold: .12 });
  $$(".reveal").forEach((el) => revObs.observe(el));
})();
