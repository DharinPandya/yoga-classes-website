// Animated practice figures. A pose is a list of joints on a 200 x 200 grid;
// the figure moves smoothly from one pose to the next.
{
  const base = { h:[100,38], s:[100,62], c:[100,85], p:[100,108], k1:[96,140], f1:[95,170], k2:[105,140], f2:[107,170], e1:[86,86], w1:[84,108], e2:[114,86], w2:[116,108] };
  const P = o => { const r = { ...base, ...o }; if (!o.c) r.c = [(r.s[0]+r.p[0])/2, (r.s[1]+r.p[1])/2]; return r; };
  const up = { e1:[82,40], w1:[95,13], e2:[118,40], w2:[105,13] };
  const seat = { h:[100,58], s:[100,86], p:[100,142], k1:[54,160], f1:[112,166], k2:[146,160], f2:[88,166], e1:[74,114], w1:[60,146], e2:[126,114], w2:[140,146] };
  const lie = { h:[30,158], s:[54,164], p:[104,165], k1:[136,165], f1:[170,165], k2:[136,165], f2:[170,165], e1:[74,168], w1:[96,168], e2:[74,168], w2:[96,168] };
  const four = { h:[38,112], s:[62,122], p:[122,124], k1:[122,168], f1:[156,170], k2:[122,168], f2:[156,170], e1:[62,146], w1:[60,170], e2:[62,146], w2:[60,170] };
  const S = {
    "ashtanga-vinyasa": { t:1500, poses:[ P({}), P(up),
      P({ h:[78,160], s:[86,142], p:[106,98], k1:[104,134], f1:[104,170], k2:[106,134], f2:[108,170], e1:[70,152], w1:[66,170], e2:[70,152], w2:[66,170] }),
      P({ h:[26,104], s:[48,118], p:[98,132], k1:[128,148], f1:[158,166], k2:[128,148], f2:[158,166], e1:[48,144], w1:[48,170], e2:[48,144], w2:[48,170] }),
      P({ h:[72,150], s:[74,128], p:[108,92], k1:[124,130], f1:[138,168], k2:[124,130], f2:[138,168], e1:[56,148], w1:[38,170], e2:[56,148], w2:[38,170] }) ] },
    "hatha-yoga": { t:2600, poses:[ P(up), P({ k1:[70,122], f1:[98,136], ...up, k2:[104,140], f2:[104,170] }),
      P({ h:[94,44], s:[94,70], p:[94,120], k1:[56,124], f1:[54,170], k2:[128,146], f2:[162,170], e1:[66,70], w1:[36,70], e2:[122,70], w2:[152,70] }) ] },
    "yin-yoga": { t:4200, poses:[ P({ h:[60,82], s:[58,108], p:[54,160], k1:[96,160], f1:[140,164], k2:[96,160], f2:[140,164], e1:[78,130], w1:[94,150], e2:[78,130], w2:[94,150] }),
      P({ h:[124,142], s:[102,138], c:[74,122], p:[54,160], k1:[96,162], f1:[140,164], k2:[96,162], f2:[140,164], e1:[124,158], w1:[146,158], e2:[124,158], w2:[146,158] }) ] },
    "therapeutic-yoga": { t:2600, poses:[ P({ ...four, h:[36,102], c:[92,150] }), P({ ...four, h:[38,142], c:[92,84] }) ] },
    "prenatal-yoga": { t:2800, extra:"baby", poses:[ P({ ...seat, e1:[72,112], w1:[90,128], e2:[128,112], w2:[110,134] }), P({ ...seat, h:[100,55], s:[100,83], e1:[70,110], w1:[88,126], e2:[130,110], w2:[112,133] }) ] },
    "postnatal-yoga": { t:2600, poses:[ P({ ...lie, k1:[134,126], f1:[146,168], k2:[134,126], f2:[146,168] }), P({ ...lie, p:[100,128], c:[74,150], k1:[136,122], f1:[146,168], k2:[136,122], f2:[146,168] }) ] },
    "cyclic-meditation": { t:2600, poses:[ P({}), P({ h:[132,44], s:[116,64], c:[102,84], e1:[116,34], w1:[142,18], e2:[122,90], w2:[114,112] }), P({}), P(lie), P(lie) ] },
    "deep-relaxation": { t:3600, extra:"waves", poses:[ P(lie), P({ ...lie, c:[80,150] }) ] },
    "guided-meditation": { t:3200, extra:"rings", poses:[ P(seat), P({ ...seat, h:[100,55], s:[100,83] }) ] },
    "pranayama": { t:3200, extra:"air", poses:[ P({ ...seat, e2:[134,106], w2:[106,70] }), P({ ...seat, h:[100,55], s:[100,83], e2:[136,102], w2:[106,67] }) ] },
    "yoga-philosophy": { t:3400, extra:"book", poses:[ P({ ...seat, e1:[72,112], w1:[80,132], e2:[128,112], w2:[120,132] }), P({ ...seat, h:[100,62], s:[100,87], e1:[71,113], w1:[80,131], e2:[129,113], w2:[120,131] }) ] },
    "mantra-chanting": { t:3200, extra:"om", poses:[ P({ ...seat, e1:[74,108], w1:[97,104], e2:[126,108], w2:[103,104] }), P({ ...seat, h:[100,55], s:[100,83], e1:[72,105], w1:[97,100], e2:[128,105], w2:[103,100] }) ] },
    "corporate": { t:2600, extra:"desk", poses:[ P({ h:[86,54], s:[86,78], p:[84,126], k1:[118,128], f1:[120,170], k2:[118,128], f2:[122,170], e1:[104,98], w1:[132,106], e2:[104,98], w2:[132,106] }), P({ h:[84,56], s:[86,80], p:[84,126], k1:[118,128], f1:[120,170], k2:[118,128], f2:[122,170], e1:[72,56], w1:[82,28], e2:[102,56], w2:[92,28] }) ] },
    "seniors": { t:3000, extra:"chair", poses:[ P({ h:[92,54], s:[92,78], p:[90,126], k1:[124,128], f1:[126,170], k2:[124,128], f2:[128,170], e1:[106,98], w1:[122,116], e2:[106,98], w2:[122,116] }), P({ h:[92,52], s:[92,76], p:[90,126], k1:[126,126], f1:[158,136], k2:[124,128], f2:[128,170], e1:[116,78], w1:[142,72], e2:[116,78], w2:[142,72] }) ] },
    "children": { t:1500, poses:[ P({ h:[100,58], s:[100,80], p:[100,120], k1:[96,146], f1:[95,170], k2:[104,146], f2:[106,170], e1:[88,100], w1:[86,118], e2:[112,100], w2:[114,118] }), P({ h:[100,44], s:[100,66], p:[100,108], k1:[80,132], f1:[64,158], k2:[120,132], f2:[136,158], e1:[78,50], w1:[62,32], e2:[122,50], w2:[138,32] }) ] },
    "school": { t:2200, extra:"book", at:"translate(74 -8) scale(.55 .9)", poses:[ P({ ...up, k1:[72,122], f1:[98,136], k2:[104,140], f2:[104,170] }), P({}) ] },
    "events": { t:2400, extra:"rings", poses:[ P({ h:[94,44], s:[94,70], p:[94,120], k1:[56,124], f1:[54,170], k2:[128,146], f2:[162,170], e1:[66,70], w1:[36,70], e2:[122,70], w2:[152,70] }), P({ h:[94,42], s:[94,68], p:[94,112], k1:[70,142], f1:[54,170], k2:[128,142], f2:[162,170], e1:[70,46], w1:[56,20], e2:[118,46], w2:[132,20] }) ] },
    "weight": { t:1900, poses:[ P(up), P({ h:[96,58], s:[96,82], p:[84,124], k1:[118,128], f1:[104,170], k2:[118,128], f2:[106,170], e1:[122,64], w1:[142,42], e2:[122,64], w2:[142,42] }) ] },
    "nutrition": { t:3000, extra:"bowl", poses:[ P({}) ] },
    "breathing-exercises": { t:3600, extra:"rings", poses:[ P({ ...seat, e1:[72,112], w1:[92,122], e2:[128,112], w2:[108,132] }), P({ ...seat, h:[100,54], s:[100,82], e1:[66,110], w1:[90,118], e2:[134,110], w2:[110,130] }) ] }
  };
  // Objects drawn with a figure
  const FIXED = {
    book: "M100 132Q84 122 66 127V148Q84 143 100 153Q116 143 134 148V127Q116 122 100 132ZM100 132V153",
    desk: "M126 114H188M180 114V172M140 110H166M166 110L176 84M66 134H100M70 134V172M66 134V88",
    chair: "M70 136H112M74 136V172M108 136V172M70 136V86",
    bowl: "M44 118H156Q154 160 122 166H78Q46 160 44 118ZM64 116Q64 92 88 92Q104 92 106 116M100 100Q112 82 134 92Q142 100 140 116"
  };
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  const ease = x => x < .5 ? 2*x*x : 1 - ((-2*x+2)**2)/2;
  window.figureSVG = () => `<svg viewBox="0 0 200 190" aria-hidden="true"><line class="mat" x1="20" y1="181" x2="180" y2="181"/><g class="ex"></g><path class="body far"/><path class="body near"/><circle class="headc" r="14"/></svg>`;
  const figs = [];
  const seen = new IntersectionObserver(es => es.forEach(e => { const f = figs.find(f => f.el === e.target); f.on = e.isIntersecting; }));
  function draw(f, now) {
    const { poses, t, extra } = f.d, n = poses.length, x = (now / t) % n, i = Math.floor(x), a = poses[i], b = poses[(i+1) % n];
    const q = ease(Math.min(1, (x - i) * 1.35)), j = {};
    for (const k in a) j[k] = a[k].map((v, d) => (v + (b[k][d] - v) * q).toFixed(1));
    f.far.setAttribute("d", `M${j.p}L${j.k2}L${j.f2}M${j.s}L${j.e2}L${j.w2}`);
    f.near.setAttribute("d", `M${j.s}Q${j.c} ${j.p}L${j.k1}L${j.f1}M${j.s}L${j.e1}L${j.w1}`);
    f.head.setAttribute("cx", j.h[0]); f.head.setAttribute("cy", j.h[1]);
    if (!extra) return;
    const z = now / 1000;
    f.ex.innerHTML = (extra === "baby" || FIXED[extra]) && extra !== "bowl" ? "" : [0,1,2].map(m => { const u = (z / 7 + m / 3) % 1, o = (Math.sin(u * Math.PI) * .6).toFixed(2);
      if (extra === "rings") return `<circle class="ring" cx="100" cy="106" r="${(48 + u*52).toFixed(1)}" opacity="${o}"/>`;
      if (extra === "om") { const side = m % 2 ? 1 : -1; return `<text class="om" text-anchor="middle" x="${(100 + side * (42 + u * 26)).toFixed(1)}" y="${(92 - u * 62).toFixed(1)}" font-size="${(18 + u * 14).toFixed(1)}" opacity="${(Math.sin(u * Math.PI)).toFixed(2)}">ॐ</text>`; }
      const y = 138 - u * 80, w = 14;
      return extra === "waves" || extra === "bowl" ? `<path class="ring" opacity="${o}" d="M40 ${y}q15 -${w} 30 0t30 0t30 0t30 0"/>`
        : `<path class="ring" opacity="${o}" d="M${96-u*50} ${66+u*14}q-10 6 -20 0t-20 0M${104+u*50} ${66+u*14}q10 6 20 0t20 0"/>`; }).join("");
    if (extra === "baby") f.baby.setAttribute("r", (8 + Math.sin(z * 2.2)).toFixed(2));
  }
  window.startFigure = (el, slug) => {
    const f = { el, d: S[slug], far: el.querySelector(".far"), near: el.querySelector(".near"), head: el.querySelector(".headc"), ex: el.querySelector(".ex"), on: false };
    if (f.d.extra === "baby") { f.baby = document.createElementNS("http://www.w3.org/2000/svg", "circle"); f.baby.setAttribute("class", "baby"); f.baby.setAttribute("cx", 100); f.baby.setAttribute("cy", 122); f.head.after(f.baby); }
    const fx = FIXED[f.d.extra], svg = f.head.parentNode;
    if (fx) f[f.d.extra === "book" ? "head" : "ex"].insertAdjacentHTML("afterend", `<path class="book" ${f.d.at ? `transform="${f.d.at}"` : ""} d="${fx}"/>`);
    if (f.d.extra === "bowl") svg.classList.add("no-body");
    draw(f, f.d.t * 1.9); figs.push(f); seen.observe(el);
  };

  // Lotus in the hero: petals open on the inhale and close on the exhale
  const lotus = document.getElementById("lotus") || document.createElementNS("http://www.w3.org/2000/svg", "svg"), petals = [];
  const cols = ["#d98fa0", "#e3a3b1", "#ecb8c3", "#f3ccd4", "#f9e0e4"];
  let html = `<circle cx="200" cy="170" r="150" fill="#fff" opacity=".45" id="glow"/><ellipse cx="200" cy="292" rx="170" ry="20" fill="#9dbca4"/><ellipse cx="200" cy="288" rx="120" ry="12" fill="#b9d1bd"/>`;
  [[82,170],[62,190],[41,206],[20,216],[0,222]].forEach(([a, len], i) => (a ? [-a, a] : [0]).forEach(s => {
    const w = 40 + i * 2; petals.push(s);
    html += `<path class="pt" fill="${cols[i]}" stroke="#fff" stroke-opacity=".55" d="M200 286C${200-w} ${286-len*.35} ${200-w*.8} ${286-len*.72} 200 ${286-len}C${200+w*.8} ${286-len*.72} ${200+w} ${286-len*.35} 200 286Z"/>`;
  }));
  lotus.innerHTML = html;
  const pt = [...lotus.querySelectorAll(".pt")], glow = lotus.querySelector("#glow");
  const bloom = b => { pt.forEach((p, i) => p.setAttribute("transform", `rotate(${(petals[i] * (.5 + .5*b)).toFixed(2)} 200 286) `)); glow.setAttribute("r", 110 + 50 * b); };
  bloom(1);
  const tick = now => {
    if (!still.matches && !document.hidden) {
      if (scrollY < innerHeight) bloom((1 + Math.cos(now / 5000 * Math.PI)) / 2);
      figs.forEach(f => f.on && draw(f, now));
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
