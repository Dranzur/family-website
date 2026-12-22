(() => {
  const page = document.body.dataset.page || "home";
  let lang = localStorage.getItem("familySiteLanguage") || "pt";
  const app = document.getElementById("app");
  const data = () => window.SITE_DATA[lang];
  if (page === "home") document.body.classList.add("is-home");

  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  // Image with graceful fallback: if the file is missing, the .fb block shows instead.
  const pic = (src, alt) => `<img src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.parentElement.classList.add('no-img');this.remove()">`;
  const corners = () => `<i class="cn tl">❖</i><i class="cn tr">❖</i><i class="cn bl">❖</i><i class="cn br">❖</i>`;

  const setText = () => {
    document.documentElement.lang = lang === "pt" ? "pt-PT" : "en";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = data()[el.dataset.i18n];
      if (v) el.textContent = v;
    });
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    document.title = `${data().brandName || "Família Frederico"} | ${pageTitle()}`;
  };

  function pageTitle() {
    const d = data();
    return {home:d.homeTitle, mother:d.motherTitle, father:d.fatherTitle, older:"Miguel", younger:"Martim"}[page] || d.homeTitle;
  }
  function navActive() {
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("current", a.dataset.nav === page));
  }

  // ---------- Homepage scene (SVG castle, mountains, forest) ----------
  function sceneSVG() {
    const towers = [[1010,34,150],[1060,44,200],[1120,30,170],[1170,52,250],[1235,36,190],[1285,60,285],[1355,38,200],[1405,46,230],[1460,32,165]];
    let t = "";
    towers.forEach(([x,w,h],i) => {
      const y = 380 - h;
      t += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#241a33"/>
            <polygon points="${x-5},${y} ${x+w/2},${y-w*1.5} ${x+w+5},${y}" fill="#2f2340"/>
            <rect x="${x+w/2-2}" y="${y+h*0.25}" width="4" height="9" fill="#ffc86b" opacity=".9"/>
            <rect x="${x+w/2-2}" y="${y+h*0.55}" width="4" height="9" fill="#ffc86b" opacity=".75"/>`;
    });
    let trees = "";
    for (let i = 0; i < 46; i++) {
      const x = (i * 37.3) % 1600, h = 70 + ((i * 53) % 90), w = h * .38, y = 420;
      const left = x < 520 || i % 3 === 0;
      if (!left) continue;
      trees += `<polygon points="${x},${y} ${x+w},${y} ${x+w/2},${y-h}" fill="${i%2?'#0f0c14':'#17111d'}"/>`;
    }
    return `<svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <polygon points="0,420 0,250 140,170 260,250 420,120 560,240 700,200 860,280 1000,230 1200,300 1600,240 1600,420" fill="#3b2a4c" opacity=".75"/>
      <polygon points="0,420 0,300 180,230 330,310 520,250 760,330 1000,290 1600,340 1600,420" fill="#2a1d38"/>
      <rect x="1000" y="300" width="520" height="90" fill="#1d1529"/>${t}
      <g><rect x="90" y="150" width="6" height="200" fill="#1a1216"/>
         <path d="M96 160 h110 v150 l-55 -30 l-55 30z" fill="#1f3a8a" stroke="#d8ad62" stroke-width="3"/>
         <circle cx="151" cy="215" r="20" fill="none" stroke="#d8ad62" stroke-width="3"/></g>
      ${trees}
      <rect y="395" width="1600" height="30" fill="#0f0c14"/></svg>`;
  }

  function renderHome() {
    const d = data();
    const cards = [
      {href:"mother.html", cls:"mother-card", badge:"🐾", title:d.navMother, tag:d.cardMotherTag, art:"images/home/card-mother.jpg", fb:"🐾"},
      {href:"father.html", cls:"father-card", badge:"📖", title:d.navFather, tag:d.cardFatherTag, art:"images/home/card-father.jpg", fb:"📚"},
      {href:"older-brother.html", cls:"older-card", badge:"🌀", title:d.navOlder, tag:d.cardMiguelTag, art:"images/home/card-miguel.jpg", fb:"🌿"},
      {href:"younger-brother.html", cls:"younger-card", badge:"⚔️", title:d.navYounger, tag:d.cardMartimTag, art:"images/home/card-martim.jpg", fb:"🗡️"}
    ];
    app.innerHTML = `
      <section class="home-hero">
        <div class="scene">${sceneSVG()}</div>
        <div class="hero-text">
          <h1>${d.homeWelcome}</h1>
          <div class="ornament wide"><span></span><div class="crest">✦</div><span></span></div>
          <p class="hero-lead">${d.homeLine1}<br>${d.homeLine2}</p>
        </div>
      </section>
      <section class="family-grid">${cards.map(c => `
        <a class="family-card ${c.cls}" href="${c.href}">
          ${corners()}
          <div class="card-badge">${c.badge}</div>
          <div class="card-art has-fallback">${pic(c.art, c.title)}<div class="fb card-fb">${c.fb}</div></div>
          <div class="card-head"><h2>${c.title}</h2><p class="card-kicker">${c.tag}</p></div>
          <span class="card-cta">${d.explore} <b>›</b></span>
        </a>`).join("")}</section>
      <section class="xmas-note"><div class="xmas-ornament">❄ ✦ ❄</div><h2>${d.xmasTitle}</h2><p>${d.xmasText}</p><p class="signature">David</p></section>`;
    // Optional: drop images/home/hero.jpg to replace the drawn scene with your own artwork
    const t = new Image(); t.onload = () => document.querySelector(".scene")?.classList.add("has-hero-img"); t.src = "images/home/hero.jpg";
  }

  function renderMother() {
    const d = data();
    const icons = ["🐎","🐕","🐈","🐨","🐢","🐠","🕊️","🐑","🐇","🐐"];
    const files = ["horse","dog","cat","koala","turtle","goldfish","birds","sheep","rabbit","goat"];
    app.innerHTML = `
      <section class="page-hero mother-theme">
        <a class="back-link" href="index.html">${d.backHome}</a>
        <p class="eyebrow">${d.motherEyebrow}</p><h1>${d.motherTitle}</h1>
        <div class="ornament"><span></span><b>❀</b><span></span></div>
        <p class="hero-lead">${d.motherLead}</p>
        <span class="count-pill">${d.animalCount}</span>
      </section>
      <section class="fav-panel"><span class="fav-star">★</span><p class="eyebrow">${d.motherFavTitle}</p><h2>Mike</h2><p>${d.motherFavText}</p></section>
      <section class="animal-grid">
        ${d.animals.map((a,i) => `
          <article class="animal-card${i===1?" fav":""}">${i===1?'<span class="fav-badge">★</span>':""}
            <div class="animal-art has-fallback">${pic(`images/mother/${files[i]}.jpg`, a[0])}<div class="fb"><span>${icons[i]}</span></div><small>${String(i+1).padStart(2,"0")}</small></div>
            <div class="animal-copy">
              <h2>${esc(a[0])}</h2>
              <h3>${d.basics}</h3><p>${esc(a[1])}</p>
              <div class="fact-box"><strong>✦ ${d.funFact}</strong><p>${esc(a[2])}</p></div>
              ${d.pets && d.pets[i] ? `<div class="pet-box"><strong>${i===1||i===2?"🐾":"✦"} ${esc(d.pets[i][0])}</strong><p>${esc(d.pets[i][1])}</p></div>` : ""}
            </div>
          </article>`).join("")}
      </section>`;
  }

  function renderFather() {
    const d = data();
    const covers = ["cover-chaos","cover-spy","cover-collector"];
    const files = ["protocolo-caos","espiao-improvavel","colecionador"];
    const marks = ["◈","✦","❖"];
    app.innerHTML = `
      <section class="page-hero father-theme">
        <a class="back-link" href="index.html">${d.backHome}</a>
        <p class="eyebrow">${d.fatherEyebrow}</p><h1>${d.fatherTitle}</h1>
        <div class="ornament"><span></span><b>▤</b><span></span></div>
        <p class="hero-lead">${d.fatherLead}</p>
      </section>
      <section class="essay ornate-panel">${corners()}${d.essay.map((p,k)=>`<p class="${k===0?"lead":""}">${p}</p>`).join("")}</section>
      <section class="book-list">
        ${d.books.map((b,i) => `
          <article class="book-entry">${corners()}
            <div class="book-cover ${covers[i]} has-fallback">
              ${pic(`images/father/${files[i]}.jpg`, b[0])}
              <div class="fb cover-fb"><span class="cover-mark">${marks[i]}</span><span class="cover-author">${esc(b[1])}</span><strong>${esc(b[0])}</strong><span class="cover-bottom">${lang==="pt"?"UM THRILLER":"A THRILLER"}</span></div>
            </div>
            <div class="book-info">
              <p class="eyebrow">${lang==="pt"?"LIVRO 0"+(i+1):"BOOK 0"+(i+1)}</p>
              <h2>${esc(b[0])}</h2><p class="book-author">${esc(b[1])}</p>
              <h3>${d.synopsis}</h3><p>${esc(b[2])}</p>
              <h3>${d.appearance}</h3><p>${esc(b[3])}</p>
            </div>
          </article>`).join("")}
      </section>`;
  }

  function renderCharacter(kind) {
    const d = data();
    const older = kind === "older";
    const stats = older
      ? [[d.race,d.raceValue],[d.classLabel,d.classValue],[d.role,d.roleValue]]
      : [[d.race,"Undead"],[d.classLabel,lang==="pt"?"Rogue":"Rogue"],[d.setLabel,d.armourValue],[d.weapons,d.weaponsValue]];
    const name = older ? "Miguel" : "Martim";
    const ign = older ? "Healingmoo" : "Kimizaya";
    app.innerHTML = `
      <div class="back-wrap"><a class="back-link" href="index.html">${d.backHome}</a></div>
      <section class="character-hero ${older?"shaman-theme":"rogue-theme"}">
        <div class="character-copy">
          <p class="eyebrow">${older?d.olderEyebrow:d.youngerEyebrow}</p>
          <h1>${name}</h1><p class="character-subtitle">${older?d.olderLead:d.youngerLead}</p>
          <p class="ign">${d.charName}: <b>${ign}</b></p>
          <div class="ornament"><span></span><b>✧</b><span></span></div>
          <blockquote>${older?d.olderQuote:d.youngerQuote}</blockquote>
          <p class="character-description">${older?d.olderDesc:d.youngerDesc}</p>
          <div class="character-stats">${stats.map(s=>`<div><small>${s[0]}</small><strong>${s[1]}</strong></div>`).join("")}</div>
          <div class="char-notes">
            <div class="note"><small>⚔ ${d.featLabel}</small><p>${older?d.olderFeat:d.youngerFeat}</p></div>
            <div class="note joke"><small>✦ ${d.jokeLabel}</small><p>${older?d.olderJoke:d.youngerJoke}</p></div>
          </div>
        </div>
        <div class="character-art ornate has-fallback ${older?"tauren-art":"undead-art"}">
          ${corners()}
          ${pic(older?"images/healingmoo/shaman.jpg":"images/kimizaya/rogue.jpg", name)}
          <div class="fb"><div class="art-glow"></div><div class="art-emblem">${older?"☼":"⚔"}</div><div class="art-placeholder">${older?"🐂":"💀"}</div></div>
          <span class="art-caption">${older?"RESTORATION SHAMAN":"BLOODFANG ROGUE"}</span>
        </div>
      </section>
      <section class="lore ${older?"shaman":"rogue"}">${corners()}<p class="eyebrow">${d.loreTitle}</p>${(older?d.olderLore:d.youngerLore).map(p=>`<p>${p}</p>`).join("")}<div class="real"><p class="eyebrow">${d.realTitle}</p>${(older?d.olderReal:d.youngerReal).map(p=>`<p>${p}</p>`).join("")}</div></section>`;
  }

  function render() {
    if (page === "home") renderHome();
    else if (page === "mother") renderMother();
    else if (page === "father") renderFather();
    else renderCharacter(page);
    setText(); navActive();
  }

  document.querySelectorAll(".lang-btn").forEach(btn => btn.addEventListener("click", () => {
    lang = btn.dataset.lang; localStorage.setItem("familySiteLanguage", lang); render();
  }));
  document.getElementById("menuToggle")?.addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));
  render();

  // ---------- Gift intro (homepage): click the gift twice to open the site. Add ?intro=1 to see it again ----------
  let introActive = false;
  if (page === "home") {
    let done = false; try { done = sessionStorage.getItem("familyIntro") === "1"; } catch (e) {}
    if (location.search.includes("intro=1") || !done) {
      introActive = true;
      const d0 = data();
      const ov = document.createElement("div");
      ov.className = "intro";
      ov.innerHTML = `<canvas class="intro-confetti"></canvas><div class="intro-flash"></div>
        <p class="intro-title">${d0.introTitle}</p>
        <button type="button" class="gift" aria-label="${d0.introTitle}">
          <svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="gBody" x1="0" x2="1"><stop offset="0" stop-color="#8f1822"/><stop offset=".5" stop-color="#c3262f"/><stop offset="1" stop-color="#7d121b"/></linearGradient>
              <linearGradient id="gGold" x1="0" x2="1"><stop offset="0" stop-color="#b98a2e"/><stop offset=".5" stop-color="#f6d98a"/><stop offset="1" stop-color="#b98a2e"/></linearGradient>
            </defs>
            <rect x="28" y="108" width="144" height="112" rx="4" fill="url(#gBody)"/>
            <rect x="88" y="108" width="24" height="112" fill="url(#gGold)"/>
            <g class="gift-lid">
              <rect x="18" y="78" width="164" height="36" rx="5" fill="#a81c26"/>
              <rect x="88" y="78" width="24" height="36" fill="url(#gGold)"/>
              <ellipse cx="68" cy="62" rx="32" ry="20" transform="rotate(-24 68 62)" fill="none" stroke="url(#gGold)" stroke-width="12"/>
              <ellipse cx="132" cy="62" rx="32" ry="20" transform="rotate(24 132 62)" fill="none" stroke="url(#gGold)" stroke-width="12"/>
              <circle cx="100" cy="72" r="13" fill="url(#gGold)"/>
            </g>
          </svg>
        </button>
        <p class="intro-hint">${d0.introHint1}</p>`;
      document.body.appendChild(ov); document.body.classList.add("intro-open");
      const gift = ov.querySelector(".gift"), hint = ov.querySelector(".intro-hint");
      gift.focus();
      let clicks = 0;
      const burst = () => {
        const cv = ov.querySelector(".intro-confetti"), c = cv.getContext("2d");
        cv.width = innerWidth; cv.height = innerHeight;
        const cx = innerWidth / 2, cy = innerHeight / 2, cols = ["#f4d28c","#d8ad62","#e0263c","#2fd3b1","#ffffff","#ee6fa6","#3fa7ff"];
        const ps = Array.from({length: 240}, () => { const a = Math.random() * Math.PI * 2, s = 6 + Math.random() * 18;
          return {x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 6, w: 6 + Math.random() * 9, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[Math.random() * cols.length | 0], l: 1}; });
        let t = 0;
        (function f() {
          c.clearRect(0, 0, cv.width, cv.height);
          ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .985; p.r += p.vr; p.l -= .006;
            c.save(); c.globalAlpha = Math.max(p.l, 0); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = p.c; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); c.restore(); });
          if (++t < 190) requestAnimationFrame(f); else c.clearRect(0, 0, cv.width, cv.height);
        })();
      };
      gift.addEventListener("click", () => {
        clicks++;
        if (clicks === 1) {
          gift.classList.add("shake"); hint.textContent = data().introHint2;
          setTimeout(() => gift.classList.remove("shake"), 900);
        } else if (clicks === 2) {
          gift.disabled = true; gift.classList.add("boom"); ov.classList.add("exploding"); hint.style.display = "none";
          burst();
          setTimeout(() => ov.classList.add("fade"), 1300);
          setTimeout(() => {
            ov.remove(); document.body.classList.remove("intro-open"); introActive = false;
            try { sessionStorage.setItem("familyIntro", "1"); } catch (e) {}
            window.dispatchEvent(new Event("intro-done"));
          }, 2300);
        }
      });
    }
  }

  // ---------- Christmas achievement (homepage, first visit only; add ?achv=1 to the URL to see it again) ----------
  if (page === "home") {
    let seen = false; try { seen = localStorage.getItem("familyAchv") === "1"; } catch (e) {}
    const showAchv = () => {
      const d = data(), t = document.createElement("div");
      t.className = "achv";
      t.innerHTML = `<div class="achv-icon">🎄</div><div class="achv-body"><small>${d.achvTitle}</small><strong>${d.achvName}</strong><span>${d.achvText}</span></div><div class="achv-pts">50</div>`;
      document.body.appendChild(t);
      requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add("show")));
      setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 800); }, 7000);
      try { localStorage.setItem("familyAchv", "1"); } catch (e) {}
    };
    if (introActive || location.search.includes("achv=1")) {
      if (introActive) window.addEventListener("intro-done", () => setTimeout(showAchv, 900), { once: true });
      else setTimeout(showAchv, 1800);
    }
  }

  // ---------- Background music (optional): put audio/stormwind.mp3 in the project ----------
  (() => {
    const a = new Audio("audio/stormwind.mp3");
    a.loop = true; a.volume = 0.35;
    let on = localStorage.getItem("familyMusic") !== "off";
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "music-btn"; btn.setAttribute("aria-label", "Music");
    const paint = () => { btn.textContent = !a.paused ? "🔊" : "🔇"; };
    const saved = parseFloat(sessionStorage.getItem("familyMusicT") || "0");
    a.addEventListener("loadedmetadata", () => { if (saved && saved < a.duration) a.currentTime = saved; });
    const save = () => sessionStorage.setItem("familyMusicT", a.currentTime || 0);
    setInterval(save, 1000); window.addEventListener("pagehide", save);
    const start = () => a.play().then(paint).catch(() => {});
    const firstClick = () => { if (on && a.paused) start(); document.removeEventListener("click", firstClick); };
    if (on) start();
    document.addEventListener("click", firstClick);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (a.paused) { on = true; localStorage.setItem("familyMusic", "on"); start(); }
      else { on = false; localStorage.setItem("familyMusic", "off"); a.pause(); paint(); }
    });
    a.addEventListener("error", () => btn.remove());   // no file = no button
    a.addEventListener("play", paint); a.addEventListener("pause", paint);
    paint(); document.body.appendChild(btn);
  })();
})();
