/* EMBERDECK main: run state, seeded RNG, room flow (fight / elite / rest /
   shop / event / treasure / boss), keyboard input, stage scaling and the
   #shot= states used to photograph the game for its dossier. */
"use strict";

const G = {
  screen: "title", seed: 1, rng: Math.random,
  hp: 80, maxHp: 80, gold: 99, block: 0, floor: 1,
  deck: [], relics: [], status: null, map: null, currentNode: null,
  phoenixUsed: false, onCombatWin: null, onDefeat: null,
};
function hasRelic(id) { return G.relics.includes(id); }
function gainRelic(id) {
  if (hasRelic(id)) return;
  G.relics.push(id);
  if (id === "ironheart") { G.maxHp += 12; G.hp = Math.min(G.maxHp, G.hp + 12); }
  toast("Relic: " + RELIC_BY_ID[id].name);
  renderTopbar();
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function newRun(seed) {
  G.seed = seed != null ? seed : Math.floor(Math.random() * 900000) + 100000;
  G.rng = mulberry32(G.seed);
  G.maxHp = 80; G.hp = 80; G.gold = 99; G.block = 0; G.floor = 1;
  G.deck = starterDeck(); G.relics = []; G.phoenixUsed = false;
  G.status = freshStatus();
  G.map = generateMap(G.rng);
  G.currentNode = null;
  renderMapScreen();
  toast("Seed " + G.seed + " — choose your first room");
}

function reachableNodes() {
  if (!G.currentNode) return G.map.floors[0].slice();
  const f = G.currentNode.floor;
  if (f >= MAP_FLOORS) return [G.map.boss];
  return G.currentNode.next.map(j => G.map.floors[f][j]);
}

function enterRoom(node) {
  G.currentNode = node;
  node.done = true;
  G.floor = node.floor;
  Sound.ensure(); Sound.startMusic();
  if (node.type === "fight" || node.type === "elite" || node.type === "boss") {
    G.onCombatWin = kind => combatWon(kind);
    G.onDefeat = () => renderEndScreen(false);
    startCombat(node.type);
  } else if (node.type === "rest") renderRest();
  else if (node.type === "shop") renderShop(makeShop());
  else if (node.type === "event") renderEvent(rollEvent());
  else if (node.type === "treasure") {
    const relic = rollRelic(G.rng, G.relics);
    if (relic) renderRelicReward(relic, () => afterRoom());
    else { G.gold += 75; toast("The vault holds 75 gold"); afterRoom(); }
  }
  renderTopbar();
}
function afterRoom() { renderMapScreen(); }

function combatWon(kind) {
  if (kind === "boss") { renderEndScreen(true); return; }
  let gold = kind === "elite" ? 55 + Math.floor(G.rng() * 30)
                              : 18 + Math.floor(G.rng() * 22) + G.floor;
  if (hasRelic("suncoin")) gold = Math.floor(gold * 1.25);
  G.gold += gold;
  Sound.coin();
  const draft = () => {
    const n = hasRelic("deeppockets") ? 4 : 3;
    const choices = [];
    const seen = new Set();
    while (choices.length < n) {
      const c = rollCardReward(G.rng, kind === "elite");
      if (seen.has(c.id)) continue;
      seen.add(c.id); choices.push(c);
    }
    renderReward(gold, choices, kind);
  };
  if (kind === "elite") {
    const relic = rollRelic(G.rng, G.relics);
    if (relic) { renderRelicReward(relic, draft); return; }
  }
  draft();
}

function makeShop() {
  const cards = [];
  const seen = new Set();
  while (cards.length < 4) {
    const c = rollCardReward(G.rng, false);
    if (seen.has(c.id)) continue;
    seen.add(c.id);
    const base = c.rarity === "rare" ? 150 : c.rarity === "uncommon" ? 85 : 50;
    cards.push({ card: c, price: base + Math.floor(G.rng() * 25), sold: false });
  }
  const relic = rollRelic(G.rng, G.relics);
  return { cards, relic: relic ? { relic, price: 160 + Math.floor(G.rng() * 60), sold: false } : null,
           removalPrice: 75, removalUsed: false };
}

function rollEvent() {
  const events = [
    { title: "THE WEEPING FOUNTAIN",
      body: "A fountain of black water weeps into a bronze basin. Coins glint at the bottom — and something pale moves beneath them.",
      choices: [
        { icon:"gold", label:"DIVE FOR COINS", text:"Gain 60 gold. Take 8 damage from whatever bites.",
          apply() { G.gold += 60; G.hp = Math.max(1, G.hp - 8); Sound.coin();
                    toast("+60 gold, -8 HP"); afterRoom(); } },
        { icon:"heart", label:"DRINK DEEP", text:"Heal 14 HP. The water tastes of ash and honey.",
          apply() { G.hp = Math.min(G.maxHp, G.hp + 14); Sound.bell();
                    toast("Healed 14 HP"); afterRoom(); } },
        { icon:"wind", label:"WALK AWAY", text:"Some depths keep their secrets.",
          apply() { afterRoom(); } },
      ] },
    { title: "THE SMITH'S GHOST",
      body: "A translucent smith hammers a blade that is not there. \"One card, knight,\" she rasps. \"I will make it sing — for a memory.\"",
      choices: [
        { icon:"hammer", label:"FORGE A CARD", text:"Upgrade a random card. Lose 6 Max HP.",
          apply() { const pool = G.deck.filter(c => !c.up && c.id !== "soot");
                    if (pool.length) pool[Math.floor(G.rng() * pool.length)].up = true;
                    G.maxHp -= 6; G.hp = Math.min(G.hp, G.maxHp);
                    toast("A card sings. -6 Max HP"); afterRoom(); } },
        { icon:"flask", label:"ASK FOR SECRETS", text:"Add a random rare card to your deck.",
          apply() { const rares = rewardPool().filter(c => c.rarity === "rare");
                    const c = rares[Math.floor(G.rng() * rares.length)];
                    G.deck.push({ id: c.id, up: false });
                    toast(c.name + " added to your deck"); afterRoom(); } },
        { icon:"wind", label:"BOW AND LEAVE", text:"The hammering fades behind you.",
          apply() { afterRoom(); } },
      ] },
    { title: "A GAMBLER'S BELL",
      body: "A brass bell hangs over a pit of embers. A scratched sign reads: RING TWICE, WIN TWICE. RING THRICE, PAY THRICE.",
      choices: [
        { icon:"bell", label:"RING IT", text:"50%: gain 90 gold. 50%: take 12 damage.",
          apply() { if (G.rng() < 0.5) { G.gold += 90; Sound.coin(); toast("The bell pays! +90 gold"); }
                    else { G.hp = Math.max(1, G.hp - 12); Sound.hurt(); toast("Embers erupt! -12 HP"); }
                    afterRoom(); } },
        { icon:"shield", label:"MELT IT DOWN", text:"Gain 35 gold, safely and slowly.",
          apply() { G.gold += 35; Sound.coin(); toast("+35 gold"); afterRoom(); } },
      ] },
  ];
  return events[Math.floor(G.rng() * events.length)];
}

/* ---------- keyboard ---------- */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeOverlay(); Combat.selected = -1; if (G.screen === "combat") renderCombat(); return; }
  if (G.screen !== "combat" || Combat.busy) return;
  if (e.key >= "1" && e.key <= "9") onHandCardClick(+e.key - 1);
  else if (e.key === "e" || e.key === "E" || e.key === " ") { e.preventDefault(); endTurn(); }
});

