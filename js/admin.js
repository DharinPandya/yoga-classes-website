{
  const $ = i => document.getElementById(i), sb = supabase.createClient(SITE.supabaseUrl, SITE.supabaseKey);
  const MAX = 50, PER = 30, cats = GROUPS.flatMap(g => g.classes), nameOf = s => cats.find(c => c.slug === s)?.name || "";
  const el = (t, p = {}, kids = []) => { const n = Object.assign(document.createElement(t), p); n.append(...kids); return n; };
  const ok = r => { if (r.error) throw r.error; return r; };
  const media = () => sb.storage.from("media");
  const rm = async (...p) => { p = p.filter(Boolean); if (p.length) ok(await media().remove(p)); };
  const act = (msg, fn) => async () => { try { await fn(); } catch (e) { $(msg).textContent = "Error: " + e.message; } };
  const newPath = (folder, ext) => `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const urlOf = p => media().getPublicUrl(p).data.publicUrl;

  // Sign in
  let shown = false;
  async function gate() {
    const { data: { session } } = await sb.auth.getSession();
    let admin = false;
    if (session) {
      const { data, error } = await sb.from("admins").select("user_id").maybeSingle();
      admin = !!data;
      if (!admin) { $("loginMsg").textContent = error ? "Error: " + error.message : `${session.user.email} is not set as the admin of this website yet.`; await sb.auth.signOut(); }
    }
    $("login").hidden = admin; $("app").hidden = !admin;
    if (admin && !shown) { shown = true; loadEnq(true); loadPhotos(); loadVideos(); loadReviews(); loadDetails(); }
  }
  $("login").onsubmit = async e => {
    e.preventDefault(); $("loginMsg").textContent = "Signing in…";
    const { error } = await sb.auth.signInWithPassword({ email: $("em").value.trim(), password: $("pw").value });
    $("loginMsg").textContent = error ? "Sign in failed: " + error.message : ""; $("pw").value = "";
    if (!error) gate();
  };
  $("logout").onclick = async () => { await sb.auth.signOut(); location.reload(); };

  // Photos
  $("cat").append(...GROUPS.map(g => el("optgroup", { label: g.title }, g.classes.map(c => new Option(c.name, c.slug)))));
  $("vCat").append(new Option("None", ""), ...cats.map(c => new Option(c.name, c.slug)));
  async function shrink(file) {
    const bmp = await createImageBitmap(file).catch(() => { throw new Error(file.name + " cannot be read. Save it as JPG first."); });
    const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = el("canvas", { width: Math.round(bmp.width * s), height: Math.round(bmp.height * s) });
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(bmp, 0, 0, c.width, c.height);
    return new Promise(r => c.toBlob(r, "image/jpeg", .85));
  }
  async function loadPhotos() {
    const cat = $("cat").value, { data, error } = await sb.from("photos").select("*").eq("category", cat).order("created_at");
    if (cat !== $("cat").value) return;
    if (error) { $("count").textContent = "Could not load photos: " + error.message; return; }
    $("count").textContent = `${data.length} of ${MAX} photos in ${nameOf(cat)}`;
    $("thumbs").replaceChildren(...data.map(p => el("div", { className: "th" }, [
      el("img", { src: p.url, alt: p.caption || "", loading: "lazy" }),
      el("div", {}, [
        el("button", { className: "g", textContent: p.caption ? "Caption ✓" : "Caption", onclick: act("upMsg", async () => {
          const c = prompt("Describe this photo in a few words", p.caption || ""); if (c === null) return;
          ok(await sb.from("photos").update({ caption: c.trim().slice(0, 200) || null }).eq("id", p.id)); loadPhotos(); }) }),
        el("button", { className: "d", textContent: "Delete", onclick: act("upMsg", async () => {
          if (!confirm("Delete this photo from the website?")) return;
          ok(await sb.from("photos").delete().eq("id", p.id)); loadPhotos(); await rm(p.path); }) })
      ])])));
  }
  $("cat").onchange = () => { $("upMsg").textContent = ""; loadPhotos(); };
  $("upBtn").onclick = async () => {
    const cat = $("cat").value, files = [...$("files").files], msg = $("upMsg");
    if (!files.length) { msg.textContent = "Choose photos first."; return; }
    $("upBtn").disabled = true; let done = 0; const bad = [];
    const { count, error } = await sb.from("photos").select("id", { count: "exact", head: true }).eq("category", cat);
    const batch = error ? [] : files.slice(0, Math.max(0, MAX - count));
    for (const f of batch) {
      msg.textContent = `Uploading ${done + bad.length + 1} of ${batch.length} to ${nameOf(cat)}…`;
      try {
        const blob = await shrink(f), path = newPath(cat, "jpg");
        ok(await media().upload(path, blob, { contentType: "image/jpeg" }));
        const r = await sb.from("photos").insert({ category: cat, url: urlOf(path), path });
        if (r.error) { await rm(path); throw r.error; }
        done++;
      } catch (e) { bad.push(e.message); }
    }
    msg.textContent = error ? "Error: " + error.message : `${done} photos added to ${nameOf(cat)}.` + (files.length > batch.length ? `\n${files.length - batch.length} skipped because the category holds ${MAX}.` : "") + (bad.length ? "\nNot added: " + [...new Set(bad)].join("; ") : "");
    $("files").value = ""; $("upBtn").disabled = false; loadPhotos();
  };

  // Videos
  $("vKind").onchange = () => { const up = $("vKind").value === "upload"; $("linkBox").hidden = up; $("fileBox").hidden = !up; };
  const ytId = u => u.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/)?.[1];
  const igId = u => u.match(/instagram\.com\/(?:[\w.]+\/)?(?:reel|reels|p|tv)\/([\w-]+)/)?.[1];
  const inspect = file => new Promise(res => {
    const v = el("video", { muted: true, playsInline: true, preload: "auto", src: URL.createObjectURL(file) });
    const end = o => { clearTimeout(t); URL.revokeObjectURL(v.src); res(o); }, t = setTimeout(end, 10000, {});
    v.onerror = () => end({});
    v.onloadeddata = () => v.currentTime = Math.min(.5, (v.duration || 1) / 2);
    v.onseeked = () => { const s = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight)), c = el("canvas", { width: v.videoWidth * s, height: v.videoHeight * s });
      c.getContext("2d").drawImage(v, 0, 0, c.width, c.height); c.toBlob(poster => end({ tall: v.videoHeight > v.videoWidth, poster }), "image/jpeg", .8); };
  });
  async function loadVideos() {
    const { data, error } = await sb.from("videos").select("*").order("created_at", { ascending: false });
    if (error) { $("vMsg").textContent = "Could not load videos: " + error.message; return; }
    $("vList").replaceChildren(...data.map(v => {
      const pic = v.kind === "youtube" ? `https://i.ytimg.com/vi/${v.youtube_id}/hqdefault.jpg` : v.poster_url;
      return el("div", { className: "item" }, [pic ? el("img", { className: "cv", src: pic, alt: "" }) : el("div", { className: "cv" }),
        el("div", { className: "nm", textContent: v.title }, [el("small", { textContent: [{ youtube: "YouTube", instagram: "Instagram", upload: "Uploaded file" }[v.kind], nameOf(v.category)].filter(Boolean).join(", ") })]),
        el("button", { className: "d", textContent: "Delete", onclick: act("vMsg", async () => {
          if (!confirm("Remove this video from the website?")) return;
          ok(await sb.from("videos").delete().eq("id", v.id)); loadVideos(); await rm(v.path, v.poster_path); }) })]);
    }));
  }
  $("addVideo").onclick = async () => {
    const msg = $("vMsg"), kind = $("vKind").value, link = $("vLink").value.trim(), row = { title: $("vTitle").value.trim(), kind, category: $("vCat").value || null, format: "wide" };
    $("addVideo").disabled = true;
    try {
      if (!row.title) throw new Error("Enter a title.");
      if (kind === "youtube") { row.youtube_id = ytId(link); if (!row.youtube_id) throw new Error("That is not a YouTube video link."); if (/shorts\//.test(link)) row.format = "reel"; }
      else if (kind === "instagram") { const id = igId(link); if (!id) throw new Error("That is not an Instagram reel link."); row.url = `https://www.instagram.com/reel/${id}/`; row.format = "reel"; }
      else {
        const f = $("vFile").files[0]; if (!f) throw new Error("Choose a video file first.");
        if (f.size > 52428800) throw new Error(`This file is ${Math.round(f.size / 1048576)} MB. Use one under 50 MB, or put it on YouTube and add the link.`);
        msg.textContent = "Uploading. Keep this page open…";
        const info = await inspect(f); if (info.tall) row.format = "reel";
        const ext = { "video/webm": "webm", "video/quicktime": "mov" }[f.type] || "mp4";
        row.path = newPath("videos", ext); ok(await media().upload(row.path, f, { contentType: f.type || "video/mp4" })); row.url = urlOf(row.path);
        if (info.poster) { const p = newPath("posters", "jpg"); if (!(await media().upload(p, info.poster, { contentType: "image/jpeg" })).error) { row.poster_path = p; row.poster_url = urlOf(p); } }
      }
      const r = await sb.from("videos").insert(row); if (r.error) { await rm(row.path, row.poster_path); throw r.error; }
      msg.textContent = "Video added to the website."; $("vTitle").value = $("vLink").value = $("vFile").value = ""; loadVideos();
    } catch (e) { msg.textContent = "Not added: " + e.message; }
    $("addVideo").disabled = false;
  };

  // Contact details
  const fields = [...$("details").elements].filter(f => f.name), tFields = [...$("teacher").elements].filter(f => f.name);
  let photo = "";
  async function loadDetails() {
    const { data, error } = await sb.from("settings").select("*");
    if (error) { $("sMsg").textContent = "Could not load details: " + error.message; return; }
    const m = Object.fromEntries(data.map(x => [x.key, x.value]));
    [...fields, ...tFields].forEach(f => f.value = m[f.name] || ""); photo = m.teacher_photo_path || ""; $("t-remove").hidden = !photo;
  }
  $("details").onsubmit = async e => {
    e.preventDefault();
    if (["instagram", "youtube", "facebook"].some(k => { const v = $("s-" + k).value.trim(); return v && !v.startsWith("https://"); })) { $("sMsg").textContent = "Links must start with https://"; return; }
    const { error } = await sb.from("settings").upsert(fields.map(f => ({ key: f.name, value: f.value.trim() })));
    $("sMsg").textContent = error ? "Not saved: " + error.message : "Details saved. The website now shows them.";
  };

  // About the teacher
  $("teacher").onsubmit = async e => {
    e.preventDefault(); const msg = $("tMsg"), rows = tFields.map(f => ({ key: f.name, value: f.value.trim() })), file = $("t-photo").files[0], old = photo;
    msg.textContent = "Saving…";
    try {
      let path;
      if (file) { path = newPath("teacher", "jpg"); ok(await media().upload(path, await shrink(file), { contentType: "image/jpeg" })); rows.push({ key: "teacher_photo", value: urlOf(path) }, { key: "teacher_photo_path", value: path }); }
      const r = await sb.from("settings").upsert(rows); if (r.error) { await rm(path); throw r.error; }
      if (path) { photo = path; $("t-photo").value = ""; $("t-remove").hidden = false; await rm(old); }
      msg.textContent = "Teacher details saved.";
    } catch (e) { msg.textContent = "Not saved: " + e.message; }
  };
  $("t-remove").onclick = act("tMsg", async () => { if (!confirm("Remove the teacher photo?")) return;
    ok(await sb.from("settings").upsert([{ key: "teacher_photo", value: "" }, { key: "teacher_photo_path", value: "" }])); const old = photo; photo = ""; $("t-remove").hidden = true; await rm(old); $("tMsg").textContent = "Photo removed."; });

  // Reviews
  async function loadReviews() {
    const { data, error } = await sb.from("reviews").select("*").order("created_at", { ascending: false });
    if (error) { $("rMsg").textContent = "Could not load reviews: " + error.message; return; }
    $("rList").replaceChildren(...data.map(r => el("div", { className: "item" }, [el("div", { className: "nm", textContent: `${r.name}, ${r.rating} out of 5` }, [el("small", { textContent: r.text })]),
      el("button", { className: "d", textContent: "Delete", onclick: act("rMsg", async () => { if (!confirm("Delete this review?")) return; ok(await sb.from("reviews").delete().eq("id", r.id)); loadReviews(); }) })])));
  }
  $("addReview").onclick = act("rMsg", async () => {
    const name = $("rName").value.trim(), text = $("rText").value.trim();
    if (!name || !text) { $("rMsg").textContent = "Enter the student’s name and review."; return; }
    ok(await sb.from("reviews").insert({ name, text, rating: +$("rRating").value })); $("rName").value = $("rText").value = ""; $("rMsg").textContent = "Review added."; loadReviews(); });

  // Enquiries
  let page = 0;
  async function loadEnq(reset) {
    if (reset) page = 0;
    const [{ data, count, error }, open] = await Promise.all([
      sb.from("enquiries").select("*", { count: "exact" }).order("created_at", { ascending: false }).range(page * PER, page * PER + PER - 1),
      sb.from("enquiries").select("id", { count: "exact", head: true }).eq("handled", false)]);
    if (error) { $("enqMsg").textContent = "Could not load enquiries: " + error.message; return; }
    $("enqN").textContent = count ? `${open.count || 0} new, ${count} in total. Newest first.` : "No enquiries yet. They appear here when someone sends the form.";
    if (reset) $("enqList").replaceChildren();
    $("enqList").append(...data.map(q => {
      const dg = q.phone.replace(/\D/g, ""), cb = el("input", { type: "checkbox", checked: q.handled });
      cb.onchange = act("enqMsg", async () => { ok(await sb.from("enquiries").update({ handled: cb.checked }).eq("id", q.id)); loadEnq(true); });
      return el("div", { className: "item" + (q.handled ? " done" : "") }, [
        el("div", { className: "nm", textContent: `${q.name}, ${q.phone}` }, [el("small", { textContent: `${q.class} (${q.format})` }), ...(q.message ? [el("small", { textContent: q.message })] : []), el("small", { textContent: new Date(q.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) })]),
        el("a", { className: "b g", href: "tel:" + q.phone.replace(/[^\d+]/g, ""), textContent: "Call" }),
        el("a", { className: "b", target: "_blank", rel: "noopener", textContent: "WhatsApp", href: `https://wa.me/${dg.length === 10 ? "91" + dg : dg}?text=${encodeURIComponent(`Hello ${q.name}, thank you for your enquiry about ${q.class === "Not sure yet" ? "our yoga classes" : q.class}.`)}` }),
        el("label", {}, [cb, "Done"]),
        el("button", { className: "d", textContent: "Delete", onclick: act("enqMsg", async () => { if (!confirm(`Delete the enquiry from ${q.name}?`)) return; ok(await sb.from("enquiries").delete().eq("id", q.id)); loadEnq(true); }) })]);
    }));
    page++; $("enqMore").hidden = page * PER >= count;
  }
  $("enqMore").onclick = () => loadEnq(false);
  gate();
}
