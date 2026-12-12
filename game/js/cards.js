/* EMBERDECK card pool. Every card is data: cost, type, rarity, target and a
   list of effect ops the combat engine interprets (dmg, block, draw, energy,
   burn, poison, vulnerable, weak, thorns, strength, dexterity, heal, powers).
   Each card carries its upgraded form beside the base form. */
"use strict";

const CARD_POOL = [
  /* ---- starter deck ---- */
  { id:"strike", name:"Ember Strike", cost:1, type:"Attack", rarity:"starter", target:"enemy", art:"sword",
    text:"Deal <b>6</b> damage.", upText:"Deal <b>9</b> damage.",
    fx:[["dmg",6]], upFx:[["dmg",9]] },
  { id:"guard", name:"Tide Guard", cost:1, type:"Skill", rarity:"starter", target:"self", art:"shield",
    text:"Gain <b>5</b> Block.", upText:"Gain <b>8</b> Block.",
    fx:[["block",5]], upFx:[["block",8]] },
  { id:"kindle", name:"Kindle", cost:0, type:"Skill", rarity:"starter", target:"self", art:"flame",
    text:"Draw <b>1</b> card. Apply <b>1</b> Burn to ALL enemies.",
    upText:"Draw <b>2</b> cards. Apply <b>1</b> Burn to ALL enemies.",
    fx:[["draw",1],["burnAll",1]], upFx:[["draw",2],["burnAll",1]] },
  { id:"heavy", name:"Anvil Blow", cost:2, type:"Attack", rarity:"starter", target:"enemy", art:"anvil",
    text:"Deal <b>13</b> damage.", upText:"Deal <b>18</b> damage.",
    fx:[["dmg",13]], upFx:[["dmg",18]] },

  /* ---- commons ---- */
  { id:"jab", name:"Spark Jab", cost:0, type:"Attack", rarity:"common", target:"enemy", art:"spark",
    text:"Deal <b>4</b> damage.", upText:"Deal <b>6</b> damage.",
    fx:[["dmg",4]], upFx:[["dmg",6]] },
  { id:"cleave", name:"Cinder Cleave", cost:1, type:"Attack", rarity:"common", target:"all", art:"axe",
    text:"Deal <b>7</b> damage to ALL enemies.", upText:"Deal <b>10</b> damage to ALL enemies.",
    fx:[["dmgAll",7]], upFx:[["dmgAll",10]] },
  { id:"ironskin", name:"Iron Skin", cost:1, type:"Skill", rarity:"common", target:"self", art:"shield",
    text:"Gain <b>8</b> Block.", upText:"Gain <b>11</b> Block.",
    fx:[["block",8]], upFx:[["block",11]] },
  { id:"stoke", name:"Stoke the Forge", cost:0, type:"Skill", rarity:"common", target:"self", art:"flame", exhaust:true,
    text:"Gain <b>1</b> Energy. Exhaust.", upText:"Gain <b>2</b> Energy. Exhaust.",
    fx:[["energy",1]], upFx:[["energy",2]] },
  { id:"burnedge", name:"Burning Edge", cost:1, type:"Attack", rarity:"common", target:"enemy", art:"sword",
    text:"Deal <b>5</b> damage. Apply <b>2</b> Burn.", upText:"Deal <b>7</b> damage. Apply <b>3</b> Burn.",
    fx:[["dmg",5],["burn",2]], upFx:[["dmg",7],["burn",3]] },
  { id:"ashveil", name:"Ash Veil", cost:1, type:"Skill", rarity:"common", target:"enemy", art:"veil",
    text:"Apply <b>2</b> Weak. Gain <b>4</b> Block.", upText:"Apply <b>3</b> Weak. Gain <b>6</b> Block.",
    fx:[["weak",2],["block",4]], upFx:[["weak",3],["block",6]] },
  { id:"secondwind", name:"Second Wind", cost:1, type:"Skill", rarity:"common", target:"self", art:"wind",
    text:"Gain <b>5</b> Block. Draw <b>1</b> card.", upText:"Gain <b>7</b> Block. Draw <b>2</b> cards.",
    fx:[["block",5],["draw",1]], upFx:[["block",7],["draw",2]] },
  { id:"venomdart", name:"Venom Dart", cost:1, type:"Attack", rarity:"common", target:"enemy", art:"dart",
    text:"Apply <b>5</b> Poison.", upText:"Apply <b>8</b> Poison.",
    fx:[["poison",5]], upFx:[["poison",8]] },
  { id:"shove", name:"Bell Shove", cost:1, type:"Attack", rarity:"common", target:"enemy", art:"bell",
    text:"Deal <b>8</b> damage. Apply <b>1</b> Vulnerable.", upText:"Deal <b>11</b> damage. Apply <b>2</b> Vulnerable.",
    fx:[["dmg",8],["vuln",1]], upFx:[["dmg",11],["vuln",2]] },
  { id:"twinfangs", name:"Twin Fangs", cost:1, type:"Attack", rarity:"common", target:"enemy", art:"fang",
    text:"Deal <b>4</b> damage twice.", upText:"Deal <b>6</b> damage twice.",
    fx:[["dmg",4],["dmg",4]], upFx:[["dmg",6],["dmg",6]] },
  { id:"brinewall", name:"Brine Wall", cost:2, type:"Skill", rarity:"common", target:"self", art:"wave",
    text:"Gain <b>14</b> Block.", upText:"Gain <b>18</b> Block.",
    fx:[["block",14]], upFx:[["block",18]] },
  { id:"coalheart", name:"Coal Heart", cost:1, type:"Skill", rarity:"common", target:"self", art:"heart",
    text:"Heal <b>4</b> HP. Exhaust.", upText:"Heal <b>7</b> HP. Exhaust.", exhaust:true,
    fx:[["heal",4]], upFx:[["heal",7]] },

  /* ---- uncommons ---- */
  { id:"flamewave", name:"Flame Wave", cost:2, type:"Attack", rarity:"uncommon", target:"all", art:"flame",
    text:"Deal <b>10</b> damage to ALL enemies. Apply <b>2</b> Burn to ALL.",
    upText:"Deal <b>13</b> damage to ALL enemies. Apply <b>3</b> Burn to ALL.",
    fx:[["dmgAll",10],["burnAll",2]], upFx:[["dmgAll",13],["burnAll",3]] },
  { id:"pyreshield", name:"Pyre Shield", cost:1, type:"Skill", rarity:"uncommon", target:"self", art:"shield",
    text:"Gain <b>6</b> Block and <b>3</b> Thorns.", upText:"Gain <b>9</b> Block and <b>4</b> Thorns.",
    fx:[["block",6],["thorns",3]], upFx:[["block",9],["thorns",4]] },
  { id:"focus", name:"Forge Focus", cost:1, type:"Power", rarity:"uncommon", target:"self", art:"hammer",
    text:"Gain <b>2</b> Strength.", upText:"Gain <b>3</b> Strength.",
    fx:[["strength",2]], upFx:[["strength",3]] },
  { id:"plated", name:"Plated Heart", cost:1, type:"Power", rarity:"uncommon", target:"self", art:"heart",
    text:"Gain <b>2</b> Dexterity.", upText:"Gain <b>3</b> Dexterity.",
    fx:[["dex",2]], upFx:[["dex",3]] },
  { id:"fumes", name:"Venom Fumes", cost:1, type:"Skill", rarity:"uncommon", target:"all", art:"veil",
    text:"Apply <b>4</b> Poison to ALL enemies.", upText:"Apply <b>6</b> Poison to ALL enemies.",
    fx:[["poisonAll",4]], upFx:[["poisonAll",6]] },
  { id:"reckless", name:"Reckless Forge", cost:0, type:"Skill", rarity:"uncommon", target:"self", art:"hammer",
    text:"Draw <b>3</b> cards. Lose <b>3</b> HP.", upText:"Draw <b>3</b> cards. Lose <b>1</b> HP.",
    fx:[["draw",3],["loseHp",3]], upFx:[["draw",3],["loseHp",1]] },
  { id:"riposte", name:"Ember Riposte", cost:1, type:"Attack", rarity:"uncommon", target:"enemy", art:"sword",
    text:"Gain <b>5</b> Block. Deal damage equal to your Block.",
    upText:"Gain <b>8</b> Block. Deal damage equal to your Block.",
    fx:[["block",5],["dmgBlock",0]], upFx:[["block",8],["dmgBlock",0]] },
  { id:"oilflask", name:"Oil Flask", cost:0, type:"Skill", rarity:"uncommon", target:"enemy", art:"flask", exhaust:true,
    text:"Apply <b>3</b> Vulnerable. Exhaust.", upText:"Apply <b>4</b> Vulnerable. Exhaust.",
    fx:[["vuln",3]], upFx:[["vuln",4]] },
  { id:"chainlight", name:"Chain Lightning", cost:2, type:"Attack", rarity:"uncommon", target:"all", art:"spark",
    text:"Deal <b>9</b> damage to ALL enemies. Draw <b>1</b> card.",
    upText:"Deal <b>12</b> damage to ALL enemies. Draw <b>1</b> card.",
    fx:[["dmgAll",9],["draw",1]], upFx:[["dmgAll",12],["draw",1]] },
  { id:"bloodprice", name:"Blood Price", cost:0, type:"Skill", rarity:"uncommon", target:"self", art:"heart", exhaust:true,
    text:"Lose <b>4</b> HP. Gain <b>2</b> Energy. Exhaust.",
    upText:"Lose <b>4</b> HP. Gain <b>3</b> Energy. Exhaust.",
    fx:[["loseHp",4],["energy",2]], upFx:[["loseHp",4],["energy",3]] },
  { id:"bulwark", name:"Sunken Bulwark", cost:2, type:"Skill", rarity:"uncommon", target:"self", art:"wave",
    text:"Gain <b>11</b> Block and <b>2</b> Thorns.", upText:"Gain <b>15</b> Block and <b>3</b> Thorns.",
    fx:[["block",11],["thorns",2]], upFx:[["block",15],["thorns",3]] },
  { id:"execute", name:"Executioner", cost:2, type:"Attack", rarity:"uncommon", target:"enemy", art:"axe",
    text:"Deal <b>10</b> damage. Double damage if the enemy is Burning.",
    upText:"Deal <b>13</b> damage. Double damage if the enemy is Burning.",
    fx:[["dmgBurnDouble",10]], upFx:[["dmgBurnDouble",13]] },

  /* ---- rares ---- */
  { id:"supernova", name:"Supernova", cost:3, type:"Attack", rarity:"rare", target:"all", art:"sun",
    text:"Deal <b>24</b> damage to ALL enemies. Exhaust.",
    upText:"Deal <b>32</b> damage to ALL enemies. Exhaust.", exhaust:true,
    fx:[["dmgAll",24]], upFx:[["dmgAll",32]] },
  { id:"phoenix", name:"Phoenix Rebirth", cost:2, type:"Skill", rarity:"rare", target:"self", art:"phoenix", exhaust:true,
    text:"Heal <b>12</b> HP. Gain <b>10</b> Block. Exhaust.",
    upText:"Heal <b>16</b> HP. Gain <b>14</b> Block. Exhaust.",
    fx:[["heal",12],["block",10]], upFx:[["heal",16],["block",14]] },
  { id:"dragonbreath", name:"Dragon's Breath", cost:2, type:"Attack", rarity:"rare", target:"enemy", art:"dragon",
    text:"Deal <b>8</b> damage. Apply <b>6</b> Burn.",
    upText:"Deal <b>11</b> damage. Apply <b>8</b> Burn.",
    fx:[["dmg",8],["burn",6]], upFx:[["dmg",11],["burn",8]] },
  { id:"timetoburn", name:"Time to Burn", cost:1, type:"Skill", rarity:"rare", target:"enemy", art:"flame",
    text:"Double the enemy's Burn. Deal damage equal to its Burn.",
    upText:"Triple the enemy's Burn. Deal damage equal to its Burn.",
    fx:[["burnDouble",2]], upFx:[["burnDouble",3]] },
  { id:"emberheart", name:"Emberheart Core", cost:2, type:"Power", rarity:"rare", target:"self", art:"heart",
    text:"Gain <b>1</b> Energy at the start of each turn.",
    upText:"Gain <b>1</b> Energy at the start of each turn. Draw <b>1</b> extra card.",
    fx:[["powerEnergy",1]], upFx:[["powerEnergy",1],["powerDraw",1]] },
  { id:"anvildrop", name:"Anvil Drop", cost:3, type:"Attack", rarity:"rare", target:"enemy", art:"anvil",
    text:"Deal <b>30</b> damage.", upText:"Deal <b>40</b> damage.",
    fx:[["dmg",30]], upFx:[["dmg",40]] },
  { id:"mirrorsea", name:"Mirror Sea", cost:2, type:"Power", rarity:"rare", target:"self", art:"wave",
    text:"Gain <b>4</b> Thorns. Gain <b>8</b> Block.",
    upText:"Gain <b>6</b> Thorns. Gain <b>12</b> Block.",
    fx:[["thorns",4],["block",8]], upFx:[["thorns",6],["block",12]] },
  { id:"finalbell", name:"The Final Bell", cost:2, type:"Attack", rarity:"rare", target:"all", art:"bell",
    text:"Deal <b>14</b> damage to ALL enemies. Apply <b>2</b> Weak and <b>2</b> Vulnerable to ALL.",
    upText:"Deal <b>18</b> damage to ALL enemies. Apply <b>3</b> Weak and <b>3</b> Vulnerable to ALL.",
    fx:[["dmgAll",14],["weakAll",2],["vulnAll",2]], upFx:[["dmgAll",18],["weakAll",3],["vulnAll",3]] },

  /* ---- status card shuffled in by enemies ---- */
  { id:"soot", name:"Soot", cost:0, type:"Status", rarity:"common", target:"self", art:"veil", unplayable:true,
    text:"Unplayable. Clogs your hand.", upText:"Unplayable. Clogs your hand.",
    fx:[], upFx:[] },
];

const CARD_BY_ID = {};
for (const c of CARD_POOL) CARD_BY_ID[c.id] = c;

function starterDeck() {
  const ids = ["strike","strike","strike","strike","guard","guard","guard","guard","kindle","heavy"];
  return ids.map(id => ({ id, up:false }));
}
function rewardPool() { return CARD_POOL.filter(c => c.rarity !== "starter" && c.id !== "soot"); }
function rollRarity(rng, eliteBonus) {
  const r = rng();
  const rare = eliteBonus ? 0.16 : 0.07, uncommon = eliteBonus ? 0.42 : 0.34;
  if (r < rare) return "rare";
  if (r < rare + uncommon) return "uncommon";
  return "common";
}
function rollCardReward(rng, eliteBonus) {
  const rarity = rollRarity(rng, eliteBonus);
  const pool = rewardPool().filter(c => c.rarity === rarity);
  return pool[Math.floor(rng() * pool.length)];
}
