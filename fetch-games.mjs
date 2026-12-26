// 更新遊戲資料：node fetch-games.mjs → 從 Steam 抓評論數，寫進 games.js
// 類型是人工分的，第一個是主要類型。名稱要和 Steam 英文名一致；對不上時寫「名稱#Steam 編號」。
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const LIST = `
Vampire Survivors|survivor
Brotato|survivor
HoloCure#2420510|survivor meme
20 Minutes Till Dawn|survivor
Halls of Torment|survivor
Deep Rock Galactic: Survivor|survivor
Death Must Die|survivor
Soulstone Survivors|survivor
Army of Ruin|survivor
Megabonk|survivor meme
Boneraiser Minions|survivor
Rogue: Genesia|survivor idle
Pickle Pete#3963030|survivor
Yet Another Zombie Survivors|survivor
Temtem: Swarm|survivor coop-party
Bounty of One|survivor coop-party
Spirit Hunters: Infinite Horde|survivor
Slay the Spire|deckbuilder
Slay the Spire 2|deckbuilder coop-party
Balatro|deckbuilder
Inscryption|deckbuilder puzzle-box
Monster Train|deckbuilder
Monster Train 2|deckbuilder
Griftlands|deckbuilder
Wildfrost|deckbuilder
Cobalt Core|deckbuilder
Across the Obelisk|deckbuilder coop-party
Roguebook|deckbuilder
Dicey Dungeons|deckbuilder
Luck be a Landlord|deckbuilder match3
Stacklands|deckbuilder farming survival
Cultist Simulator|deckbuilder
Backpack Hero|deckbuilder
Loop Hero|deckbuilder idle
Fights in Tight Spaces|deckbuilder fighting
Ballionaire|deckbuilder 2048-brick
The Exit 8|anomaly
Platform 8|anomaly
I'm on Observation Duty|anomaly
I'm on Observation Duty 6|anomaly
Shinkansen 0#2793370|anomaly
That's not my Neighbor|anomaly
No, I'm not a Human|anomaly
The Cabin Factory|anomaly
Station 5|anomaly
Pools|anomaly
Escape the Backrooms|anomaly coop-party
Content Warning|coop-party meme
Phasmophobia|anomaly coop-party
Lethal Company|coop-party meme
R.E.P.O.|coop-party meme
Buckshot Roulette|anomaly meme
Uncover the Smoking Gun|ai-detective
Verbal Verdict|ai-detective
Vaudeville|ai-detective
Doki Doki AI Interrogation|ai-detective
Suck Up!|ai-detective ai-rpg meme
AI2U: With You 'Til The End|ai-story ai-detective ai-rpg
Cookie Clicker|idle
Clicker Heroes|idle
AdVenture Capitalist|idle
NGU IDLE|idle
Melvor Idle|idle mmorpg
Realm Grinder|idle
Leaf Blower Revolution#1468260|idle
Rusty's Retirement|idle farming
Idle Champions of the Forgotten Realms|idle
Crusaders of the Lost Idols|idle
Bongo Cat|idle meme
Banana#2923300|idle meme
Digseum|idle
Nodebuster|idle
(the) Gnorp Apologue|idle
Tap Tap Infinity|idle
Orb of Creation|idle
IdleOn#1476970|idle mmorpg
Cell to Singularity#977400|idle
Farmer Against Potatoes Idle|idle farming
Peglin|2048-brick deckbuilder
Goat Simulator|meme physics
Goat Simulator 3|meme physics coop-party
Getting Over It with Bennett Foddy|meme physics
Chained Together|meme coop-party physics
Placid Plastic Duck Simulator|meme
Untitled Goose Game|meme puzzle-box
Trombone Champ|meme
I Am Bread|meme physics
Schedule I|meme survival
Hollow Knight|metroidvania souls
Hollow Knight: Silksong|metroidvania souls
Ori and the Blind Forest: Definitive Edition|metroidvania
Ori and the Will of the Wisps|metroidvania
Dead Cells|metroidvania souls
Blasphemous|metroidvania souls
Blasphemous 2|metroidvania souls
Bloodstained: Ritual of the Night|metroidvania
Salt and Sanctuary|metroidvania souls coop-party
ENDER LILIES: Quietus of the Knights|metroidvania souls
ENDER MAGNOLIA: Bloom in the Mist|metroidvania souls
Nine Sols|metroidvania souls
Axiom Verge|metroidvania
Guacamelee! 2|metroidvania coop-party fighting
ANIMAL WELL|metroidvania puzzle-box
Prince of Persia The Lost Crown|metroidvania
Rain World|metroidvania survival
Grime|metroidvania souls
Stardew Valley|farming coop-party
Farming Simulator 22|farming
Farming Simulator 25|farming
Coral Island|farming
My Time at Portia|farming
My Time at Sandrock|farming
Graveyard Keeper|farming
Slime Rancher|farming
Slime Rancher 2|farming
Dinkum|farming survival
Sun Haven|farming coop-party
Fields of Mistria|farming
Roots of Pacha|farming coop-party
Travellers Rest|farming
Moonlighter|farming
Palworld|survival factory coop-party
Among Us|coop-party meme
Fall Guys#1097150|coop-party
Overcooked! 2|coop-party
Overcooked! All You Can Eat|coop-party
It Takes Two|coop-party puzzle-box
Split Fiction|coop-party
PEAK|coop-party survival
Human Fall Flat|coop-party physics meme puzzle-box
Gang Beasts|coop-party fighting physics meme
Party Animals|coop-party fighting physics meme
Pummel Party|coop-party
Keep Talking and Nobody Explodes|coop-party puzzle-box
We Were Here Together|coop-party puzzle-box
Ultimate Chicken Horse|coop-party
PlateUp!|coop-party factory
Deep Rock Galactic|coop-party
Golf With Your Friends|coop-party
Stick Fight: The Game|coop-party fighting meme
Factorio|factory survival
Satisfactory|factory survival coop-party
Dyson Sphere Program|factory
shapez|factory
shapez 2#2162800|factory
Mindustry|factory
Autonauts|factory farming
Astroneer|factory survival coop-party
Techtonica|factory coop-party
Infinifactory|factory puzzle-box
Opus Magnum|factory puzzle-box
Captain of Industry|factory
FOUNDRY|factory
The Planet Crafter|survival factory
Oxygen Not Included|survival factory
Forager|farming factory idle survival
The Room|puzzle-box
The Room Two|puzzle-box
The Room Three|puzzle-box
The Room 4: Old Sins|puzzle-box
Escape Simulator|puzzle-box coop-party
Portal 2|puzzle-box coop-party
Portal|puzzle-box
The Witness|puzzle-box
The Talos Principle|puzzle-box
Baba Is You|puzzle-box
Superliminal|puzzle-box
Blue Prince|puzzle-box
Boxes: Lost Fragments|puzzle-box
Unpacking|puzzle-box
Little Nightmares|puzzle-box
Gorogoa|puzzle-box
ELDEN RING|souls open-world
ELDEN RING NIGHTREIGN|souls coop-party
DARK SOULS III|souls
DARK SOULS: REMASTERED|souls
DARK SOULS II: Scholar of the First Sin|souls
Sekiro#814380|souls
Lies of P|souls
Black Myth: Wukong|souls
Nioh 2#1325200|souls
Lords of the Fallen|souls
Code Vein|souls
Remnant: From the Ashes|souls coop-party
Remnant II|souls coop-party
Mortal Shell|souls
Another Crab's Treasure|souls meme
Stellar Blade|souls
STAR WARS Jedi: Survivor|souls open-world metroidvania
Terraria|survival coop-party
Rust|survival
Valheim|survival coop-party
Don't Starve Together|survival coop-party
Subnautica|survival
ARK: Survival Evolved|survival
The Forest|survival coop-party
Sons Of The Forest|survival coop-party
7 Days to Die|survival coop-party
Raft|survival coop-party
Project Zomboid|survival
Grounded|survival coop-party
No Man's Sky|survival coop-party
V Rising|survival
Enshrouded|survival souls
Core Keeper|survival farming coop-party factory
Once Human|survival mmorpg
Conan Exiles#440900|survival
DayZ|survival tactical-fps
Bejeweled 3|match3
Puzzle Quest: Challenge of the Warlords|match3
Puzzle Quest 3|match3
You Must Build A Boat|match3 runner
10000000|match3 runner
Grindstone|match3
Lumines Remastered|match3
Puyo Puyo Tetris 2|match3 fighting
Jewel Match Solitaire|match3
Flapping Over It|flappy meme
Geometry Dash|flappy runner
Fly Punch Boom!|fighting meme
BIT.TRIP RUNNER|runner
BIT.TRIP Presents... Runner2: Future Legend of Rhythm Alien|runner
Runner3|runner
Race the Sun|runner
The Alto Collection#2837600|runner
Aaero|runner
AUDIOSURF|runner racing match3
Audiosurf 2|runner match3
Muse Dash|runner
Super Hexagon|runner
Boson X|runner
SpeedRunners|runner coop-party
Canabalt|runner
AI Dungeon#1519310|ai-rpg ai-story
AI Roguelite|ai-rpg ai-story
AI Roguelite 2D|ai-rpg ai-story
Dreamio: AI-Powered Adventures|ai-rpg ai-story
Whispers from the Star|ai-story ai-rpg
Retail Mage|ai-rpg ai-story
inZOI|ai-story
2048|2048-brick
Threes!|2048-brick
Suika Game|2048-brick match3
BALL x PIT|2048-brick survivor
Shatter|2048-brick
Breakout: Recharged|2048-brick
Wizorb|2048-brick
Arkanoid - Eternal Battle#1717270|2048-brick
Holedown|2048-brick
Triple Town|2048-brick match3
Peggle Deluxe|2048-brick physics
Peggle Nights|2048-brick physics
Rollers of the Realm|2048-brick
Snakebird|snake puzzle-box
Snakebird Primer|snake puzzle-box
Snake Pass|snake
SNKRX|snake survivor
PAC-MAN Championship Edition DX+|snake
Snake Force|snake
Snake vs Snake|snake coop-party
Snakeybus|snake meme
Nimble Quest|snake survivor
Curve Fever Pro|snake coop-party
Grand Theft Auto V Legacy#271590|open-world racing
Cyberpunk 2077|open-world
The Witcher 3#292030|open-world
Red Dead Redemption 2|open-world
Hogwarts Legacy|open-world
Assassin's Creed Valhalla|open-world
The Elder Scrolls V: Skyrim Special Edition|open-world
Fallout 4|open-world survival
Starfield|open-world
Horizon Zero Dawn Complete Edition|open-world
Ghost of Tsushima DIRECTOR'S CUT|open-world
Marvel's Spider-Man Remastered|open-world
DEATH STRANDING DIRECTOR'S CUT|open-world
Far Cry 5|open-world
Kingdom Come: Deliverance II|open-world
Crimson Desert#3321460|open-world
Lost Ark#1599340|mmorpg
New World: Aeternum|mmorpg survival open-world
Black Desert#582660|mmorpg open-world
FINAL FANTASY XIV Online|mmorpg
The Elder Scrolls Online|mmorpg open-world
Guild Wars 2|mmorpg
Old School RuneScape|mmorpg
RuneScape|mmorpg
Albion Online|mmorpg survival
EVE Online|mmorpg
Throne and Liberty#2429640|mmorpg
Realm of the Mad God Exalt|mmorpg survivor
VRChat|meme
Street Fighter 6|fighting
TEKKEN 8|fighting
TEKKEN 7|fighting
Mortal Kombat 11|fighting
Mortal Kombat 1|fighting
GUILTY GEAR -STRIVE-|fighting
DRAGON BALL FighterZ|fighting
Granblue Fantasy Versus: Rising|fighting
Brawlhalla|fighting coop-party
Skullgirls 2nd Encore|fighting
For Honor|fighting
MORDHAU|fighting
SIFU|fighting souls
THE KING OF FIGHTERS XV|fighting
Toribash|fighting physics
Counter-Strike 2|tactical-fps
Rainbow Six Siege#359550|tactical-fps
Squad|tactical-fps
Hell Let Loose|tactical-fps
Insurgency: Sandstorm|tactical-fps
Ready or Not|tactical-fps coop-party
Arma 3|tactical-fps physics
Arma Reforger|tactical-fps
GROUND BRANCH|tactical-fps
PUBG: BATTLEGROUNDS|tactical-fps
Hunt: Showdown 1896|tactical-fps
SCUM|survival tactical-fps
Gray Zone Warfare|tactical-fps
Zero Hour|tactical-fps
Kerbal Space Program|physics
BeamNG.drive|physics racing
Teardown|physics
Garry's Mod|physics meme
Besiege|physics
Universe Sandbox|physics
Poly Bridge|physics puzzle-box
Poly Bridge 2|physics puzzle-box
Poly Bridge 3|physics puzzle-box
Noita|physics
People Playground|physics meme
Scrap Mechanic|physics survival factory
Space Engineers|physics survival factory
Trailmakers|physics racing coop-party
Totally Accurate Battle Simulator|physics meme
SnowRunner|physics racing
MudRunner|physics racing
World of Goo|physics puzzle-box
The Powder Toy|physics
Stormworks: Build and Rescue|physics
Assetto Corsa|racing physics
Assetto Corsa Competizione|racing physics
Assetto Corsa EVO|racing physics
iRacing|racing physics
Automobilista 2|racing physics
RaceRoom Racing Experience|racing
F1 23#2108330|racing
F1 24|racing
DiRT Rally 2.0|racing
DiRT Rally#310560|racing
EA SPORTS WRC|racing
Project CARS 2#378860|racing
rFactor 2|racing physics
CarX Drift Racing Online|racing
Forza Horizon 5|racing open-world
Forza Horizon 4#1293830|racing open-world
Forza Motorsport|racing
Wreckfest|racing physics
My Summer Car|racing physics survival meme
Need for Speed Heat|racing open-world
Flappy Souls#2328960|flappy souls
Flappy Horse#3072280|flappy meme
Flappy Octane#1772270|flappy racing
Flappy Flappy VR#922290|flappy
Flappy Alien#3102020|flappy
Flappy Shooter#1717880|flappy
Flappy Arms#764110|flappy
AI Script: Infinite Text Adventures#3991060|ai-rpg ai-story
Neverending AI Storybook#3554810|ai-story
`.trim().split("\n").map(l => { const i = l.lastIndexOf("|"); const [q, id] = l.slice(0, i).split("#"); return { q, id: +id, types: l.slice(i + 1).split(" ").filter(Boolean) }; }).filter(g => g.types.length);

