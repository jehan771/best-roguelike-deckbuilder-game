/* EMBERDECK rendering: procedural SVG icons and card art, the top bar, the
   combat arena (hand, energy orbs, piles, enemy intents) and every screen —
   title, map, reward draft, shop, rest, event, treasure, victory, defeat. */
"use strict";

const ICONS = {
  sword:  `<path d="M72 8 L92 8 L92 28 L44 76 L30 62Z" fill="#d8e4e8"/><path d="M24 56 L44 76 L34 86 L14 66Z" fill="#ffb042"/><path d="M14 66 L8 92 L34 86Z" fill="#7a4a16"/>`,
  shield: `<path d="M50 6 L86 18 L86 48 Q86 80 50 96 Q14 80 14 48 L14 18Z" fill="#2e7db8"/><path d="M50 16 L76 25 L76 48 Q76 72 50 85 Q24 72 24 48 L24 25Z" fill="#7fc4e8"/><path d="M50 26 L50 76 M30 38 L70 38" stroke="#174e78" stroke-width="7"/>`,
  flame:  `<path d="M50 4 Q66 30 78 48 Q90 68 74 86 Q60 100 42 92 Q20 82 26 56 Q30 40 42 30 Q40 46 50 52 Q44 28 50 4Z" fill="#e86a17"/><path d="M50 44 Q62 58 60 74 Q58 88 46 86 Q34 82 38 66 Q42 54 50 44Z" fill="#ffd98a"/>`,
  anvil:  `<path d="M8 30 L92 30 L78 46 L62 46 L62 62 L78 62 L78 80 L22 80 L22 62 L38 62 L38 46 L22 46Z" fill="#5a686c"/><path d="M8 30 L92 30 L86 38 L14 38Z" fill="#9fb2b8"/>`,
  spark:  `<path d="M56 4 L24 56 L46 56 L38 96 L78 40 L54 40Z" fill="#ffd93c" stroke="#b8860b" stroke-width="4"/>`,
  axe:    `<path d="M38 96 L70 22 L84 28 L52 100Z" fill="#7a4a16"/><path d="M66 8 Q96 20 92 52 Q74 40 58 44 Q56 22 66 8Z" fill="#b9cdd8"/><path d="M60 44 Q76 40 92 52 L84 64 Q68 54 56 56Z" fill="#7d8b8f"/>`,
  veil:   `<path d="M20 86 Q14 40 50 16 Q86 40 80 86 Q66 70 50 84 Q34 70 20 86Z" fill="#9fd8de"/><circle cx="38" cy="48" r="6" fill="#0d3542"/><circle cx="62" cy="48" r="6" fill="#0d3542"/>`,
  wind:   `<path d="M12 36 Q52 24 76 36 Q88 44 78 56 Q68 66 54 56 M8 62 Q44 52 66 62 Q76 70 66 80" stroke="#7fe6ee" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  dart:   `<path d="M84 12 L40 56 L30 44 L66 16Z" fill="#9fe870"/><path d="M40 56 L18 84 L30 88 L26 98 L48 70Z" fill="#d8e4e8"/><circle cx="76" cy="24" r="7" fill="#3f9e4d"/>`,
  bell:   `<path d="M50 10 Q78 22 80 58 L88 76 L12 76 L20 58 Q22 22 50 10Z" fill="#c98a2d"/><path d="M30 76 L70 76 L64 88 L36 88Z" fill="#8a6a34"/><circle cx="50" cy="94" r="7" fill="#5a4210"/><circle cx="50" cy="8" r="6" fill="#8a6a34"/>`,
  fang:   `<path d="M26 10 Q44 44 36 92 Q18 52 14 18Z" fill="#f3e9d2"/><path d="M74 10 Q56 44 64 92 Q82 52 86 18Z" fill="#e2d2ae"/>`,
  wave:   `<path d="M6 66 Q26 34 50 52 Q72 68 94 40 L94 84 Q70 98 48 84 Q26 70 6 84Z" fill="#2e9db8"/><path d="M6 66 Q26 34 50 52 Q60 59 72 54" stroke="#bfe6ea" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  heart:  `<path d="M50 90 Q12 62 14 34 Q16 12 38 14 Q50 16 50 30 Q50 16 62 14 Q84 12 86 34 Q88 62 50 90Z" fill="#e8482e"/><path d="M30 30 Q38 22 46 28" stroke="#ffb0a0" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  hammer: `<path d="M44 44 L78 78 L66 90 L32 56Z" fill="#7a4a16"/><path d="M14 30 Q14 10 36 10 L66 10 L66 40 L36 40 Q14 40 14 30Z" fill="#87969a"/><path d="M66 10 L84 18 L84 32 L66 40Z" fill="#5a686c"/>`,
  flask:  `<path d="M42 8 L58 8 L58 34 Q82 48 80 72 Q78 94 50 94 Q22 94 20 72 Q18 48 42 34Z" fill="#bfe6ea" opacity=".85"/><path d="M28 64 Q50 52 72 64 Q74 86 50 86 Q26 86 28 64Z" fill="#8a4fd6"/><circle cx="42" cy="72" r="5" fill="#d8bfff"/><circle cx="58" cy="78" r="4" fill="#d8bfff"/>`,
  sun:    `<circle cx="50" cy="50" r="26" fill="#ffb042"/><g stroke="#e86a17" stroke-width="8" stroke-linecap="round"><path d="M50 6 L50 18 M50 82 L50 94 M6 50 L18 50 M82 50 L94 50 M19 19 L27 27 M73 73 L81 81 M81 19 L73 27 M27 73 L19 81"/></g>`,
  phoenix:`<path d="M50 92 Q38 62 20 52 Q34 50 40 40 Q30 36 26 24 Q44 30 50 16 Q56 30 74 24 Q70 36 60 40 Q66 50 80 52 Q62 62 50 92Z" fill="#e86a17"/><circle cx="50" cy="46" r="9" fill="#ffd98a"/>`,
  dragon: `<path d="M24 84 Q16 44 48 30 L44 14 L60 26 Q86 22 90 44 L74 52 Q88 66 76 84 Q54 96 24 84Z" fill="#37966d"/><circle cx="66" cy="42" r="6" fill="#ffd98a"/><path d="M76 62 L92 72 L72 76Z" fill="#e8482e"/>`,
  crown:  `<path d="M12 76 L18 32 L38 54 L50 24 L62 54 L82 32 L88 76Z" fill="#ffb042"/><rect x="12" y="76" width="76" height="12" rx="4" fill="#c98a2d"/><circle cx="50" cy="62" r="7" fill="#e8482e"/>`,
  gold:   `<circle cx="50" cy="50" r="38" fill="#ffb042" stroke="#8a5a12" stroke-width="6"/><circle cx="50" cy="50" r="26" fill="none" stroke="#c98a2d" stroke-width="5"/><path d="M50 32 L56 44 L68 46 L59 54 L62 66 L50 59 L38 66 L41 54 L32 46 L44 44Z" fill="#8a5a12"/>`,
  fight:  `<path d="M64 10 L88 10 L88 34 L40 82 L26 68Z" fill="#d8e4e8"/><path d="M20 62 L38 80 L28 90 L10 72Z" fill="#ffb042"/><path d="M36 10 L12 10 L12 34 L60 82 L74 68Z" fill="#b9cdd8" opacity=".0"/><path d="M30 14 L66 62 L54 74 L18 26Z" fill="#9fb2b8"/><path d="M74 66 L90 82 L80 92 L64 76Z" fill="#ffb042"/>`,
  elite:  `<path d="M50 4 L62 34 L94 36 L68 56 L78 88 L50 68 L22 88 L32 56 L6 36 L38 34Z" fill="#ffb042" stroke="#8a5a12" stroke-width="4"/>`,
  rest:   `<path d="M50 8 Q64 30 74 46 Q84 64 70 80 Q56 94 40 86 Q22 76 28 54 Q32 40 42 32 Q40 46 50 52 Q44 30 50 8Z" fill="#ff8a3c"/><path d="M18 92 L82 78 M18 78 L82 92" stroke="#7a4a16" stroke-width="9" stroke-linecap="round"/>`,
  shop:   `<path d="M16 40 L84 40 L78 88 L22 88Z" fill="#8a6a34"/><path d="M12 40 Q12 14 32 16 Q36 28 50 28 Q64 28 68 16 Q88 14 88 40Z" fill="#e8482e"/><circle cx="50" cy="62" r="13" fill="#ffb042"/>`,
  event:  `<circle cx="50" cy="50" r="42" fill="#8a4fd6"/><path d="M38 36 Q38 22 52 22 Q66 22 66 36 Q66 47 52 52 L52 62" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="52" cy="76" r="6" fill="#fff"/>`,
  treasure:`<path d="M14 44 L86 44 L86 84 L14 84Z" fill="#7a4a16"/><path d="M14 44 Q14 18 50 18 Q86 18 86 44Z" fill="#96600a"/><rect x="42" y="40" width="16" height="22" rx="3" fill="#ffb042"/><path d="M14 56 L86 56" stroke="#ffb042" stroke-width="5"/>`,
  boss:   `<circle cx="50" cy="50" r="24" fill="#ffd98a"/><g stroke="#e86a17" stroke-width="8" stroke-linecap="round"><path d="M50 4 L50 16 M50 84 L50 96 M4 50 L16 50 M84 50 L96 50 M17 17 L25 25 M75 75 L83 83 M83 17 L75 25 M25 75 L17 83"/></g><circle cx="42" cy="46" r="4.5" fill="#7a2408"/><circle cx="58" cy="46" r="4.5" fill="#7a2408"/><path d="M38 60 Q50 52 62 60" stroke="#7a2408" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  attack: `<path d="M72 8 L92 8 L92 28 L44 76 L30 62Z" fill="#fff"/><path d="M24 56 L44 76 L34 86 L14 66Z" fill="#ffd98a"/><path d="M14 66 L8 92 L34 86Z" fill="#5a3405"/>`,
  defend: `<path d="M50 6 L86 18 L86 48 Q86 80 50 96 Q14 80 14 48 L14 18Z" fill="#fff"/><path d="M50 18 L74 27 L74 48 Q74 70 50 82 Q26 70 26 48 L26 27Z" fill="#7fc4e8"/>`,
  buff:   `<path d="M50 8 L84 52 L62 52 L62 92 L38 92 L38 52 L16 52Z" fill="#fff"/>`,
  debuff: `<path d="M50 92 L16 48 L38 48 L38 8 L62 8 L62 48 L84 48Z" fill="#fff"/>`,
  special:`<path d="M50 4 L60 34 L92 34 L66 54 L76 88 L50 66 L24 88 L34 54 L8 34 L40 34Z" fill="#fff"/>`,
  deck:   `<rect x="26" y="14" width="52" height="74" rx="8" fill="#14505f" stroke="#ffb042" stroke-width="5"/><path d="M52 30 Q62 46 66 54 Q70 66 58 72 Q46 76 40 64 Q36 50 46 42 Q44 52 52 56 Q47 42 52 30Z" fill="#ffb042"/>`,
};
function iconSvg(name) {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${ICONS[name] || ICONS.flame}</svg>`;
}
const ART_BG = { sword:"#7a2a1e", shield:"#174e78", flame:"#8a3408", anvil:"#334144",
  spark:"#6e5410", axe:"#5a2a3a", veil:"#14505f", wind:"#1d6076", dart:"#1f6428",
  bell:"#6e5410", fang:"#4d2c3a", wave:"#0d4a5f", heart:"#7a1e2e", hammer:"#4d3a1e",
  flask:"#3a2a6e", sun:"#8a4a08", phoenix:"#8a3408", dragon:"#1f5c40", crown:"#6e5410" };

function cardHtml(inst, opts) {
  opts = opts || {};
  const d = cardDef(inst);
  const name = d.name + (inst.up ? "+" : "");
  const text = inst.up ? d.upText : d.text;
  const cls = ["card", "rarity-" + d.rarity, d.id === "soot" ? "soot" : "",
               opts.unplayable ? "unplayable" : "", opts.selected ? "selected" : ""].join(" ");
  return `<div class="${cls}" ${opts.attrs || ""} ${opts.style ? `style="${opts.style}"` : ""}>
    ${d.unplayable ? "" : `<div class="cost">${d.cost}</div>`}
    <div class="cname">${name}</div>
    <div class="cart" style="background:radial-gradient(circle at 50% 65%, ${ART_BG[d.art] || "#14505f"} 0%, #082631 88%)">${iconSvg(d.art)}</div>
    <div class="ctype">${d.type}${d.rarity === "rare" ? " · Rare" : d.rarity === "uncommon" ? " · Uncommon" : ""}</div>
    <div class="ctext">${text}</div>
    ${opts.key ? `<div class="keyhint">${opts.key}</div>` : ""}
  </div>`;
}

function statusChips(status) {
  const defs = [
    ["strength", "STR", "#e86a17", "buff"], ["dex", "DEX", "#2e9db8", "wind"],
    ["thorns", "THORNS", "#3f9e4d", "crown"], ["burn", "BURN", "#e8482e", "flame"],
    ["poison", "POISON", "#3f9e4d", "dart"], ["vuln", "VULN", "#d63a6e", "debuff"],
    ["weak", "WEAK", "#8a4fd6", "debuff"], ["frail", "FRAIL", "#7d8b8f", "debuff"],
  ];
  return defs.filter(([k]) => status[k] > 0)
    .map(([k, label, color, icon]) =>
      `<span class="status-chip" style="background:${color}">${iconSvg(icon)}${label} ${status[k]}</span>`)
    .join("");
}

function renderTopbar() {
  const el = document.getElementById("topbar");
  const hpPct = Math.max(0, Math.round(100 * G.hp / G.maxHp));
  el.innerHTML = `
    <div class="logo">EMBERDECK</div>
    <div class="stat">Floor <b>${G.floor}</b> / ${MAP_FLOORS + 1}</div>
    <div class="stat"><span style="color:#ff8a5c;font-weight:bold">HP</span>
      <div class="hpbar"><i style="width:${hpPct}%"></i></div><b>${G.hp}/${G.maxHp}</b></div>
    <div class="stat"><span style="width:26px;height:26px;display:inline-block">${iconSvg("gold")}</span><b>${G.gold}</b> gold</div>
    <div class="stat">Deck <b>${G.deck.length}</b> cards</div>
    <div class="relics">${G.relics.map(id =>
      `<div class="relic-chip" title="${RELIC_BY_ID[id].name}: ${RELIC_BY_ID[id].text}">${iconSvg(RELIC_BY_ID[id].icon)}</div>`).join("")}</div>
    <div class="spacer"></div>
    <button class="icon-btn" id="btn-deck">Deck</button>
    <button class="icon-btn" id="btn-help">? Help</button>
    <button class="icon-btn" id="btn-mute">${Sound.muted ? "Unmute" : "Mute"}</button>`;
  document.getElementById("btn-deck").onclick = () => showDeckOverlay();
  document.getElementById("btn-help").onclick = () => showHelpOverlay();
  document.getElementById("btn-mute").onclick = e => {
    Sound.muted = !Sound.muted; e.target.textContent = Sound.muted ? "Unmute" : "Mute";
  };
}

function floaterAt(el, text, color, size) {
  const stage = document.getElementById("stage");
  const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
  const scale = s.width / 1280;
  const f = document.createElement("div");
  f.className = "floater";
  f.textContent = text;
  f.style.left = ((r.left - s.left) / scale + r.width / scale / 2) + "px";
  f.style.top = ((r.top - s.top) / scale + 30) + "px";
  f.style.color = color; f.style.fontSize = (size || 38) + "px";
  document.getElementById("floaters").appendChild(f);
  setTimeout(() => f.remove(), 1200);
}
let toastTimer = null;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.style.display = "none"; }, 1900);
}
function banner(msg) {
  const b = document.getElementById("turn-banner");
  if (!b) return;
  b.textContent = msg; b.style.display = "block";
  clearTimeout(b._t);
  b._t = setTimeout(() => { b.style.display = "none"; }, 950);
}

/* ---------- combat screen ---------- */
function fighterHtml(kind, name, hp, maxHp, block, status, art, extra) {
  const pct = Math.max(0, Math.round(100 * hp / maxHp));
  return `${extra || ""}
    <div class="body">${art}</div>
    <div><span class="nameplate">${name}</span></div>
    <div class="hpwrap"><div class="hpbar-big"><i style="width:${pct}%"></i>
      <span>${hp} / ${maxHp}</span></div></div>
    ${block > 0 ? `<div class="block-chip">${iconSvg("defend")}${block}</div>` : ""}
    <div class="status-row">${statusChips(status)}</div>`;
}

function renderCombat() {
  if (G.screen !== "combat") return;
  const screen = document.getElementById("screen");
  const enemies = Combat.enemies.map((e, i) => {
    const size = ENEMIES[e.id].boss ? 272 : ENEMIES[e.id].elite ? 238 : 214;
    const intent = e.dead ? "" :
      `<div class="intent ${e.move.kind}">${iconSvg(e.move.kind === "attack" ? "attack" :
        e.move.kind === "defend" ? "defend" : e.move.kind === "buff" ? "buff" :
        e.move.kind === "debuff" ? "debuff" : "special")}${intentLabel(e.move)}</div>`;
    const targetable = Combat.selected >= 0 && !e.dead;
    return `<div class="fighter ${e.dead ? "dead" : ""} ${targetable ? "targetable" : ""}"
        id="enemy-${i}" data-enemy="${i}" style="width:${size + 30}px">
      <div style="width:${size}px;height:${size}px;margin:0 auto" class="body-wrap">
        ${fighterHtml("enemy", e.name, e.hp, e.maxHp, e.block, e.status,
                      `<div style="width:${size}px;height:${size}px">${ENEMY_ART[e.id]()}</div>`, intent)}
      </div></div>`;
  }).join("");
  const hand = Combat.hand.map((inst, i) => {
    const n = Combat.hand.length;
    const rot = n > 1 ? (i - (n - 1) / 2) * 4.5 : 0;
    const lift = n > 1 ? Math.abs(i - (n - 1) / 2) * 7 : 0;
    return cardHtml(inst, {
      key: i + 1, unplayable: !canPlay(inst), selected: Combat.selected === i,
      attrs: `data-hand="${i}"`,
      style: `transform:rotate(${rot}deg) translateY(${lift}px);z-index:${i + 1}`,
    });
  }).join("");
  const orbs = Array.from({ length: Math.max(Combat.maxEnergy, Combat.energy) }, (_, i) =>
    `<div class="orb ${i < Combat.energy ? "" : "spent"}"></div>`).join("");
  screen.innerHTML = `
  <div id="arena">
    <div id="turn-banner"></div>
    <div id="hero-zone" class="fighter">
      ${fighterHtml("hero", "YOU · Forge Knight", G.hp, G.maxHp, G.block, G.status,
                    `<div style="width:222px;height:222px;margin:0 auto">${ENEMY_ART.hero()}</div>`)}
    </div>
    <div id="enemy-zone">${enemies}</div>
    <div id="combat-bar">
      <div id="energy"><div class="orbs">${orbs}</div>
        <div class="enum">${Combat.energy}/${Combat.maxEnergy}</div>
        <div class="elabel">ENERGY</div></div>
      <div class="pile" id="draw-pile"><div class="stack">${iconSvg("deck")}</div>
        <div class="count">${Combat.drawPile.length}</div><div class="plabel">DRAW PILE</div></div>
      <div id="hand">${hand}</div>
      <div class="pile" id="discard-pile"><div class="stack">${iconSvg("veil")}</div>
        <div class="count">${Combat.discardPile.length}</div><div class="plabel">DISCARD</div></div>
      <button class="btn" id="end-turn" ${Combat.busy ? "disabled style='opacity:.55'" : ""}>END TURN ▸</button>
    </div>
  </div>`;
  screen.querySelectorAll("[data-hand]").forEach(el => {
    el.addEventListener("click", () => onHandCardClick(+el.dataset.hand));
  });
  screen.querySelectorAll("[data-enemy]").forEach(el => {
    el.addEventListener("click", () => onEnemyClick(+el.dataset.enemy));
  });
  document.getElementById("end-turn").onclick = () => { Sound.card(); endTurn(); };
  document.getElementById("draw-pile").onclick = () =>
    showPileOverlay("Draw pile (shuffled order hidden)", Combat.drawPile);
  document.getElementById("discard-pile").onclick = () =>
    showPileOverlay("Discard pile", Combat.discardPile);
  renderTopbar();
}

function onHandCardClick(i) {
  const inst = Combat.hand[i];
  if (!inst || Combat.busy) return;
  if (!canPlay(inst)) { toast(cardDef(inst).unplayable ? "Soot is unplayable!" : "Not enough Energy!"); return; }
  Sound.ensure(); Sound.startMusic();
  const def = cardDef(inst);
  if (def.target === "enemy" && livingEnemies().length > 1) {
    Combat.selected = Combat.selected === i ? -1 : i;
    if (Combat.selected >= 0) toast("Choose a target for " + def.name);
    renderCombat();
    return;
  }
  playCard(i, def.target === "enemy" ? Combat.enemies.indexOf(livingEnemies()[0]) : null);
}
function onEnemyClick(i) {
  if (Combat.selected < 0 || Combat.enemies[i].dead) return;
  playCard(Combat.selected, i);
}

/* ---------- non-combat screens ---------- */
function showScreen(name) { G.screen = name; }
function setScreen(html) { document.getElementById("screen").innerHTML = html; renderTopbar(); }

function renderTitle() {
  showScreen("title");
  const demo = ["dragonbreath", "flamewave", "supernova"].map(id => ({ id, up: false }));
  setScreen(`<div class="center-col">
    <div><h1 class="title">EMBERDECK</h1>
    <div class="subtitle">— FORGE OF THE DROWNED SUN —</div></div>
    <div class="title-cards">${demo.map(c => cardHtml(c)).join("")}</div>
    <div style="font-size:21px;color:#e8f2f4;text-align:center;max-width:860px;line-height:1.5">
      A roguelike deckbuilder. Climb <b style="color:#ffd98a">13 floors</b> of the sunken forge,
      draft cards, forge synergies of <b style="color:#ff8a3c">Burn</b>, <b style="color:#9fe870">Poison</b>
      and <b style="color:#7fe6ee">Thorns</b> — and read every enemy intent before it lands.
      At the top waits <b style="color:#ffb042">THE DROWNED SUN</b>.</div>
    <div style="display:flex;gap:20px">
      <button class="btn" id="btn-start" style="font-size:28px;padding:16px 46px">▶ START THE CLIMB</button>
      <button class="btn ghost" id="btn-how">HOW TO PLAY</button>
    </div>
    <div style="font-size:16px;color:#9fc6cc">Mouse or keys 1–9 to play cards · E / Space ends turn · every run is seeded and different</div>
  </div>`);
  document.getElementById("btn-start").onclick = () => { Sound.ensure(); Sound.startMusic(); Sound.bell(); newRun(); };
  document.getElementById("btn-how").onclick = () => showHelpOverlay();
}

function renderMapScreen() {
  showScreen("map");
  const reachable = reachableNodes();
  const board = renderMapBoard(G.map, G.currentNode, reachable, node => enterRoom(node));
  setScreen(`<div id="map-wrap">
    <div id="map-side">
      <h2>MAP OF<br>ROOMS</h2>
      <p>Choose your road up the sunken forge. Every room is a step toward
         the boss — and the run ends there, one way or another.</p>
      <div class="legend">
        <div><b>FIGHT</b> gold + draft a card</div>
        <div><b>ELITE</b> hard fight, relic</div>
        <div><b>REST</b> heal or upgrade</div>
        <div><b>SHOP</b> buy &amp; remove cards</div>
        <div><b>EVENT</b> a gamble</div>
        <div><b>TREASURE</b> free relic</div>
        <div><b style="color:#ffb042">BOSS</b> DROWNED SUN</div>
      </div>
      <p style="margin-top:16px;color:#ffd98a;font-weight:bold">▶ Click a glowing room to enter it.</p>
    </div>
    <div id="map-board">${board.html}</div>
  </div>`);
  board.bind(document.getElementById("map-board"));
}

function renderReward(gold, choices, kind) {
  showScreen("reward");
  setScreen(`<div class="center-col">
    <div><div class="screen-title">${kind === "elite" ? "ELITE SLAIN!" : "VICTORY!"}</div>
    <div class="screen-sub">You loot <b style="color:#ffd98a">${gold} gold</b>. Draft 1 card into your deck:</div></div>
    <div class="card-row">${choices.map((c, i) =>
      cardHtml({ id: c.id, up: false }, { attrs: `data-reward="${i}"` })).join("")}</div>
    <button class="btn ghost" id="btn-skip">Skip — keep the deck lean</button>
  </div>`);
  document.querySelectorAll("[data-reward]").forEach(el => {
    el.onclick = () => {
      const c = choices[+el.dataset.reward];
      G.deck.push({ id: c.id, up: false });
      toast(c.name + " added to your deck (" + G.deck.length + " cards)");
      Sound.coin();
      afterRoom();
    };
  });
  document.getElementById("btn-skip").onclick = () => afterRoom();
}

function renderRelicReward(relic, next) {
  showScreen("reward");
  setScreen(`<div class="center-col">
    <div class="screen-title">RELIC CLAIMED</div>
    <div class="panel" style="text-align:center;width:460px">
      <div style="width:110px;height:110px;margin:0 auto">${iconSvg(relic.icon)}</div>
      <h3 style="font-size:32px;color:#ffd98a;margin:8px 0">${relic.name}</h3>
      <p style="font-size:20px;line-height:1.5">${relic.text}</p>
    </div>
    <button class="btn" id="btn-take">TAKE IT ▸</button>
  </div>`);
  document.getElementById("btn-take").onclick = () => { gainRelic(relic.id); next(); };
}

function renderShop(shop) {
  showScreen("shop");
  const cardSlots = shop.cards.map((slot, i) => slot.sold
    ? `<div style="width:196px;text-align:center;font-size:22px;color:#9fc6cc;padding-top:110px">SOLD</div>`
    : `<div>${cardHtml({ id: slot.card.id, up: false }, { attrs: `data-shop-card="${i}"` })}
       <div class="price-tag">${slot.price} gold</div></div>`).join("");
  setScreen(`<div class="center-col" style="justify-content:flex-start;padding-top:16px;gap:12px">
    <div><div class="screen-title">THE DROWNED MERCHANT</div>
    <div class="screen-sub">"Cards for the climb, knight. You have <b style="color:#ffd98a">${G.gold} gold</b>."</div></div>
    <div class="card-row">${cardSlots}</div>
    <div style="display:flex;gap:18px;align-items:center">
      ${shop.relic && !shop.relic.sold
        ? `<button class="btn ghost" id="btn-shop-relic">Relic: ${shop.relic.relic.name} — ${shop.relic.price} gold</button>` : ""}
      ${!shop.removalUsed
        ? `<button class="btn ghost" id="btn-shop-remove">Remove a card — ${shop.removalPrice} gold</button>` : ""}
      <button class="btn" id="btn-leave">LEAVE ▸</button>
    </div>
  </div>`);
  document.querySelectorAll("[data-shop-card]").forEach(el => {
    el.onclick = () => {
      const slot = shop.cards[+el.dataset.shopCard];
      if (G.gold < slot.price) { toast("Not enough gold!"); return; }
      G.gold -= slot.price; slot.sold = true;
      G.deck.push({ id: slot.card.id, up: false });
      Sound.coin(); toast(slot.card.name + " added to your deck");
      renderShop(shop);
    };
  });
  const relicBtn = document.getElementById("btn-shop-relic");
  if (relicBtn) relicBtn.onclick = () => {
    if (G.gold < shop.relic.price) { toast("Not enough gold!"); return; }
    G.gold -= shop.relic.price; shop.relic.sold = true;
    gainRelic(shop.relic.relic.id); Sound.coin(); renderShop(shop);
  };
  const removeBtn = document.getElementById("btn-shop-remove");
  if (removeBtn) removeBtn.onclick = () => {
    if (G.gold < shop.removalPrice) { toast("Not enough gold!"); return; }
    showDeckPicker("Remove which card?", inst => inst.id !== "soot", idx => {
      G.gold -= shop.removalPrice; shop.removalUsed = true;
      const [gone] = G.deck.splice(idx, 1);
      toast(cardDef(gone).name + " removed from your deck");
      renderShop(shop);
    });
  };
  document.getElementById("btn-leave").onclick = () => afterRoom();
}

function renderRest() {
  showScreen("rest");
  const healAmt = Math.floor(G.maxHp * 0.3);
  setScreen(`<div class="center-col">
    <div><div class="screen-title">REST AT THE EMBER SHRINE</div>
    <div class="screen-sub">The forge fire is warm. The Drowned Sun can wait one breath.</div></div>
    <div class="choice-row">
      <div class="panel choice" id="rest-heal">
        <div class="big-icon">${iconSvg("heart")}</div>
        <h3>REST</h3><p>Heal <b style="color:#9fe870">${healAmt} HP</b> (30% of max).<br>Now at ${G.hp}/${G.maxHp} HP.</p>
      </div>
      <div class="panel choice" id="rest-upgrade">
        <div class="big-icon">${iconSvg("hammer")}</div>
        <h3>FORGE</h3><p>Upgrade one card in your deck — bigger numbers, forever.</p>
      </div>
    </div>
  </div>`);
  document.getElementById("rest-heal").onclick = () => {
    G.hp = Math.min(G.maxHp, G.hp + healAmt);
    toast("Healed " + healAmt + " HP");
    Sound.bell();
    if (hasRelic("forgeanvil")) {
      showDeckPicker("Pocket Anvil: also upgrade a card", c => !c.up && c.id !== "soot", idx => {
        G.deck[idx].up = true; afterRoom();
      }, () => afterRoom());
    } else afterRoom();
  };
  document.getElementById("rest-upgrade").onclick = () => {
    showDeckPicker("Upgrade which card?", c => !c.up && c.id !== "soot", idx => {
      G.deck[idx].up = true;
      toast(cardDef(G.deck[idx]).name + "+ forged!");
      Sound.bell();
      afterRoom();
    });
  };
}

function renderEvent(ev) {
  showScreen("event");
  setScreen(`<div class="center-col">
    <div><div class="screen-title">${ev.title}</div>
    <div class="screen-sub" style="max-width:820px;line-height:1.55">${ev.body}</div></div>
    <div class="choice-row">${ev.choices.map((c, i) => `
      <div class="panel choice" data-event="${i}">
        <div class="big-icon">${iconSvg(c.icon)}</div>
        <h3>${c.label}</h3><p>${c.text}</p>
      </div>`).join("")}
    </div>
  </div>`);
  document.querySelectorAll("[data-event]").forEach(el => {
    el.onclick = () => ev.choices[+el.dataset.event].apply();
  });
}

function renderEndScreen(won) {
  showScreen(won ? "victory" : "defeat");
  if (won) Sound.win(); else Sound.lose();
  setScreen(`<div class="center-col">
    <div style="width:170px;height:170px">${iconSvg(won ? "sun" : "veil")}</div>
    <div class="screen-title" style="font-size:58px">${won ? "THE SUN IS REKINDLED!" : "THE DEEP CLAIMS YOU"}</div>
    <div class="screen-sub" style="max-width:760px;line-height:1.6">
      ${won ? "The Drowned Sun cracks open and dawn pours back into the forge. Your deck did this."
            : "Your embers gutter out on floor " + G.floor + ". The forge keeps your cards — draft sharper next climb."}
    </div>
    <div class="panel" style="font-size:21px;line-height:1.8;text-align:center">
      Floors climbed: <b style="color:#ffd98a">${G.floor}</b> ·
      Deck: <b style="color:#ffd98a">${G.deck.length} cards</b> ·
      Relics: <b style="color:#ffd98a">${G.relics.length}</b> ·
      Gold: <b style="color:#ffd98a">${G.gold}</b><br>
      Run seed: <b>${G.seed}</b>
    </div>
    <button class="btn" id="btn-again" style="font-size:26px">↻ NEW RUN</button>
  </div>`);
  document.getElementById("btn-again").onclick = () => newRun();
}

/* ---------- overlays: deck view, pile view, picker, help ---------- */
function openOverlay(html) {
  const o = document.getElementById("overlay");
  o.innerHTML = html; o.classList.add("open");
  o.onclick = e => { if (e.target === o) closeOverlay(); };
}
function closeOverlay() {
  const o = document.getElementById("overlay");
  o.classList.remove("open"); o.innerHTML = "";
}
function showDeckOverlay() {
  const sorted = G.deck.slice().sort((a, b) => cardDef(a).name.localeCompare(cardDef(b).name));
  openOverlay(`<div class="panel" style="max-width:1180px">
    <div class="screen-title" style="font-size:32px">YOUR DECK — ${G.deck.length} CARDS</div>
    <div class="deck-grid">${sorted.map(c => cardHtml(c)).join("")}</div>
    <div style="text-align:center"><button class="btn ghost" onclick="closeOverlay()">CLOSE (Esc)</button></div>
  </div>`);
}
function showPileOverlay(title, pile) {
  openOverlay(`<div class="panel" style="max-width:1180px">
    <div class="screen-title" style="font-size:32px">${title.toUpperCase()} — ${pile.length}</div>
    <div class="deck-grid">${pile.length ? pile.map(c => cardHtml(c)).join("")
      : "<p style='font-size:20px'>Empty.</p>"}</div>
    <div style="text-align:center"><button class="btn ghost" onclick="closeOverlay()">CLOSE (Esc)</button></div>
  </div>`);
}
function showDeckPicker(title, filter, onPick, onCancel) {
  const idxs = G.deck.map((c, i) => i).filter(i => filter(G.deck[i]));
  openOverlay(`<div class="panel" style="max-width:1180px">
    <div class="screen-title" style="font-size:32px">${title.toUpperCase()}</div>
    <div class="deck-grid">${idxs.map(i =>
      cardHtml(G.deck[i], { attrs: `data-pick="${i}"` })).join("")}</div>
    <div style="text-align:center"><button class="btn ghost" id="picker-cancel">CANCEL</button></div>
  </div>`);
  document.querySelectorAll("[data-pick]").forEach(el => {
    el.onclick = () => { closeOverlay(); onPick(+el.dataset.pick); };
  });
  document.getElementById("picker-cancel").onclick = () => {
    closeOverlay(); if (onCancel) onCancel();
  };
}
function showHelpOverlay() {
  openOverlay(`<div class="panel" style="width:760px">
    <div class="screen-title" style="font-size:34px">HOW TO PLAY</div>
    <div class="help-list">
      <p><b>Goal:</b> climb the map of rooms to floor 14 and slay <b>THE DROWNED SUN</b>. HP carries between fights — death ends the run.</p>
      <p><b>Combat:</b> you have <b>3 Energy</b> and draw <b>5 cards</b> each turn. Click a card (or press <b>1–9</b>) to play it; attack cards ask for a target when several enemies stand. <b>E / Space</b> ends your turn.</p>
      <p><b>Intents:</b> the banner above each enemy is honest — <b style="color:#ff8a5c">ATTACK 9</b> means 9 damage is coming. Block it, weaken it, or kill it first.</p>
      <p><b>Block</b> absorbs damage and fades at your next turn. <b>Burn</b> and <b>Poison</b> tick down each round; <b>Vulnerable</b> +50% damage taken, <b>Weak</b> −25% damage dealt, <b>Thorns</b> bites attackers back.</p>
      <p><b>Deckbuilding:</b> draft 1 of 3 cards after each win, buy and remove cards at shops, upgrade at rests, and take relics from elites. A lean deck with a plan beats a fat deck of maybes.</p>
    </div>
    <div style="text-align:center;margin-top:14px"><button class="btn" onclick="closeOverlay()">TO THE FORGE ▸</button></div>
  </div>`);
}
