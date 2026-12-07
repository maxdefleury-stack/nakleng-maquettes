/* NAKLENG studio — page « Aperçu de votre futur Instagram ».
   Chaque page définit window.APERCU = { brand, handle, bio, accent, ink, bg, posts:[{t,kind,caption,bg}], weeks:[...] }
   puis charge ce script. Rendu : profil + grille 3x3 + légende au clic + calendrier + bouton RDV WhatsApp. */
(function () {
  const A = window.APERCU;
  const WA = "https://wa.me/33755621870?text=" + encodeURIComponent("Bonjour, j'ai vu l'aperçu de notre futur Instagram et j'aimerais en discuter.");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  document.documentElement.style.setProperty("--ac", A.accent);
  document.documentElement.style.setProperty("--ink", A.ink);
  document.documentElement.style.setProperty("--bg", A.bg);
  document.title = "Aperçu Instagram — " + A.brand;

  const css = document.createElement("style");
  css.textContent = `
  :root{--line:#e6e2dc;--muted:#6b6b70;--card:#fff}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Inter,system-ui,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55}
  .demo{background:#141414;color:#eee;font-size:12.5px;text-align:center;padding:8px 14px}.demo b{color:#f0c27b}
  .w{max-width:980px;margin:0 auto;padding:0 18px}
  .intro{padding:34px 0 10px}.intro small{font-weight:600;color:var(--ac);letter-spacing:2px;text-transform:uppercase;font-size:12px}
  .intro h1{font-family:"Playfair Display",Georgia,serif;font-weight:500;font-size:clamp(30px,5vw,48px);line-height:1.1;margin:8px 0 10px;text-wrap:balance}
  .intro p{color:var(--muted);max-width:620px}
  .layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:26px;padding:26px 0 40px;align-items:start}
  @media(max-width:860px){.layout{grid-template-columns:1fr}}
  .phone{background:var(--card);border:1px solid var(--line);border-radius:26px;padding:18px;max-width:520px;width:100%;justify-self:center;box-shadow:0 20px 50px rgba(0,0,0,.08)}
  .prof{display:flex;gap:14px;align-items:center;margin-bottom:12px}
  .av{width:68px;height:68px;border-radius:50%;background:var(--ac);color:#fff;display:grid;place-items:center;font:600 22px "Playfair Display",serif;flex:none;outline:3px solid #fff;box-shadow:0 0 0 5px var(--ac)}
  .prof b{display:block;font-size:16px}.prof span{font-size:13px;color:var(--muted)}
  .bio{font-size:13.5px;white-space:pre-line;margin-bottom:12px}
  .hl{display:flex;gap:12px;overflow-x:auto;padding-bottom:12px;margin-bottom:6px;border-bottom:1px solid var(--line)}
  .hl div{flex:none;text-align:center;font-size:11.5px;color:var(--muted)}.hl i{display:block;width:54px;height:54px;border-radius:50%;border:2px solid var(--line);margin:0 auto 4px;background:var(--bg)}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
  .tile{aspect-ratio:4/5;border:0;cursor:pointer;position:relative;padding:12px;display:flex;flex-direction:column;justify-content:flex-end;text-align:left;color:#fff;font:600 13px/1.25 Inter,sans-serif;overflow:hidden}
  .tile .k{position:absolute;top:8px;right:8px;font-size:10px;background:rgba(0,0,0,.35);padding:2px 7px;border-radius:999px;font-weight:600}
  .tile big{font:500 18px/1.15 "Playfair Display",serif;display:block;margin-bottom:4px}
  .tile[aria-pressed="true"]{outline:3px solid var(--ink);outline-offset:-3px}
  .cap{margin-top:14px;background:var(--bg);border-radius:14px;padding:14px;font-size:14px;white-space:pre-line}
  .cap b{display:block;margin-bottom:4px}
  aside{display:grid;gap:16px}
  .box{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:20px}
  .box h2{font:500 22px "Playfair Display",serif;margin-bottom:10px}
  .box ul{list-style:none;display:grid;gap:8px;font-size:14px}.box li b{color:var(--ac)}
  .wk{display:grid;gap:10px}.wk div{border-left:3px solid var(--ac);padding-left:10px;font-size:14px}.wk b{display:block}
  .cta{display:block;text-align:center;background:var(--ac);color:#fff;text-decoration:none;font-weight:600;padding:14px 18px;border-radius:999px}
  .fab{position:fixed;right:16px;bottom:16px;background:#17181b;color:#fff;text-decoration:none;border-radius:999px;padding:13px 20px;font:600 14.5px system-ui;box-shadow:0 8px 24px rgba(0,0,0,.25)}
  footer{padding:20px 0 70px;font-size:13px;color:var(--muted)}`;
  document.head.appendChild(css);

  const posts = A.posts.map((p, i) => `<button class="tile" data-i="${i}" aria-pressed="${i === 0}" style="background:${p.bg}">
      <span class="k">${esc(p.kind)}</span><big>${esc(p.t)}</big></button>`).join("");
  document.body.innerHTML = `
  <div class="demo">Aperçu proposé par <b>NAKLENG studio</b> — démonstration non officielle, réalisée à partir d'informations publiques.</div>
  <div class="w">
    <div class="intro"><small>Aperçu · ${esc(A.brand)}</small>
      <h1>${esc(A.headline)}</h1><p>${esc(A.intro)}</p></div>
    <div class="layout">
      <div class="phone">
        <div class="prof"><div class="av">${esc(A.initials)}</div><div><b>${esc(A.handle)}</b><span>${esc(A.sub)}</span></div></div>
        <p class="bio">${esc(A.bio)}</p>
        <div class="hl">${A.highlights.map(h => `<div><i></i>${esc(h)}</div>`).join("")}</div>
        <div class="grid">${posts}</div>
        <div class="cap" id="cap"></div>
      </div>
      <aside>
        <div class="box"><h2>Ce qu'on publierait</h2><ul>${A.pillars.map(p => `<li><b>${esc(p[0])}</b> — ${esc(p[1])}</li>`).join("")}</ul></div>
        <div class="box"><h2>Un mois type</h2><div class="wk">${A.weeks.map(w => `<div><b>${esc(w[0])}</b>${esc(w[1])}</div>`).join("")}</div></div>
        <a class="cta" href="${WA}" target="_blank" rel="noopener">Prendre un rendez-vous</a>
      </aside>
    </div>
    <footer>Les visuels sont des exemples de mise en page : les vrais posts utiliseraient vos photos et vidéos. — NAKLENG studio · naklengstudio.com</footer>
  </div>
  <a class="fab" href="${WA}" target="_blank" rel="noopener">Prendre un rendez-vous</a>`;

  const cap = document.getElementById("cap");
  function show(i) {
    const p = A.posts[i];
    cap.innerHTML = `<b>${esc(A.handle)}</b>${esc(p.caption)}`;
    document.querySelectorAll(".tile").forEach(t => t.setAttribute("aria-pressed", t.dataset.i == i));
  }
  document.querySelectorAll(".tile").forEach(t => t.addEventListener("click", () => show(+t.dataset.i)));
  show(0);
})();
