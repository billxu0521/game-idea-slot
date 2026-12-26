// 執行：node test.mjs
import assert from "node:assert";
import { readFileSync } from "node:fs";
const src = f => readFileSync(new URL(f, import.meta.url), "utf8");
const { TYPES, QUADS, GAMES, draw, rank } = new Function(
  src("core.js") + src("games.js") + ";return {TYPES,QUADS,GAMES,draw,rank}")();

const count = q => TYPES.filter(t => t.quad === q).length;
assert.deepEqual(Object.keys(QUADS).map(count), [6, 7, 6, 7]);
assert.equal(new Set(TYPES.map(t => t.id)).size, 26);
for (let i = 0; i < 5000; i++) for (const n of [1, 2, 3])
  assert.equal(new Set(draw(n)).size, n);

const fake = [["a", ["snake"], 900], ["b", ["snake", "idle"], 5], ["c", ["idle"], null], ["d", ["mmorpg"], 9999]]
  .map(([name, types, reviews]) => ({ name, types, reviews }));
assert.deepEqual(rank(["snake", "idle"], fake).map(g => g.name), ["b", "a", "c"]);
assert.deepEqual(rank(["idle"], [{ name: "x", types: ["snake", "idle"], reviews: 99 }, { name: "y", types: ["idle"], reviews: 1 }]).map(g => g.name), ["y", "x"]);
console.log("✅ 類型、抽籤、排名規則");

if (!GAMES.length) { console.log("⏸ 遊戲資料還沒放進來，沒測「每種組合都有 5 款」"); process.exit(); }
const ids = new Set(TYPES.map(t => t.id));
assert.equal(new Set(GAMES.map(g => g.name)).size, GAMES.length, "遊戲名稱重複");
for (const g of GAMES) {
  assert(g.types.length && g.types.every(t => ids.has(t)), g.name + " 類型不對");
  assert(g.reviews === null || Number.isInteger(g.reviews), g.name + " 評論數不對");
  assert(/^https:\/\//.test(g.url), g.name + " 缺網址");
}
assert.equal(new Set(GAMES.map(g => g.url)).size, GAMES.length, "同一款重複");
// 單一類型都有 5 款，任何組合就一定有 5 款
for (const t of TYPES) assert.equal(rank([t.id], GAMES).length, 5, t.zh + " 不到 5 款");
console.log(`✅ ${GAMES.length} 款遊戲，26 種類型都有 5 款以上`);
let full = [0, 0], all = [0, 0];
TYPES.forEach((a, i) => TYPES.slice(i + 1).forEach((b, j) => {
  all[0]++; full[0] += rank([a.id, b.id], GAMES, 1)[0].hit.length === 2;
  TYPES.slice(i + j + 2).forEach(c => { all[1]++; full[1] += rank([a.id, b.id, c.id], GAMES, 1)[0].hit.length === 3; });
}));
console.log(`ℹ️ 有完全符合遊戲的組合：2 格 ${full[0]}/${all[0]}，3 格 ${full[1]}/${all[1]}`);
