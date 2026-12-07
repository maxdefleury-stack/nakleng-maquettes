/* NAKLENG studio — mode « Modifier mon site » pour les maquettes.
   Le prospect modifie textes et couleurs dans sa page ; c'est enregistré dans SON navigateur
   (localStorage), rien n'est envoyé ailleurs. Inclure avec :
   <script src="../editeur.js" data-calendly="https://..." data-email="..." defer></script> */
(function () {
  const me = document.currentScript;
  const CAL = (me && me.dataset.calendly) || "https://calendly.com/anthony-chanthanongsy/diagnostic-de-ta-marque-30-min";
  const MAIL = (me && me.dataset.email) || "naklengstudio@gmail.com";
  const KEY = "nakleng-edit:" + location.pathname;
  const root = document.documentElement;
  const css = getComputedStyle(root);
  const accentVar = css.getPropertyValue("--ac").trim() ? "--ac" : "--accent";
  const original = { accent: css.getPropertyValue(accentVar).trim(), bg: css.getPropertyValue("--bg").trim() };

  /* éléments modifiables : textes du site, hors bandeau de démo et hors éditeur */
  const SEL = "h1,h2,h3,p,li,.tag,.lead,.logo,.place b,.place span,.btn,.k,.num";
  const nodes = [...document.querySelectorAll(SEL)].filter(el => !el.closest(".demo,.nk-ui") && !el.querySelector(SEL));
  const origHtml = nodes.map(el => el.innerHTML);
  nodes.forEach((el, i) => { el.dataset.nkId = i; el.dataset.nkOrig = el.textContent; });

  /* restaurer ce que le prospect a déjà modifié (stocké dans son propre navigateur) */
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { saved = {}; }
  Object.entries(saved.html || {}).forEach(([i, h]) => { const n = nodes[+i]; if (n) n.innerHTML = h; });
  if (saved.accent) root.style.setProperty(accentVar, saved.accent);
  if (saved.bg) root.style.setProperty("--bg", saved.bg);

  function save() {
    const texts = {}, html = {};
    nodes.forEach((n, i) => { if (n.innerHTML !== origHtml[i]) { html[i] = n.innerHTML; texts[i] = n.textContent; } });
    saved = { texts, html, accent: root.style.getPropertyValue(accentVar) || "", bg: root.style.getPropertyValue("--bg") || "" };
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    count.textContent = Object.keys(texts).length + (saved.accent || saved.bg ? 1 : 0);
  }

  /* interface */
  const style = document.createElement("style");
  style.textContent = `
  .nk-ui{position:fixed;right:16px;bottom:16px;z-index:9999;font:500 14px/1.4 system-ui,sans-serif;color:#17181b}
  .nk-fab{background:#17181b;color:#fff;border:0;border-radius:999px;padding:13px 20px;font:600 14.5px system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)}
  .nk-panel{background:#fff;border-radius:18px;padding:16px;width:min(320px,calc(100vw - 32px));box-shadow:0 12px 40px rgba(0,0,0,.28);display:grid;gap:12px}
  .nk-panel h4{margin:0;font-size:16px}.nk-panel p{margin:0;color:#5c5f66;font-size:13px}
  .nk-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
  .nk-row input[type=color]{width:44px;height:32px;border:1px solid #ddd;border-radius:8px;padding:2px;background:#fff}
  .nk-btns{display:flex;gap:8px;flex-wrap:wrap}
  .nk-btns button,.nk-btns a{flex:1;text-align:center;text-decoration:none;border-radius:10px;padding:10px 12px;font:600 13.5px system-ui,sans-serif;cursor:pointer;border:1.5px solid #ddd;background:#fff;color:#17181b}
  .nk-btns .nk-main{background:#17181b;color:#fff;border-color:#17181b}
  body.nk-on [data-nk-id]{outline:1.5px dashed rgba(120,120,120,.6);outline-offset:3px;border-radius:4px;cursor:text}
  body.nk-on [data-nk-id]:focus{outline:2px solid #2c4bd6;background:rgba(44,75,214,.06)}
  body.nk-on a[data-nk-id]{pointer-events:auto}
  .nk-count{display:inline-block;min-width:20px;padding:1px 7px;border-radius:999px;background:#eef0ff;color:#2c4bd6;font-weight:700;font-size:12px;text-align:center}
  .nk-ui [hidden]{display:none!important}
  @media print{.nk-ui{display:none}}`;
  document.head.appendChild(style);

  const ui = document.createElement("div");
  ui.className = "nk-ui";
  ui.innerHTML = `
    <button class="nk-fab" type="button">Modifier mon site</button>
    <div class="nk-panel" hidden>
      <div class="nk-row"><h4>Mode édition</h4><span class="nk-count" title="Modifications">0</span></div>
      <p>Cliquez sur n'importe quel texte pour le changer. Vos modifications restent sur cet appareil.</p>
      <div class="nk-row"><label for="nk-ac">Couleur principale</label><input type="color" id="nk-ac"></div>
      <div class="nk-row"><label for="nk-bg">Couleur de fond</label><input type="color" id="nk-bg"></div>
      <div class="nk-btns">
        <button type="button" class="nk-reset">Réinitialiser</button>
        <button type="button" class="nk-done nk-main">Terminer</button>
      </div>
    </div>
    <div class="nk-panel nk-end" hidden>
      <h4>Votre site vous plaît ?</h4>
      <p>On peut le mettre en ligne à votre nom, avec vos photos et votre adresse web.</p>
      <div class="nk-btns">
        <a class="nk-main" href="${CAL}" target="_blank" rel="noopener">Réserver 30 min</a>
        <a class="nk-mail" href="#">M'envoyer mes changements</a>
      </div>
      <div class="nk-btns"><button type="button" class="nk-again">Continuer à modifier</button></div>
    </div>`;
  document.body.appendChild(ui);
  const fab = ui.querySelector(".nk-fab"), panel = ui.querySelector(".nk-panel"), end = ui.querySelector(".nk-end");
  const count = ui.querySelector(".nk-count"), ac = ui.querySelector("#nk-ac"), bg = ui.querySelector("#nk-bg");

  const toHex = v => { const c = document.createElement("canvas").getContext("2d"); c.fillStyle = v || "#000"; return c.fillStyle; };
  ac.value = toHex(saved.accent || original.accent);
  bg.value = toHex(saved.bg || original.bg);
  save();

  function stopLinks(e) { if (document.body.classList.contains("nk-on") && e.target.closest("[data-nk-id]")) e.preventDefault(); }
  document.addEventListener("click", stopLinks, true);

  function edit(on) {
    document.body.classList.toggle("nk-on", on);
    nodes.forEach(n => { n.contentEditable = on ? "true" : "false"; });
    fab.hidden = on; panel.hidden = !on; end.hidden = true;
  }
  fab.onclick = () => edit(true);
  ui.querySelector(".nk-again").onclick = () => edit(true);
  ui.querySelector(".nk-done").onclick = () => { edit(false); fab.hidden = true; end.hidden = false; save(); };
  nodes.forEach(n => {
    n.addEventListener("input", save);
    n.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); n.blur(); } });
    n.addEventListener("paste", e => { e.preventDefault(); const t = (e.clipboardData || window.clipboardData).getData("text/plain"); document.execCommand("insertText", false, t); });
  });
  ac.oninput = () => { root.style.setProperty(accentVar, ac.value); save(); };
  bg.oninput = () => { root.style.setProperty("--bg", bg.value); save(); };
  ui.querySelector(".nk-reset").onclick = () => {
    nodes.forEach((n, i) => { n.innerHTML = origHtml[i]; });
    root.style.removeProperty(accentVar); root.style.removeProperty("--bg");
    ac.value = toHex(original.accent); bg.value = toHex(original.bg);
    try { localStorage.removeItem(KEY); } catch (e) {}
    save();
  };
  ui.querySelector(".nk-mail").onclick = e => {
    e.preventDefault();
    const lines = Object.entries(saved.texts || {}).map(([i, t]) => `- « ${nodes[+i].dataset.nkOrig.trim()} » → « ${t.trim()} »`);
    if (saved.accent) lines.push(`- Couleur principale : ${saved.accent}`);
    if (saved.bg) lines.push(`- Couleur de fond : ${saved.bg}`);
    const body = `Bonjour NAKLENG,\n\nVoici mes modifications sur la maquette (${location.href}) :\n\n${lines.join("\n") || "- (aucune pour l'instant)"}\n\nÀ bientôt`;
    location.href = `mailto:${MAIL}?subject=${encodeURIComponent("Mes modifications sur ma maquette")}&body=${encodeURIComponent(body)}`;
  };
})();
