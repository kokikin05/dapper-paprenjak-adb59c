(() => {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>';

  /* ── static content ── */
  $("brandName").textContent = S.name;
  $("brandZh").textContent = S.nameZh;
  $("heroTag").textContent = S.tagline;
  $("heroPhoto").src = S.heroPhoto;

  $("heroMeta").innerHTML = S.heroMeta.map(esc).join("<br>");

  /* ── equalizer name: each letter is a frequency band, its weight follows that band ── */
  const words = S.name.toUpperCase().split(/\s+/);
  let bi = 0;
  $("eqName").innerHTML = words.map((w) => `<span class="w">${[...w].map((c) => `<span data-b="${bi++}">${esc(c)}</span>`).join("")}</span>`).join("");
  const letters = [...$("eqName").querySelectorAll("[data-b]")];
  const nBands = letters.length, bands = new Array(nBands).fill(0);
  $("year").textContent = new Date().getFullYear();

  /* ── work list ── */
  const mediaLabel = { audio: "Audio", video: "Video", score: "Score", soon: "Media soon" };
  const pad = (n) => String(n).padStart(2, "0");
  $("workList").innerHTML = S.work.map((w, i) => {
    const len = w.tracks ? (w.tracks.length > 1 ? `${w.tracks.length} cues` : w.tracks[0].length) : (w.length || "—");
    const action = (w.type === "audio" && w.tracks.length === 1) ? `<span class="play" aria-hidden="true">${PLAY}</span>`
      : w.type === "soon" ? "" : `<span class="plus" aria-hidden="true">+</span>`;
    const multi = w.tracks && w.tracks.length > 1;
    const tracks = multi ? `<div class="tracks">${w.tracks.map((t, j) =>
      `<button class="track" data-w="${i}" data-t="${j}"><span>▶ ${esc(t.label)}</span><span class="mono">${t.length}</span></button>`).join("")}</div>` : "";
    const video = w.video ? `<video src="${w.video}" controls preload="metadata" playsinline></video>` : "";
    const thumbs = w.scores ? `<div class="thumbs">${w.scores.map((s) =>
      `<button data-zoom="${s}" aria-label="Enlarge score page"><img src="${s}" alt="" loading="lazy"></button>`).join("")}</div>` : "";
    return `<li class="item ${w.type === "soon" ? "soon" : ""}" data-i="${i}" data-cat="${esc(w.category || "")}">
      <button class="row" ${w.type === "soon" ? 'tabindex="-1"' : ""}>
        <span class="mono">${pad(i + 1)}</span>
        <span class="t">${esc(w.title)}</span>
        <span class="k">${esc(w.kind)}</span>
        <span class="mono ${w.type === "soon" ? "tag" : ""}">${mediaLabel[w.type]}</span>
        <span class="mono">${len}</span>
        <span>${action}</span>
      </button>
      ${w.type === "soon" ? "" : `<div class="detail"><span></span><div class="detail-in">
        <div><p>${esc(w.note || "")}</p>${tracks}</div>
        <div>${video}${thumbs}</div>
      </div></div>`}
    </li>`;
  }).join("");

  // type filter: custom dropdown
  const cats = [...new Set(S.work.map((w) => w.category).filter(Boolean))];
  const opts = [{ v: "", label: "All types", n: S.work.length }, ...cats.map((c) => ({ v: c, label: c, n: S.work.filter((w) => w.category === c).length }))];
  const dd = $("dd"), ddBtn = $("ddBtn"), ddMenu = $("ddMenu");
  let ddVal = "", ddActive = 0;
  ddMenu.innerHTML = opts.map((o, i) => `<li role="option" id="dd-${i}" data-i="${i}"><span class="mk" aria-hidden="true"></span><span class="lb">${esc(o.label)}</span><span class="n">${pad(o.n)}</span></li>`).join("");
  const ddItems = [...ddMenu.children];
  function ddRender() {
    const o = opts.find((x) => x.v === ddVal);
    $("ddLabel").textContent = ddVal ? o.label : "All types";
    $("ddCount").textContent = pad(o.n);
    dd.classList.toggle("filtered", !!ddVal);
    ddItems.forEach((li, i) => { li.setAttribute("aria-selected", opts[i].v === ddVal); li.classList.toggle("active", i === ddActive); });
    ddMenu.setAttribute("aria-activedescendant", "dd-" + ddActive);
  }
  function ddOpen(open) {
    dd.classList.toggle("open", open);
    ddBtn.setAttribute("aria-expanded", open);
    if (open) { ddActive = Math.max(0, opts.findIndex((x) => x.v === ddVal)); ddRender(); ddMenu.focus(); }
  }
  function ddPick(i) {
    ddVal = opts[i].v; ddOpen(false); ddRender(); ddBtn.focus();
    document.querySelectorAll("#workList .item").forEach((li) => {
      li.hidden = !!ddVal && S.work[+li.dataset.i].category !== ddVal;
    });
  }
  ddBtn.addEventListener("click", () => ddOpen(!dd.classList.contains("open")));
  ddMenu.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) ddPick(+li.dataset.i); });
  ddMenu.addEventListener("mousemove", (e) => { const li = e.target.closest("li"); if (li && +li.dataset.i !== ddActive) { ddActive = +li.dataset.i; ddRender(); } });
  ddMenu.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") ddActive = Math.min(opts.length - 1, ddActive + 1);
    else if (e.key === "ArrowUp") ddActive = Math.max(0, ddActive - 1);
    else if (e.key === "Home") ddActive = 0;
    else if (e.key === "End") ddActive = opts.length - 1;
    else if (e.key === "Enter" || e.key === " ") return e.preventDefault(), ddPick(ddActive);
    else if (e.key === "Escape" || e.key === "Tab") { ddOpen(false); if (e.key === "Escape") ddBtn.focus(); return; }
    else return;
    e.preventDefault(); ddRender();
  });
  ddBtn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown") { e.preventDefault(); ddOpen(true); } });
  document.addEventListener("click", (e) => { if (!dd.contains(e.target)) ddOpen(false); });
  ddRender();

  $("workList").addEventListener("click", (e) => {
    const zoom = e.target.closest("[data-zoom]");
    if (zoom) return openLightbox(zoom.dataset.zoom);
    const tr = e.target.closest(".track");
    if (tr) return playTrack(+tr.dataset.w, +tr.dataset.t);
    const row = e.target.closest(".row");
    if (!row) return;
    const li = row.parentElement, w = S.work[+li.dataset.i];
    if (w.type === "soon") return;
    const single = w.type === "audio" && w.tracks.length === 1;
    if (single && !e.target.closest(".play")) li.classList.toggle("open");
    if (single) return playTrack(+li.dataset.i, 0);
    li.classList.toggle("open");
    if (!li.classList.contains("open")) li.querySelectorAll("video").forEach((v) => v.pause());
  });

  /* ── scores: typographic index, hover peek, pages open in place under the row ── */
  const workIndex = (title) => S.work.findIndex((w) => w.title === title && w.tracks);
  $("scoreGrid").innerHTML = S.scores.map((s, i) => `<li><button class="srow" data-s="${i}" aria-expanded="false" aria-controls="sd${i}">
    <span class="mono">${pad(i + 1)}</span><b>${esc(s.title)}</b><span class="mono sub">${esc(s.sub)}</span>
    <span class="mono">${s.totalPages || s.pages.length} pp.</span>
    <span class="mono">${s.listen ? '<span class="rec">Rec.</span>' : ""}</span><i class="pm" aria-hidden="true"></i></button>
    <div class="sdrop" id="sd${i}"><div class="sdrop-in">
      <div class="sfoot mono"><span class="scount">Page 1 of ${s.pages.length} shown · ${s.totalPages || s.pages.length} in full score</span>
        <span class="sthumbs">${s.pages.map((src, p) => `<button data-p="${p}" class="${p ? "" : "on"}" aria-label="Page ${p + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("")}</span>
        ${s.listen ? `<button class="slisten" data-s="${i}">▶ Listen</button>` : "<span></span>"}</div>
      <div class="sview"><button class="sarrow mono" data-d="-1" aria-label="Previous page">←</button><img class="spage" src="${s.pages[0]}" alt="${esc(s.title)}, page 1"><button class="sarrow mono" data-d="1" aria-label="Next page">→</button></div>
    </div></div></li>`).join("");
  const scorePage = new Array(S.scores.length).fill(0);
  function showPage(li, p) {
    const i = +li.querySelector(".srow").dataset.s, s = S.scores[i], n = s.pages.length;
    p = (p + n) % n; scorePage[i] = p;
    const img = li.querySelector(".spage"); img.src = s.pages[p]; img.alt = `${s.title}, page ${p + 1}`;
    li.querySelector(".scount").textContent = `Page ${p + 1} of ${n} shown · ${s.totalPages || n} in full score`;
    li.querySelectorAll(".sthumbs button").forEach((b) => b.classList.toggle("on", +b.dataset.p === p));
  }
  const peek = $("peek"), canHover = matchMedia("(hover: hover)").matches;
  $("scoreGrid").addEventListener("mousemove", (e) => {
    const r = e.target.closest(".srow");
    if (!r || !canHover || r.parentNode.classList.contains("open")) return peek.classList.remove("on");
    const src = S.scores[+r.dataset.s].pages[0];
    if (!peek.src.endsWith(src)) peek.src = src;
    peek.classList.add("on");
    peek.style.left = Math.min(innerWidth - 270, e.clientX + 28) + "px";
    peek.style.top = Math.max(70, Math.min(innerHeight - 340, e.clientY - 150)) + "px";
  });
  $("scoreGrid").addEventListener("mouseleave", () => peek.classList.remove("on"));
  $("scoreGrid").addEventListener("click", (e) => {
    const r = e.target.closest(".srow"), li = e.target.closest("li"), ar = e.target.closest(".sarrow"), th = e.target.closest(".sthumbs button"), ls = e.target.closest(".slisten");
    if (r) {
      peek.classList.remove("on");
      const li = r.parentNode, open = !li.classList.contains("open");
      li.classList.toggle("open", open); r.setAttribute("aria-expanded", open);
    } else if (ar) { showPage(li, scorePage[+li.querySelector(".srow").dataset.s] + +ar.dataset.d); }
    else if (th) { showPage(li, +th.dataset.p); }
    else if (ls) { const wi = workIndex(S.scores[+ls.dataset.s].listen); if (wi >= 0) { if (current && current.startsWith(wi + ":")) audio.paused ? audio.play() : audio.pause(); else playTrack(wi, 0); } }
  });
  $("scoreGrid").addEventListener("keydown", (e) => {
    const li = e.target.closest("li.open"); if (!li || !/Arrow(Left|Right)/.test(e.key)) return;
    e.preventDefault(); showPage(li, scorePage[+li.querySelector(".srow").dataset.s] + (e.key === "ArrowLeft" ? -1 : 1));
  });
  let sx = null;
  $("scoreGrid").addEventListener("touchstart", (e) => { if (e.target.closest(".sview")) sx = e.touches[0].clientX; }, { passive: true });
  $("scoreGrid").addEventListener("touchend", (e) => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, li = e.target.closest("li"); sx = null;
    if (li && Math.abs(dx) > 40) showPage(li, scorePage[+li.querySelector(".srow").dataset.s] + (dx < 0 ? 1 : -1));
  });
  const syncSListen = () => document.querySelectorAll(".slisten").forEach((b) => {
    const wi = workIndex(S.scores[+b.dataset.s].listen);
    b.textContent = current && current.startsWith(wi + ":") && !audio.paused ? "❚❚ Pause" : "▶ Listen";
  });

  /* ── about / credits / news / contact ── */
  $("bio").innerHTML = S.bio.map((p) => `<p>${esc(p)}</p>`).join("");
  $("photos").innerHTML = S.photos.map((p) => `<figure class="photo" tabindex="0"><img src="${p}" alt="Vincent Liu performing" loading="lazy"></figure>`).join("");
  // carousel: scroll-snap track with arrow buttons and a counter
  const track = $("photos"), total = S.photos.length;
  const slideW = () => track.firstElementChild.getBoundingClientRect().width + 12;
  const idx = () => Math.round(track.scrollLeft / slideW());
  const go = (i) => track.scrollTo({ left: ((i + total) % total) * slideW(), behavior: "smooth" });
  $("carPrev").addEventListener("click", () => go(idx() - 1));
  $("carNext").addEventListener("click", () => go(idx() + 1));
  $("carCount").textContent = `1 / ${total}`;
  track.addEventListener("scroll", () => { $("carCount").textContent = `${idx() + 1} / ${total}`; }, { passive: true });
  document.querySelectorAll(".photo").forEach((f) => f.addEventListener("click", () => f.classList.toggle("tap")));
  const rows = (list) => list.map((c) => `<tr><td>${esc(c.project)}</td><td>${esc(c.who)}</td><td>${esc(c.role)}</td><td>${esc(c.year)}</td></tr>`).join("");
  $("creditTable").innerHTML = rows(S.credits);
  $("eduTable").innerHTML = rows(S.education);
  $("email").textContent = S.email;
  $("email").href = "mailto:" + S.email;
  $("links").innerHTML = S.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
  $("copyEmail").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(S.email); e.target.textContent = "Copied"; } catch { e.target.textContent = S.email; }
    setTimeout(() => (e.target.textContent = "Copy email"), 1800);
  });

  /* ── lightbox ── */
  const lb = $("lightbox");
  function openLightbox(src) { $("lbImg").src = src; lb.hidden = false; }
  lb.addEventListener("click", () => (lb.hidden = true));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });

  /* ── nav highlight ── */
  const links = [...document.querySelectorAll(".index a")];
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach((s) => io.observe(s));

  /* ── persistent player ── */
  const audio = $("audio"), player = $("player"), canvas = $("wave"), g = canvas.getContext("2d");
  audio.addEventListener("play", syncSListen); audio.addEventListener("pause", syncSListen);
  let current = null, ctx = null, analyser = null, freq = null;
  const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");

  function setupAnalyser() {
    // Live analysis only works when served over http(s); file:// would silence the audio.
    if (ctx || location.protocol === "file:") return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaElementSource(audio);
      analyser = ctx.createAnalyser();
      analyser.fftSize = 512; analyser.smoothingTimeConstant = 0.78;
      src.connect(analyser); analyser.connect(ctx.destination);
      freq = new Uint8Array(analyser.frequencyBinCount);
    } catch { analyser = null; }
  }

  function playTrack(wi, ti) {
    const w = S.work[wi], t = w.tracks[ti];
    const key = wi + ":" + ti;
    document.querySelectorAll("video").forEach((v) => v.pause());
    if (current === key) { audio.paused ? audio.play() : audio.pause(); return; }
    current = key;
    setupAnalyser();
    if (ctx && ctx.state === "suspended") ctx.resume();
    audio.src = t.src;
    audio.play();
    $("npTitle").textContent = w.title + (t.label ? " · " + t.label : "");
    $("npKind").textContent = w.kind;
    player.classList.add("on");
    player.setAttribute("aria-hidden", "false");
    document.querySelectorAll(".item").forEach((li) => li.classList.toggle("playing", +li.dataset.i === wi));
    document.querySelectorAll(".track").forEach((b) => b.classList.toggle("playing", b.dataset.w == wi && b.dataset.t == ti));
  }

  const firstAudio = S.work.findIndex((w) => w.type === "audio");
  $("heroListen").addEventListener("click", () => {
    if (current) { audio.paused ? audio.play() : audio.pause(); } else playTrack(firstAudio, 0);
  });
  const syncListen = () => { $("heroListen").textContent = audio.paused ? "▶ Listen — the name moves with the music" : "❚❚ Pause"; };
  audio.addEventListener("play", syncListen); audio.addEventListener("pause", syncListen);

  $("pp").addEventListener("click", () => (audio.paused ? audio.play() : audio.pause()));
  $("npClose").addEventListener("click", () => {
    audio.pause(); player.classList.remove("on"); player.setAttribute("aria-hidden", "true"); current = null;
    document.querySelectorAll(".item.playing, .track.playing").forEach((el) => el.classList.remove("playing"));
  });
  audio.addEventListener("play", () => player.classList.add("playing"));
  audio.addEventListener("pause", () => player.classList.remove("playing"));
  /* ── listen mode: the player takes the whole screen ── */
  // every playable track, in Work order
  const queue = [];
  S.work.forEach((w, wi) => (w.tracks || []).forEach((t, ti) => queue.push({ wi, ti, key: wi + ":" + ti, title: w.title + (t.label ? " · " + t.label : ""), kind: w.kind, length: t.length })));
  const qPos = () => queue.findIndex((q) => q.key === current);
  const step = (d) => { const q = queue[((qPos() < 0 ? 0 : qPos()) + d + queue.length) % queue.length]; playTrack(q.wi, q.ti); };
  const lm = $("lm");
  $("lmQueue").innerHTML = queue.map((q, i) => `<li><button data-q="${i}"><span class="mono">${pad(i + 1)}</span><b>${esc(q.title)}</b><span class="mono">${q.length}</span></button></li>`).join("");
  function lmSync() {
    const i = qPos(), q = queue[i < 0 ? 0 : i];
    $("lmNo").textContent = `${pad((i < 0 ? 0 : i) + 1)} / ${pad(queue.length)}`;
    $("lmTitle").textContent = q.title; $("lmKind").textContent = q.kind;
    document.querySelectorAll("#lmQueue button").forEach((b) => b.classList.toggle("on", +b.dataset.q === i));
    lm.classList.toggle("playing", !audio.paused);
  }
  let lmReturn = null;
  function openLm() {
    lmReturn = document.activeElement; lm.hidden = false; document.body.style.overflow = "hidden";
    if (!current) playTrack(queue[0].wi, queue[0].ti);
    lmSync(); $("lmPP").focus();
  }
  function closeLm() { lm.hidden = true; document.body.style.overflow = ""; lmReturn && lmReturn.focus(); }
  $("heroLm").addEventListener("click", openLm);
  $("npExpand").addEventListener("click", openLm);
  $("lmClose").addEventListener("click", closeLm);
  $("lmPP").addEventListener("click", () => (audio.paused ? audio.play() : audio.pause()));
  $("lmPrev").addEventListener("click", () => (audio.currentTime > 3 ? (audio.currentTime = 0) : step(-1)));
  $("lmNext").addEventListener("click", () => step(1));
  $("lmQueue").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { const q = queue[+b.dataset.q]; playTrack(q.wi, q.ti); } });
  $("lmProg").addEventListener("click", (e) => { if (!audio.duration) return; const r = e.currentTarget.getBoundingClientRect(); audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration; });
  ["play", "pause", "loadstart"].forEach((ev) => audio.addEventListener(ev, () => { if (!lm.hidden) lmSync(); }));
  document.addEventListener("keydown", (e) => {
    if (lm.hidden) return;
    if (e.key === "Escape") closeLm();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });
  // when a track ends, continue to the next one
  audio.addEventListener("ended", () => { if (qPos() < queue.length - 1) step(1); });
  document.querySelectorAll("video").forEach((v) => v.addEventListener("play", () => audio.pause()));
  canvas.addEventListener("click", (e) => {
    if (!audio.duration) return;
    const r = canvas.getBoundingClientRect();
    audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  });
  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && current && !/INPUT|TEXTAREA|BUTTON|VIDEO/.test(document.activeElement.tagName)) {
      e.preventDefault(); audio.paused ? audio.play() : audio.pause();
    }
  });

  // waveform: mirrored bars; live spectrum when available, gentle idle motion otherwise
  let phase = 0;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function draw() {
    const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== W * dpr) { canvas.width = W * dpr; canvas.height = H * dpr; }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const step = 4, n = Math.floor(W / step), mid = H / 2;
    const prog = audio.duration ? audio.currentTime / audio.duration : 0;
    if (analyser && !audio.paused) analyser.getByteFrequencyData(freq);
    for (let i = 0; i < n; i++) {
      let a;
      if (analyser && freq) {
        // map bars across the useful (lower) part of the spectrum, symmetric from the centre
        // log-spaced bins, bass in the centre fanning out to treble at the edges
        const d = Math.abs(i - n / 2) / (n / 2);
        const bin = Math.min(freq.length - 1, Math.floor(Math.pow(freq.length * 0.6, d)));
        a = Math.pow(freq[bin] / 255, 1.4) * (mid - 2) * (1.15 - d * 0.35);
      } else {
        a = audio.paused ? 0 : Math.abs(Math.sin(i * 0.31 + phase) * Math.sin(i * 0.053 + phase * 0.7)) * (mid - 4);
      }
      a = Math.max(1, a);
      g.fillStyle = i / n < prog ? "#ffffff" : "#5a5a5a";
      g.fillRect(i * step, mid - a, 2, a * 2);
    }
    if (!audio.paused) phase += 0.05;

    // hero name: one band per letter, bass on the left to treble on the right
    const live = !audio.paused;
    for (let k = 0; k < nBands; k++) {
      let v = 0;
      if (live && analyser && freq) {
        const top = freq.length * 0.55;
        const lo = Math.floor(Math.pow(top, k / nBands)), hi = Math.max(lo + 1, Math.floor(Math.pow(top, (k + 1) / nBands)));
        for (let j = lo; j < hi; j++) v += freq[j];
        v = Math.min(1, Math.pow((v / (hi - lo) / 255) * (1 + k * 0.22), 1.5) * 1.5);
      } else if (live) {
        v = Math.abs(Math.sin(phase * (1 + k * 0.17) + k)) * 0.7;
      }
      bands[k] += (v - bands[k]) * 0.35;
    }
    if (!reduceMotion) letters.forEach((el, k) => el.style.setProperty("--w", bands[k].toFixed(3)));
    $("npTime").textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
    if (!lm.hidden) {
      const c = $("lmWave"), lg = c.getContext("2d"), cw = c.clientWidth, ch = c.clientHeight;
      if (c.width !== cw * dpr || c.height !== ch * dpr) { c.width = cw * dpr; c.height = ch * dpr; }
      lg.setTransform(dpr, 0, 0, dpr, 0, 0); lg.clearRect(0, 0, cw, ch);
      const bw = 6, nb = Math.floor(cw / bw), m = ch / 2;
      for (let i = 0; i < nb; i++) {
        let a;
        const d = Math.abs(i - nb / 2) / (nb / 2);
        if (analyser && freq) { const bin = Math.min(freq.length - 1, Math.floor(Math.pow(freq.length * 0.6, d))); a = Math.pow(freq[bin] / 255, 1.3) * m * (1.1 - d * 0.3); }
        else a = audio.paused ? 0 : Math.abs(Math.sin(i * 0.21 + phase) * Math.sin(i * 0.037 + phase * 0.6)) * m * 0.8;
        a = Math.max(1, a);
        lg.fillStyle = i / nb < prog ? "#ffffff" : "#4a4a4a";
        lg.fillRect(i * bw, m - a, 3, a * 2);
      }
      $("lmFill").style.width = (prog * 100).toFixed(2) + "%";
      $("lmTime").textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
