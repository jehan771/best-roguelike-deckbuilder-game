/* EMBERDECK relics: run-long passive treasures from elites, shops, events
   and the treasure room. Hooks are read by the combat engine by id. */
"use strict";

const RELICS = [
  { id:"embercore", name:"Ember Core", icon:"flame", text:"+1 Energy on the first turn of each fight." },
  { id:"tidepearl", name:"Tide Pearl", icon:"wave", text:"Draw 1 extra card on the first turn of each fight." },
  { id:"ironheart", name:"Iron Heart", icon:"heart", text:"+12 Max HP. Heal 12 now." },
  { id:"suncoin", name:"Sun Coin", icon:"sun", text:"Gain 25% more gold from fights." },
  { id:"thorncrown", name:"Thorn Crown", icon:"crown", text:"Start each fight with 3 Thorns." },
  { id:"ashcloak", name:"Ash Cloak", icon:"veil", text:"Start each fight with 8 Block." },
  { id:"warhammer", name:"War Hammer", icon:"hammer", text:"Start each fight with 1 Strength." },
  { id:"glassbell", name:"Glass Bell", icon:"bell", text:"Every 3rd Attack you play deals +6 damage." },
  { id:"phoenixfeather", name:"Phoenix Feather", icon:"phoenix", text:"Once per run, survive death at 1 HP." },
  { id:"deeppockets", name:"Deep Pockets", icon:"flask", text:"Card rewards offer 4 choices instead of 3." },
  { id:"forgeanvil", name:"Pocket Anvil", icon:"anvil", text:"Rest sites also upgrade a card when you heal." },
  { id:"venomvial", name:"Venom Vial", icon:"dart", text:"Start each fight: apply 4 Poison to ALL enemies." },
];
const RELIC_BY_ID = {};
for (const r of RELICS) RELIC_BY_ID[r.id] = r;
function rollRelic(rng, owned) {
  const pool = RELICS.filter(r => !owned.includes(r.id));
  if (!pool.length) return null;
  return pool[Math.floor(rng() * pool.length)];
}
