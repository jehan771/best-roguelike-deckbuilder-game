/* EMBERDECK combat engine: energy, hand, draw/discard piles, block, status
   effects (Burn, Poison, Vulnerable, Weak, Frail, Thorns), honest enemy
   intents and relic hooks. Rendering lives in render.js; this file is rules. */
"use strict";

const Combat = {
  active: false, busy: false, kind: "fight", turn: 0,
  enemies: [], drawPile: [], hand: [], discardPile: [], exhaustPile: [],
  energy: 3, maxEnergy: 3, attacksPlayed: 0,
  powers: { energy: 0, draw: 0 },
  selected: -1,
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

function freshStatus() {
  return { strength:0, dex:0, thorns:0, weak:0, vuln:0, frail:0, burn:0, poison:0 };
}
function shuffle(rng, arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startCombat(kind) {
  const rng = G.rng;
  Combat.active = true; Combat.busy = false; Combat.kind = kind; Combat.turn = 0;
  Combat.selected = -1; Combat.attacksPlayed = 0;
  Combat.powers = { energy: 0, draw: 0 };
  G.status = freshStatus();
  Combat.drawPile = shuffle(rng, G.deck.map(c => ({ ...c })));
  Combat.hand = []; Combat.discardPile = []; Combat.exhaustPile = [];
  Combat.maxEnergy = 3;
  Combat.enemies = pickEncounter(rng, G.floor, kind).map(id => {
    const def = ENEMIES[id];
    const hp = def.hp[0] + Math.floor(rng() * (def.hp[1] - def.hp[0] + 1));
    return { id, name: def.name, hp, maxHp: hp, block: 0, status: freshStatus(),
             moveIdx: Math.floor(rng() * def.moves.length), move: null, dead: false };
  });
  for (const e of Combat.enemies) chooseIntent(e);
  /* relic opening hooks */
  if (hasRelic("thorncrown")) G.status.thorns += 3;
  if (hasRelic("ashcloak")) G.block += 8;
  if (hasRelic("warhammer")) G.status.strength += 1;
  if (hasRelic("venomvial")) Combat.enemies.forEach(e => { e.status.poison += 4; });
  G.block = hasRelic("ashcloak") ? 8 : 0;
  showScreen("combat");
  startPlayerTurn(true);
}

function chooseIntent(enemy) {
  const def = ENEMIES[enemy.id];
  enemy.move = def.moves[enemy.moveIdx % def.moves.length];
  enemy.moveIdx++;
}
function livingEnemies() { return Combat.enemies.filter(e => !e.dead); }

function startPlayerTurn(first) {
  Combat.turn++;
  G.block = first ? G.block : 0;
  Combat.energy = Combat.maxEnergy + Combat.powers.energy +
    (first && hasRelic("embercore") ? 1 : 0);
  const drawN = 5 + Combat.powers.draw + (first && hasRelic("tidepearl") ? 1 : 0);
  drawCards(drawN);
  Combat.busy = false;
  renderCombat();
  banner(first ? (Combat.kind === "boss" ? "THE DROWNED SUN RISES" :
                  Combat.kind === "elite" ? "ELITE!" : "FIGHT!") : "YOUR TURN");
}

function drawCards(n) {
  for (let i = 0; i < n; i++) {
    if (Combat.hand.length >= 10) return;
    if (!Combat.drawPile.length) {
      if (!Combat.discardPile.length) return;
      Combat.drawPile = shuffle(G.rng, Combat.discardPile);
      Combat.discardPile = [];
      toast("Discard shuffled into deck");
    }
    Combat.hand.push(Combat.drawPile.pop());
  }
}

function cardDef(inst) { return CARD_BY_ID[inst.id]; }
function cardFx(inst) { const d = cardDef(inst); return inst.up ? d.upFx : d.fx; }
function canPlay(inst) {
  const d = cardDef(inst);
  return !d.unplayable && d.cost <= Combat.energy && !Combat.busy && Combat.active;
}

/* damage after strength / weak / vulnerable, before block */
function modifiedDamage(base, attackerStatus, defenderStatus) {
  let dmg = base + (attackerStatus ? attackerStatus.strength : 0);
  if (attackerStatus && attackerStatus.weak > 0) dmg = Math.floor(dmg * 0.75);
  if (defenderStatus && defenderStatus.vuln > 0) dmg = Math.floor(dmg * 1.5);
  return Math.max(0, dmg);
}

function hitEnemy(enemy, base, opts) {
  opts = opts || {};
  let dmg = opts.raw ? base : modifiedDamage(base, G.status, enemy.status);
  if (hasRelic("glassbell") && opts.fromAttack && Combat.attacksPlayed % 3 === 0 && Combat.attacksPlayed > 0) dmg += 6;
  const blocked = Math.min(enemy.block, dmg);
  enemy.block -= blocked;
  const dealt = dmg - blocked;
  enemy.hp -= dealt;
  const el = document.getElementById("enemy-" + Combat.enemies.indexOf(enemy));
  if (el) { el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit");
            floaterAt(el, dealt > 0 ? "-" + dealt : "BLOCKED", dealt > 0 ? "#ff5a3c" : "#bfe6ea", dealt >= 15 ? 52 : 40); }
  Sound.hit();
  if (enemy.hp <= 0 && !enemy.dead) {
    enemy.dead = true; enemy.hp = 0;
    if (el) floaterAt(el, "SLAIN!", "#ffd98a", 44);
  }
  return dealt;
}

function hitPlayer(base, attacker) {
  const dmg = modifiedDamage(base, attacker ? attacker.status : null, G.status);
  const blocked = Math.min(G.block, dmg);
  G.block -= blocked;
  const dealt = dmg - blocked;
  G.hp -= dealt;
  const el = document.getElementById("hero-zone");
  if (el) { el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit");
            floaterAt(el, dealt > 0 ? "-" + dealt : "BLOCKED", dealt > 0 ? "#ff5a3c" : "#bfe6ea", 42); }
  if (dealt > 0) Sound.hurt(); else Sound.block();
  if (attacker && G.status.thorns > 0 && !attacker.dead) {
    attacker.hp -= G.status.thorns;
    const eel = document.getElementById("enemy-" + Combat.enemies.indexOf(attacker));
    if (eel) floaterAt(eel, "THORNS -" + G.status.thorns, "#9fe870", 30);
    if (attacker.hp <= 0) { attacker.dead = true; attacker.hp = 0; }
  }
  if (G.hp <= 0) {
    if (hasRelic("phoenixfeather") && !G.phoenixUsed) {
      G.phoenixUsed = true; G.hp = 1;
      toast("Phoenix Feather saves you at 1 HP!");
      Sound.bell();
    } else { G.hp = 0; }
  }
  renderTopbar();
  return dealt;
}

function gainBlock(n) {
  let amt = n + G.status.dex;
  if (G.status.frail > 0) amt = Math.floor(amt * 0.75);
  G.block += Math.max(0, amt);
  const el = document.getElementById("hero-zone");
  if (el) floaterAt(el, "+" + Math.max(0, amt) + " BLOCK", "#7fe6ee", 32);
  Sound.block();
}

async function playCard(handIdx, targetIdx) {
  const inst = Combat.hand[handIdx];
  if (!inst || !canPlay(inst)) return;
  const def = cardDef(inst);
  Combat.energy -= def.cost;
  Combat.hand.splice(handIdx, 1);
  Combat.selected = -1;
  if (def.type === "Attack") Combat.attacksPlayed++;
  Sound.card();
  const target = targetIdx != null ? Combat.enemies[targetIdx] : livingEnemies()[0];
  for (const [op, n] of cardFx(inst)) {
    await applyOp(op, n, target, def);
    renderCombat();
    if (!livingEnemies().length) break;
    await sleep(120);
  }
  if (def.exhaust || def.type === "Power") Combat.exhaustPile.push(inst);
  else Combat.discardPile.push(inst);
  renderCombat();
  checkCombatEnd();
}

async function applyOp(op, n, target, def) {
  const all = livingEnemies();
  switch (op) {
    case "dmg": if (target && !target.dead) hitEnemy(target, n, { fromAttack: def.type === "Attack" }); break;
    case "dmgAll": for (const e of all) hitEnemy(e, n, { fromAttack: def.type === "Attack" }); break;
    case "dmgBlock": if (target && !target.dead) hitEnemy(target, G.block, { raw: true }); break;
    case "dmgBurnDouble":
      if (target && !target.dead)
        hitEnemy(target, target.status.burn > 0 ? n * 2 : n, { fromAttack: true });
      break;
    case "block": gainBlock(n); break;
    case "draw": drawCards(n); break;
    case "energy": Combat.energy += n; toast("+" + n + " Energy"); break;
    case "burn": if (target) { target.status.burn += n; statusFloater(target, "BURN " + target.status.burn, "#ff8a3c"); Sound.burn(); } break;
    case "burnAll": all.forEach(e => { e.status.burn += n; statusFloater(e, "BURN " + e.status.burn, "#ff8a3c"); }); Sound.burn(); break;
    case "burnDouble":
      if (target && target.status.burn > 0) {
        target.status.burn *= n;
        hitEnemy(target, target.status.burn, { raw: true });
        statusFloater(target, "BURN " + target.status.burn, "#ff8a3c");
      } break;
    case "poison": if (target) { target.status.poison += n; statusFloater(target, "POISON " + target.status.poison, "#9fe870"); } break;
    case "poisonAll": all.forEach(e => { e.status.poison += n; statusFloater(e, "POISON " + e.status.poison, "#9fe870"); }); break;
    case "vuln": if (target) { target.status.vuln += n; statusFloater(target, "VULNERABLE", "#ff5a8a"); } break;
    case "vulnAll": all.forEach(e => { e.status.vuln += n; statusFloater(e, "VULNERABLE", "#ff5a8a"); }); break;
    case "weak": if (target) { target.status.weak += n; statusFloater(target, "WEAK", "#c9a8ff"); } break;
    case "weakAll": all.forEach(e => { e.status.weak += n; statusFloater(e, "WEAK", "#c9a8ff"); }); break;
    case "thorns": G.status.thorns += n; toast("Thorns " + G.status.thorns); break;
    case "strength": G.status.strength += n; toast("Strength +" + n); break;
    case "dex": G.status.dex += n; toast("Dexterity +" + n); break;
    case "heal": G.hp = Math.min(G.maxHp, G.hp + n); toast("Healed " + n + " HP"); renderTopbar(); break;
    case "loseHp": G.hp -= n; renderTopbar(); if (G.hp <= 0) { G.hp = 0; checkCombatEnd(); } break;
    case "powerEnergy": Combat.powers.energy += n; toast("Emberheart: +1 Energy each turn"); break;
    case "powerDraw": Combat.powers.draw += n; toast("Emberheart: draw +1 each turn"); break;
  }
}
function statusFloater(enemy, text, color) {
  const el = document.getElementById("enemy-" + Combat.enemies.indexOf(enemy));
  if (el) floaterAt(el, text, color, 30);
}

async function endTurn() {
  if (Combat.busy || !Combat.active) return;
  Combat.busy = true; Combat.selected = -1;
  Combat.discardPile.push(...Combat.hand);
  Combat.hand = [];
  renderCombat();
  banner("ENEMY TURN");
  await sleep(650);
  for (const enemy of Combat.enemies) {
    if (enemy.dead) continue;
    /* burn and poison tick before the enemy acts */
    if (enemy.status.poison > 0) {
      enemy.hp -= enemy.status.poison;
      statusFloater(enemy, "POISON -" + enemy.status.poison, "#9fe870");
      enemy.status.poison = Math.max(0, enemy.status.poison - 1);
      if (enemy.hp <= 0) { enemy.dead = true; enemy.hp = 0; renderCombat(); await sleep(420); continue; }
      renderCombat(); await sleep(420);
    }
    if (enemy.status.burn > 0) {
      const dmg = Math.max(0, enemy.status.burn - enemy.block);
      enemy.block = Math.max(0, enemy.block - enemy.status.burn);
      enemy.hp -= dmg;
      statusFloater(enemy, "BURN -" + enemy.status.burn, "#ff8a3c");
      Sound.burn();
      enemy.status.burn = Math.max(0, enemy.status.burn - 1);
      if (enemy.hp <= 0) { enemy.dead = true; enemy.hp = 0; renderCombat(); await sleep(420); continue; }
      renderCombat(); await sleep(420);
    }
    enemy.block = 0;
    await executeIntent(enemy);
    renderCombat();
    if (G.hp <= 0) { checkCombatEnd(); return; }
    await sleep(480);
  }
  if (!livingEnemies().length) { checkCombatEnd(); return; }
  /* debuffs tick down at end of the round */
  for (const s of [G.status, ...Combat.enemies.map(e => e.status)]) {
    s.weak = Math.max(0, s.weak - 1);
    s.vuln = Math.max(0, s.vuln - 1);
    s.frail = Math.max(0, s.frail - 1);
  }
  Combat.enemies.forEach(e => { if (!e.dead) chooseIntent(e); });
  startPlayerTurn(false);
}

async function executeIntent(enemy) {
  const move = enemy.move;
  const el = document.getElementById("enemy-" + Combat.enemies.indexOf(enemy));
  if (el) { el.style.transform = "translateX(-26px) scale(1.05)"; }
  await sleep(240);
  if (move.kind === "attack" || move.kind === "special") {
    for (let i = 0; i < (move.hits || 1); i++) {
      hitPlayer(move.dmg, enemy);
      renderCombat();
      await sleep(300);
      if (G.hp <= 0) break;
    }
    if (move.block) { enemy.block += move.block; statusFloater(enemy, "+" + move.block + " BLOCK", "#7fe6ee"); }
  } else if (move.kind === "defend") {
    enemy.block += move.block;
    statusFloater(enemy, "+" + move.block + " BLOCK", "#7fe6ee");
    Sound.block();
  } else if (move.kind === "buff") {
    enemy.status.strength += move.strength;
    statusFloater(enemy, "STRENGTH +" + move.strength, "#c9a8ff");
    Sound.bell();
  } else if (move.kind === "debuff") {
    G.status[move.effect] += move.n;
    toast(enemy.name + " hexes you: " + move.effect.toUpperCase() + " " + move.n +
          (move.soot ? " + Soot in discard" : ""));
    if (move.soot) for (let i = 0; i < move.soot; i++) Combat.discardPile.push({ id: "soot", up: false });
    Sound.bell();
  }
  if (el) el.style.transform = "";
}

function checkCombatEnd() {
  if (!Combat.active) return;
  if (G.hp <= 0) {
    Combat.active = false;
    setTimeout(() => G.onDefeat(), 700);
    return;
  }
  if (!livingEnemies().length) {
    Combat.active = false;
    Sound.win();
    setTimeout(() => G.onCombatWin(Combat.kind), 800);
  }
}
