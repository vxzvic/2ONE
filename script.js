/* 2ONE · BSIS 2-1 — interactions. Content lives in data.js. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = (name) => name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 1).concat(name.split(/\s+/).slice(-1).map((w) => w[0])).join("").toUpperCase();

  /* ---------- twinkling starfield ---------- */
  const canvas = $("#starfield");
  const ctx = canvas.getContext("2d");
  let stars = [];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + "px"; canvas.style.height = innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((innerWidth * innerHeight) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 1.3 + 0.2, p: Math.random() * Math.PI * 2, s: Math.random() * 0.02 + 0.005,
      v: Math.random() * 0.08 + 0.02,
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const st of stars) {
      st.p += st.s;
      if (!reduceMotion) { st.y -= st.v; if (st.y < -2) st.y = innerHeight + 2; }
      const a = 0.35 + Math.sin(st.p) * 0.35 + 0.3;
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240,225,255,${a})`; ctx.fill();
    }
    if (Math.random() < 0.004 && !reduceMotion) shootingStar();
    requestAnimationFrame(draw);
  }
  let shooters = [];
  function shootingStar() { shooters.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight * 0.4, l: 0 }); }
  const drawBase = draw;
  function loop() {
    // shooting stars drawn on top of the base frame
    for (const s of shooters) {
      s.l += 14;
      const g = ctx.createLinearGradient(s.x + s.l, s.y + s.l * 0.45, s.x + s.l - 120, s.y + s.l * 0.45 - 54);
      g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(214,184,255,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath();
      ctx.moveTo(s.x + s.l, s.y + s.l * 0.45); ctx.lineTo(s.x + s.l - 120, s.y + s.l * 0.45 - 54); ctx.stroke();
    }
    shooters = shooters.filter((s) => s.l < 700);
    requestAnimationFrame(loop);
  }
  addEventListener("resize", resize);
  resize(); drawBase(); loop();

  /* ---------- nav ---------- */
  const nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { links.classList.remove("open"); toggle.classList.remove("open"); }
  });

  /* ---------- officers ---------- */
  $("#officersGrid").innerHTML = OFFICERS.map((o, i) => `
    <article class="officer glass reveal" data-i="${i}" tabindex="0" role="button" aria-label="View ${esc(o.name)}, ${esc(o.role)}">
      <div class="officer-photo">
        ${o.photo ? `<img src="${esc(o.photo)}" alt="${esc(o.name)}" loading="lazy" />` : `<div class="initials">${esc(initials(o.name))}</div>`}
      </div>
      <h3>${esc(o.name)}</h3>
      <span class="role">${esc(o.role)}</span>
      <span class="officer-more">View profile ›</span>
    </article>`).join("");

  /* officer profile pop-up */
  const prof = $("#profile");
  let pi = 0;
  const showProfile = (i) => {
    pi = (i + OFFICERS.length) % OFFICERS.length;
    const o = OFFICERS[pi], img = o.poster || o.photo;
    $("#profilePoster").innerHTML = img
      ? `<img src="${esc(img)}" alt="${esc(o.name)}, ${esc(o.role)}" />`
      : `<div class="initials big">${esc(initials(o.name))}</div>`;
    $("#profileName").textContent = o.name;
    $("#profileRole").textContent = o.roleFull || o.role;
    $("#profileDuties").innerHTML = (o.duties || []).map((d) => `<li>${esc(d)}</li>`).join("");
  };
  const openProfile = (i) => {
    showProfile(i); prof.classList.add("open"); prof.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; $("#profileClose").focus();
  };
  const closeProfile = () => { prof.classList.remove("open"); prof.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  $("#officersGrid").addEventListener("click", (e) => { const c = e.target.closest(".officer"); if (c) openProfile(+c.dataset.i); });
  $("#officersGrid").addEventListener("keydown", (e) => {
    const c = e.target.closest(".officer"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProfile(+c.dataset.i); }
  });
  $("#profileClose").addEventListener("click", closeProfile);
  $("#profilePrev").addEventListener("click", () => showProfile(pi - 1));
  $("#profileNext").addEventListener("click", () => showProfile(pi + 1));
  prof.addEventListener("click", (e) => { if (e.target === prof) closeProfile(); });
  addEventListener("keydown", (e) => {
    if (!prof.classList.contains("open")) return;
    if (e.key === "Escape") closeProfile();
    if (e.key === "ArrowRight") showProfile(pi + 1);
    if (e.key === "ArrowLeft") showProfile(pi - 1);
  });

  /* mobile carousel: swipe right-to-left, auto-advances when left alone */
  (() => {
    const track = $("#officersGrid"), dotsEl = $("#officerDots");
    const cards = [...track.children];
    const mq = matchMedia("(max-width: 760px)");
    dotsEl.innerHTML = cards.map(() => "<span></span>").join("");
    const dots = [...dotsEl.children];
    const current = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bestD = Infinity;
      cards.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bestD) { bestD = d; best = i; } });
      return best;
    };
    const goTo = (i) => {
      const c = cards[i];
      track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2, behavior: "smooth" });
    };
    const updateDots = () => { const i = current(); dots.forEach((d, j) => d.classList.toggle("active", j === i)); };
    track.addEventListener("scroll", () => requestAnimationFrame(updateDots), { passive: true });
    updateDots();

    let pausedUntil = 0, visible = false;
    const pause = () => { pausedUntil = Date.now() + 6000; };
    ["touchstart", "pointerdown", "wheel"].forEach((ev) => track.addEventListener(ev, pause, { passive: true }));
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 }).observe(track);
    setInterval(() => {
      if (!mq.matches || !visible || reduceMotion || document.hidden || Date.now() < pausedUntil || $("#profile").classList.contains("open")) return;
      goTo((current() + 1) % cards.length);
    }, 3000);
  })();

  /* ---------- memories ---------- */
  const tags = ["All", ...new Set(MEMORIES.map((m) => m.tag))];
  $("#memoryFilters").innerHTML = tags.map((t, i) => `<button class="chip${i ? "" : " active"}" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
  // each item is a path string or { src, poster }; .mp4/.webm/.mov files are videos
  const photosOf = (m) => (m.images && m.images.length ? m.images : m.image ? [m.image] : [])
    .map((it) => (typeof it === "string" ? { src: it } : it));
  const isVideo = (it) => /\.(mp4|webm|mov)$/i.test(it.src);
  const thumbOf = (it) => (isVideo(it) ? it.poster || "" : it.src);
  const countLabel = (items) => {
    const v = items.filter(isVideo).length, p = items.length - v, parts = [];
    if (p) parts.push(`▣ ${p} photo${p > 1 ? "s" : ""}`);
    if (v) parts.push(`► ${v} video${v > 1 ? "s" : ""}`);
    return parts.join(" · ");
  };
  const placeholder = `<div class="placeholder"><div><span>✦</span>Add a photo</div></div>`;
  $("#memoriesGrid").innerHTML = MEMORIES.map((m, i) => {
    const photos = photosOf(m);
    return `
    <article class="memory glass reveal" data-tag="${esc(m.tag)}" data-i="${i}" tabindex="0" role="button" aria-label="Open ${esc(m.title)}">
      <div class="memory-media">
        ${photos.length && thumbOf(photos[0]) ? `<img src="${esc(thumbOf(photos[0]))}" alt="${esc(m.title)}" loading="lazy" />` : placeholder}
        ${photos.length && isVideo(photos[0]) ? `<span class="play-badge"></span>` : ""}
        ${photos.length > 1 || (photos.length && isVideo(photos[0])) ? `<span class="photo-count">${countLabel(photos)}</span>` : ""}
      </div>
      <div class="memory-body">
        <div class="meta"><span>${esc(m.tag)}</span><span>${esc(m.date)}</span></div>
        <h3>${esc(m.title)}</h3>
        <p>${esc(m.caption)}</p>
      </div>
    </article>`;
  }).join("");
  $("#memoryFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip"); if (!btn) return;
    document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
    document.querySelectorAll(".memory").forEach((m) => m.classList.toggle("hidden", btn.dataset.tag !== "All" && m.dataset.tag !== btn.dataset.tag));
  });

  /* lightbox gallery */
  const lb = $("#lightbox");
  let gallery = [], gi = 0, gm = null;
  const showSlide = () => {
    const multi = gallery.length > 1;
    const it = gallery[gi];
    $("#lightboxMedia").innerHTML = !it ? placeholder : isVideo(it)
      ? `<video src="${esc(it.src)}" ${it.poster ? `poster="${esc(it.poster)}"` : ""} controls playsinline preload="metadata"></video>`
      : `<img src="${esc(it.src)}" alt="${esc(gm.title)} photo ${gi + 1}" />`;
    $("#lightboxCaption").textContent = `${gm.title} — ${gm.caption}`;
    $("#lightboxCounter").textContent = multi ? `${gi + 1} / ${gallery.length}` : "";
    $("#lightboxDots").innerHTML = multi ? gallery.map((_, j) => `<span class="${j === gi ? "active" : ""}"></span>`).join("") : "";
    lb.classList.toggle("multi", multi);
    if (multi) [gi + 1, gi - 1].forEach((j) => { const n = gallery[(j + gallery.length) % gallery.length]; if (!isVideo(n)) new Image().src = n.src; });
  };
  const step = (d) => { if (gallery.length < 2) return; gi = (gi + d + gallery.length) % gallery.length; showSlide(); };
  const openLb = (i) => {
    gm = MEMORIES[i]; gallery = photosOf(gm); gi = 0; showSlide();
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
  };
  const closeLb = () => { $("#lightboxMedia").innerHTML = ""; lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  $("#memoriesGrid").addEventListener("click", (e) => { const c = e.target.closest(".memory"); if (c) openLb(c.dataset.i); });
  $("#memoriesGrid").addEventListener("keydown", (e) => {
    const c = e.target.closest(".memory"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLb(c.dataset.i); }
  });
  $("#lightboxClose").addEventListener("click", closeLb);
  $("#lightboxPrev").addEventListener("click", () => step(-1));
  $("#lightboxNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  let tx = null;
  // swipes on a video are left to its own controls (e.g. dragging the progress bar)
  $("#lightboxMedia").addEventListener("touchstart", (e) => { tx = e.target.closest("video") ? null : e.touches[0].clientX; }, { passive: true });
  $("#lightboxMedia").addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  });

  /* ---------- accomplishments ---------- */
  $("#timeline").innerHTML = ACCOMPLISHMENTS.map((a) => `
    <div class="tl-item reveal">
      <div class="tl-dot">${esc(a.icon)}</div>
      <div class="tl-card glass">
        <span class="date">${esc(a.date)}</span>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
      </div>
    </div>`).join("");

  /* ---------- events + graduation countdown ---------- */
  const now = new Date();
  const parsed = EVENTS.map((e) => ({ ...e, d: new Date(e.date + "T00:00:00") })).sort((a, b) => a.d - b.d);
  $("#eventsGrid").innerHTML = parsed.map((e) => `
    <article class="event glass reveal${e.d < now ? " past" : ""}">
      <div class="event-date"><b>${e.d.getDate()}</b><small>${e.d.toLocaleString("en", { month: "short" })}</small></div>
      <div>
        <h3>${esc(e.title)}</h3>
        <span class="place">📍 ${esc(e.place)} · ${e.d.getFullYear()}</span>
        <p>${esc(e.desc)}</p>
      </div>
    </article>`).join("");
  $("#eventsGrid").hidden = !parsed.length;

  const cd = $("#countdown");
  const grad = new Date(`${GRADUATION.date}T${GRADUATION.time || "00:00"}:00+08:00`); // Philippine time
  const gradLabel = grad.toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric", timeZone: "Asia/Manila" });
  cd.innerHTML = `<p class="eyebrow">Countdown to graduation</p><h3>${esc(GRADUATION.title)}</h3>
    <div class="cd-units" id="cdUnits"></div><p class="cd-date">🎓 ${esc(gradLabel)}</p>`;
  const units = [["Days", 864e5], ["Hours", 36e5], ["Minutes", 6e4], ["Seconds", 1e3]];
  const tick = () => {
    let rem = grad - new Date();
    if (rem <= 0) {
      cd.innerHTML = `<p class="eyebrow">Mission complete</p><h3>Congratulations, 2ONE Class of 2029! 🎓✦</h3>`;
      clearInterval(timer); return;
    }
    $("#cdUnits").innerHTML = units.map(([label, ms]) => {
      const v = Math.floor(rem / ms); rem -= v * ms;
      return `<div class="cd-unit"><b>${String(v).padStart(2, "0")}</b><small>${label}</small></div>`;
    }).join("");
  };
  const timer = setInterval(tick, 1000); tick();

  /* ---------- freedom wall ---------- */
  const KEY = "2one-wall";
  const seed = [{ name: "2ONE", msg: "Welcome to our galaxy! Leave a message for the section ✦", t: Date.now(), seed: true }];
  let notes;
  try { notes = JSON.parse(localStorage.getItem(KEY)) || seed; } catch { notes = seed; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch {} };
  function renderNotes() {
    $("#wallNotes").innerHTML = notes.slice().reverse().map((n, ri) => {
      const i = notes.length - 1 - ri;
      return `<div class="note glass"><p>${esc(n.msg)}</p><footer><span>— ${esc(n.name || "Anonymous")}</span>${n.seed ? "" : `<button data-del="${i}" aria-label="Delete note">remove</button>`}</footer></div>`;
    }).join("");
  }
  renderNotes();
  const msg = $("#wallMsg");
  msg.addEventListener("input", () => ($("#charCount").textContent = `${msg.value.length} / 280`));
  $("#wallForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = msg.value.trim(); if (!text) return;
    notes.push({ name: $("#wallName").value.trim(), msg: text, t: Date.now() });
    save(); renderNotes(); e.target.reset(); $("#charCount").textContent = "0 / 280";
  });
  $("#wallNotes").addEventListener("click", (e) => {
    const i = e.target.dataset.del; if (i === undefined) return;
    notes.splice(Number(i), 1); save(); renderNotes();
  });

  /* ---------- reveal on scroll + counters + active nav ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("visible");
      en.target.querySelectorAll("[data-count]").forEach((el) => {
        const target = +el.dataset.count; let n = 0;
        const step = () => { n++; el.textContent = n; if (n < target) setTimeout(step, 120); };
        step();
      });
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 0.08}s`; io.observe(el); });

  const sections = [...document.querySelectorAll("main section[id]")];
  const navIo = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) document.querySelectorAll(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => navIo.observe(s));
})();