/* ---------- stage scaling + background ---------- */
function fitStage() {
  const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  document.getElementById("stage").style.transform = `scale(${s})`;
}
window.addEventListener("resize", fitStage);
function buildBackground() {
  const bg = document.getElementById("bg");
  let html = `<div class="sun"></div><div class="sea"></div>
    <div class="arch" style="left:70px"></div><div class="arch" style="right:70px"></div>`;
  const rng = mulberry32(4242);
  for (let i = 0; i < 26; i++) {
    const size = 3 + rng() * 5;
    html += `<div class="ember" style="left:${rng() * 100}%;bottom:${rng() * 180}px;
      width:${size}px;height:${size}px;animation-duration:${7 + rng() * 9}s;
      animation-delay:${-rng() * 12}s"></div>`;
  }
  bg.innerHTML = html;
}

/* ---------- dossier screenshot states (#shot=...) ----------
   Real game states, arranged so a still frame shows the whole game:
   combat with intents and a full hand, the map, the draft, the boss. */
function shotRun() {
  G.seed = 20261212; G.rng = mulberry32(G.seed);
  G.maxHp = 80; G.hp = 57; G.gold = 137; G.floor = 5;
  G.deck = starterDeck().concat([
    { id:"flamewave", up:false }, { id:"dragonbreath", up:false },
    { id:"pyreshield", up:true }, { id:"venomdart", up:false },
    { id:"focus", up:false }, { id:"cleave", up:true },
  ]);
  G.relics = ["embercore", "thorncrown", "suncoin"];
  G.map = generateMap(G.rng);
  G.status = freshStatus();
}
function shotCombat(bossFight) {
  shotRun();
  Combat.active = true; Combat.busy = false; Combat.turn = 3;
  Combat.kind = bossFight ? "boss" : "fight";
  G.floor = bossFight ? 14 : 5;
  G.hp = bossFight ? 41 : 54;
  G.block = 9;
  G.status = freshStatus(); G.status.thorns = 3; G.status.strength = 2;
  if (bossFight) {
    Combat.enemies = [{ id:"boss", name:ENEMIES.boss.name, hp:88, maxHp:150, block:14,
      status:Object.assign(freshStatus(), { burn:6, poison:5, vuln:2 }),
      moveIdx:5, move:{ kind:"special", dmg:20, hits:1, block:14 }, dead:false }];
    Combat.hand = [{ id:"supernova", up:false }, { id:"timetoburn", up:false },
                   { id:"phoenix", up:false }, { id:"strike", up:true },
                   { id:"kindle", up:true }];
  } else {
    Combat.enemies = [
      { id:"golem", name:"Bell Golem", hp:31, maxHp:54, block:0,
        status:Object.assign(freshStatus(), { burn:4 }),
        moveIdx:2, move:{ kind:"attack", dmg:12, hits:1 }, dead:false },
      { id:"acolyte", name:"Drowned Acolyte", hp:22, maxHp:34, block:6,
        status:Object.assign(freshStatus(), { poison:3 }),
        moveIdx:3, move:{ kind:"defend", block:10 }, dead:false },
    ];
    Combat.hand = [{ id:"dragonbreath", up:false }, { id:"flamewave", up:false },
                   { id:"pyreshield", up:true }, { id:"strike", up:true },
                   { id:"kindle", up:false }];
  }
  Combat.drawPile = G.deck.slice(0, 9);
  Combat.discardPile = G.deck.slice(9, 15);
  Combat.exhaustPile = [];
  Combat.maxEnergy = 3; Combat.energy = bossFight ? 3 : 2; Combat.selected = -1;
  showScreen("combat");
  renderCombat();
  if (bossFight) {
    const f = document.createElement("div");
    f.className = "floater"; f.textContent = "-18";
    f.style.cssText = "left:880px;top:235px;color:#ff5a3c;font-size:56px;animation:none;opacity:1";
    document.getElementById("floaters").appendChild(f);
  }
}
function shotMap() {
  shotRun();
  let node = G.map.floors[0][1];
  for (let f = 0; f < 4; f++) {
    node.done = true;
    node = G.map.floors[f + 1][node.next[0]];
  }
  node.done = true;
  G.currentNode = node;
  G.floor = node.floor;
  renderMapScreen();
}
function shotReward() {
  shotRun();
  G.gold = 164;
  renderReward(27, [CARD_BY_ID.dragonbreath, CARD_BY_ID.emberheart, CARD_BY_ID.finalbell], "fight");
}

buildBackground();
fitStage();
const shot = (location.hash.match(/shot=(\w+)/) || [])[1];
if (shot === "combat") shotCombat(false);
else if (shot === "boss") shotCombat(true);
else if (shot === "map") shotMap();
else if (shot === "reward") shotReward();
else { G.deck = starterDeck(); G.status = freshStatus(); renderTitle(); }
