/* EMBERDECK enemies: ten drowned-forge creatures, two elites and the boss.
   Each has hand-drawn SVG art and an honest intent pattern — the move shown
   above its head is exactly the move it executes at end of turn. */
"use strict";

function svgWrap(inner, viewBox) {
  return `<svg viewBox="${viewBox || "0 0 240 240"}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
}
const EYE = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c || "#ffd98a"}"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="#160a04"/>`;

const ENEMY_ART = {
  imp: () => svgWrap(`
    <path d="M70 210 Q60 120 92 84 Q120 52 148 84 Q180 120 170 210 Z" fill="#b33a17"/>
    <path d="M92 84 Q66 40 40 34 Q70 66 78 96 Z" fill="#7a2408"/>
    <path d="M148 84 Q174 40 200 34 Q170 66 162 96 Z" fill="#7a2408"/>
    <path d="M96 150 Q120 128 144 150 Q138 196 120 204 Q102 196 96 150Z" fill="#e86a17"/>
    ${EYE(102, 108, 10)}${EYE(138, 108, 10)}
    <path d="M100 140 L112 152 L122 140 L132 152 L142 140 L138 162 L104 162Z" fill="#fff3da"/>
    <path d="M120 30 Q132 52 120 66 Q108 52 120 30Z" fill="#ffb042"/>
    <path d="M64 176 Q34 190 30 216 L58 208Z" fill="#7a2408"/>
    <path d="M176 176 Q206 190 210 216 L182 208Z" fill="#7a2408"/>`),
  hound: () => svgWrap(`
    <path d="M36 196 Q30 130 78 108 L150 92 Q196 92 208 128 L196 150 L150 146 L146 210 L118 210 L112 158 L76 160 L70 210 L44 210Z" fill="#5a4632"/>
    <path d="M150 92 Q196 78 216 104 L210 132 L164 128Z" fill="#6e563c"/>
    <path d="M158 88 L146 48 L180 72Z" fill="#3d2c1c"/><path d="M196 84 L202 44 L220 78Z" fill="#3d2c1c"/>
    ${EYE(192, 106, 8, "#ff8a3c")}
    <path d="M196 132 L188 148 L200 146 L206 158 L214 140Z" fill="#f3e9d2"/>
    <path d="M40 140 Q10 120 16 88 Q34 112 52 118Z" fill="#3d2c1c"/>
    <circle cx="96" cy="128" r="12" fill="#8a4a1e"/><circle cx="126" cy="118" r="9" fill="#8a4a1e"/>
    <path d="M84 210 L76 226 L104 226 L100 210Z" fill="#2c1f12"/><path d="M128 210 L122 226 L150 226 L144 210Z" fill="#2c1f12"/>`),
  acolyte: () => svgWrap(`
    <path d="M76 224 Q70 110 120 58 Q170 110 164 224Z" fill="#14505f"/>
    <path d="M88 224 Q92 130 120 92 Q148 130 152 224Z" fill="#0d3542"/>
    <circle cx="120" cy="92" r="34" fill="#082631"/>
    ${EYE(108, 90, 7, "#7fe6ee")}${EYE(132, 90, 7, "#7fe6ee")}
    <path d="M104 116 Q120 126 136 116" stroke="#7fe6ee" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M120 58 L120 26" stroke="#ffb042" stroke-width="7" stroke-linecap="round"/>
    <circle cx="120" cy="20" r="11" fill="#ffb042"/>
    <path d="M164 150 Q206 138 210 104 L188 96 Q182 126 156 132Z" fill="#14505f"/>
    <circle cx="204" cy="92" r="15" fill="#7fe6ee" opacity=".9"/>
    <path d="M96 176 h48" stroke="#ffb042" stroke-width="6" stroke-linecap="round"/>`),
  golem: () => svgWrap(`
    <path d="M62 224 L58 110 Q58 66 120 58 Q182 66 182 110 L178 224Z" fill="#6e7a7d"/>
    <path d="M78 224 L76 122 Q76 84 120 78 Q164 84 164 122 L162 224Z" fill="#87969a"/>
    <path d="M96 58 Q120 30 144 58 L136 76 L104 76Z" fill="#4d5a5e"/>
    ${EYE(102, 112, 9, "#ffb042")}${EYE(138, 112, 9, "#ffb042")}
    <path d="M88 152 Q120 170 152 152 L146 182 Q120 194 94 182Z" fill="#334144"/>
    <circle cx="120" cy="166" r="13" fill="#ffb042"/>
    <path d="M58 130 Q20 150 26 196 L54 188Z" fill="#5a686c"/>
    <path d="M182 130 Q220 150 214 196 L186 188Z" fill="#5a686c"/>
    <path d="M86 206 h68" stroke="#ffb042" stroke-width="6" stroke-linecap="round"/>`),
  wraith: () => svgWrap(`
    <path d="M120 26 Q176 40 178 112 Q178 168 156 196 L142 168 L126 204 L110 168 L94 200 L82 164 Q62 140 64 104 Q66 40 120 26Z" fill="#9fd8de" opacity=".92"/>
    <path d="M120 44 Q158 54 160 108 Q160 146 146 168 L134 142 L120 172 L106 142 L94 166 Q80 144 81 104 Q83 54 120 44Z" fill="#d8f4f6"/>
    ${EYE(104, 100, 9, "#0d3542")}${EYE(136, 100, 9, "#0d3542")}
    <ellipse cx="120" cy="134" rx="11" ry="17" fill="#0d3542"/>
    <path d="M64 122 Q28 132 22 166 L56 156Z" fill="#9fd8de"/>
    <path d="M176 122 Q212 132 218 166 L184 156Z" fill="#9fd8de"/>`),
  serpent: () => svgWrap(`
    <path d="M40 214 Q30 168 84 160 Q150 152 140 112 Q132 76 178 62 L196 88 Q158 96 168 128 Q178 168 116 182 Q70 192 76 214Z" fill="#2e7d5b"/>
    <path d="M168 44 Q210 40 218 74 Q214 104 182 106 Q152 104 150 76 Q152 50 168 44Z" fill="#37966d"/>
    ${EYE(188, 70, 9, "#ffd98a")}
    <path d="M206 92 L224 104 L204 108Z" fill="#e8482e"/>
    <path d="M172 96 L180 112 L188 97Z" fill="#fff3da"/>
    <path d="M60 196 Q96 186 128 178" stroke="#ffd98a" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M96 158 Q128 150 140 128" stroke="#ffd98a" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M40 214 Q90 228 150 220 L196 214 L200 230 L36 230Z" fill="#1f5c40"/>`),
  revenant: () => svgWrap(`
    <path d="M78 224 Q72 120 96 82 L144 82 Q168 120 162 224Z" fill="#3a4a6e"/>
    <path d="M92 224 Q92 140 120 116 Q148 140 148 224Z" fill="#2a3752"/>
    <circle cx="120" cy="66" r="32" fill="#cfe0ea"/>
    ${EYE(108, 62, 7, "#14505f")}${EYE(132, 62, 7, "#14505f")}
    <path d="M102 88 Q120 78 138 88" stroke="#14505f" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M88 40 Q120 14 152 40 L146 54 Q120 38 94 54Z" fill="#ffb042"/>
    <path d="M162 130 L214 84 L224 96 L176 152Z" fill="#b9cdd8"/>
    <path d="M206 76 L228 92 L214 106 L196 90Z" fill="#7d8b8f"/>
    <circle cx="120" cy="150" r="14" fill="#7fe6ee"/>`),
  crab: () => svgWrap(`
    <ellipse cx="120" cy="152" rx="78" ry="56" fill="#a53a2a"/>
    <path d="M52 138 Q120 96 188 138 Q150 118 120 120 Q90 118 52 138Z" fill="#c44a34"/>
    ${EYE(100, 118, 9)}${EYE(140, 118, 9)}
    <path d="M44 120 Q6 96 14 56 Q48 44 62 82 Q66 110 44 120Z" fill="#c44a34"/>
    <path d="M196 120 Q234 96 226 56 Q192 44 178 82 Q174 110 196 120Z" fill="#c44a34"/>
    <path d="M20 62 L44 84 L24 92Z" fill="#7a2408"/><path d="M220 62 L196 84 L216 92Z" fill="#7a2408"/>
    <path d="M52 196 L30 224 M84 206 L72 230 M156 206 L168 230 M188 196 L210 224" stroke="#7a2408" stroke-width="11" stroke-linecap="round"/>
    <circle cx="120" cy="158" r="15" fill="#ffb042"/>`),
  knight: () => svgWrap(`
    <path d="M74 224 L80 116 Q82 84 120 80 Q158 84 160 116 L166 224Z" fill="#4d5a5e"/>
    <path d="M92 224 L96 128 Q98 104 120 102 Q142 104 144 128 L148 224Z" fill="#68787c"/>
    <path d="M88 84 Q88 34 120 30 Q152 34 152 84 L140 96 L100 96Z" fill="#87969a"/>
    <path d="M120 30 Q126 6 152 2 Q140 26 128 36Z" fill="#e8482e"/>
    <rect x="98" y="64" width="44" height="9" rx="4" fill="#160a04"/>
    ${EYE(110, 68, 4, "#ffb042")}${EYE(130, 68, 4, "#ffb042")}
    <path d="M160 120 L222 60 L234 72 L178 140Z" fill="#d8e4e8"/>
    <path d="M210 52 L238 76 L224 92 L198 68Z" fill="#ffb042"/>
    <path d="M74 124 Q40 140 44 184 L76 176Z" fill="#334144"/>
    <circle cx="120" cy="152" r="16" fill="#ffb042"/><circle cx="120" cy="152" r="8" fill="#e86a17"/>`),
  bellkeeper: () => svgWrap(`
    <path d="M64 200 Q60 96 120 62 Q180 96 176 200 L188 224 L52 224Z" fill="#8a6a34"/>
    <path d="M82 200 Q80 112 120 84 Q160 112 158 200Z" fill="#c98a2d"/>
    <circle cx="120" cy="52" r="17" fill="#6e5410"/>
    ${EYE(102, 128, 10, "#2a1503")}${EYE(138, 128, 10, "#2a1503")}
    <path d="M92 168 Q120 186 148 168 L142 196 Q120 206 98 196Z" fill="#5a4210"/>
    <circle cx="120" cy="206" r="14" fill="#4d3808"/>
    <path d="M64 150 Q26 160 22 196 L56 190Z" fill="#6e5410"/>
    <path d="M176 150 Q214 160 218 196 L184 190Z" fill="#6e5410"/>`),
  boss: () => svgWrap(`
    <circle cx="120" cy="112" r="76" fill="#e86a17"/>
    <circle cx="120" cy="112" r="60" fill="#ffb042"/>
    <g fill="#e86a17">
      <path d="M120 4 L134 40 L106 40Z"/><path d="M196 34 L182 66 L158 48Z"/>
      <path d="M232 110 L196 122 L196 98Z"/><path d="M44 34 L58 66 L82 48Z"/>
      <path d="M8 110 L44 122 L44 98Z"/><path d="M188 188 L160 168 L182 150Z"/>
      <path d="M52 188 L80 168 L58 150Z"/>
    </g>
    ${EYE(96, 102, 13, "#7a2408")}${EYE(144, 102, 13, "#7a2408")}
    <path d="M82 148 Q120 126 158 148 L148 172 Q120 186 92 172Z" fill="#7a2408"/>
    <path d="M96 150 L106 164 L116 149 L126 164 L136 149 L144 160 L140 174 L100 174Z" fill="#fff3da"/>
    <path d="M40 220 Q80 198 120 214 Q160 198 200 220 L204 238 L36 238Z" fill="#14505f"/>
    <path d="M58 222 Q86 208 112 218 M128 218 Q156 208 184 222" stroke="#7fe6ee" stroke-width="6" fill="none" stroke-linecap="round"/>`, "0 0 240 240"),
  hero: () => svgWrap(`
    <path d="M166 96 L226 22 L240 34 L188 118Z" fill="#e8f2f4"/>
    <path d="M214 14 L244 40 L228 58 L200 32Z" fill="#ffb042"/>
    <path d="M72 226 L80 124 Q84 92 120 88 Q156 92 160 124 L168 226Z" fill="#14505f"/>
    <path d="M92 226 L97 136 Q100 112 120 110 Q140 112 143 136 L148 226Z" fill="#1d6076"/>
    <path d="M84 226 L92 150 L104 226Z" fill="#0d3542"/>
    <circle cx="120" cy="66" r="33" fill="#f0c8a0"/>
    <path d="M86 64 Q86 24 120 22 Q154 24 154 64 Q150 38 120 38 Q90 38 86 64Z" fill="#87969a"/>
    <path d="M120 22 Q128 2 152 0 Q142 20 128 30Z" fill="#e8482e"/>
    ${EYE(108, 68, 6, "#2a1503")}${EYE(132, 68, 6, "#2a1503")}
    <path d="M106 88 Q120 96 134 88" stroke="#8a5a34" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M38 118 L78 104 L78 158 Q78 192 58 206 Q38 192 38 158Z" fill="#2e7db8"/>
    <path d="M46 126 L70 116 L70 156 Q70 182 58 192 Q46 182 46 156Z" fill="#7fc4e8"/>
    <circle cx="120" cy="158" r="17" fill="#ffb042"/><circle cx="120" cy="158" r="9" fill="#e86a17"/>
    <path d="M96 112 h48" stroke="#ffb042" stroke-width="7" stroke-linecap="round"/>`),
};

/* Move shorthand: atk(dmg,hits) def(block) buff(strength) hex(effect) */
const atk = (dmg, hits) => ({ kind:"attack", dmg, hits: hits || 1 });
const def = block => ({ kind:"defend", block });
const buff = strength => ({ kind:"buff", strength });
const hex = (effect, n, soot) => ({ kind:"debuff", effect, n, soot: soot || 0 });
const slam = (dmg, block) => ({ kind:"special", dmg, hits:1, block });

const ENEMIES = {
  imp:       { name:"Cinder Imp", hp:[24,30], moves:[atk(7), atk(5,2), buff(2), atk(9)] },
  hound:     { name:"Rust Hound", hp:[28,35], moves:[atk(9), atk(6,2), atk(11), def(8)] },
  acolyte:   { name:"Drowned Acolyte", hp:[26,33], moves:[hex("weak",2), atk(8), def(10), atk(6,2)] },
  golem:     { name:"Bell Golem", hp:[44,53], moves:[def(14), atk(12), slam(8,8), atk(15)] },
  wraith:    { name:"Ash Wraith", hp:[30,37], moves:[hex("vuln",2), atk(10), atk(7,2), hex("weak",2,1)] },
  serpent:   { name:"Coal Serpent", hp:[35,43], moves:[atk(8), hex("frail",2), atk(13), buff(2)] },
  revenant:  { name:"Tide Revenant", hp:[39,48], moves:[atk(11), def(12), atk(7,2), hex("vuln",2)] },
  crab:      { name:"Forge Crab", hp:[41,50], moves:[def(16), atk(10), atk(8,2), slam(12,6)] },
  knight:    { name:"Furnace Knight", hp:[80,92], elite:true, moves:[atk(14), buff(3), atk(9,2), slam(16,10)] },
  bellkeeper:{ name:"The Bellkeeper", hp:[74,86], elite:true, moves:[hex("weak",3,1), atk(16), def(18), atk(10,2)] },
  boss:      { name:"THE DROWNED SUN", hp:[150,150], boss:true,
               moves:[atk(15), hex("vuln",3,1), atk(9,3), buff(3), slam(20,14), atk(18)] },
};
const NORMAL_ENEMIES = ["imp","hound","acolyte","golem","wraith","serpent","revenant","crab"];
const ELITE_ENEMIES = ["knight","bellkeeper"];

function pickEncounter(rng, floor, kind) {
  if (kind === "boss") return ["boss"];
  if (kind === "elite") return [ELITE_ENEMIES[Math.floor(rng() * ELITE_ENEMIES.length)]];
  const pool = NORMAL_ENEMIES.slice();
  const first = pool.splice(Math.floor(rng() * pool.length), 1)[0];
  if (floor <= 2) return [first];
  if (rng() < 0.55) return [first, pool[Math.floor(rng() * pool.length)]];
  return [first];
}
function intentLabel(move) {
  if (move.kind === "attack") return move.hits > 1 ? `ATTACK ${move.dmg}x${move.hits}` : `ATTACK ${move.dmg}`;
  if (move.kind === "defend") return `DEFEND ${move.block}`;
  if (move.kind === "buff") return `BUFF +${move.strength} STR`;
  if (move.kind === "debuff") return `HEX: ${move.effect.toUpperCase()} ${move.n}`;
  return `SLAM ${move.dmg} + BLOCK`;
}
