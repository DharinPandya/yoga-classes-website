{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const store = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
  const S = { name: "Yoga Classes", phone: "", email: "", address: "", whatsapp: "", instagram: "", youtube: "", facebook: "", teacher_name: "", teacher_bio: "", teacher_training: "", teacher_photo: "" };
  try { Object.assign(S, JSON.parse(store.get("settings") || "{}")); } catch {}
  const api = SITE.supabaseUrl + "/rest/v1/", still = matchMedia("(prefers-reduced-motion:reduce)");
  const page = document.body.dataset.page, title = document.title, idOf = c => c.id || c.slug, all = GROUPS.flatMap(g => g.classes);
  const web = u => /^https:\/\//.test(u) ? u : "", now = p => p === page ? ' aria-current="page"' : "";
  const icon = (n, set = "brands") => `<i class="fa-${set} fa-${n}" aria-hidden="true"></i>`;

  // Old links such as index.html#yoga still work
  if (page === "home") { const g = GROUPS.find(g => "#" + g.id === location.hash); if (g) location.replace(g.page); }

  // Header, footer and pop-ups, shared by every page
  document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">Skip to content</a>
  <div class="bar"><div id="bar-contact"></div><div id="bar-social"></div><button class="btn small" data-enquire>Enquire</button></div>
  <header class="top"><a class="brand" href="index.html" data-name></a><button class="burger" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main"></nav></header>`);
  const drop = (label, here, links) => `<div class="drop"><button aria-expanded="false"${here ? ' class="here"' : ""}>${label}<i aria-hidden="true">▾</i></button><ul>${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>`;
  const nav = $("#nav"), burger = $(".burger");
  nav.innerHTML = `<a href="index.html"${now("home")}>Home</a>`
    + GROUPS.map(g => g.menu ? `<a href="${g.page}"${now(g.id)}>${g.menu}</a>` : drop(g.title, page === g.id, [[g.page, "All " + g.title.toLowerCase()], ...g.classes.map(c => [`${g.page}#${idOf(c)}`, c.name])])).join("")
    + drop("Our Services", page === "services" || page === "ways", [["services.html", "All services"], ["ways-to-learn.html", "Individual, group and online"]])
    + `<a href="gallery.html"${now("gallery")}>Gallery</a><a href="about.html" id="nav-about"${now("about")}>About</a><a href="contact.html"${now("contact")}>Contact</a>`;
  const closeDrops = x => $$(".drop>button").forEach(b => b !== x && b.setAttribute("aria-expanded", "false"));
  const closeNav = () => { closeDrops(); nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.onclick = () => burger.setAttribute("aria-expanded", nav.classList.toggle("open"));
  nav.onclick = e => { const b = e.target.closest(".drop>button"); if (b) { closeDrops(b); b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true"); } else if (e.target.closest("a")) closeNav(); };
  document.addEventListener("click", e => e.target.closest(".top") || closeNav());
  document.addEventListener("keydown", e => e.key === "Escape" && closeNav());

  const opts = l => l.map(n => `<option>${esc(n)}</option>`).join("");
  $("#main").insertAdjacentHTML("afterend", `<footer><div class="foot"><div><p class="brand" data-name></p><p>Individual, group and online classes in yoga, meditation and pranayama.</p></div>
    <nav aria-label="Footer"><ul>${[["index.html", "Home"], ...GROUPS.map(g => [g.page, g.title]), ["services.html", "Our Services"], ["ways-to-learn.html", "Ways to Learn"], ["gallery.html", "Gallery"], ["contact.html", "Contact"]].map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></nav><div id="foot-contact"></div></div></footer>
  <aside class="rail" id="rail" aria-label="Social links" hidden><button aria-label="Hide or show social links"><span aria-hidden="true">❮</span></button><div></div></aside>
  <dialog id="enquiry" aria-labelledby="eq-title"><form id="eq-form">
    <button type="button" class="close" aria-label="Close enquiry form"><span aria-hidden="true">✕</span></button>
    <h2 id="eq-title">Which class are you looking for?</h2><p>Leave your details and we will get back to you.</p>
    <label for="eq-name">Your name</label><input id="eq-name" name="name" autocomplete="name" maxlength="100" required>
    <label for="eq-phone">Phone number</label><input id="eq-phone" name="phone" type="tel" autocomplete="tel" minlength="6" maxlength="30" required>
    <div class="two"><div><label for="eq-class">Class or service</label><select id="eq-class" name="class"><option>Not sure yet</option>${GROUPS.map(g => `<optgroup label="${g.title}">${opts(g.classes.map(c => c.name))}</optgroup>`).join("")}<optgroup label="Our Services">${opts(SERVICES.map(s => s.name))}</optgroup></select></div>
    <div><label for="eq-format">Type</label><select id="eq-format" name="format">${opts(["Individual", "Group", "Coaching", "Online coaching"])}</select></div></div>
    <label for="eq-msg">Message (optional)</label><textarea id="eq-msg" name="message" rows="2" maxlength="1000"></textarea>
    <button class="btn">Send enquiry</button><p class="status" role="status"></p></form></dialog>
  <dialog id="viewer" aria-label="Photo or video"><button type="button" class="close" aria-label="Close"><span aria-hidden="true">✕</span></button><div id="stage"></div></dialog>`);

  // Details and social links, saved from admin.html
  let wa = "";
  const draw = () => {
    $$("[data-name]").forEach(e => e.textContent = S.name);
    document.title = page === "home" ? S.name : `${title}, ${S.name}`;
    wa = S.whatsapp.replace(/\D/g, ""); if (wa.length === 10) wa = "91" + wa;
    const soc = [["WhatsApp", "whatsapp", wa && "https://wa.me/" + wa], ["Instagram", "instagram", web(S.instagram)], ["YouTube", "youtube", web(S.youtube)], ["Facebook", "facebook", web(S.facebook)]].filter(x => x[2]);
    const links = label => soc.map(([n, i, u]) => `<a class="s-${i}" href="${esc(u)}" target="_blank" rel="noopener"${label ? "" : ` aria-label="${n}" title="${n}"`}>${icon(i)}${label ? n : ""}</a>`).join("");
    const tel = S.phone && `<a href="tel:${esc(S.phone.replace(/[^\d+]/g, ""))}">${icon("phone", "solid")}${esc(S.phone)}</a>`, mail = S.email && `<a href="mailto:${esc(S.email)}">${icon("envelope", "solid")}${esc(S.email)}</a>`;
    $("#bar-contact").innerHTML = tel || mail ? tel + mail : "<span>Individual, group and online classes</span>";
    $("#bar-social").innerHTML = links(false);
    $("#rail").hidden = !soc.length; $("#rail div").innerHTML = links(false);
    $("#foot-contact").innerHTML = tel + mail + (S.address ? `<span>${esc(S.address)}</span>` : "") + (tel || mail || S.address ? "" : '<a href="contact.html">Send an enquiry</a>');
    if ($("#details")) {
      $("#details").innerHTML = [["Phone", tel], ["Email", mail], ["Address", esc(S.address)]].map(([k, v]) => `<dt>${k}</dt><dd>${v || '<span class="pending">To be added</span>'}</dd>`).join("");
      $("#social").innerHTML = links(true) || '<span class="pending">Links to be added</span>';
    }
    const about = !!(S.teacher_name && S.teacher_bio); $("#nav-about").hidden = !about;
    if ($("#about")) $("#about").innerHTML = about ? `${web(S.teacher_photo) ? `<img src="${esc(S.teacher_photo)}" alt="${esc(S.teacher_name)}">` : ""}<div><h1>${esc(S.teacher_name)}</h1>${S.teacher_training ? `<p class="lead">${esc(S.teacher_training)}</p>` : ""}${S.teacher_bio.split(/\n+/).map(p => `<p>${esc(p)}</p>`).join("")}<button class="btn" data-enquire>Enquire about a class</button></div>` : "<div><h1>About the teacher</h1><p>Details will be added here soon.</p></div>";
  };
  const rail = $("#rail"), shut = v => { rail.classList.toggle("shut", v); $("button", rail).setAttribute("aria-expanded", !v); };
  shut(store.get("rail") ? store.get("rail") === "shut" : innerWidth < 760);
  $("button", rail).onclick = () => { shut(!rail.classList.contains("shut")); store.set("rail", rail.classList.contains("shut") ? "shut" : "open"); };

  // Class pages
  const pacer = `<div class="pacer"><div class="pacer-c"><span aria-live="polite">Ready</span></div><div><label for="rhythm">Rhythm</label><select id="rhythm">
    <option value="4,0,4,0">Even breath: in 4, out 4</option><option value="4,0,6,0">Longer exhale: in 4, out 6</option><option value="4,4,4,4">Box breath: 4, 4, 4, 4</option></select><button class="btn" id="pace">Start</button></div></div>`;
  const G = GROUPS.find(g => g.id === page);
  if (G) $("#groups").innerHTML = G.classes.map(c => `
    <article class="class" id="${idOf(c)}"><div class="class-body"><div class="figure" data-fig="${c.slug}">${figureSVG()}</div><div>
      ${c.solo ? "" : `<h2>${c.name}</h2>`}${c.hindi ? `<p class="hindi" lang="hi">${c.hindi}</p>` : ""}<p>${c.text}</p><ul>${c.points.map(p => `<li>${p}</li>`).join("")}</ul>${c.pacer ? pacer : ""}
      <button class="link" data-enquire data-class="${c.name}">Enquire about ${c.name}</button></div></div><div class="strip-slot" data-strip="${c.slug}"></div></article>`).join("");
  // Section cards on the home page
  if ($("#cards")) $("#cards").innerHTML = [...GROUPS.map(g => [g.id, g.page, g.title, g.classes.length > 1 ? g.classes.map(c => c.name).join(", ") : g.intro, g.classes[0].slug]), ["services", "services.html", "Our Services", "Corporate yoga, events, schools, children, seniors and more.", "corporate"]]
    .map(([id, h, t, d, f]) => `<a class="card tone-${id}" href="${h}"><span class="figure" data-fig="${f}">${figureSVG()}</span><span><b>${t}</b>${d}</span></a>`).join("");
  if ($("#services")) $("#services").innerHTML = SERVICES.map(s => `<article class="service"><div class="figure" data-fig="${s.fig}">${figureSVG()}</div><h2>${s.name}</h2><p>${s.text}</p>${s.link ? `<a class="link" href="${s.link[0]}">${s.link[1]}</a>` : ""}<button class="link" data-enquire data-class="${s.name}" aria-label="Enquire about ${s.name}">Enquire</button></article>`).join("");
  $$("[data-fig]").forEach(e => startFigure(e, e.dataset.fig));

  // Photo and video viewer
  const viewer = $("#viewer"), stage = $("#stage");
  const view = (node, reel) => { stage.replaceChildren(node); stage.className = node.tagName === "IFRAME" ? (reel ? "reel" : "wide") : ""; viewer.showModal(); };
  viewer.addEventListener("close", () => stage.replaceChildren());
  const shot = (p, name, i) => `<button class="shot" aria-label="Open photo: ${esc(p.caption || name + " " + (i + 1))}"><img loading="lazy" alt="" src="${esc(p.url)}"></button>`;
  document.addEventListener("click", e => { const img = e.target.closest(".shot")?.querySelector("img"); if (img) { const n = new Image(); n.src = img.src; n.alt = ""; view(n); } });

  // Photo strips: only uploaded photos show. A strip drifts when its photos are wider than the screen.
  const strips = [];
  const near = new IntersectionObserver(es => es.forEach(e => { const s = strips.find(s => s.el === e.target); if (s) s.on = e.isIntersecting; }));
  const setup = (w, i) => {
    const el = $(".strip", w), o = { el, dir: i % 2 ? -1 : 1, on: false, hold: 0, stop: still.matches, x: 0 }, btn = $("[data-pause]", w);
    const first = [...el.children], loop = el.scrollWidth > el.clientWidth + 1;
    if (loop) first.forEach(k => { const d = k.cloneNode(true); d.tabIndex = -1; d.setAttribute("aria-hidden", "true"); el.append(d); });
    else { w.classList.add("few"); el.removeAttribute("tabindex"); }
    const wrap = o.wrap = () => loop ? el.children[first.length].offsetLeft - first[0].offsetLeft : 0;
    const show = () => { btn.innerHTML = `<span class="${o.stop ? "ic-play" : "ic-pause"}" aria-hidden="true"></span>`; btn.setAttribute("aria-label", o.stop ? "Play photos" : "Pause photos"); };
    show();
    const hold = ms => o.hold = performance.now() + ms;
    el.addEventListener("pointerenter", e => e.pointerType === "mouse" && hold(1e9));
    el.addEventListener("pointerleave", () => hold(300));
    el.addEventListener("touchstart", () => hold(1e9), { passive: true });
    el.addEventListener("touchend", () => hold(2500), { passive: true });
    el.addEventListener("focusin", () => hold(1e9)); el.addEventListener("focusout", () => hold(300));
    w.addEventListener("click", e => {
      const go = e.target.closest("[data-go]");
      if (go) { hold(2500); const d = go.dataset.go * el.clientWidth * .7, W = wrap(); if (W && el.scrollLeft + d < 0) el.scrollLeft += W; el.scrollBy({ left: d, behavior: still.matches ? "auto" : "smooth" }); }
      else if (e.target.closest("[data-pause]")) { o.stop = !o.stop; show(); }
    });
    strips.push(o); near.observe(el);
  };
  const drawStrips = by => G && G.classes.forEach((c, i) => {
    const have = (by[c.slug] || []).slice(0, 50); if (!have.length) return;
    const slot = $(`[data-strip="${c.slug}"]`);
    slot.innerHTML = `<div class="strip-wrap"><div class="strip" role="region" aria-label="${c.name} photos" tabindex="0">${have.map((p, i) => shot(p, c.name, i)).join("")}</div>
      <div class="strip-ctl"><button data-go="-1" aria-label="Previous photos"><span aria-hidden="true">❮</span></button><button data-pause></button><button data-go="1" aria-label="Next photos"><span aria-hidden="true">❯</span></button></div></div>`;
    setup($(".strip-wrap", slot), i);
  });
  let last = 0;
  const drift = t => {
    const dt = Math.min(50, t - last); last = t;
    for (const s of strips) if (s.on && !s.stop && t > s.hold) {
      const W = s.wrap(); if (!W) continue;
      if (Math.abs(s.x - s.el.scrollLeft) > 2) s.x = s.el.scrollLeft;
      s.x += s.dir * dt * .035; if (s.x >= W) s.x -= W; if (s.x < 0) s.x += W;
      s.el.scrollLeft = s.x;
    }
    requestAnimationFrame(drift);
  };
  requestAnimationFrame(drift);

  // Gallery
  const drawGallery = (by, videos) => {
    const cats = all.filter(c => by[c.slug]);
    $("#gallery-empty").hidden = !!(cats.length || videos.length);
    $("#photos").hidden = !cats.length; $("#videos").hidden = !videos.length;
    const show = slug => { $("#photo-grid").innerHTML = cats.filter(c => !slug || c.slug === slug).flatMap(c => by[c.slug].map((p, i) => shot(p, c.name, i))).join(""); $$("#filters button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === slug)); };
    $("#filters").innerHTML = cats.length > 1 ? [["", "All"], ...cats.map(c => [c.slug, c.name])].map(([s, n]) => `<button data-f="${s}">${n}</button>`).join("") : "";
    $("#filters").onclick = e => { const b = e.target.closest("button"); if (b) show(b.dataset.f); };
    show("");
    $("#video-list").innerHTML = videos.map((v, i) => {
      const pic = v.kind === "youtube" ? `https://i.ytimg.com/vi/${encodeURIComponent(v.youtube_id)}/hqdefault.jpg` : v.poster_url, c = all.find(c => c.slug === v.category);
      return `<button class="vid ${v.format === "reel" ? "tall" : ""}" data-v="${i}"><span class="vid-pic">${pic ? `<img loading="lazy" alt="" src="${esc(pic)}">` : ""}<span class="play" aria-hidden="true"></span></span><b>${esc(v.title)}</b>${c ? `<small>${c.name}</small>` : ""}</button>`; }).join("");
    $("#video-list").onclick = e => { const b = e.target.closest("[data-v]"); if (!b) return; const v = videos[b.dataset.v]; let n;
      if (v.kind === "upload") { n = document.createElement("video"); n.controls = n.autoplay = n.playsInline = true; n.src = v.url; }
      else { n = document.createElement("iframe"); n.title = v.title; n.allow = "autoplay; fullscreen; encrypted-media"; n.allowFullscreen = true; n.referrerPolicy = "strict-origin-when-cross-origin";
        n.src = v.kind === "youtube" ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube_id)}?autoplay=1&rel=0&playsinline=1` : v.url.replace(/\/?$/, "/embed"); }
      view(n, v.format === "reel"); };
  };

  // Load what was saved in admin.html
  draw();
  const get = q => fetch(api + q, { headers: { apikey: SITE.supabaseKey } }).then(r => r.ok ? r.json() : null).catch(() => null);
  const jump = () => { try { location.hash.length > 1 && document.getElementById(location.hash.slice(1))?.scrollIntoView(); } catch {} };
  get("settings?select=key,value").then(st => {
    if (!st) return;
    const saved = Object.fromEntries(st.filter(x => x.key in S && (x.key !== "name" || x.value)).map(x => [x.key, x.value]));
    Object.assign(S, saved); store.set("settings", JSON.stringify(saved)); draw();
  });
  if (G || page === "gallery") Promise.all([get("photos?select=category,url,caption&order=created_at"), page === "gallery" ? get("videos?select=*&order=created_at.desc") : []]).then(([ph, vi]) => {
    const by = {}; (ph || []).forEach(x => (by[x.category] ||= []).push(x));
    const y = scrollY; drawStrips(by); if (page === "gallery") drawGallery(by, vi || []); if (y < 5 || location.hash) jump();
  });
  if ($("#reviews")) get("reviews?select=name,rating,text&order=created_at.desc&limit=12").then(rs => {
    if (!rs?.length) return;
    $("#reviews").hidden = false;
    $("#review-list").innerHTML = rs.map(r => `<figure><p class="stars" role="img" aria-label="${r.rating} out of 5">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</p><blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.name)}</figcaption></figure>`).join("");
  });

  // Breathing timer
  if ($("#pace")) { const c = $(".pacer-c"), say = $("span", c), b = $("#pace"), sel = $("#rhythm"); let t;
    const stop = () => { clearTimeout(t); t = 0; b.textContent = "Start"; say.textContent = "Ready"; c.style.setProperty("--t", ".6s"); c.style.setProperty("--s", .55); };
    const step = i => { const n = +sel.value.split(",")[i % 4]; if (!n) return step(i + 1);
      say.textContent = ["Breathe in", "Hold", "Breathe out", "Hold"][i % 4]; c.style.setProperty("--t", n + "s"); if (i % 2 === 0) c.style.setProperty("--s", i % 4 ? .55 : 1); t = setTimeout(step, n * 1000, i + 1); };
    b.onclick = () => t ? stop() : (b.textContent = "Stop", step(0)); sel.onchange = stop; }

  // Enquiry pop-up: opens by itself once per visit
  const dlg = $("#enquiry"), form = $("#eq-form"), status = $(".status");
  $$("dialog").forEach(d => { $(".close", d).onclick = () => d.close(); d.addEventListener("click", e => e.target === d && d.close()); });
  document.addEventListener("click", e => { const b = e.target.closest("[data-enquire]"); if (!b) return;
    if (b.dataset.class) $("#eq-class").value = b.dataset.class; if (b.dataset.format) $("#eq-format").value = b.dataset.format; status.textContent = ""; dlg.showModal(); });
  form.onsubmit = async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form)), btn = $(".btn", form);
    for (const k in d) d[k] = d[k].trim();
    if (!d.name || d.phone.length < 6) { status.textContent = "Please enter your name and phone number."; return; }
    btn.disabled = true; status.textContent = "Sending…";
    try {
      const r = await fetch(api + "enquiries", { method: "POST", headers: { apikey: SITE.supabaseKey, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(d) });
      if (!r.ok) throw 0;
      form.reset(); status.textContent = "Enquiry sent. We will contact you soon.";
    } catch {
      const text = `Hello, I am ${d.name}. I would like to know about: ${d.class} (${d.format}). My phone: ${d.phone}. ${d.message}`;
      status.innerHTML = "The enquiry was not sent. " + (wa ? `<a href="https://wa.me/${wa}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Send it on WhatsApp instead</a>` : "Check your connection and try again.");
    }
    btn.disabled = false;
  };
  jump();
  if (!store.get("greeted")) { store.set("greeted", "1"); dlg.showModal(); }
}