const norm = s => s.toLowerCase().replace(/[™®©]/g, "").replace(/[^\p{L}\p{N}]/gu, "");
async function json(url) {
  const r = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}
// 名稱 → Steam 編號，存在 appids.json，查過的不再查
const idFile = new URL("appids.json", import.meta.url);
const ids = existsSync(idFile) ? JSON.parse(readFileSync(idFile, "utf8")) : {};
for (const g of LIST) if (g.id) ids[g.q] = g.id;
const miss = [], queue = LIST.filter(g => !ids[g.q]);
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let g; (g = queue.shift());) try {
    const s = await json("https://store.steampowered.com/api/storesearch/?cc=us&l=english&term=" + encodeURIComponent(g.q));
    const apps = s.items.filter(i => i.type === "app"), hit = apps.find(i => norm(i.name) === norm(g.q));
    if (hit) ids[g.q] = hit.id;
    else miss.push(`${g.q}  →  ${apps.slice(0, 4).map(i => `${i.name} (${i.id})`).join(" / ") || "無"}`);
  } catch (e) { miss.push(`${g.q}  →  ${e.message}`); }
}));
writeFileSync(idFile, JSON.stringify(Object.fromEntries(LIST.filter(g => ids[g.q]).map(g => [g.q, ids[g.q]])), null, 1) + "\n");

