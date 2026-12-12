/* EMBERDECK map of rooms: a branching climb of 13 floors through the sunken
   forge — fights, elites, rests, shops, events and one treasure vault —
   ending at the Drowned Sun boss room that ends the run. */
"use strict";

const MAP_FLOORS = 13;
const NODE_LABEL = { fight:"FIGHT", elite:"ELITE", rest:"REST", shop:"SHOP",
                     event:"EVENT", treasure:"TREASURE", boss:"BOSS" };

function generateMap(rng) {
  const floors = [];
  for (let f = 1; f <= MAP_FLOORS; f++) {
    const count = f === 1 ? 3 : 3 + Math.floor(rng() * 3); /* 3-5 rooms */
    const row = [];
    for (let i = 0; i < count; i++) {
      row.push({ floor: f, col: i, type: roomTypeFor(rng, f), next: [], done: false });
    }
    floors.push(row);
  }
  /* wire each room to 1-2 rooms on the next floor, nearest columns first */
  for (let f = 0; f < MAP_FLOORS - 1; f++) {
    const row = floors[f], above = floors[f + 1];
    row.forEach((node, i) => {
      const frac = row.length === 1 ? 0.5 : i / (row.length - 1);
      const sorted = above.map((n, j) => ({ j, d: Math.abs((above.length === 1 ? 0.5 : j / (above.length - 1)) - frac) }))
                          .sort((a, b) => a.d - b.d);
      node.next.push(sorted[0].j);
      if (sorted[1] && rng() < 0.55) node.next.push(sorted[1].j);
    });
    /* every room above must be reachable from somewhere */
    above.forEach((node, j) => {
      if (!row.some(n => n.next.includes(j))) {
        const frac = above.length === 1 ? 0.5 : j / (above.length - 1);
        let best = 0, bestD = 9;
        row.forEach((n, i) => {
          const d = Math.abs((row.length === 1 ? 0.5 : i / (row.length - 1)) - frac);
          if (d < bestD) { bestD = d; best = i; }
        });
        row[best].next.push(j);
      }
    });
  }
  /* one treasure vault on floor 7; at most one shop and one elite per floor */
  floors.forEach((row, f) => {
    let treasure = 0, shop = 0, elite = 0;
    row.forEach(n => {
      if (n.type === "treasure" && ++treasure > 1) n.type = "fight";
      if (n.type === "shop" && ++shop > 1) n.type = "fight";
      if (n.type === "elite" && ++elite > 1) n.type = "fight";
    });
    if (f === 6 && !row.some(n => n.type === "treasure")) row[0].type = "treasure";
  });
  const boss = { floor: MAP_FLOORS + 1, col: 0, type: "boss", next: [], done: false };
  floors[MAP_FLOORS - 1].forEach(n => { n.next = [0]; });
  return { floors, boss };
}

function roomTypeFor(rng, floor) {
  if (floor === 1) return "fight";
  if (floor === MAP_FLOORS) return "rest";          /* breathe before the boss */
  if (floor === 7) return "treasure";               /* the vault mid-climb */
  const r = rng();
  if (floor >= 4 && r < 0.14) return "elite";
  if (r < 0.26) return "rest";
  if (r < 0.38) return "shop";
  if (r < 0.52) return "event";
  return "fight";
}

function nodeXY(node, rowLength, boardW, boardH) {
  /* the road runs left to right: one column per floor, boss at the far end */
  if (node.type === "boss") return { x: boardW - 58, y: boardH / 2 - 10 };
  const x = 52 + ((node.floor - 1) / (MAP_FLOORS - 1)) * (boardW - 196);
  const frac = rowLength === 1 ? 0.5 : node.col / (rowLength - 1);
  const y = 92 + frac * (boardH - 196) + ((node.floor * 29 + node.col * 47) % 35) - 17;
  return { x, y };
}

function renderMapBoard(map, current, reachable, onPick) {
  const W = 1000, H = 668;
  const pos = new Map();
  map.floors.forEach(row => row.forEach(n => pos.set(n, nodeXY(n, row.length, W, H))));
  pos.set(map.boss, nodeXY(map.boss, 1, W, H));
  let edges = "";
  const edge = (a, b, hot) => {
    const p = pos.get(a), q = pos.get(b);
    edges += `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"
      stroke="${hot ? "#ffb042" : "rgba(191,230,234,.4)"}" stroke-width="${hot ? 5 : 3.5}"
      stroke-dasharray="${hot ? "0" : "7 7"}" stroke-linecap="round"/>`;
  };
  map.floors.forEach((row, f) => row.forEach(n => {
    n.next.forEach(j => edge(n, f === MAP_FLOORS - 1 ? map.boss : map.floors[f + 1][j],
                             current === n && reachable.includes(f === MAP_FLOORS - 1 ? map.boss : map.floors[f + 1][j])));
  }));
  let nodes = "";
  const nodeHtml = n => {
    const p = pos.get(n);
    const cls = ["map-node", n.type === "boss" ? "boss" : "",
                 n.done ? "done" : "", current === n ? "current" : "",
                 reachable.includes(n) ? "reachable" : ""].join(" ");
    return `<div class="${cls}" data-floor="${n.floor}" data-col="${n.col}"
      style="left:${p.x}px;top:${p.y}px" title="${NODE_LABEL[n.type]}">
      ${iconSvg(n.type)}<div class="nlabel">${NODE_LABEL[n.type]}</div></div>`;
  };
  map.floors.forEach(row => row.forEach(n => { nodes += nodeHtml(n); }));
  nodes += nodeHtml(map.boss);
  const html = `<svg width="${W}" height="${H}" style="position:absolute;inset:0">${edges}</svg>${nodes}`;
  return { html, bind(root) {
    root.querySelectorAll(".map-node.reachable").forEach(el => {
      el.addEventListener("click", () => {
        const f = +el.dataset.floor, c = +el.dataset.col;
        onPick(f === MAP_FLOORS + 1 ? map.boss : map.floors[f - 1][c]);
      });
    });
  }};
}
