{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const S = window.SITE, still = matchMedia("(prefers-reduced-motion:reduce)");
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const idOf = c => c.id || c.slug, all = GROUPS.flatMap(g => g.classes);
  $$("[data-name]").forEach(e => e.textContent = S.name); document.title = S.name;

  // Menu
  const nav = $("#nav"), burger = $(".burger");
  nav.innerHTML = GROUPS.map(g => `<div class="drop"><button aria-expanded="false">${g.title}<i aria-hidden="true">▾</i></button><ul>
    <li><a href="#${g.id}">All ${g.title.toLowerCase()}</a></li>${g.classes.map(c => `<li><a href="#${idOf(c)}">${c.name}</a></li>`).join("")}</ul></div>`).join("")
    + `<a href="#classes">Individual and group</a><a href="#contact">Contact</a><button class="btn" data-enquire>Enquire</button>`;
  const closeDrops = x => $$(".drop>button").forEach(b => b !== x && b.setAttribute("aria-expanded", "false"));
  const closeNav = () => { closeDrops(); nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.onclick = () => burger.setAttribute("aria-expanded", nav.classList.toggle("open"));
  nav.onclick = e => { const b = e.target.closest(".drop>button"); if (b) { closeDrops(b); b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true"); } else if (e.target.closest("a,.btn")) closeNav(); };
  document.addEventListener("click", e => e.target.closest(".top") || closeNav());
  document.addEventListener("keydown", e => e.key === "Escape" && closeNav());

  // Categories
  const pacer = `<div class="pacer"><div class="pacer-c"><span aria-live="polite">Ready</span></div><div><label for="rhythm">Rhythm</label><select id="rhythm">
    <option value="4,0,4,0">Even breath: in 4, out 4</option><option value="4,0,6,0">Longer exhale: in 4, out 6</option><option value="4,4,4,4">Box breath: 4, 4, 4, 4</option></select><button class="btn" id="pace">Start</button></div></div>`;
  $("#groups").innerHTML = GROUPS.map(g => `<section class="group" id="${g.id}"><div class="group-head"><h2>${g.title}</h2><p>${g.intro}</p></div>${g.classes.map(c => `
    <article class="class" id="${idOf(c)}"><div class="class-body"><div class="figure" data-fig="${c.slug}">${figureSVG()}</div><div>
      <h3>${c.name}</h3><p class="hindi" lang="hi">${c.hindi}</p><p>${c.text}</p><ul>${c.points.map(p => `<li>${p}</li>`).join("")}</ul>${c.pacer ? pacer : ""}
      <button class="link" data-enquire data-class="${c.name}">Enquire about ${c.name}</button></div></div>${strip(c)}</article>`).join("")}</section>`).join("");
  $$("[data-fig]").forEach(e => startFigure(e, e.dataset.fig));

  // Photo strips: 50 spaces each, drifting sideways. Swipe, drag or use the buttons.
  function strip(c) {
    const have = (PHOTOS[c.slug] || []).slice(0, 50), n = S.showEmptyPhotoSpaces ? 50 : have.length;
    if (!n) return "";
    const one = dup => Array.from({ length: n }, (_, i) => have[i]
      ? `<button class="shot" ${dup ? 'tabindex="-1" aria-hidden="true"' : `aria-label="Open ${c.name} photo ${i+1}"`}><img loading="lazy" alt="" src="photos/${c.slug}/${encodeURIComponent(have[i])}"></button>`
      : `<div class="shot" aria-hidden="true">Photo ${i+1}</div>`).join("");
    return `<div class="strip-wrap"><div class="strip" role="region" aria-label="${c.name} photos" tabindex="0">${one(0)}${n > 7 ? one(1) : ""}</div>
      <div class="strip-ctl"><button data-go="-1" aria-label="Previous photos"><span aria-hidden="true">❮</span></button><button data-pause aria-label="Pause photos"></button><button data-go="1" aria-label="Next photos"><span aria-hidden="true">❯</span></button></div></div>`;
  }
  const strips = $$(".strip-wrap").map((w, i) => {
    const el = $(".strip", w), o = { el, dir: i % 2 ? -1 : 1, on: false, hold: 0, stop: still.matches, x: 0 }, btn = $("[data-pause]", w);
    const wrap = o.wrap = () => { const kids = el.children, m = kids.length / 2; return kids.length > 14 ? kids[m].offsetLeft - kids[0].offsetLeft : 0; };
    const show = () => { btn.innerHTML = `<span class="${o.stop ? "ic-play" : "ic-pause"}" aria-hidden="true"></span>`; btn.setAttribute("aria-label", o.stop ? "Play photos" : "Pause photos"); };
    show();
    const hold = ms => o.hold = performance.now() + ms;
    el.addEventListener("pointerenter", e => e.pointerType === "mouse" && hold(1e9));
    el.addEventListener("pointerleave", () => hold(300));
    el.addEventListener("touchstart", () => hold(1e9), { passive: true });
    el.addEventListener("touchend", () => hold(2500), { passive: true });
    el.addEventListener("focusin", () => hold(1e9)); el.addEventListener("focusout", () => hold(300));
    w.addEventListener("click", e => {
      const go = e.target.closest("[data-go]"), img = e.target.closest(".shot")?.querySelector("img");
      if (go) { hold(2500); const d = go.dataset.go * el.clientWidth * .7, W = wrap(); if (W && el.scrollLeft + d < 0) el.scrollLeft += W; el.scrollBy({ left: d, behavior: still.matches ? "auto" : "smooth" }); }
      else if (e.target.closest("[data-pause]")) { o.stop = !o.stop; show(); }
      else if (img) { $("#viewer img").src = img.src; $("#viewer").showModal(); }
    });
    return o;
  });
  const near = new IntersectionObserver(es => es.forEach(e => strips.find(s => s.el === e.target).on = e.isIntersecting));
  strips.forEach(s => near.observe(s.el));
  let last = 0;
  const drift = now => {
    const dt = Math.min(50, now - last); last = now;
    for (const s of strips) if (s.on && !s.stop && now > s.hold) {
      const W = s.wrap(); if (!W) continue;
      if (Math.abs(s.x - s.el.scrollLeft) > 2) s.x = s.el.scrollLeft;
      s.x += s.dir * dt * .035; if (s.x >= W) s.x -= W; if (s.x < 0) s.x += W;
      s.el.scrollLeft = s.x;
    }
    requestAnimationFrame(drift);
  };
  requestAnimationFrame(drift);

  // Breathing timer
  { const c = $(".pacer-c"), say = $("span", c), b = $("#pace"), sel = $("#rhythm"); let t;
    const stop = () => { clearTimeout(t); t = 0; b.textContent = "Start"; say.textContent = "Ready"; c.style.setProperty("--t", ".6s"); c.style.setProperty("--s", .55); };
    const step = i => { const n = +sel.value.split(",")[i % 4]; if (!n) return step(i + 1);
      say.textContent = ["Breathe in", "Hold", "Breathe out", "Hold"][i % 4]; c.style.setProperty("--t", n + "s"); if (i % 2 === 0) c.style.setProperty("--s", i % 4 ? .55 : 1); t = setTimeout(step, n * 1000, i + 1); };
    b.onclick = () => t ? stop() : (b.textContent = "Stop", step(0)); sel.onchange = stop; }

  // Contact details and social links, from js/config.js
  const web = u => /^https:\/\//.test(u) ? u : "";
  $("#details").innerHTML = [["Phone", S.phone, "tel:" + S.phone.replace(/[^\d+]/g, "")], ["Email", S.email, "mailto:" + S.email], ["Address", S.address]]
    .map(([k, v, h]) => `<dt>${k}</dt><dd>${v ? (h ? `<a href="${esc(h)}">${esc(v)}</a>` : esc(v)) : '<span class="pending">To be added</span>'}</dd>`).join("");
  const wa = S.whatsapp.replace(/\D/g, "");
  $("#social").innerHTML = [["WhatsApp", "whatsapp", wa && "https://wa.me/" + wa], ["Instagram", "instagram", web(S.instagram)], ["YouTube", "youtube", web(S.youtube)], ["Facebook", "facebook", web(S.facebook)]]
    .map(([n, i, u]) => { const x = `<i class="fa-brands fa-${i}" aria-hidden="true"></i>${n}`; return `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${x}</a>` : `<span class="pending">${x} (to be added)</span>`}</li>`; }).join("");

  // Enquiry pop-up
  const dlg = $("#enquiry"), form = $("#eq-form"), status = $(".status");
  $("#eq-class").innerHTML = ["Not sure yet", ...all.map(c => c.name)].map(n => `<option>${n}</option>`).join("");
  $$("dialog").forEach(d => { $(".close", d).onclick = () => d.close(); d.addEventListener("click", e => e.target === d && d.close()); });
  document.addEventListener("click", e => { const b = e.target.closest("[data-enquire]"); if (!b) return;
    if (b.dataset.class) $("#eq-class").value = b.dataset.class; if (b.dataset.format) $("#eq-format").value = b.dataset.format; status.textContent = ""; dlg.showModal(); });
  form.onsubmit = async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form)), btn = $(".btn", form);
    for (const k in d) d[k] = d[k].trim();
    if (!d.name || d.phone.length < 6) { status.textContent = "Please enter your name and phone number."; return; }
    if (S.supabaseUrl && S.supabaseKey) {
      btn.disabled = true; status.textContent = "Sending…";
      try {
        const r = await fetch(S.supabaseUrl.replace(/\/$/, "") + "/rest/v1/enquiries", { method: "POST", headers: { apikey: S.supabaseKey, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(d) });
        if (!r.ok) throw 0;
        form.reset(); status.textContent = "Enquiry sent. We will contact you soon.";
      } catch { status.textContent = "The enquiry was not sent. Check your connection and try again."; }
      btn.disabled = false;
    } else if (wa) {
      const text = `Hello, I am ${d.name}. I would like to know about: ${d.class} (${d.format}). My phone: ${d.phone}. ${d.message}`;
      status.innerHTML = `<a href="https://wa.me/${wa}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Open WhatsApp to send your enquiry</a>`;
    } else status.textContent = "Online enquiries are not connected yet, so nothing was sent.";
  };
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  dlg.showModal();
}