// 評論數一次查 50 款；沒有評論的不收
const out = [], found = LIST.filter(g => ids[g.q]);
for (let i = 0; i < found.length; i += 50) {
  const part = found.slice(i, i + 50);
  const q = { ids: part.map(g => ({ appid: ids[g.q] })), context: { language: "english", country_code: "US" }, data_request: { include_reviews: true } };
  const r = await json("https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=" + encodeURIComponent(JSON.stringify(q)));
  const by = new Map(r.response.store_items.map(x => [x.id, x]));
  for (const g of part) {
    const x = by.get(ids[g.q]);
    if (!x?.name) { miss.push(`${g.q}  →  查不到商店頁`); continue; }
    if (!x.reviews?.summary_filtered?.review_count) { miss.push(`${g.q}  →  沒有評論`); continue; }
    out.push({ name: x.name.replace(/[™®©]/g, "").trim(), types: g.types, reviews: x.reviews.summary_filtered.review_count, url: `https://store.steampowered.com/app/${x.id}/` });
  }
}
out.sort((a, b) => (b.reviews ?? -1) - (a.reviews ?? -1));
writeFileSync(new URL("games.js", import.meta.url), `// 由 fetch-games.mjs 產生，不要手改。評論數來源：Steam
const GAMES_DATE = "${new Date().toLocaleDateString("sv")}";
const GAMES = [
${out.map(g => "  " + JSON.stringify(g)).join(",\n")}
];
`);
console.log(`寫入 ${out.length} 款；沒對上 ${miss.length} 款：\n` + miss.join("\n"));
