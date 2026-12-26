// 類型、象限與配對規則。瀏覽器用 <script> 載入，test.mjs 也讀同一份。
const QUADS = {
  tl: { name: "好做，也好賣", make: "好做", sell: "好賣" },
  tr: { name: "難做，但真能賺", make: "難做", sell: "好賣" },
  bl: { name: "好做，也沒人買", make: "好做", sell: "難賣" },
  br: { name: "難做，做完也白搭", make: "難做", sell: "難賣" },
};
const TYPES = [
  ["survivor", "tl", "倖存者類", "Survivor-like"],
  ["deckbuilder", "tl", "肉鴿卡牌", "Deckbuilder"],
  ["anomaly", "tl", "規則怪談", "Anomaly Horror"],
  ["ai-detective", "tl", "AI 審訊推理", "AI Detective"],
  ["idle", "tl", "放置掛機", "Idle Clicker"],
  ["meme", "tl", "熱點整活|小遊戲", "Meme Game"],
  ["metroidvania", "tr", "銀河|惡魔城", "Metroidvania"],
  ["farming", "tr", "種田模擬", "Farming Sim"],
  ["coop-party", "tr", "多人聯機|派對", "Co-op Party"],
  ["factory", "tr", "工廠|自動化", "Factory Sim"],
  ["puzzle-box", "tr", "精雕箱庭|解謎", "Puzzle Box"],
  ["souls", "tr", "類魂動作", "Souls-like"],
  ["survival", "tr", "沙盒生存", "Sandbox Survival"],
  ["match3", "bl", "換皮|消消樂", "Match-3"],
  ["flappy", "bl", "像素|跳跳鳥", "Flappy Clone"],
  ["runner", "bl", "空白 3D 跑酷", "Endless Runner"],
  ["ai-rpg", "bl", "純聊天|跑團", "AI Text RPG"],
  ["2048-brick", "bl", "2048 打磚塊", "2048 & Brick"],
  ["snake", "bl", "貪吃蛇", "Snake"],
  ["open-world", "br", "3A 開放世界", "3A Open World"],
  ["mmorpg", "br", "大型多人|網遊", "MMORPG"],
  ["fighting", "br", "硬核格鬥", "Fighting"],
  ["tactical-fps", "br", "寫實競技|射擊", "Tactical FPS"],
  ["ai-story", "br", "AI 無限|劇情大作", "Infinite AI Story"],
  ["physics", "br", "硬核物理|模擬", "Physics Sim"],
  ["racing", "br", "擬真賽車", "Realistic Racing"],
].map(([id, quad, zh, en]) => ({ id, quad, zh: zh.replace("|", ""), wrap: zh, en })); // | 是轉輪上可以斷行的位置

// 抽 n 個不重複的類型
function draw(n, rnd = Math.random) {
  const pool = [...TYPES];
  return Array.from({ length: n }, () => pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
}
// 先比符合幾種類型，再比主要類型（types 第一個）有沒有抽中，最後比評論數。games: {name, types:[id], reviews:數字|null, url}
function rank(ids, games, limit = 5) {
  return games
    .map(g => ({ ...g, hit: ids.filter(id => g.types.includes(id)) }))
    .filter(g => g.hit.length)
    .sort((a, b) => b.hit.length - a.hit.length || ids.includes(b.types[0]) - ids.includes(a.types[0]) || (b.reviews ?? -1) - (a.reviews ?? -1))
    .slice(0, limit);
}
