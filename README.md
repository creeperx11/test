# The Grand Forge

Two pages:

- **`GrandForge.html`** is the DM's forge, running all four crafting forges: **Weapon, Ranged, Armor and Arcane Focus**. It works offline in any browser and needs no install.
- **`Player.html`** is the players' page: dice tray, saved rolls, the forge's calls, initiative, and a live view of the anvil. Hosted together with the forge, it sends every roll to the DM's screen.

## Online at Cloudflare (free)

The forge runs at **https://grandforge.grandforge-dndforge.workers.dev** as a Cloudflare Worker (`wrangler.jsonc`, `cloudflare/worker.js`). Every push to the site repo deploys it. Alongside the pages it gives you:

- **The forge's own connection server.** DM, players and TV link through `/mqtt/…` on the same site first, and the public relays are kept as backups. Messages stay sealed with the table code, so the server can't read them.
- **Cloud saves.** Click ☁ on the DM page (or the cloud button on the player page), then *Create a cloud code* (for example `FORGE-7KQ2-M9XP-4TCW-H3RV`). Type the same code on another device to restore. Everything is encrypted in the browser with that code before upload, so keep the code safe: lose it, and the save is gone. The DM can turn on auto-save every 15 minutes.
- **DM page password.** In Cloudflare go to Workers & Pages → grandforge → Settings → Variables and secrets → Add, choose type **Secret**, name it `DM_PASSWORD` and give it a password. From then on, GrandForge.html asks for it (user name `dm`, or set a `DM_USER` variable). Player.html and the TV stay open.
- **Installable app.** On a phone, use *Add to Home Screen*; on a computer, use the install icon in the address bar. The forge then opens like an app and still loads without internet (connecting to the table still needs internet).
- **"New version" banner.** When a new version goes live, open pages offer a Reload button.
- **Item share links.** Click 🔗 Share on an item (in the Armory or in a player's items) to copy a link. Anyone who opens it sees the item's picture and powers, with no table needed. The whole item is stored in the link itself.
- **Error reports (optional).** A crash notice gets a *Send report* button, and the DM page gets 🐞 Report a problem (Tools). Each report becomes an issue in a private GitHub repository. A report holds only the error, the page, the build and the browser, plus anything the DM types: never the campaign. Reports are limited to 5 per visitor per hour, and the same error counts once every 6 hours. Reports go to the private repository named by `REPORT_REPO` in `wrangler.jsonc` (here `creeperx11/grand-forge-reports`). To switch them on, make a fine-grained GitHub token that can only write *Issues* in that one repository, and add it in Cloudflare as a **Secret** named `GH_REPORT_TOKEN`. Delete the secret to switch reports off.
- **License keys (sellable edition, optional).** Set `LICENSE_PROVIDER` to `gumroad` or `lemonsqueezy` and `LICENSE_PRODUCT` to the store's product id. The DM page then asks for the key from the purchase email, checks it with the store and remembers it on that device; it checks again every 30 days, with two weeks of grace if the store can't be reached. Player pages and the TV never ask. With no `LICENSE_PROVIDER` set, nothing is asked.
- **Checked deploys (optional).** `deploy/ci/check-and-go-live.yml` loads every page in a real browser on each push to main, and copies main to a `live` branch only if all pages pass. To use it, put the file in `.github/workflows/`, then in Cloudflare open grandforge → Settings → Build → Branch control and set the production branch to `live`.

## What's new compared with the separate forges

| | Old forges | Grand Forge |
|---|---|---|
| Rolling | You clicked the outcome button yourself | Enter the natural d20 and your modifier, or press Roll. The forge compares the total with the DC (Basic / +4 Great / +9 Legendary, nat 1/20). Manual mode is still there. |
| DCs | Shown but never used | Campaign tier (Apprentice / Journeyman / Master) picks DC I / II / III |
| Choice | Only which row to pick | **Approach** (Careful / Standard / Reckless) and three **Reagents** (Quicksilver +3, Tempering Salt -3 Instability, Fate Ember to reroll an event). Unspent reagents add +1 at awakening. |
| Risk | None | **Instability** builds from reckless work, demanding techniques, failures and bad events. It drags down event rolls and sets the forge state at awakening (Serene / Tempered / Volatile / Critical). |
| Synergies | Loose string matching that often never fired | One parser handles every format (`Mat Ash`, `If Quench uses Water Trough`, `Wood:`, `Heating Fire`). A technique's synergy only fires if it succeeded. Unconditional entries fire on Legendary+ (synergy) or a failure (risk). |
| Identity | Name was just the material | **Essences.** Ten elemental essences in five opposed pairs. Building toward one unlocks Resonance powers (tiers I-III) and an awakening bonus. Opposed essences cause Discord, or a **Paradox** power if you push both. Items get generated names ("Rimebound Mithral Aegis of the Breaking Sky") and sentient items get a temperament. |
| Reference | Four separate glossary pages | Built-in searchable **Codex** covering rules, essences, every table across all forges, and awakening tiers |
| Keeping items | Lost on reload | **Copy stat block** (Markdown) and a saved **Armory** (browser storage, exportable as JSON) |
| Other | | Undo for every step, live essence and instability meters, highlighted reachable tier band at awakening |

## Second pass: making it unique

- **Named bonds from your glossaries.** All 312 synergies and risks from the four glossary pages are now real bonds with their names and lore (e.g. *Yew Initiative*, *Holy Feybane*). Some are tied to an essence instead of one method ("any Flame heating method"). Every table row shows the bonds it would form now (★ / ⚠) and how many it could still form later.
- **Bond strength.** A synergy is as strong as its weaker half: Kindled (+1), Forged (+1), Resonant (+2), Mythic (+3). If a half failed it stays Dormant. A risk is **Contained** if both halves succeeded (it only shows up on a natural 1 with the item); otherwise it is Fractured or Catastrophic.
- **Essences perfected.** Cleaner work pours in more essence: Basic +1, Great/Legendary +2, natural 20 +3.
  - **40 Fusions** fire when two non-opposed essences both reach 3, each with its own power.
  - Tier III is a **Signature** that is different in every forge (40 in total, e.g. *Dawnblade*, *Comet Bow*, *Aegis of Dawn*, *Sun-Seal*).
  - **Purity** gives +2 and a "Pure" name prefix when one essence dominates alone.
- **Momentum.** Two successes in a row give +1 to checks. Three put you **In the Zone**, where your next success climbs a tier.
- **Sigils.** Every item gets an emblem drawn from its essence profile. It appears in the panel, on the result card and in the Armory.
- **Feel.** Dice animation, sparks, splash text and screen shake on big moments. Embers in the background are tinted by your dominant essence. Synthesised sound can be toggled off. Reduced-motion settings are respected.
- **Codex** gains Fusions & Paradoxes, Signatures and a searchable Bonds tab.

## The campaign layer

- **Trophies.** 12 rare materials from adventures, such as the Basilisk Eye, Phoenix Feather and Dragon Heartstone. Each has its own essence pair and power.
  - The DM hands them out as loot from the Codex (**Trophies & Rivals** tab), and they go into a vault.
  - While choosing a material, owned trophies appear at the bottom of the material table. Each adds +1 to its essences (+2 with the Trophy Case) and is used up.
- **Rival smiths.** Challenge Corvin Ashgrave, Sister Hilde, Gruk Two-Hammers or Mistress Nyx at the material step.
  - The rival rolls each technique alongside you in their own style (reckless, careful, brute or cunning).
  - At the Awakening the better item wins. A win is worth +30 renown and 5 coin, and your record against each rival is kept.
- **Curses.** An item from a Critical forge with a low Awakening roll (natural 5 or less) or a Paradox may wake cursed. There are 8 curses, each with a real downside and a deed that lifts it, ticked off in the Armory.
- **Items that grow.** Saved items gain xp in the Armory: +1 for a fight, +3 for a great deed, +5 for a legendary moment.
  - At 5, 15, 30 and 50 xp they reach levels 2 to 5, each unlocking a power from the item's dominant essence.
  - **Re-temper** an item with 2 Star Shards to mend a Scar.
- **Group forging.** With "pass each technique to the next player" ticked in the Table card, each technique call goes to the next player in turn. The result card credits every hand.
- **Coin and the Workshop.** Coin comes from every forging (more for higher tiers), fulfilled commissions and beaten rivals. The Workshop has 12 permanent upgrades:
  - one +1 for each minigame;
  - a Reagent Shelf, Hearthstone Lining, Tavern Room and Trophy Case.
- **Item card picture.** Draws the finished item as a PNG to download and share. Inside Claude, where downloads are blocked, right-click or long-press it to save.
- **Forge ambience.** A low forge rumble and crackle that grows with Instability. The sound button cycles "Sound + forge", "Sound on" and "Sound off".
- **Session recap.** Lists every item forged (with who forged it), natural 20s and 1s, the best and worst rolls, and Crossroads moments, ready to copy into your notes. "Start a new session" clears it.
- **Six new achievements:** Sore Loser, Many Hands, Spoils of War, Handle With Care, Old Friend and Home Improvement.

## Forge Hands: NPC helpers

Ten named NPCs can help at the forge, from **Brannoc Ironhand** (dwarf master smith) and **Old Ketter** (bellows-keeper) to **Pip Quickfingers** (an eager halfling apprentice) and **the Hollow Monk**.

- **The Tavern.** At the material step, three NPCs are about by chance, and anyone who trusts you (2 hearts or more) always comes too. Hire up to two: the first is free, the second costs a reagent.
- **Asking for help.** Before a check, a helper rolls d20 + their skill against the technique's DC.
  - Success: you roll the check with **advantage**. Roll for me rolls two d20; with physical dice, roll two and enter the higher.
  - Beating the DC by 5: also **+2**.
  - A natural 1: a fumble (+1 Instability).
  - A player called for a helped check sees who is helping and rolls two d20 on their screen.
- **Specialists.** Each NPC has a trade matching one of the minigames. On their step, they get +3 to help and add +1 to the minigame just by being there.
- **Trust (0-5 hearts, kept with Renown).** An item of the upper tiers raises the trust of everyone who helped; a shattered item lowers it.
  - Every 2 trust adds +1 to their help.
  - At 3 hearts their help also adds 1 of their essence.
  - At 5 they help twice per forging.
- **Also new:** the result card lists who helped. There are two achievements (Full Crew, A Friend for Life) and a **Forge Hands** tab in the Codex.

## Crossroads, Commissions, Star Shards and the naming ceremony

- **Crossroads.** When you continue after a technique, there is an even chance a story card interrupts, at most twice per forging. There are 14 cards, such as *The Hooded Stranger*, *Blood on the Anvil* and *A Rival's Challenge*.
  - Each card offers two options. An option can change points, Instability, essences, reagents or momentum, or add a bonus or a bet on the next check.
  - Some options leave a lasting **Gift** or **Scar** on the item.
  - With players connected, the DM can **put it to the table**: players vote on their own screens and the majority wins.
- **Commissions.** At the material step, take one of three jobs from the board, for example *The Duke's Winter Blade: Frost 5+, no Flame*. There are 12 in all, some for one forge only. Meet the terms at the Awakening to earn the job's renown; shattering the item fails it.
- **Star Shards.** A currency earned from failure: a natural 1 chips off one shard, and a shattered item leaves three. At the material step, spend 2 shards for +2 to an essence (twice per forging) or 1 shard for an extra reagent (once).
- **Naming ceremony.** Items of the third tier and up awaken with three other names to choose from, or you can name the item yourself. Players see the new name on the anvil.
- **New achievements:** Hired Hand, Master of the Guild and Marked by Fate.
- The Codex has a **Crossroads & Commissions** tab.

## Crafting minigames

Every technique step has its own optional minigame, a few seconds long and worth up to +2 on that step's check. Score 85% for +2 and half for +1. Landing nothing adds +1 Instability.

| Steps | Minigame | What you do |
|---|---|---|
| Fold, Shaping, Shape | ⚒ Hammer Rhythm | five strikes on a spark; the hammer swings onto a blade that glows hotter with each good blow; the gold band drifts on harder work |
| Heating | ♨ Bellows | hold to pump; the fire roars or chokes; gusts and draughts shove the heat out of the gold band |
| Quench, Tempering | ≋ The Quench | the blade cools through its colours; plunge it into the tank at the gold mark, with a burst of steam, three times, each faster |
| Fletching | ⌖ Steady Aim | your aim sways with your breathing; loose four arrows in the calm moments; the target moves on harder work |
| Engraving, Runes | ᚱ Rune Memory | a warm-up round, then the full sequence: watch the runes light up, then trace them |
| Joining, Lattice | ⬢ Rivets | tap the rivets in order before time runs out; quick taps chain; rivets drift on harder work |
| Soul, Core, Infuse | ✦ Essence Catch | tap the swaying motes of the item's essence; golden motes count double; wrong taps cost you |
| Finish, Polish | ◇ Polish | rub the grime away until the metal shines; on the hardest work, rust creeps back |

- **In every game:** a 3-2-1-GO countdown, PERFECT / GOOD / MISS pop-ups with combos, sparks where you strike, a shake on a miss, and a final grade (S, A, B or C).
- **Difficulty:** harder techniques (base DC 15+ and 18+) make the games harder, and a Critical forge makes them faster.
- **Who plays:** when players are connected and the DM calls a check, the player plays the step's minigame on their own screen, then rolls. With no players, the DM plays it on the forge.
- **Patrons and Renown:** Brother Hollis adds +1 to any minigame, and a flawless game earns the **Master Craftsman** achievement.

## No-login table

Outside Claude's hosting, players join **without any account**: on a website such as GitHub Pages, or with the files opened straight from your computer. They can be on other computers and other networks.

**How it works:**
- **Table code.** The DM's forge (`GrandForge.html`) shows a 6-character table code. Players open `Player.html` and type the code, or use the player link with the code built in.
- **Two routes at once.** Most traffic goes through free public relay servers (MQTT over secure WebSockets: EMQX, HiveMQ and Mosquitto test brokers), which work on almost any network. A direct browser-to-browser link (WebRTC through PeerJS) runs alongside as a backup.
- **Sealed with the code.** The relay sees only a topic derived from the table code (PBKDF2) and AES-GCM-encrypted messages. It cannot read the table, see names or rolls, or speak for anyone at it.
- **Connection steps on screen.** Both pages show each step: relay reached, table open, linked. If something fails, they say which step.

**Things to know:**
- **Keep the forge open.** The DM's forge is the table, so keep it open while you play.
- **Codes.** Anyone with the code can join. "New code" in the Players window locks out the old one.
- **Internet.** Both sides need internet. A network that blocks the relay ports (8084, 8884, 8081) and direct links will still stop it: try a phone hotspot.
- **Claude's hosting is unchanged.** There, players still need a Claude account and an invite.

Libraries bundled into the pages, both MIT licensed:
- PeerJS 1.5.4 in `vendor/peerjs.min.js`, licence in `vendor/peerjs.LICENSE`.
- qrcode-generator 1.4.4 in `vendor/qrcode.js`.

The MQTT client is a few dozen lines written for this project.

## Star Shards and the Star Altar

Star Shards are the rare currency. Players now have their own, and both sides spend them at the **Star Altar**.

**Where to find the altar:**
- **On the forge:** the **✧ Star Altar** button in the top bar shows your shard count and opens the altar window with every use. Uses that can't be spent yet say why, for example "Begin a forging first". During a forging, a **Star Shards** card in the left panel shows your count and any active star effects, with a button that opens the altar.
- **On the player page:** the **✧ Star Altar** card sits at the top of the right column, always open, above the Workshop.

**Earning shards:**
- **Players:** a natural 1 on a check the DM called gives the shard to that player; a Stardust Pouch they buy gives them two; the DM can grant shards in ⚿ DM tools.
- **The forge:** the DM's own natural 1s and shattered items still feed the forge.

**The Star Altar** (on the player page, and in the DM's Workshop):

| Shards | Use | Effect |
|---|---|---|
| 2 | Rewind | the last failed technique becomes a Basic success |
| 2 | Star-touched | +2 to an essence, any time |
| 3 | Starfall Strike | a check lands as a Legendary (players tick it on the call card) |
| 3 | Starbinding | dormant synergies wake as Kindled |
| 3 | Star Ward | the item can neither shatter nor wake cursed |
| 4 | Wish | +5 to the Awakening |
| 6 | Starlight Signature | the item gains its strongest essence's Signature, even below tier III |
| 8 | Ascension | the item awakens one tier higher |

**In the Armory**, forge shards can grant an item +10 xp (3) or wake a dormant Echo without its trial (4). The material-step uses (+2 essence for 2, +1 reagent for 1) and mending a Scar (2) remain.

## Villain forge

DM menu, **😈 Villains**. Add a villain, then pick the forge (weapon, ranged, armour, arcane focus), the weapon or armour type (or any), and the strength: any Awakening tier from the third up to the top one. **😈 Forge it** builds a complete item in one click with the same material, methods, essences, fusions, paradoxes, echoes and D&D stat block a player's item gets. With **Dark essences** ticked, the forge leans toward Shadow, Doom, Venom, Chaos, Void, Rot and the like. Each villain keeps notes and their own armoury, with a printable card for the DM screen. When the party wins, **🗡 Give to the Armory** hands the item to a player (or the party vault), optionally with a random curse, and records the villain as its previous wielder. Your own forging bench is not touched.

**By challenge rating.** Pick a CR (0 to 30) instead of a strength, and choose either a villain or "⚔ Any foe of a challenge rating". The CR sets the Awakening tier (higher CR, stronger item; CR 22 and up gets the top tier) and the scaling (CR 0-2 Novice, 3-4 Apprentice, 5-8 Journeyman, 9-12 Veteran, 13-16 Master, 17+ Mythic). Items for any foe go into a stockpile per CR ("Any CR 5 foe"), ready to drop into an encounter, print or loot like any villain's.

**Themes.** Instead of Dark, lean the essences toward a creature type: aberration, beast, celestial, construct, dragon, elemental, fey, fiend, giant, humanoid, monstrosity, ooze, plant or undead (undead leans to Doom, Shadow, Rot, Frost, Spirit, and so on).

**⚔ Encounter loadout.** Name the encounter, pick the boss CR and up to 8 minions (and their CR, or auto = boss CR minus 4). The boss gets a weapon and armour, each minion a weapon (some ranged), all saved under "Encounter: name".

**★ Signature weapons.** Star any villain item. Each time the villain wins or escapes, press **⬆ Grow**: a dormant echo awakens (or the item gains a stronger essence power), and every second growth raises its Awakening tier. The item's text records each growth.

**🎯 Nemesis items.** Pick a player item from the Armory and forge a villain item that answers it: resistance to that item's damage types, advantage on saves against its powers, and once a day it turns that item's hit into a normal hit for half damage.

**🎲 Dungeon loot tables.** Name a dungeon, pick its CR and a die (d6 to d12): the forge builds one item per number, from CR minus 3 up to the CR, in the chosen theme, with higher rolls better. **🎲 Roll** on the table's card picks one; print or copy the table like a villain card.

**🃏 Power cards.** Any Armory item (🃏 Cards) or villain item prints a sheet of playing-card-sized cards, one per power, echo and curse, each with the codex rules for the keywords it uses.

## Player auctions

On their page, under any item they own, a player opens **🏛 Auction this item**, sets a starting price in forge coin and a length (2, 5 or 10 minutes). Every player sees the auction live under **🏛 Auctions** with quick bid buttons (only bids they can afford). A bid in the last 30 seconds adds 30 seconds. When time runs out the DM page takes the coin from the winner, pays the seller and moves the item to the winner. The DM sees running auctions under **🏛 Player auctions** and can call one off.

## TV music packs

DM menu, **🔊 Sound**, **TV music pack**: Forge, Dungeon, Feywild, Infernal, Sea or Royal court. The TV display (Player.html?tv) generates the music itself and it swells at the Awakening. Browsers block sound until someone taps the page, so press **🎵 Tap for music** on the TV once.

## D&D Beyond character link

With the extension (1.19.0 or later) the forge panel on a character sheet reads the character's level, class, ability scores and skill proficiencies (and expertise). The player page shows them under the dice tray. When the DM calls a check such as "Int (Arcana)", the player's modifier fills in by itself (ability modifier plus proficiency, doubled for expertise); **Auto modifiers** turns that off. The character's name fills in if the player has not typed one. On the DM side, a linked player's level sets the campaign stage (Novice to Mythic DCs) of their bench before the forging starts.

## Store page (sellable edition)

The sellable edition carries a store page at **/shop/** with screenshots, features, how a forging goes and a FAQ. Its buy button reads "Coming soon" until the product link is set: in `shop/index.html`, set `BUY_URL` to the Gumroad or Lemon Squeezy product link and `PRICE` to the price.

## Forging extras: techniques, quality, heat and many hands

- **Material quality.** Every material you pick is rolled as Poor (−1 at the Awakening), Fine or Flawless (+2, and "Flawless" goes in the item's name). It shows under the meters.
- **🔥 Forge heat.** Hot essences (Flame, Storm, Radiant, Chaos, Song, Crown) heat the forge and cold ones (Frost, Tide, Void, Silence, Shadow, Balm) cool it. Just right gives +1 at the Awakening; cold or too hot cost 1-2. Stoke 🔥 or quench ❄ by hand.
- **📜 Master techniques** (This forging menu): eight secret techniques the party finds in the world. Teach one when they earn it, then use one per forging for +1 at the Awakening and a signature power.
- **Many hands.** When two or more players make rolls on one item, it gets the Many Hands power and lists every smith.

## Items in the world: wear, downtime, heirlooms, rumors, thieves and dreams

- **🔨 Wear and downtime** (Finished items): add notches for natural 1s and crushing blows. 3 is worn (−1), 5 is broken (powers fail). Repair costs about 10 gp per notch per level. **Downtime work** rolls d20 + the owner's craft bonus against DC 11 + item level; success adds a new property, and the item is repaired either way.
- **Heirlooms.** An item passed on through two or more bearers gains a bonus per generation.
- **🗣 Rumors.** Famous items (level 3, three deeds, or legendary) are talked about in a city, with a hook: a collector, a cult, a rival.
- **🦹 Thieves** (DM only): a thief targets a famous item with a plan and a Perception DC; mark it foiled, stolen or recovered. After each long rest a famous item has a 1 in 10 chance of being targeted.
- **💭 Dreams.** Items on a legendary quest send their owner a dream after each long rest, pointing at the next step.

## DM tools: encounters, smiths, timeline, balance, prices, hoards and city events

- **⚔ Encounter builder**: reads the damage types the party's items rely on and suggests creatures that resist them.
- **🧑‍🔧 Smith generator**: three NPC smiths per click, with personality, price level and a secret. Keep the ones you use.
- **🗓 Timeline**: the chronicle as one column per session.
- **⚖ Gear balance**: a score per player, flagged when someone is far ahead or behind.
- **🧾 Price list**: forging fees, hired smiths and services for the current city, printable for the DM screen.
- **💰 Hoard**: gold, materials, a trophy and one or two forged items for a challenge rating; the items go into the Armory unclaimed.
- **🏙 City events**: each city has its own d20 table of forge events. Roll once per forging day.

## Players and the TV: smithies, titles, awards, weather and dice

- **🏠 Personal smithies**: each player builds an anvil, fletching jig, enchanting table, bellows or tool rack with forge coin, from the DM menu or their phone (⚒ My crafts). Each gives +1 or +2 on items they own.
- **Apprentices** from level 3 sometimes make a small item for their master on a long rest.
- **📜 Contract of the day**: posts a random commission; every phone buzzes when a new contract appears.
- **Titles** ("the Ascended", "Master Weaponsmith", "Hero of the Table") show along the bottom of the TV and in Discord item posts.
- **📚 Collection**: each player's phone shows the percentage of fusions and paradoxes they have found.
- **🎵 Forge themes**: a player picks their own music; the TV plays it while their item is on the anvil.
- **TV camera**: the scene zooms on each roll, shakes on a natural 1 and slows into a golden zoom on a natural 20.
- **Crowd reactions**: four new emoji; four reactions within a few seconds makes the TV cheer "The crowd goes wild!"
- **🏅 Awards**: open voting at the end of the session; players vote on their phones and the winners fill the TV. Three awards earn "Hero of the Table". You can post the results to Discord.
- **🌦 TV weather**: dawn, day, dusk or night, with clear sky, rain, snow, storm, fog or ash over the TV scene.
- **🎲 Dice skins**: Ember, Frost, Arcane, Void and Dragon Gold unlock as a player owns more (or legendary) items, and colour their rolls on the TV.

### Balance and power caps

The DM's ⚖ Balance tool (Forge rules menu) keeps forged items in line with the campaign:

- **Gear bonus cap.** Smithies, craft mastery, material quality, heat and master techniques together add at most +4 to the Awakening (the DM can change this).
- **Highest tier per campaign stage.** Each stage, from Novice to Mythic, has a top tier, so a Novice party can't roll a world-breaking weapon. With the default settings, weapons top out at Enchanted (Novice), Veteran's (Apprentice), Legendary (Journeyman), Soulbound (Veteran), World Breaker (Master) and Omniscient (Mythic).
- **Sealed potential.** A roll above the ceiling isn't lost. The item keeps its true tier sealed and rises one tier each time the campaign stage goes up, until it reaches it.
- The DM can turn this off or change each stage's percentage in the Balance panel.

### DM tools for game night

- **🌙 Tonight** (Alt+T) shows everything that needs you in one place: waiting rolls, unpaid fees, open contracts, players, and backups.
- **🎬 Quick start** (Alt+Q) sets up the party, city, time, weather and music, and opens the TV. It also takes a snapshot and makes a cloud backup.
- **🔎 Find a tool** (Ctrl+K) searches every button in every menu.
- **👁 Show or hide tools** hides the tools you never use.
- **⌨ Shortcuts** (?) lists every keyboard shortcut. Ctrl+Shift+Z undoes the last armory change.
- **🩺 Health check** (Alt+H) shows the connection, saves, Discord, storage and recent problems, including problems from players' phones. It can copy a problem report and restore an earlier snapshot.

### Phones

- **Tap and hold** any game word, such as Vorpal or Resonance, to see what it means.
- **Simple mode** (on until a player has 3 items) starts with only Items and Bag. Renown, the Shop, the Altar and Brew open as the player collects items, with a "New for you" note.
- **Roll calls fill the screen** with one big roll button, and the phone buzzes.
- **Offline-safe.** If the connection drops, rolls are kept and sent once the phone reconnects.
- **Bigger buttons** on phones, **tab icons**, and a **🃏 card view** of your items (swipe through them, tap to flip for the powers).
- **Display settings** now include a light theme, the simple-mode choice, sound volume, and which alerts make the phone buzz.

### Excitement

- **The Awakening build-up.** Phones and the TV show the odds of each tier filling up with a drumroll, plus the named boons ("The forge smiles +5: Serene forge +2 …").
- **Choice previews.** Tap a choice on the phone to see what it leans toward, its DC, and any fusion it would unlock.
- **Private reveal.** The item's owner gets a full-screen reveal on their own phone.
- **📽 Highlights** (Game night menu) shows each player's best moment of the night on the TV as a reel and on their phone.
- New sounds for coin, unlocks, wins and the drumroll.

## Three new forges, companions and tattoos

- **Jewelry forge** (💍): rings, amulets, circlets and bracelets. Steps: Setting, Cutting, Engraving and Enchanting, with 50 materials and 15 techniques per step.
- **Instrument forge** (🎻): lutes, drums and horns. Steps: Carving, Stringing, Tuning and Voicing.
- **Tattoo forge** (🖋): magic tattoos. Steps: Design, Ink, Needlework and Binding. A tattoo is part of its bearer: it can't be given, traded or auctioned.
- **⚙ Companions** (Finished items): build a construct companion (hound, owl, golem, homunculus, sentinel, serpent, spider or wisp). Its quality comes from the roll; its core takes an essence power. Companions gain xp from long rests and level up. Players see theirs on their phones.

## Changing items, runes, blueprints, the contest and tales

- **⚗ Transmutation** (Finished items): turn one essence on a finished item into another. Forge roll against DC 14 (plus 2 for each earlier transmutation). The owner pays 50 gp plus 25 per tier.
- **ᚱ Runes** (Finished items, and on phones under Items): inscribe three runes on an item, once. Neighbouring runes that form a word grant a power; a matching first and last rune echoes it.
- **📐 Blueprints** (This forging): rare recipes that guarantee part of a forging: any material, a technique as a Great Success, +2 to both essences of a fusion, or skipping the next event. Hoards sometimes hold one. Players see theirs on their phones.
- **🏆 Masterpiece contest** (Game night): pick a theme. Each player's best item forged from then on is entered. Three judges score them; prizes go to the top three, and the winner's item gains a Masterpiece power. The TV shows the contest.
- **📜 Forging tale** (Finished items): any item's forging told as a short story, ready to copy or read aloud.

## Prices, bounties, guilds, the vault and the stronghold

- **📈 Market trends** (Out in the world): buying a material raises demand for its essences, selling lowers it. Prices follow demand each market day. Push a trend yourself (a war wants Iron).
- **📜 Bounty board** (Out in the world): NPCs post bounties for monster parts. Players see the board on their phones (Renown tab).
- **🏛 Guilds** (Out in the world): players join a smithing guild, earn standing by forging in its forges, and rise from Apprentice to Guildmaster. Rank adds to the Awakening. Dues are paid at long rests; guild news sometimes follows.
- **🔐 Vault and insurance** (The party): items in the vault are safe from thieves but can't be used. Insured items pay their value if stolen.
- **🏰 Stronghold** (The party): build and upgrade rooms with the party stash: forge hall (+1 Awakening), vault (free storage), barracks (harder for thieves), library, workshop (companion xp), herb garden (free potions), tavern (income) and watchtower (bounties). Upkeep is paid at each long rest.

## Prep, approvals, picture cards and spoken reveals

- **🗒 Auto-prep** (Game night): before the session, prepare a new market day, bounties, a treasure hoard, a city event and more in one go, then copy or download the prep sheet.
- **✅ Approvals** (Game night): every player request in one list, with Approve all. A button in the corner shows how many are waiting.
- **Picture cards**: a player's 🖼 Card picture now includes the item's drawing. On phones, **📤 Share card** sends it straight to Discord, WhatsApp and other apps.
- **Spoken reveals**: when an item is finished, the TV reads its name, tier and first power aloud. Turn it off under Comfort (🔊 TV reads reveals).

## Mood, races, votes and second chances

- **🌈 Mood lighting** (Comfort menu): the DM screen, phones and TV glow with the colour of the main essence of the item being forged.
- **Rival race on the TV**: when a rival smith forges alongside, the TV and phones show a live score bar (your Forge Points against theirs).
- **🗳 Table names it** (This forging): after a forging, players vote on their phones between three names. The most votes wins and the item is renamed.
- **✦ Second chance**: when a technique roll fails, a button offers to spend one Star Shard to undo it and roll again. Once per item.
- **⚡ Masterstroke**: three Great results in a row gives the item a Masterstroke power (reroll one attack, check or save per long rest).
- **Forge weather**: the campaign weather now changes the first technique roll of each forging: +1 or +2 when it suits the work's essences, −1 in a storm, eclipse or heatwave when it does not.

## Phones: inspect, smith record, alerts and trade talk

- **🔍 Inspect**: an item's drawing full-screen; tilt the phone or drag to turn it.
- **⚒ My smith record** (Renown tab): items forged, natural 20s and 1s, shattered items, best item and favourite essence.
- **🛒 Wishlist alerts**: when the market has a material with an essence on your wishlist, your phone buzzes.
- **💬 Trade talk**: both players in a trade can send short messages before it is accepted.
- **More reaction stickers**: 👑 🐉 💎 🤯 🙏 🍀.
- **📥 Save my items for offline**: one file with all your items and their drawings that opens without internet.

## TV: Hall of Fame, 3D dice, recap and countdown

- **🏆 Hall of Fame** (Game night): the ten greatest items, ranked by tier, level and deeds, as a wall of drawings on the TV.
- **3D dice**: the TV die now tumbles and bounces in 3D before landing.
- **📽 Session recap** (Game night): a slideshow of tonight (every item, each player's best moment, big events). Play it on the TV, or save it as a file and copy the text for Discord.
- **⏳ Next session** (Game night): a countdown with a teaser line on the TV and every phone.

## Smiths, sandbox, timeline, loot, seasons and guild wars

- **🧑‍🏭 Smith roster** (Smiths): every hired and rival smith with a personality. Gifts of 20 gp from the party stash raise trust; at 3 stars they are a friend, who can be called on once a session for +2 to a check. Friendly rivals stop competing.
- **🧪 Sandbox** (This forging): forge in secret. Players and the TV see nothing, and ending the sandbox puts the forge back exactly as it was.
- **⏳ Campaign timeline** (History): everything in order (items, deeds, retirements, big moments), filterable by player, and saveable as a page.
- **💰 Encounter loot** (Out in the world): pick the monster the party beat; one tap rolls its parts, gold for the party stash, materials and a chance of a magic item or blueprint.
- **🏛 Retirement ceremony**: retiring an item to the Hall of Legends plays a ceremony on the TV with its deeds and its tale, read aloud.
- **🎟 Season pass** (Game night): a 3-month season with three theme essences. Items earn points for their smith (more for higher tiers and theme essences); every 60 points is a level, with gold, Star Shards, a blueprint and titles. At the end, hold the finale contest.
- **🧪 Design a material** (phone, Items tab): players invent a material; if the DM approves it in ✅ Approvals, it joins that forge's material table.
- **🏴 Guild wars** (Out in the world): guild members' items earn points for their guild each month. On the 1st, the leader wins the city's favour: +1 at the Awakening for its members all month.

## Forging skill, ten stages and renown to rank 25

**Forging skill.** Every player has a Forging skill that grows as they forge (+1 XP per technique check, +2 on a Great or better, +5 per finished item) and is added to every forge check automatically, from +0 (Untrained) to +10 (Grandmaster). To balance it, check DCs rise by stage: +2 at Novice up to +6 at Mythic. Each rank gives a perk: Steady Hands, Quick Study, Cool Head, Hot Iron, Master's Recovery and Grandmaster's Touch. Turn it off or set a player's skill under **Forge ▾ → Smiths → ⚒ Forging skill**.

**Renown.** The DM's renown panel shows every player's rank, progress and perks, with the same rank and earning lists players see on their phones; the forge's own reputation follows below it. There are now 25 ranks, up to *The Anvil Eternal* at 100,000 renown, each with a perk (from extra Forge Points and Awakening bonuses to a free Star Shard each long rest and double coin rewards). To keep the pace, every renown gain is 50% larger, and players also earn it for showing up each session, beating ghost smiths, helping save the forge from disasters and making the Anvil Gazette's front page. Each new rank pays coin, and a Star Shard from Master upwards.

## Owner's marks, mythic moments, ghosts, disasters and the draft

- **Owner's mark.** Players choose a sigil and colour on their phone (Renown tab); it is stamped on every item drawing they carry.
- **Mythic moments.** When an item reaches its highest level, the city reacts: a world event and three NPCs, shown big on the TV. The bearer gains 50 renown. History is under **Items ▾ → 🌟 Mythic moments**.
- **Ghost smiths.** Where a Legendary-or-better item was forged, later forgings have a 1 in 4 chance of meeting its smith's ghost for a duel of skill: win for +3 Forge Points and an essence, lose for +2 Instability.
- **Forge disasters.** About 1 technique check in 40 sets off a fire, collapse, flood, arcane surge or swarm. Every phone gets 30 seconds to roll (12+ with Forging skill); if half the table succeeds the forge is saved (+2 Forge Points), otherwise +3 Instability and 10% of the party stash is lost. Trigger or turn them off under **🚨 Disasters**.
- **Material draft.** Players take turns, in snake order, picking market materials from a shared pool on their phones (**Table ▾ → 📜 Material draft**).

## Skill tree, Anvil Gazette, rival party and night market

- **Skill tree.** One skill point per renown rank plus one per two Forging skill ranks, spent on the phone. The tree is drawn as six constellations of 10 stars, 60 forging skills in all, learned star by star along each constellation's lines: The Hammer (technique checks), The Flame (Awakening and Forge Points), The Weave (essences), The Ward (Instability and bad rolls), The Sage (Forging skill growth, practice and rerolls) and The Guild (helping the other smiths at the table). Tap a star to read it and learn it. A player can earn only a fraction of the 60, so each smith becomes different.
- **The Anvil Gazette.** A weekly newspaper written from the week's items, moments, guild war, rival party and market, published to phones and the TV or saved as a page.
- **Rival party.** Another adventuring party buys up market materials and claims bounties on market days. Challenge them with your best item.
- **Night market.** When the DM opens it, players can strike dark bargains on their phones: Blood Iron, a Whispered Technique, Stolen Shards, the Devil's Ledger and Soul Coal, each with a price.

## Menus

The DM menus are regrouped so no column is crowded: **Forge** (this forging, smiths, forge rules), **Items** (finished items, item life, between items, give and trade), **Table** (before the night, during play, encounters, sharing, after the night, the party), **World** (where you are, markets, adventure), **Settings** (this table, saving, tools, comfort) and **Help**. The campaign timeline and mythic moments are now in every edition.

## Hired smiths

DM menu, Forge, **🧑‍🏭 Hired smiths**: eight NPC smiths (Journeyman, Master, Grandmaster) forge an item for a player while the party adventures. Type who it is for, pick the forge and press Hire; the party pays the smith's gold price. After the given number of long rests (taken from ⚔ Game night) the item is forged by itself at the smith's level and lands in the Armory and on the player's page. **Finish now** delivers at once.

## Reputation locks

Forge rules, **🔒 Reputation locks** (off until you tick it). With it on, the rarest choices open only with standing in the city where the forge is set up: materials 71-85 need Known, 86-95 and every gamble method need Respected, 96-100 need Renowned. Locked rows show a 🔒 badge. Trophies, legendary and mythic expedition materials are never locked, and with no city set nothing is locked.

## Awakening odds

At the Awakening step the DM sees **🔮 What the d20 can give**: the chance of each tier from the current score.

## Crafting professions

Every forging a player finishes and saves gives craft XP in that forge: Weaponsmith, Fletcher, Armorer or Enchanter. Levels: Novice, Apprentice (+1 at the Awakening), Journeyman (one reroll of a failed check per forging), Expert (+2), Master (+3). The bonus is added by itself to that player's bench. Players see their crafts on their Renown page; the DM sees everyone under **⚒ Crafting professions**.

## Legendary quests

Items at level 3 or higher can begin a three-step quest (**🏆 Legendary quests**): seek the source of its essence, prove it in battle, the rite of waking. The bearer sees the next step among the item's powers. The DM ticks each step; the third wakes the **Final Form**: +1 to hit and damage and a once-per-long-rest 8d6 cone of its essence.

## Corruption

A curse that is not lifted also feeds the item: after 2 long rests +1d4 necrotic on hits, after 4 +1d6 and crits on 19-20, after 6 +2d6, and the bearer must resist the item's whispers each dawn; its name becomes "Corrupted ...".

## Party synergies and attunement

**🔗 Party synergies** finds them by itself: two players' items whose dominant essences fuse (as in the fusion table) give both an extra 2d6 when their bearers hit the same creature in a round, and any essence carried by three or more players makes a Circle (+1 to saves near each other). Each item shows its synergy to the bearer. **💍 Attunement** shows how many items each player is attuned to and which of their items still sleep.

## Item journals

Under each item on the player page: **📝 Journal**. After a session the bearer writes one line about what the item did (one entry per item per day, +1 item XP). The last entries show on the item; the DM sees every line in the log and session summary.

## Dream items

The player's **📝 Ask the forge for an item** form now has a target rarity. The forge tracks the steps (own an item of that forge, carry the essence, reach resonance, reach the rarity) and shows progress on the player's page; when all are done the table sees "🌠 A dream comes true". The DM sees every dream under **🌠 Dream items**.

## Loot vote

Game night, **🗳 Loot vote**: tick up to six unclaimed Armory items. Every connected player votes on their page who should get each; **Close the vote** hands them out (a roll breaks ties).

## Charges, turn timer and TV initiative

- **🔋 Charges** shows what each player has left, as they tick it on their page.
- **⏱ Turn timer** (30 s to 3 min): when you call a roll, the TV counts down "Waiting on Aria", and when time is up the player's phone buzzes with "Your roll!".
- While the combat tracker has an initiative order, the TV shows it at the side with the current turn.

## Phone buzz and the cinematic reveal

Players' phones buzz on a natural 20 or 1 (turn it off with the 📳 box under the dice tray). On the TV, a finished item now arrives with a lead-in: the screen goes dark, "The forge falls silent…", then the item bursts in.

## Extension updates

When the extension changes I raise its version number and send a new zip. To have Chrome update everyone's copy by itself, the site repo has a **Publish extension** workflow: once four secrets are set (CWS_EXTENSION_ID, CWS_CLIENT_ID, CWS_CLIENT_SECRET, CWS_REFRESH_TOKEN, from the Chrome Web Store API v2 in Google Cloud, plus CWS_PUBLISHER_ID from the dashboard's Account page), every new version is uploaded to the Chrome Web Store and sent for review; after Google approves it, Chrome updates installed copies within a few hours.

## DM tools

The **⚿ DM tools** button in the forge's top bar opens a panel locked by the DM's code. The pages keep only a SHA-256 fingerprint of the code, never the code itself. Once unlocked for the browser session, it lets the DM:
- set the forge's renown, coin and Star Shards;
- add to, take from or set any player's purse;
- give coin to a player who is not connected (they see it when they join).

**Lock** ends it early. Players never get this panel: it is not in Player.html.

## Purses and the Workshop on both sides

- **Purses.** Each player has a coin purse kept in the DM forge's ledger. The DM gives coin (or takes it back with a negative amount) from the **Purses** row in the Table card. The forge's own coin still comes from forging.
- **The player's Workshop.** The player page has a Workshop card showing their coin, their supplies and the market. Purchases are checked against the ledger, so players cannot spend coin they do not have.
- **Supplies:**

  | Supply | Coin | When | Effect |
  |---|---|---|---|
  | ✦ Scroll of Insight | 9 | any time | Shows which techniques in the next step bond with the item or raise an essence tier; the DM's table tags them ✦ INSIGHT |
  | ⚄ Reroll Charm | 6 | on a check | if the roll fails, roll again and keep the new roll |
  | ◆ Whetstone | 4 | on a check | +2 to the roll |
  | ✋ Steady Gloves | 3 | on a check | +1 to the minigame result |
  | ᛉ Warding Rune | 3 | on a check | a natural 1 counts as a plain failure |
  | ♨ Ember Flask | 5 | any time | one more reagent for the forge |
  | ❄ Cooling Salts | 4 | any time | −2 Instability |
  | ⚗ Essence Vial | 6 | any time | +1 to an essence of your choice |
  | ★ Trophy Hunt | 15 | on purchase | a random trophy material for the vault |

  Twelve more, each doing something different:

  | Supply | Coin | When | Effect |
  |---|---|---|---|
  | ⚒ Twin Hammer | 7 | on a check | roll with advantage |
  | ☁ Focus Incense | 3 | on a check | the minigame is one difficulty easier (tick it before playing) |
  | ♩ Tempo Drum | 5 | any time | momentum jumps to Hot Streak |
  | ⌖ Lodestone | 4 | any time | +3 to the next event roll |
  | ≋ Tempering Oil | 5 | any time | the next failed technique costs no points and adds less Instability |
  | ¤ Forge-hand's Wage | 4 | any time | the next forge hand helps at +5 and cannot fumble |
  | ☠ Sabotage Oil | 5 | any time | the rival loses 3 points |
  | ∩ Lucky Horseshoe | 7 | any time | +2 to the Awakening total |
  | ♆ Phoenix Ash | 10 | any time | the item cannot shatter |
  | ♫ Echo Bell | 10 | any time | one more Echo at the Awakening |
  | ☾ Omen Candle | 4 | any time | read a new omen |
  | ✧ Stardust Pouch | 15 | on purchase | two Star Shards for the forge |

  Supplies that need something (a hired hand, a rival, a forging in progress) are refused and kept if it is missing. The market is sorted by when each supply is used.

  Check supplies appear as tick boxes on the player's call card; the others have a **Use now** button.
- **The DM's Market.** The DM can buy and use the same supplies for their own forging from the Workshop, with the forge's coin.

## Items in players' hands, backups and tests

- **Give items to players.** In the Armory, type a character name under "Wielded by" and press **Give to player**. The item appears in a **Your items** card on that player's page, showing:
  - what it does at its stage: powers in gold, drawbacks in red;
  - grown powers and xp to the next level;
  - Echoes and their trials, and any curse with how to lift it.

  It updates live when the DM awards xp, ticks an Echo, tempers it up or lifts a curse. It reaches players who join later, works on both no-login routes and on Claude's hosting, and the player's browser keeps a copy for offline viewing. **Take back** removes it from their page.
- **Back up and restore progress.** In the Armory, **Back up progress** saves everything kept in this browser to one file: renown, coin, Workshop, Armory, trophies, NPC trust, the session recap and settings. **Restore a backup** loads such a file. Use it before clearing your browser or to move to another computer, and between the Claude link and the files.
- **Stat blocks stay current.** Copying or viewing an Armory item includes its current powers, level and grown powers, so tempering up is reflected.
- **Tests** live in `tests/`; see `tests/README.md`.

**Handing an item over:** when an item is finished, the result screen has a **Give it to a player** box. It suggests the player who rolled the most checks on it; **Save and give** saves it to the Armory and sends it to that player at once. You can still change the owner later under "Wielded by" in the Armory.

**The player's inventory:** the **Your items** card sits at the top of the player page, even when it's empty, and lists every item they hold with what it does.

**Requests:** under each item, players can ask the forge to ⚜ reforge it, ⚒ temper it, ✧ wake an Echo or ☩ lift its curse. Requests show up in the DM's Table card under **Requests**, with **Do it**, **Armory** and **Dismiss**. Only the item's owner can ask. Tempering needs the campaign stage to be above the item's, and enough coin.

## Fifth pass: patrons, campaign DCs and a forge for every player

- **Eleven patrons.** Six new spirits join the five:

  | Patron | Rule | Boon (once) |
  |---|---|---|
  | Oona, the Tidecaller | Event rolls get +1 | **Turn the Tide:** re-roll an event and keep the better result |
  | Kethra, the Star-Eater | A Fusion needs only 3 and 2 | **Devour:** an essence drops to 0, +3 points |
  | The Rust Prophet | A failure costs no points but adds 1 more Instability | **Prophecy:** the next check is a Great Success |
  | Brother Hollis, the Bell-Ringer | Hammer Rhythm is worth +1 more | **Great Bell:** momentum jumps to In the Zone |
  | The Cartographer | You may skip any event | **Redraw the Sky:** read a new omen |
  | Mother Moss | Dormant synergies still wake as Kindled | **Overgrowth:** every essence you have grows by 1 |

- **Campaign stages with their own DC lists.** There are ten stages, two character levels each: Novice (levels 1–2), Apprentice (3–4), Journeyman (5–6), Adept (7–8), Veteran (9–10), Expert (11–12), Master (13–14), Grandmaster (15–16), Legend (17–18) and Mythic (19–20). Saved forges from the old six stages move over by themselves.
  - DCs are built from a technique's first printed DC (DC I). Each forge's DC I values are centred so they average 15, then each campaign stage adds 1: averages 15, 16, 17, 18, 19 and 20 from Novice to Mythic.
  - They rise more slowly than characters improve, so smiths get better at the forge as they level. With a typical bonus, an average technique fails about a third of the time for a new character and about a fifth at Mythic.
  - A **Checks** setting in the top bar (Gentle −2, Standard, Tough +2) tunes every check for your table.
  - The Codex **DC lists** tab shows every technique's DC at every stage, plus the odds for an average technique.
  - **Seeing the DCs:** a badge in the top bar shows the forge's lowest and highest DC (for example DC 8–15) for the stage and difficulty picked. It updates the moment either changes. Each technique table opens with its own lowest and highest DC and marks the easiest technique, and a player's call card shows the DC they are rolling against.
- **Power by stage.** As checks get harder, items get stronger. Every power on an item scales with the stage it was forged at: enchantments, essence powers, Signatures, Fusions, Paradoxes, synergy bonds, Gifts and Echoes. Drawbacks and risks do not.
  - **Dice step up:** Journeyman one step (d4 → d6), Master two, Mythic three (past d12, an extra die).
  - **Flat bonuses rise:** +1 at Veteran and Master, +2 at Mythic.
  - **Save DCs rise:** +1 to +4.
  - **Drawbacks scale too:** failure penalties, bad events, broken risks, Scars, quirks and curses get worse at later stages. A -1 Hit becomes -2 at Veteran and -3 at Mythic, and Burn 1d6 becomes 1d12 at Mythic. A high-stage forging is a bigger gamble both ways.
  - **Temper up:** an older item can be raised to the current stage from the Armory, for 4 coin per stage plus a Hammer Rhythm of +1 or better. It is worth keeping a favourite weapon.
- **Only the DM forges.** Players have the player page alone; the forge is the DM's. On a website, the front page opens the player page, and the DM opens `GrandForge.html` directly.
- **Smith Renown.** Every forging earns renown, climbing from Apprentice to Legend of the Anvil, and 20 achievements unlock along the way (Touched by Fate, Paradox Walker, Four Fires and more). Renown is kept per browser, for the DM and for each player.
- **Rank perks.** Renown ranks now come with perks that stack. From Master Smith up, reputation also raises every check DC:

  | Rank | Perk | DCs |
  |---|---|---|
  | Journeyman | Practised Hands: every forging starts with momentum warmed up | |
  | Artisan | Smith's Eye: +1 to every technique check | |
  | Master Smith | Master's Touch: once per forging, a failed technique you roll yourself is rolled again | +1 |
  | Grandmaster | Forge-Born: once per forging a natural 1 counts as a plain failure; −2 Instability at the Awakening | +2 |
  | Legend of the Anvil | Living Legend: +3 to the Awakening total and one extra Echo | +2 |

## Fourth pass: the connected table

Players roll on their own phones or laptops, and the rolls land on the DM's screen.

- **Hosted page:** https://claude.ai/artifact/F9zJYw2Eyw1FTsMFVzVRCV. It is published from two files: `index.html` is `GrandForge.html` and `Player.html` is `Player.html`. Players open the same link with `#player` on the end. Anyone other than the owner is sent to `Player.html` automatically.
- **Who can join:** players need a Claude account and an invite to the page. Share it from the page's Share menu by adding each player's email; Viewer access is enough. Public-link visitors can't connect to the live table.
- **What the player page does:**
  - Dice tray: d4 to d100, several dice at once, modifier, and advantage/disadvantage for a d20. Every roll is labelled and goes to the table.
  - "The forge calls on you" card: answers the DM's calls for a technique check (with the player's modifier), an event d10, the Awakening d20, or a Hammer Rhythm the player plays themselves.
  - Live view of the anvil: stage, sigil, essences, points, Instability, momentum, and the finished item's reveal.
  - Feed of everyone's rolls.
- **The hammer is the player's:** when the DM calls a technique check, the player swings the Hammer Rhythm on their own screen (up to +2), then rolls the d20. The forge applies the bonus with the roll. While players are connected, the DM's own hammer button gives way to theirs.
- **Players make their own choices on a called check:** their approach (Careful, Standard or Reckless), whether to spend a Quicksilver (+3) from the forge's shared reagents, and which essence to channel when the technique has two. The forge applies their choices with the roll.
- **Rules before every minigame:** a card explains what to do, the controls, the scoring and this time's difficulty, then "I'm ready" starts a 3-2-1 countdown. "Don't explain this minigame again" hides the card for that minigame.
- **One player, one entry:** on the no-login table a player reaches the forge by two routes at once (relay and direct link). The forge counts them once, by browser id and character name, so they don't appear twice and their rolls aren't counted twice.
- **What the DM side gets:**
  - A "Table" card showing who is connected and a live roll feed.
  - Call buttons on every check, event and Awakening, aimed at any player or a named one.
  - Called rolls are applied automatically (toggleable), with the player's name splashed on screen.
- **Player-only:** anyone other than you who opens the link lands on the player site automatically, so players never see the DM forge.
- **Encounters:** "Call initiative" asks every player at once and builds the turn order. You can add monsters and NPCs, step through turns and rounds, and the active player's page lights up with "It's your turn". "Group roll" collects a Perception check, Dex save or similar from everyone and ranks the results.
- **Saved rolls:** players save their common rolls (`1d8+3`, `2d6+1d4+2`) and roll them with one tap. Their page also shows session stats: roll count, natural 20s and 1s, and average d20.
- **Offline copy:** `GrandForge.html` still works offline. Add `#player` to its address for a local dice roller.

## Third pass: the Living Forge

Every forging now has its own sky, its own patron and a life after the anvil.

- **Patrons.** Before you begin, pledge to one of five forge spirits. Each bends one rule for the whole forging and grants one **Boon**.
  - Vulkar, the Ashen Smith: Second Strike turns a failure into a success.
  - Ysolde, the Frost Widow: Winter's Breath halves Instability.
  - The Hollow Choir: Whisper adds 2 to any essence.
  - Marrow, the Gambler: Loaded Die rolls 2d20 at Awakening and keeps the higher.
  - Sister Thessaly, the Weaver: Thread Fate contains every broken risk.
  - You can also stay **Unbeholden** for +2 at Awakening.
- **Omens.** Beginning a forging reads the sky (d12). Each of the 12 omens changes the rules for that forging only. For example, Blood Moon feeds Shadow and Void but natural 1s happen on a 2, and The Comet triples fusion bonuses.
- **Channeling.** Pour a multi-essence technique into a single essence (+1 extra) to chase a Signature on purpose.
- **Hammer Rhythm.** An optional timing mini-game before any check: three strikes on the gold band, worth up to +2. Harder techniques have a narrower band and a faster spark.
- **Echoes.** Items of the third tier and up awaken with 1-3 dormant powers drawn from their essences. Each wakes when its **trial** happens at the table, e.g. "protect an innocent who could never repay you". Tick it off in the Armory. When every echo is awake, the item is **Ascended**.
- **Heirlooms.** Reforge a saved item into a new one. Half of its essence carries over, the lineage counts up (Generation II, III...), and the old soul adds +1 Instability.
- **Voices.** Sentient and top-tier items speak a line in the temper of their dominant essence.
- **Codex** gains Patrons & Omens and Echoes tabs.

All your original tables (materials, methods, events, chaos, awakening tiers) are used unchanged.

## Editing the tables

The tables live in the original pages in `original/`. After editing them, rebuild:

```bash
node tools/build.js            # writes GrandForge.html and Player.html
node tools/build.js --report   # also prints the essence each row was tagged with
```

`tools/build.js` tags essences automatically from names and effect text. To change a tag, add an entry to `OVERRIDE` in that file. Edit the DM forge in `src/app.html` and the player page in `src/player.html`.

## Several players at the forge

**Players choose, on every step.** On the material step and on every technique step, the left panel has **Let a player choose**: pick a player (or anyone) and they get the list of options on their screen, **names only**: no essences, effects or DCs. Their choice is picked on your forge; on the material step you still press Begin Forging, on a technique step you then call the check. Choosing the material marks the bench as forged for that player. Players also see the names of the current step's choices on their anvil card, and what was chosen once it is picked.

**Benches: several items at once.** Above the step track, **Forging for** names who the current item is for, and **+ Another bench** starts a second forging beside the first. When a bench is forging for a player, **🔒 Only they roll for this bench** is on: every call on that bench (checks, events, the Awakening, choosing the material or technique) goes straight to that player, with no picking each time. Untick it to choose who rolls again. Each bench keeps its own forging, log and pending call; the tabs at the top switch between them (× closes one, and asks first if its item isn't saved). Calls go out from the bench on screen. A player's reforge request opens a new bench for them if the current one is busy. Players see which bench is on the anvil.

**Players keep their own items.** When an item awakens, it's offered on the player page under **Fresh from the forge**, with everything it does. The player it was forged for (or anyone, if the bench is for no one) presses **★ Keep it**: the forge saves it to your Armory with them as owner and it moves into their **Your items**. Each held item has **⤓ Save a copy** (a text file) and **Copy text**, so players can keep their own record.

**Minimizing.** On the player page, tap the title of **Your items**, **Star Altar** or **Workshop** to fold it away; it stays folded next time.

## Player renown

Every player earns renown of their own, kept in the DM's ledger with their purse.

| Earned by | Renown |
|---|---|
| A check the forge called them for | Failure or natural 1: 1 · Basic 3 · Great 5 · Legendary 8 · Natural 20: 10 |
| An event or the Awakening they roll | 1 and 3 |
| An item they keep (or are given) | 2 or more, by the item's score |

| Rank | Renown | What it gives that player |
|---|---|---|
| ⚒ Apprentice | 30 | 1 coin off every supply in the shop (never below 1) |
| ⚔ Journeyman | 100 | +1 to every check the forge calls them for |
| ✦ Artisan | 220 | Forge hands help them at +2 when they ask |
| ❂ Master | 400 | Once per forging, a natural 1 on their check counts as a plain failure |
| ☀ Legend | 700 | +2 to the Awakening when they roll it |

Players see their rank, progress and perks on the **Your renown** card. The DM sees each player's rank badge in the Table card, and can add renown under ⚿ DM tools (**+ ren**).

## Forge hands and players

When the forge calls a player for a check and forge hands are hired, the player's call card offers **Ask … to help**. The hand rolls on the DM's forge as usual; if it helps, the player rolls with advantage (and +2 on brilliant help). If the DM asks a hand for help after calling a player, the player's call updates to advantage too.

## Awakening ranges

The higher an Awakening tier, the wider the gap to reach it: each tier's minimum score is raised by 1.5% per tier step (the weapon forge's top tier now needs 79 instead of 65). Ranged techniques use "Ability (Skill)" checks like the other forges.

## Patrons, omens, supplies, trophies and echoes (expanded)

- **20 patrons.** New: Gorran Deepdelve (Stone and Iron +1 on every success; boon −4 Instability), Seraphel (Great needs DC + 3; boon +4 at Awakening), Nyx (Shadow and Void +1; boon 2 Star Shards), Old Tom Bellwether (a failure drops momentum one step, not to Cold; boon 2 reagents), Quill (each Fusion +1 at Awakening; boon +3 to a check), Grizzla (Life and Storm +1; boon a random trophy), the Pale Banker (+3 coin per item, forge starts at 1 Instability; boon +4 points, +2 Instability), Ember-Saint Calla (Flame +1, Serene up to 2 more Instability; boon the item cannot shatter), the Echo Queen (tier III+ items gain an Echo; boon +1 to your two strongest essences).
- **20 omens (d20).** New: Red Wind, Silent Bell (minigames one difficulty easier), Wolf Moon (natural 20s leave a Star Shard), Ashfall, Aurora (Great needs DC + 3), the Black Sun, Golden Hour (double coin, +2 Awakening) and Shattered Sky.
- **30 supplies.** New: Frostwater Cask (−4 Instability) 8, Patron's Brazier (invoke your boon again) 9, Bonding Chalk (dormant synergies wake) 14, Spirit Anvil (next technique cannot end below Basic) 9, Prism Shard (+1 to every essence you have) 12, Smith's Tonic (+1 point per successful technique, up to 4) 5, Guild Charter (commission pays 1.5× renown) 6, Calming Censer (Serene up to 2 more) 7, Gilded Leaf (+5 coin for the item) 6.
- **22 trophies**: Wyvern Stinger, Owlbear Pelt, Mind Flayer Tendril, Salamander Scale, Banshee's Last Wail, Pegasus Plume, Iron Golem Core, Yeti Fang, Displacer Hide and Tarrasque Scale join the vault.
- **Four Echoes per essence** (was two), so awakened items draw from a wider pool.

## Twenty essences

Ten new essences join the forge, in five opposed pairs: **Mind vs Beast**, **Order vs Chaos**, **Song vs Silence**, **Luck vs Doom** and **Spirit vs Flesh** (20 in all, 10 opposed pairs). Each has its resonance powers (tiers I and II), a Signature for every forge (tier III), four Echoes, growth powers, a voice and naming words. Every non-opposed pair has a Fusion (180 in all).

**Paradoxes, extended.** Each opposed pair at 3 and 3 is a Paradox (+3 Instability). If both reach 5 it becomes a **Greater Paradox** with a second, stronger power (+2 more Instability). An item holding two Paradoxes at once also gains the **Grand Paradox**, *The Impossible Make* (+2 more Instability). The Codex lists them all.

Four new curses: Fickle Fortune, Mind-Leech, The Beast Within and Stolen Voice.

## Minigames: five per step, chosen at random

There are now 12 crafting games. Four are new: **Grindstone** (keep the edge on a wandering mark), **Draw and Release** (hold to build tension, let go in the band), **Skim the Slag** (tap the dark bubbles, spare the flux) and **Balance Beam** (tilt to keep the work in the middle).

Each kind of step draws its game at random from five that suit it, once per step (the DM and the player always play the same one):

| Step | Games it can draw |
|---|---|
| Shaping, Folding, Forging | Hammer Rhythm, Draw and Release, Balance Beam, Grindstone, Rivets |
| Heating | Bellows, Draw and Release, Skim the Slag, Balance Beam, Hammer Rhythm |
| Quench, Tempering | The Quench, Skim the Slag, Balance Beam, Grindstone, Bellows |
| Fletching | Steady Aim, Draw and Release, Balance Beam, Grindstone, The Quench |
| Engraving, Runes | Rune Memory, Grindstone, Rivets, Steady Aim, Essence Catch |
| Joining, Lattice | Rivets, Balance Beam, Hammer Rhythm, Rune Memory, Draw and Release |
| Soul, Core, Infuse | Essence Catch, Rune Memory, Skim the Slag, The Quench, Balance Beam |
| Finish, Polish | Polish, Grindstone, Skim the Slag, Essence Catch, Rivets |

The **◎ Practice Yard** button on the DM's forge lets you try all 12 at any difficulty; nothing played there counts.

**Twenty forge hands.** Ten new hands join the tavern, including specialists in the new games (Whetta Greystone for the Grindstone, Kael Longdraw for Draw and Release, Cinder Sal for Skim the Slag, Aurel the Steady for the Balance Beam) and hands carrying the new essences. A hand is a specialist (+1 to the game, +3 to help) when the step draws their game.

Tests: set `window.FORGE_MG_FIXED = true` to pin each step to its classic game.

## d100 materials and 60 techniques per forge

Every forge now has **100 materials** (a d100 table: the original 20, then 21-100) and **60 techniques** spread over its steps (12 to 15 to choose from at each). The new rows live in `tools/expansion.js` and are merged by the build; many of them carry the ten newer essences, so those turn up in ordinary forgings. Synergy and risk text on the new rows reads "If <Step> uses <word>: <effect>" and wakes when another chosen row carries that word or essence.

The material table has a **search box** (name, passive or essence), the roll button rolls a d100, and players choosing a material see all 100 names. DCs for the new techniques follow the same rule as the rest: each forge's DC I values are shifted together so they average about 15.

## Thirty essences, rarer fusions and balanced tags

**Ten more essences** (30 in all, 15 opposed pairs): **Time vs Rot**, **Dream vs Truth**, **Tide vs Sand**, **Venom vs Balm** and **Crown vs Chain**, each with resonance powers, a Signature in every forge, four Echoes, growth powers, a voice, a Paradox and a Greater Paradox, and six Fusions each. Five new forge hands carry them.

**Fusions are rarer.** A Fusion needs **4 in one essence and 3 in the other** (Kethra's patronage: 3 and 2), and **only the three strongest Fusions** in an item count. The Fusion Catalyst, Star Fusion and the Star-Forger rank allow a fourth.

**Balanced essences.** The build re-tags every material and technique so all 30 essences appear in every forge: each material keeps its main essence, second essences go where the row's name or text points (Wolf → Beast, Clockwork → Order, Ghost → Spirit, Acid → Venom...), no essence crowds the tables (at most 8 materials and 5 techniques per forge, apart from main essences) and every essence reaches at least 4 materials and 2 techniques where the text allows.

## Minigames per forge

Each forge now owns **four crafting games that no other forge uses**, and every technique can draw **three** of them (shown as icons under its name); one is picked at random when it is worked:

| Forge | Games |
|---|---|
| Weapon | Hammer Rhythm, The Quench, Polish, Grindstone |
| Ranged | Steady Aim, Draw and Release, Bellows, **Fletch the Shaft** |
| Armor | Rivets, Balance Beam, Skim the Slag, **Fit the Plates** |
| Arcane | Rune Memory, Essence Catch, **Orbit the Mote**, **Mana Pour** |

The Practice Yard lists the games by forge.

## More supplies, Star Altar uses and ranks

- **37 supplies.** New: Sandglass of Patience (next event rolled twice, keep the better) 7, Runeward Stone (cannot wake cursed) 8, Forge-hand's Salve (every hand can help once more) 5, Fusion Catalyst (four Fusions) 11, Paradox Anchor (Paradoxes and Discord add no Instability) 9, Bag of Live Embers (+2 points) 6, Echo Tuning Fork (an Echo wakes at once) 12.
- **13 Star Altar uses.** New: Star-Called Help (2), Rewrite the Sky (2), Starquench (halves Instability and mends a scar, 3), Star Fusion (four Fusions, each needing only 3 and 3, 4), Echo of Stars (one more Echo, one already awake, 5).
- **Ten forge ranks**: Mythsmith 2500 (one more reagent each forging), Star-Forger 4000 (four Fusions), Eternal Smith 6000 (each finished item leaves a Star Shard), Hand of the Forge God 9000 (+2 more at every Awakening). DCs rise by 3 from Star-Forger on.
- **Ten player ranks**: Hero 1100 (+2 instead of +1 on called checks), Paragon 1600 (Star Altar uses cost 1 shard less), Mythic 2300 (natural 20s on called checks leave a Star Shard), Immortal 3200 (once per forging, a failed check becomes a Basic Success).

**Fixed:** Echoes are now drawn from each essence's full list (they were only ever drawn from the first two).

## Repairs

- **The forging in progress is saved.** Every bench (its forging and its log) is kept in the browser and restored after a reload, with a note saying so. A save made against an older version of the tables is ignored.
- **Every named bond can form.** Five glossary bonds needed an essence at a step where no row carried it (Lightning Reach, the Light Sensitivity and God Engraving bonds, Heavy Rivet, Acid Quench, Bludgeon Fragmentation, Phase Shift); one fitting row in each of those steps now carries it. The build warns if a bond can ever not form again.
- **Rhythm calls and tempering use the forge's own games** instead of always the Hammer.
- **Smaller live messages:** the "choose the material" call sends the 100 names as one short string (about 1.7 KB instead of 2.1 KB), well under the 4 KB limit of Claude-hosted tables.
- **Codex text** updated for thirty essences and the d20 omen.

## Clearer choices, more for players, and the Awakening Chorus

- **Choice previews.** Under each technique (and material) the table shows what picking it would do for this item right now, assuming a Basic Success: an essence tier it unlocks (→ Flame II), a Fusion or Paradox it completes, or Discord it risks (⚠).
- **Forge statistics.** Every finished item is recorded. The Recap window shows, per campaign stage, how many items were forged, how far up the Awakening ladder they land on average, how many reach the top third, and how often Fusions, Paradoxes and shatters happen, so you can tune with real numbers.
- **📖 Recipe book.** A new Codex tab records every Fusion and Paradox your table forges, with who found it and in which item; a new recipe is announced when it is first found.
- **♻ Salvage.** Break an Armory item down for coin (a quarter of its score) and a Star Shard if it was strong. Players can ask to salvage their own items; the parts go into their purse.
- **Players' items.** Players can give items their own names and keep notes (kept on their device across updates), and report an Echo trial they met; the DM confirms it under Requests and the Echo wakes.
- **Live progress on the anvil.** The player page shows what the item is turning into: active resonances, Fusions, Paradoxes and the next Fusion within reach.
- **Phone tabs.** On narrow screens the player page shows Items, Renown, Altar and Shop as tabs instead of one long scroll.
- **Upgrades for all 16 games** in the Workshop.

### The Awakening Chorus

At the Awakening step, the DM can **call the Awakening Chorus**: every connected player gets the call and plays a quick crafting game of the forge at the same moment, and their voices appear on the DM's panel as they sing. When everyone has sung (or the DM seals it), the chorus adds up to **+3 to the Awakening** (the table's average result × 1.5, rounded). If two or more players all play perfectly, **Harmony**: the item wakes with one more Echo. Once per forging.

## Quick Forge, the table display, data safety and Kindred Resonance

- **⚡ Quick Forge.** At the material step, tick Quick Forge to skip the d10 events, the Chaos roll and crossroads: about half the steps (6 instead of 11 for a weapon). The Awakening gets +1 for each event skipped, so items come out about as strong.
- **Table display (TV).** The invite window has a second link, `Player.html?tv#CODE`. Open it on a TV or second screen: it shows only the anvil (large), the item taking shape, the Awakening Chorus as voices land, and the table's rolls. It never counts as a player.
- **Data safety.**
  - A reminder appears on the forge when you have never downloaded a backup, when the last one is a week old, or after five new items.
  - The forge keeps up to three **automatic snapshots** in the browser (once a day and before any restore); the Armory's "Safety snapshots" section lets you go back to one.
  - The same section explains how to **move to another device**: back up here, restore there.
- **🔗 Kindred Resonance.** When two or more players each hold an item with the same dominant essence, their items resonate:
  - 2 bearers: within 30 ft of each other, each adds +1 to saving throws.
  - 3 bearers: also, once per long rest, a bearer can give another advantage on an attack, check or save.
  - 4 or more: also, once per long rest each, a bearer can keep another from dropping to 0 HP (they drop to 1).
  The Armory lists every Kindred group, and each player's item shows who it resonates with.

## LootStash, DndPlaybook, commissions, deeds and a harder forge

- **LootStash JSON.** Every item can be downloaded on its own as LootStash JSON (D&D 5.5e item format): from the finished-item screen (**📦 LootStash JSON**), from each Armory item (**📦 LootStash**), and from each item on a player's page. The Armory and the player page also offer all items at once. Rarity follows the item's tier; strong items need attunement.
- **DndPlaybook.** On the Claude-hosted page, with the DndPlaybook connector, the Armory can send items straight to your DndPlaybook library (and into a campaign, if you have one). The GitHub site can't reach DndPlaybook.
- **📜 Commission board.** Post requests from people of the world (or roll a random one): a forge, a minimum tier, optionally an essence, and a reward. Players take a commission from their Renown tab. When a matching item is in the Armory, deliver it: the item goes to the buyer, and the player who took it earns the coin and renown.
- **✍ Deeds (item memory).** Record great things an item did, from the Armory or as a player's report the DM confirms. Each deed adds experience. 3 deeds: the item earns a title. 6: a dormant Echo wakes. 9: it becomes a Legend (a reroll once per long rest). Deeds and the title show on the player's page and in the LootStash export.
- **Foldable panels.** Click the title of any panel on the left of the forge (the Table, Essence Resonance, Bonds, Forge Log, the step, rivals, Star Shards) to fold it away; click again to open it. The forge remembers which panels are folded.
- **Harder forging.**
  - Instability: Volatile has no check penalty; Critical is −1 to every check (and minigames one step harder). Scars come only on reaching Critical.
  - Each time the forge climbs into Volatile or Critical, the work takes a **scar**, a debuff that lasts until the item is finished even if Instability comes back down: Hairline Crack, Warped Metal, Shaking Hands, Sputtering Coals, Cold Spot, Choking Fumes, Discordant Hum or Wild Embers.
  - Cooling is weaker: Tempering Salt −2, Frostwater Cask −3, Gorran's Bedrock −3, and Starquench halves Instability (and mends one scar) instead of zeroing it.
  - Minigames: on Hard and Very hard, **Perfect (96% or more) adds +3**, Masterful (90%) +2, Steady (70%) +1. On Normal it is easier: 90% +3, 80% +2, 55% +1. Normal also runs every game at three-quarters speed: slower targets, longer timers (a 5-second round lasts about 6½ seconds) and longer flashes. Techniques with DC 13+ play Hard and DC 17+ Very hard. Bonuses on one minigame are capped at +4.

## Twenty techniques per step and legendary events

- **20 techniques at every technique step** in all four forges (360 in all). One per step is a **🎲 Gamble**: DC 19, a harsh natural 1 and failure, but a much stronger top result. The other new techniques match the old ones (average DC 15) and fill in essences each step was missing.
- **🌘 Legendary forge events** (top bar, once per forging, after the material is chosen): The Black Sun Eclipse, A Dragon Comes to the Forge, A God Turns Its Gaze, The Falling Star, The Hundred-Year Storm, The Lich's Bargain, The Fey Court Arrives, A Titan Wakes Below. Each adds +2 to two essences and +3 Instability, opens a unique technique at the next technique step (for this forging only), and, if the item survives its Awakening, gives it a unique Legendary power. Players see the event on their anvil.
- **Item scars vs forge scars.** Scars from events still go on the item; the new instability scars are separate and only last for the forging.

## Thirty techniques, 28 minigames, setups, and the party features

- **30 techniques at every technique step** (540 in all), with two 🎲 gambles per step.
- **28 minigames: 7 per forge.** New: Stack the Layers, Read the Sparks, Strike Pattern (Weapon); Read the Wind, Target Gallery, Quick Loose (Ranged); Pattern Weave, Hold the Line, Tighten the Straps (Armor); Sigil Match, Constellation, Hold Focus (Arcane). Every technique draws 3 of its forge's 7. All are in the Practice Yard, and each has a Workshop upgrade.
- **⚙ Forge setups.** Make named setups (Dwarven Hold, Elven Workshop...) and turn materials and techniques on or off for each forge. Switch setups in one click. Turned-off rows disappear from the tables, the d100 and the players' choices. Setups can be renamed, copied and deleted. Without a named setup you can still turn rows on and off: that is the **Default stock**.
- **🗣 Living items.** Every item with a dominant essence has a temperament and a voice. It speaks when it wakes, when a deed is recorded, and on the player's page when they roll a natural 20 or a natural 1.
- **✒ Smith signatures.** The techniques used on a player's items build their style (Stormwright, Frostwright...). At 5, 15 and 30 techniques of their style, items forged for them whose strongest essence matches get +1, +2 or +3 at the Awakening and carry their maker's mark. Players see their style on their Renown tab.
- **👥 Group forging.** Tick it at the material step: every connected player works one step in turn, and the item becomes a party relic with a Mark power for each of them. Every member sees it on their page.
- **🏛 The auction house.** Put items up for auction (or players ask to from their page). NPC buyers bid, paying more for essences they love. "A day passes" changes the bids. Accept an offer from the auction window, or players accept from their page and you confirm. The coin goes to the item's owner.
- **📖 Players' recipe books.** Each player's Renown tab lists the Fusions, Paradoxes and flaws (bad bonds, scars, curses, quirks) on items forged for them.
- **Your players (DM tools).** Rename a player (their items, purse, style and recipe book move with them), remove players who left, or add a player by name.

- **Typing is kept.** Panels redraw often (when players connect, rolls arrive...). Text typed into any field is now remembered and put back after a redraw, with the cursor where it was; clicking away no longer loses it. Naming an item yourself now also saves when you click away, not only on Enter.

## Evolution, sets, expeditions, chronicle, homebrew, cards, tours and display

- **⟳ Item evolution.** At 9 deeds an item can evolve into its **Ascended** form, and at 18 into its **Mythic** form: its tier rises one step, its powers work one campaign stage higher, and it gains a power from its main essence. It keeps its deeds, title and Echoes. Evolve from the Armory, or players ask from their page.
- **⚔🛡 Item sets.** When one character holds items from different forges whose strongest essence is the same, they form a set: two pieces give that essence's tier II power, three or more also let one Echo or daily power be used again once per long rest. Sets show in the Armory and on the player's items.
- **🧭 Material expeditions.** Eight regions (the Ashen Peaks, the Drowned Library, the Twilight Grove, the Underdark Deeps, the Frozen Wastes, the Hollow Necropolis, the Sky Ruins, the Glass Desert), each with three rare materials found only there. Roll a d20 for what the party brings back: trouble, coin, or one of the materials (the rarest on a 20). Finds go to the trophy vault.
- **📜 The chronicle.** Every forging, deed, evolution, expedition find, legendary event, commission and sale is written down. Print it or save it as a page from the Recap window.
- **✎ Homebrew.** Add your own materials, techniques (with their check, DC and all six results) and supplies (+N to the next check, −N Instability or +N Forge Points) to any forge. They are saved with your backups and can be turned on and off in Setups. Homebrew supplies are for your own forging; players' shops don't sell them.
- **🖼 Card pictures for players.** Each item on a player's page has a Card picture button that saves a printable picture of it.
- **Guided tours.** The first time the DM forge or the player page opens, a short tour points out each part. Replay it from Aa Display.
- **Aa Display.** Larger text (two sizes) and a colour-blind friendly mode, on both pages.

## Twelve minigames per forge, mythic materials, more legends, Star Alloy and a bigger shop

- **48 minigames, 12 per forge.** The 20 new ones each play differently:
  - Weapon: Sharpen the Edge (drag along the blade), Read the Heat (strike at the right glow colour), Balance the Blade (find the balance point), Alloy Sums (quick sums), Spot the Flaw (find the odd tile).
  - Ranged: Lead the Target, Arc Shot (set angle and power over a wall), Tune the String, Stalk the Prey (move only while it grazes), Volley Rhythm.
  - Armor: Align the Plates (rotation puzzle), Hammer Out Dents, Balance the Load (weights puzzle), Shield Wall (sorting by swaps), Match the Buckles (pairs).
  - Arcane: Unscramble the Word, Mirror the Rune, Ley Lines (pipe puzzle), Mix the Essence (colour matching), Trace the Glyph.
  Every technique draws 3 of its forge's 12. All are in the Practice Yard, each with a Workshop upgrade.
- **80 mythic materials**, found only on expeditions, 8 in each of 10 regions (new: the Astral Sea and the Abyssal Rift). Each has 3 to 5 essences and a powerful passive, and:
  - its essences count double what a normal material's do (+4 each instead of +2),
  - +4 at the Awakening and a **Mythic Core** power,
  - a **Mythic Bond** with every technique that shares one of its essences (worth +2 more than a normal bond when it wakes),
  - no flaws (no risk bonds),
  - it can't be used for a Star Alloy.
- **Players roll for expeditions.** In 🧭 Expeditions, pick who rolls and press "Players roll the d20": the roll appears on that player's page. 1-5 trouble, 6-10 coin, 11-18 the region's ordinary materials, **19-20 a mythic material**. You can roll yourself only when no players are connected. Finds go to the trophy vault and show as ✦ at the material step.
- **16 legendary events.** New: The Kraken Rises, The Red Plague, The Endless Aurora, A War-God's Challenge, The Hour That Repeats, The Song of Creation, The Prison Plane Opens, The Blood Moon.
- **⚗ Star Alloy** (Star Altar, 5 shards, once per forging, DM only): fuse a second material into the forging. Its essences join the material (+2 each) and its passive becomes an Alloy power on the item. It works on materials only; nothing lets you use two techniques at once.
- **51 shop supplies** (14 new): Chalk Line, Master's Plans, Icewater Bucket, Deep Quench Salts, Sack of Hard Coal, Gold Flux, Jar of Sparks, Reagent Satchel, Saint's Candle, Waking Chime, Distilled Essence, Mending Wax, Rune of Steady Hands, Smith's Ration. Players can buy and use them from their page.

- **Timed setting games.** Sharpen the Edge, Balance the Blade, Arc Shot, Tune the String and Read the Wind give five seconds per round (Mix the Essence eight), with a timer bar. Sharpen the Edge is now a curved edge drawn in one quick stroke; it and Trace the Glyph only give Perfect for a stroke that stays close to the line and is quick.
- **Stalk the Prey** says plainly when the deer is grazing (green: move) or looking (red: freeze).

## Thirty expeditions

- **30 regions.** The 20 new ones: the Emerald Jungle, the Black Mire, the Smoking Isles, the Crystal Caverns, the Old Battlefield, the Clockwork City, the Thunderspire, the Sunken Reef, the Moonlit Vale, the Giant's Steps, the Witchwood, the Salt Flats, the Dragon Graveyard, the Mirror Lake, the Ironwood Forest, the Storm Coast, the Infinite Library, the Crimson Marsh, the Forgotten Temple and the Shadow Realm.
- **Every region works the same way**, with 5 materials and its mythic materials (8 for the first ten regions, 2 for the new ones; 150 ordinary and 120 mythic in all). The d20:
  - 1-3: trouble and a **debuff**: lost coin, a lost Star Shard, or a setback on the next forging (+3 Instability, −2 to the first check, a harder first minigame, −2 Forge Points, or one reagent fewer). Setbacks wait in the Expeditions window until the next forging starts.
  - 4-6: nothing. 7-10: a little coin.
  - 11-18: one of the region's 5 materials (11-12, 13-14, 15-16, 17, 18).
  - 19-20: a mythic material.

## Gems, harvests, the smithy, brewing, favour, achievements, the item deck and the weather

- **💎 Gem sockets.** Items have 1 socket (common/uncommon), 2 (rare/very rare) or 3 (legendary/artifact). Gems (Ruby, Sapphire, Emerald, Topaz, Amethyst, Onyx, Diamond, Pearl, Opal, Jade, Garnet, Moonstone) each add a small power. Find them on expeditions (often with the coin results) or buy a Gem Pouch in the shop. Socket them from the 💎 button on each Armory item; taking a gem out breaks it.
- **🦴 Monster harvesting.** After a fight, enter the creature, its type and its challenge rating; a player rolls a d20 + half the CR. 1-5 ruined, 6-12 a common part (2 essences), 13-19 a fine part (3), 20+ on CR 5 and up a **prime part** (4 essences, as strong as a mythic material). Parts go to the trophy vault.
- **🏰 The smithy** (Workshop): ten rooms bought with coin, each a lasting bonus: Quench Pool, Bellows Tower, Apprentice Dormitory, Weapon Hall, Fletcher's Loft, Armourer's Bay, Rune Library, Gem Cutter's Bench, Trophy Hall, Star Observatory.
- **🧪 Brew and fletch** (player Shop tab): players make potions, oils, special arrows and repair kits from their own coin by playing one crafting game. Plain, Fine or Perfect (Perfect makes two); nothing landed spoils the batch. The pack shows on their page with a Use button.
- **Patron favour.** Every item forged under a patron raises its favour (+2 for a top-third item, −2 for a shattered one). At 5 favour, +1 at the Awakening when forging under that patron; at 10, +2 and a one-time gift: the patron's Token, a mythic-strength material. At −3 or lower, the patron is angry: +2 Instability.
- **🏅 Achievements.** Twelve per player (First Legendary, Touched by Fate, Perfect Hands, Fire Walker, Mythic Finder, Monster Hunter, It Grew With Me, Living Legend, Merchant, For Hire, Fellowship, Brewer), each worth +5 renown, on the player's Renown tab.
- **🖨 The item deck.** Print (or save) every Armory item as playing-card-sized cards.
- **🌦 Season and weather** (top bar): the season and weather each add +1 to their essences in every forging that starts under them. Players see them on their anvil.

- **🏆 The Trophy Vault** (top bar, with a count): everything collected, grouped as expedition materials, mythic expedition materials, harvested monster parts, patron gifts and trophies, with each one's essences, power and where it came from, plus the gem box. Search by name or essence, give one away, or hand out a trophy as loot. (Harvested parts now also appear at the material step, which they did not before.)

- **Harvesting from a list.** 🦴 Harvest now has 93 ready-made monsters (search by name or type): goblins to liches, owlbears to krakens, every dragon colour and age band, fiends, celestials, elementals, golems, oozes and more. Each has its own common, fine and prime part with its own name and power (a Troll Heart regenerates, a Medusa's Gaze petrifies, a Red Dragon Heart breathes fire). Pick the monster and a player rolls; parts of the same monster stack in the Vault. A creature that is not on the list can still be harvested by type and CR.
- **Deleting from the Vault.** Each item has 🗑 Delete (the whole stack) and −1, and there is 🗑 Empty the vault.
- A few names I had added that came from official D&D books were renamed (e.g. Eye Tyrant's Lens, Mind-Eater Thoughtorb, Hive-Mind Fragment).

## Forge duels and trading

- **⚔ Forge duels** (top bar): best of three rounds. Each round both smiths play the same crafting game at the same difficulty (pick Normal, Hard or Very hard, and one forge's games or any), and the higher score takes the round. Ties are replayed (five rounds at most, then stakes come back).
  - **Player against player:** both stake coin from their purses; the winner takes the pot, +3 renown and the **Duelist** achievement. The duel card appears on both players' pages with a Play button each round; others can watch.
  - **Player against an NPC smith:** eight NPCs from Brunna Ironbeard (60% skill) to the Grandmaster of the Forge (92%). The NPC matches the stake and puts up its own prize (a rare material, a gem, Star Shards or coin), won only by beating it.
- **⇄ Trading:** on each item on a player's page, "Give it to another player": type their character name and offer it. The other player accepts or declines on their page, and accepted trades wait under your Requests for approval. Ownership, Kindred and sets update on their own.
- **✋ Players hire forge hands** (player Shop tab): while a forging for them is at its first step, a player can hire up to two hands from their own purse (2 coin + the hand's skill: 5 to 7 coin). If the DM removes a hand a player paid for, the coin goes back.
- **🎒 Inventory** (player page, its own card and a "Bag" tab on phones): supplies bought in the Workshop and the potions, oils and arrows players brew, each with a Use button. The Workshop and Brew cards point to it instead of listing them.
- **Players only see and work on their own forging.** When a forging belongs to a player (its bench is locked to them), other players see only "the forge is working on Bram's item" plus a short line about their own forging if they have one, and they cannot roll for it, choose for it, hire hands for it, use supplies or Star Altar uses on it, or vote on it. Fresh items made for other players are hidden too. Group forging and benches you unlock stay open to everyone; the TV display still shows everything.
- **What are we making?** At the material step of the Weapon, Ranged and Armor forges, pick the weapon or armor type (longsword, greataxe, longbow, plate armor and so on), or press "Let them choose what we make" to have the player pick. The Arcane Focus forge is unchanged.
- **⚔ In play:** every finished weapon and armor shows a D&D stat block: attack bonus, damage dice with its modifiers and extra damage from its powers, properties and weapon mastery, or the AC formula, Strength requirement, Stealth and don/doff times. It is on the result screen, the Armory card, the player's item, the Markdown export and the LootStash JSON.
- **Checks use the right ability:** every skill check is paired with its proper ability (Religion, Arcana, History, Nature and Investigation are Intelligence; Insight, Medicine, Perception, Survival and Animal Handling are Wisdom; and so on).
- **Finds belong to whoever rolled them:** expedition materials and harvested parts go to the player who rolled, coin goes to their purse and debuffs wait for their next forging. They appear only at the material step of that player's own forging and in their Inventory. The Vault lists each player's finds. The DM can forge with any of them at any time.
- **Calls survive switching benches:** a call sent on one bench stays open for its player while you work on another. Their roll waits on its bench (the tab shows "⚄ rolled") and applies as soon as you open that bench. Players see their own forging in full while you work at someone else's bench.
- **▶ Let them keep forging on their own:** on a locked bench, tick this and the forge sends the player each next call by itself: what to make, the material, each technique, its check, each event and the Awakening.
- **Player Practice Yard and full-size Market:** players can practise all 48 crafting games, and open the Workshop market in a large window.
- **Minigame fixes:** Mix the Essence is one 20-second mixture with labelled Red, Green and Blue sliders; Strike Pattern also takes the arrow keys (or W A S D).
- **If the forge gets stuck:** open the page with `?reset` at the end of its address (or press **⟲ Stuck? Reset** in the bottom-right corner). It clears only the forging in progress; the Armory, renown, purses, finds and settings stay. If the forge has not drawn after four seconds, a banner offers the same reset, and a step that cannot be drawn shows the error with a "Start this forging over" button instead of a blank screen. A saved campaign level the page no longer knows now falls back to Apprentice instead of crashing.
- **🎁 Hand out** (top bar, and in the Vault): give any special material to the vault or to a player, for testing or as a reward. It lists all 22 legendary trophies, 150 expedition materials, 120 mythic materials, every monster's common, fine and prime part (279) and the 20 patron tokens, with a search box.
- **Legendary and mythic materials only bond:** the classic trophies are now legendary, with much stronger powers and three essences each. Legendary trophies, mythic materials, prime monster parts and patron tokens form a Mythic Bond with every technique that shares an essence, never form a flaw, add +4 at the Awakening and give a Mythic Core power. None of them can be used for Star Alloy.
- **🧪 Brew** (DM top bar): brew potions, oils and arrows yourself, for a player or for the forge's stash, paid from the forge's coin or free. Use stash brews or give them to players.
- **✦ Attunement:** players attune to up to 3 items on their page; the Table card shows each player's count (✦2/3) and turns red if they go over.
- **⚡ Item charges and 🌙 Rest:** powers that recharge ("once per long rest", "1/short rest", "per day") get tick boxes on the player's item. The DM's 🌙 Rest button refreshes them on every player's page (a short rest refreshes only short-rest charges).
- **♨ Melt** (Armory): melt an item into a new special material, "Remnant of …", with its 3 strongest essences (4, and mythic, if the item was strong). It goes to the item's owner.
- **✦ Masterwork moment:** a natural 20 at the Awakening opens one very hard crafting game on the result screen. Score +2 or better and the item rises a tier.
- **🏙 Cities:** choose where the forge works. Items forged (+1), commissions delivered (+2) and auction sales (+1) build reputation there: Known (players pay 1 coin less), Respected (+1 at the Awakening), Renowned (2 coin less, +2 at the Awakening).
- **⚖ Material market:** 10 expedition materials on offer each market day, at prices that rise as they sell. The DM buys into the vault and sells from it; players buy and sell their own finds from their Shop tab. "☀ New market day" rerolls the offers.
- **🔥 The Forge Spirit** (top bar): the forge has a mood from Furious 😡 to Joyful 😄. Great and Legendary successes, natural 20s and calm finishes please it; failures, natural 1s, Critical heat and shatters anger it. Furious sabotages (+3 Instability, every DC +1, it may lash out between steps); Sullen adds +1 Instability; Warm gives +1 Forge Point; Joyful blesses (+1 Forge Point, +2 at the Awakening, it may cool the metal). Players see its mood on the anvil.
- **⛈ Essence storms:** about one technique step in 14 (or called from Legends), a storm strikes. Push through and the step's essences count double for +2 Instability (and +2 more on a failure), or wait it out.
- **🤝 Duo forging:** pick a duo partner on the bench. On each check call the partner plays the step's minigame alongside, adding +1 or +2 to the check, and the item carries both makers' marks.
- **📜 Lost techniques:** 8 ancient scrolls, 2 per forge, found on expeditions (8% of finds) or handed out. A scroll adds a very strong technique to every technique step of its forge for one use; a Great or better result also gives the item the technique's power.
- **🌳 Lineage** (Armory): a family tree of items made from other items, through heirloom reforges and melted Remnants.
- **🜏 Curses:** expedition finds (20%, 10% for mythic) and monster parts (10%) can carry a hidden curse that only the DM sees (🜏 in the Vault); it wakes with the item at the Awakening. 15% of mythic finds are cursed artefacts. Forging with a cursed artefact is a cleansing forging (every DC +2): finish without shattering or Critical heat and its curse becomes a strong power; fail and the curse takes the item. Hand out can add a hidden curse to anything.
- **🎲 Betting:** players watching someone else's forging bet 1–10 coin on how it turns out: Rough or Solid pays 2×, Masterpiece 4×. Bets show on the anvil and the TV.
- **📺 Awakening ceremony:** on the TV display, a finished item gets a reveal: its essences circle, its name types out and it speaks its first line.
- **↶ Undo** (top bar, or Ctrl+Z): take back the last step.
- **Forge hands for players:** players see 3 hands looking for work, a new random three each time the forge asks what they are making.
- **🏙 Khorvaire:** the forge works in one of 91 cities and towns and towns of Khorvaire (Sharn, Wroat, Fairhaven, Flamekeep, Korth, Atur, Regalport, Korranberg, Rhukaan Draal, Gatherhold, Newthrone, the Great Crag, Zarash'ak, Greenheart, the Mournland and more), shown on a map joined by lightning rail, roads, airship and ship routes. Travel along a route rolls a travel event (raiders, a request, a find by the road, a dragonmarked admirer). Each city adds +1 to its two essences in forgings started there, puts local materials first at the market, gives commissions its name, and keeps its own reputation. Players see the city on the anvil.
- **🐉 The dragonmarked houses as patrons:** pledge a forging to one of the 13 houses (Cannith, Lyrandar, Orien, Sivis, Kundarak, Ghallanda, Jorasco, Deneith, Medani, Phiarlan, Thuranni, Tharashk, Vadalis). Each adds +1 to its mark's essences on every success, some with an extra rule (Sivis +1 per Fusion, Kundarak a wider Serene, Ghallanda keeps momentum, Deneith easier Great Successes, Phiarlan one more Echo), and each has a once-per-forging boon in its own style. They earn favour and patron tokens like the other patrons.
- **Awakening bonus cap:** bonuses stacked on top of what a forging earns (Serene, patrons, the Forge Spirit, cities, rank, omens, mythic materials, the Chorus) add at most +10 at the Awakening by default. The Awakening panel shows the bonus and whether the cap cut it. Change it in DM tools: +6, +10, +14 or no cap.
- **Tidier top bar:** the everyday buttons stay in the bar (Sound, Players, Renown, Star Altar, Workshop, Armory, Undo, the Forge Spirit); everything else sits in four menus: 🌍 World, 🎒 Items, 🛠 Forge and 📖 Info.
- **☁ Cloud save** (🛠 Forge menu, on the Claude page): save the whole forge privately to your Claude account and restore it on any device. Optional automatic saving after every forging and every 15 minutes.
- **🧮 Character link:** players enter Strength, Dexterity and proficiency once on their page; every weapon shows their real to-hit and damage, and armour their real AC.
- **📝 Item requests:** players ask for an item from their page (forge, essence, a short note). Requests land in 🎒 Items → Requests, where "Start a bench" opens a forging for them.
- **⬆ Feed** (Armory): feed lesser items into a favourite to raise its tier over time.
- **✶ Party Resonance:** when every party member's gear shares an essence, everyone gains that essence's first power. Shown in the Armory and on players' pages.
- **🌳 Smith skills:** players earn skill points from items forged for them and learn perks on their Renown tab (Steady Hands, Thrifty, Cool Head, Maker's Mark, Lucky Strike, Echo-Sense, Master's Eye).
- **🗓 Patron challenges** (📖 Info menu): each patron sets one challenge a week; meeting it in a forging pledged to them gives +2 favour and 2 Star Shards.
- **▶ Replay, ⚖ Compare, ⇩ Foundry** (Armory): replay a forging step by step, compare two items side by side, or download an item for Foundry VTT (dnd5e).
- **🧭 First-time setup:** a short setup on first visit (campaign stage, checks, bonus cap, players, sound); also in the 🛠 Forge menu.
- **🔊 Sound** (📖 Info menu): volume, forge ambience (anvil, wind, mail, chimes) and a fanfare at every Awakening.
- **📖 Rules for players:** a searchable rules guide on the player page (📖 Rules): how forging works, checks, minigames, Instability, essences, the Awakening, items, coin, skills, finds, duels and saving.
- **❓ Guide** (📖 Info menu): a searchable guide to every system for the DM, followed by the players' rules.
- **🎬 Session** (🛠 Forge menu): Start rolls the weather, opens a market day, posts two commissions and clears the recap; End sends the recap to every player, saves a snapshot and saves to the cloud.
- **📜 Story** (Armory): a one-page history of an item, from its forging, lineage, bearer, deeds, Echoes and curse.
- **👥 Party stash:** players deposit and take coin, materials and brews from their Bag; stash materials can be used in anyone's forging. The DM sees and edits it in the Vault.
- **☁ Cloud save for players** (Items tab, on the Claude page): players save their items, attunements, charges and stats to their own Claude account. They need Contributor access to the forge.
- **Tablets:** the top bar wraps instead of scrolling, and a ⇅ Panel button jumps between the table and the forge panel.
- **Quick tests:** `node tests/quick.js` checks the core forge and the newest features in a few minutes; `node tests/run.js` runs everything (about an hour).
- **🏙 City setups:** one forge setup for each of the 45 cities and towns of Khorvaire (⚙ Setups → "Make the city setups", or from the City window). Each city stocks materials and techniques that fit its essences and its neighbours', and lacks those of the opposite essences. Tick "Switch the forge's stock…" in the City window and the stock changes whenever the forge moves.
- **🗺 Your own map** (City window): upload any map image (for example a screenshot of your World Anvil map of Khorvaire). It becomes the map's background. **✎ Place towns**: pick a town, click where it belongs; "Go to the next town" walks through all 45. **Reset positions** and **Remove it** undo. The image is kept in this browser and the cloud save, never on the public site.
- **📍 Towns for the Khorvaire map**: uploading the Khorvaire continent map (1080×680 shape) places all 45 towns on it automatically; the button redoes it any time. Dots and labels shrink on a map image so the map stays readable.
- **🗺 Interactive Khorvaire map** (City window): the Khorvaire continent map is built in with every town placed. Drag to pan, scroll or pinch to zoom, **+ / − / ⤢** buttons, **🔎 Find a town**, and **Layers** to show or hide town names, lightning rail, roads, airships and ships. Click a town for a pop-up with its story, essences and **Travel** / **Set up here**. **✎ Move a town** and **➕ Add a town from your map** still work while zoomed. **Plain map** switches back to the simple map.
- **Living map** (🌍 World → City): the party's travel trail, the 30 expedition regions as clickable markers, DM pins (private or shared), rival smiths moving between cities, optional nation colours, regional travel events, a local legend material and a job board per city, player home cities, and a read-only **🗺 Map** for players. The session-zero wizard now sets the starting city and each player's home and purse.
- **Eberron forging** (🌍 World menu):
  - **🐉 Dragonmarks:** set a player's mark in DM tools → Your players. Their house's technique appears at every technique step of their own forging, once per forging (13 marks, including the lost Mark of Death).
  - **💠 Dragonshards:** set one shard into a forging. Eberron: +2 Awakening, −2 Instability. Khyber: a bound spirit power, +2 Instability. Siberys: +3 Awakening and a dragonmark power. Bought in Sharn, Korranberg and Q'barra, or found on expeditions.
  - **⚙ Warforged components:** a checkbox at "What are we making?". The item is built into a warforged body (+1 Iron, can't be disarmed).
  - **🌀 Manifest zones:** 12 cities touched by other planes. Forging there starts with +2 to the zone's essences and gives a planar gift. Shown on the map.
  - **⚔ Last War archive:** 12 famous broken weapons (mythic materials). Forging with one restores it and keeps its power.
  - **🏺 Ancient techniques and materials:** 12 very strong techniques (3 per forge, used like lost techniques) and 20 mythic ancient materials, found on high expedition rolls or handed out.

### Khyber symbionts and the Draconic Prophecy

- **🦠 Symbionts** (🐉 Eberron menu, Khorvaire): graft one of eight living Daelkyr symbionts (Watcher Eye, Lash Spine, Shroud Mantle, Truthtongue, Clutching Grip, Second Heart, Hive Thought, Hungering Maw) onto an item. Each gives a strong power, a hunger, and a new whisper from Khyber after every long rest.
  - Hunger rises by 1 each long rest. Press **🍖 Fed** when the bearer satisfies it; 3 and 6 feedings deepen the bond (+1 to attacks and saves, then the power works twice).
  - At hunger 3 it starves and turns on its bearer: disadvantage on attacks with the item until it is fed.
  - **✂ Tear it out**: a Constitution save or heavy psychic damage.
- **🐲 Prophecy**: each item that reaches legendary rarity, level 5 or the end of its legendary quest reveals one of 12 lines of the Draconic Prophecy, in three verses.
  - The Shattered Crown: every party item can reroll one d20 per long rest.
  - The Bleeding Sky: +1 to saves against fiends and aberrations.
  - The Last Forge: the next forging gets +3 at the Awakening.
  - When all 12 lines are revealed, the Prophecy names the party, and the Chamber and the Lords of Dust take notice.
  - You can also reveal a line through any item by hand, or reset the Prophecy.

### Eberron forging, part 2
- **91 towns:** every city and town printed on the Khorvaire map, placed on its own dot. New towns get their nation's essences and roads to their nearest neighbours.
- **Real travel times:** every route's days come from the map's scale (lightning rail ~400 miles a day, airship ~480, ship ~120, road ~30). **🧭 Route planner** (World menu) finds the fastest way between two towns, a way without rail or airship, and the time on foot.
- **Journeys:** travelling animates a 🛡 along the route and moves the calendar on by the trip's days.
- **📅 Calendar:** the Galifar calendar (starts 1 Zarantyr 998 YK, can be set). Each month's moon favours an essence: on full-moon days (13–16) forgings start with +1 in it.
- **The 13 planes:** each is coterminous or remote on its own cycle. Coterminous planes add +1 to their essence; a manifest zone of a coterminous plane adds +2 more, and a remote plane's zone goes quiet.
- **🏛 The 13 dragonmarked houses:** favour with each house, house shops in their enclave cities (cheaper at favour 5), house materials, house commissions (+2 favour), and a gift at favour 8. Forging with a dragonmark technique adds +1 favour with that house.
- **Creation forge:** in Sharn, Korth, Fairhaven or Making (or anywhere with Cannith favour 5), forge a construct body: +Iron and Order, +2 Instability, and a construct gift.
- **Deep expeditions:** dive into Khyber or reach for the Ring of Siberys (10 coin, d20) for dragonshards and ancient materials, at a cost in Instability.
- **⚙ Warforged sheets:** every warforged component in the Armory, grouped by its bearer.
- **Eberron names:** finished items are named for where they were made ("Brelish …", "Thranish …") or for their ancient material.

### Map, table and rivalries
- **⛰ Landmarks** (map layer and World menu): 18 places printed on the map, such as Whisper Rock, the Glowing Chasm, the Towering Wood and the Blade Desert. Each has a story and essences; **Explore it** rolls a d20 once a day (1 trouble, 10–15 coin, 16–19 a material of its essences, 20 a mythic one).
- **🌫 Fog of war:** players' map shows only the area around towns the party has visited; unvisited towns and roads stay hidden. Toggle it in the City window.
- **Dangers on routes:** the route planner flags risky legs (dangerous nations, bandits, storms, worse in winter). Risky trips can cost days and coin.
- **⚔ Item rivalries:** items of opposed main essences carried by different players react: +1d4 each when they strike the same target, disadvantage when used against each other. Players see it on the item.
- **🗺 Where forged:** items remember the city they were forged in; a map shows where.
- **💔 Fragments:** a shattered item leaves a fragment material; an item forged from it gets +1 at the Awakening.
- **⚔ Combat view** (player page): attack and damage, charges and fight powers only.
- **🎲 Quick roll:** call any check or save from any player, outside a forging, with an optional DC.
- **📝 Recap as a document:** save or copy the session recap as Markdown.
- **House rivalries and agents:** gaining favour with a house costs a little with its rival; house agents may offer to buy an item or try to steal coin while travelling.

## Armory search, bonds, forge events, passing items on, and the Discord summary

- **🔎 Armory search and sort:** search names, powers and deeds, filter by player, forge and rarity, and sort by newest, oldest, level, score or name.
- **⛓ Bonds and rivalries:** two items of the same player that both gain fight xp in 3 different fights (3 hours apart) become bonded: +1 to attack rolls with either while carried together, and once per long rest +1d6 damage when one hits. Two items with opposed dominant essences clash: the first attack roll each fight has disadvantage. Both show on the player's item card and go to D&D Beyond with the item.
- **🎪 Forge events** (in the 🌱 Seasons window): ten happenings like the Forge Festival, an Ore Shortage, a Guild Strike, a Comet or a Dragon Sighting. Each changes Forge Points, reagents, Instability, DCs, the Awakening or essences for 1 to 8 forgings, then ends by itself. Roll a random one or pick it.
- **🕯 Pass on:** give an item to another character when its wielder retires, falls in battle or gives it away. It keeps its level, deeds and Echoes, lists its previous wielders, and gains a legacy power (Mentor's Lesson, Avenger's Memory or Freely Given).
- **💬 Copy for Discord** (in the Recap window): the session's forged items, item xp, natural 20s and 1s and happenings, formatted for Discord and under its 2,000-character limit. The recap now also lists item xp and finds.
- **Faster pages:** the Khorvaire map is now its own file (`assets/khorvaire.webp`), loaded only when a map is opened. The player page downloads less than half as much as before, and the DM page about a quarter less. Keep the `assets` folder next to the pages if you copy them; if it is missing, the map is fetched from the GitHub site.

## Moods, apprentices, quests, shards, the DM screen, themes, the weekly challenge and the Hall of Legends

- **😊 Item moods:** sentient items have a mood (Elated to Furious) that rises with fights, deeds and use, and sinks when left idle for weeks. A happy item adds a small bonus; an angry one a small drawback. Both show on the item card.
- **🏙 City commissions:** each city's named patrons post commissions with a reason and a due date (📜 Commissions). Deliver on time for coin and +3 reputation in that city; late ones lapse.
- **🎓 Apprentices:** each player can take one apprentice. It grows with every item that player forges (levels 1 to 4), adds +1 or +2 to a minigame once per forging, and can be sent on errands for coin, a rare material or a shard.
- **🗺 Item quests:** at level 3 an item asks for a quest (ten kinds). Mark it done in the Armory for a new power.
- **💔 Shattered pieces:** a shattered forging leaves shards in the Armory. Forge with three shards and the new item keeps the old essence and may gain a strange power.
- **🖥 DM screen:** everything at a glance: the table, the current forging, active events, commissions, apprentices, the week's challenge and the last rolls.
- **QR codes on item cards:** each printed card has a QR code that opens the player page at that item.
- **🏆 Table feats and themes** (DM tools): eight table achievements; each one unlocks a forge colour theme (six in all).
- **📅 Weekly challenge** (🌱 Seasons): a new challenge every week (for example Frostbound Week, Lean Week or Week of Voices), each with a twist and a goal; switch "Play it" on to play it and earn the reward.
- **🏛 Hall of Legends:** retire an item into the Hall. It keeps its story, and once the table can call on it during a forging: +3 at the Awakening and +2 of its main essence.
- **🖼 Item pictures:** the forge draws every item itself (no outside AI, works offline), animated, and no two look alike:
  - **Shape:** the weapon, armour or focus type, then a variant picked from the type and material. Swords have six blade shapes (straight, leaf, curved, flame-bladed, cleaver, serrated), five guards and four pommels; axes, spears, hammers, maces, bows, shields, armour, staffs, wands, orbs, tomes and rings have their own variants. Arcane foci get their form from the material.
  - **Metal:** the colours come from the material (mithral, gold, adamantine, obsidian, bone, crystal, dragon scale and more).
  - **Essences:** each of the 30 essences has its own moving effect, strongest for the main essence: flames lick the blade, frost and snowflakes, lightning arcs, vines growing, shadow smoke, a void vortex, orbiting stones, music notes, ghosts circling, a clock face, chains, a floating crown, and so on.
  - **Rarity:** rarer items get runes, gems, a light sweeping over the metal, an aura, a turning rune circle (very rare and up) and drifting motes (legendary). Shattered items show glowing cracks.
  - **Style:** drawn like a painted sourcebook illustration rather than flat icons: the item is tilted, the metal is shaded and lit from the top left with a shine and fine grain, blades carry a ridge and scratches, hafts get collars and a worn leather wrap with a hanging tie, and maces have a round head with two-tone spikes. Colours are muted steel, gold and leather; plain iron is dark and weathered, with grime in the low spots.
  - **Unique by how it was made:** the drawing reads the item's techniques and material. Folded steel shows damascus ripples, quenching a coloured hamon along the edge, hammering dimples, inlay and engraving lines, serrating teeth; failed steps leave nicks and a natural 1 leaves rust. Dragon materials show scales, star metal sparkles, crystal is clear, bone is ridged, and silk, shark, fur, crimson or gold techniques change the grip wrap.
  - **Armor and focus items too:** armor is drawn by its type (padded, leather, studded, hide, chain, scale, splint, breastplate, half plate, full plate) and its material. Riveted, stitched or chain joins, gem inlays, heart engines, horns, feathers, clockwork and skull touches show from the techniques used. Shields take a wood, hide or scale face and an emblem of their strongest essence. Focus shapes follow the material (staff, rod, wand, orb, tome, ring), with copper wire, vines, chains, wire cages, gears, feathers and skulls from the lattice and shaping techniques.
  - **Every material and method has its own look:** while a step is worked, its method (and, more softly, the material) sets the colours and adds its own effect: frost methods throw ice crystals and blue sparks, storm methods crackle with lightning, doom and demon methods bleed red, holy water shines gold, grave oil drips green, song methods send notes up, clockwork turns gears, phoenix cores burn and so on. Pouring and heating glow in the material's colour (sunsteel gold, void iron violet, worldroot green). Nearly every one of the 940 materials and methods has a theme.
  - **A different Awakening for every item:** the item's strongest essence decides how it appears and what comes first: fire items rise out of a wall of flame, frost items form among growing ice crystals that shatter, storm items drop in on a lightning strike, radiant and order items descend down a pillar of light, shadow and void items form inside a dark portal, nature and earth items rise with their essence bursting from the ground, and the rest spin in from a turning rune circle. Each item also has its own seed: it can arrive differently (rising, dropping, forming, spinning in or splitting open), with its own circle beneath it, ray count and spin. Metal items cool from white-hot; wood, cloth and focus items glow in their essence colour instead. Rarer items get more shockwaves, sparks and light rays.
  - **Bright cartoon style:** items are drawn in the bright, bold-outlined cartoon style again, standing upright, with shiny metals and gold trim on rarer items.
  - **Every type has its own drawing:** all 28 melee weapons, 10 ranged weapons, 13 armors and 9 kinds of arcane focus look different. A rapier has a thin blade and a swept hilt, a scimitar curves, a greatsword has a long grip, a flail swings a spiked ball on a chain, a whip coils, a lance is a striped cone with a hand guard, a sling holds a stone, a pistol and a musket have flintlocks, a chain shirt is short and sleeveless while chain mail is long, ring mail shows rings sewn on leather. Focuses can be a staff, wand, orb, tome, ring, amulet, crystal shard, sceptre or totem, picked from the focus's material (or at random).
  - **Colour-blind modes that really help:** in Display, pick Green-weak (deuteranopia, the most common), Red-weak (protanopia), Blue-yellow (tritanopia) or No colour. Every mode puts symbols on every roll result (✖✖ natural 1, ✖ failure, ✔ success, ✔✔ great, ★ legendary, ✦ natural 20) and switches results to colours that stay apart (orange for bad, blue for good). The three colour modes also shift the colours of the whole page, item pictures and minigames included, so reds and greens no longer look alike (this can be turned off). Each device keeps its own choice, so one player can use it without changing anyone else's screen.
- **Forge fees by city.** Players pay gold to have an item forged. The price depends on the forge type (weapon 150 gp, ranged 200 gp, armor 300 gp, arcane focus 350 gp), the city (big cities ×1.2 to ×1.8, towns ×0.85, frontier villages ×0.7, some cities cheaper at their specialty) and the party's reputation there (5% / 10% / 20% off). The fee shows on the forge with a Paid box, on each city's page, and on the player's page; a paid fee is kept on the finished item. Change the base prices or turn fees off in DM tools. Full list: FORGE-PRICES.md.
- **Pay the forge fee from D&D Beyond (extension 1.18).** On D&D Beyond, the player's forge panel shows "💰 Pay … gp from my D&D Beyond coins" for their own unpaid fee. After they confirm, the extension takes the coins the way the sheet's own coin box does (gold first, then platinum, electrum, silver and copper, with change given back), checks the sheet afterwards, and the DM's forge marks the fee Paid. If the character cannot afford it, nothing is taken.
  - **Item pictures on D&D Beyond (extension 1.17):** when an item is added to D&D Beyond as a magic item, the forge's drawing of it goes along as a 512×512 picture and becomes the homebrew item's image.
  - **The TV display is never a player:** the table display link now always opens in TV mode, also from the Claude page, so the TV never shows up in the Players list, takes a bench or gets a roll call.
  - **Crash notice:** if something goes wrong while a page loads, a red bar at the top says so and shows the error, instead of a blank page. Press Ctrl+F5 to reload with the newest version.
  - **No online pictures:** every picture is drawn by the forge itself, offline. Anything an older version saved from an online image service is cleared from the browser automatically.
  - **Forge animations:** forging always has embers rising from the forge. Each step plays its own effect (molten pours splash, heating glows, quenching sprays steam and droplets, joining runs a welding arc, runes float up off the engraving, infusing pulls motes into a turning rune circle, stabilising spins rune circles underneath) (hammer blows throw arcing sparks off a hot spot), the roll result flashes in its colour, and the Awakening is a full reveal: the blade glows white-hot and cools through gold and orange, a beam and shockwave burst out, sparks fly and the runes ignite. Finished items catch a slow glint.
  - **Live picture on the DM forge:** while forging, a small picture of the item sits beside the step track and updates with every step and roll. ✕ hides it; 🗡 Show item brings it back.
  - **Calm, material-driven magic:** finished pictures barely move. Very rare and better items carry a line of runes engraved down the blade or haft that glows slowly in the colour of their material's magic (violet for obsidian or void, red for dragon or blood metal, ice blue for crystal or frost, pale violet for star metal, green for wood or jade, gold for sun metal, sickly green for bone). Only the main essence shows, softly. The busier animation is kept for the TV while players forge.
  - The picture is in the Armory (👁 View), on the player's item card and in the TV reveal, and an item looks the same in all of them.
- **Live forging on the TV:** beside the anvil, the TV draws the item being built. It fills in from the bottom as the steps go by, and each step has its own animation and caption: molten metal pouring, flames for Heating, a hammer striking sparks for Folding and Shaping, steam for Quenching and Tempering, rivets for Joining, feathers for Fletching, runes etched one by one for Engraving, essence swirling in for Soul, Core, Lattice and Infuse, a magic circle for Stability, a shine for Polish and Finish, a red shake for mishaps, a burst of colour for Chaos and light rays at the Awakening.
- **Roll results on the TV:** every resolved step plays its own animation on the item, with a caption: ⭐ Natural 20 (golden rays and a shower of stars), 💜 Legendary success (violet rings and sparkles), ✅ Great success (a green ring and sparks), ✔ Success (a small burst of sparks), ✖ Failure (the item dims, smoke and a shake) and 💀 Natural 1 (red cracks, embers and a hard shake). A result only plays once, when it is new.
- **The reveal:** when the item is finished, the TV forges it from the bottom up, then a flash, spinning light rays in its essence colours, and its essence effects come alive while it floats.

## Table extras

- **Soundscape:** with ambience on, a low drone rises with Instability from 10 up, and steam hisses on quenches.
- **TV anvil and Awakening cutscene:** the TV display (`Player.html?tv`) shows the item glowing in its main essence's colour, brighter with Instability, with sparks on each strike. At the Awakening, both the DM page and the TV play a short reveal of the name, tier and first power (switch it off in DM tools: 🎬 Play the Awakening cutscene).
- **📔 Smith's journals:** each player's forgings, natural 20s and 1s, best item, first legendary and favourite materials. Players see their own on the Renown tab.
- **📚 Collection:** every special material found, grouped by source. Completing a group pays coin.
- **🎯 Bounties:** post a bounty at a landmark; it shows on both maps. Paying it out gives coin and 3 renown.
- **Dragonmarked heirs:** a marked player rises from Member to Heir (house favour 5) and Baron (9), unlocking the house material and a once-per-session favour.
- **Titan parts:** a 10-coin salvage run in the Last War archive can turn up six warforged titan materials.
- **📋 Session prep:** one checklist of unspent coin, waiting requests, undelivered items, open bounties and the last backup.
- **🏪 Rival shops:** rival smiths sell three materials in the city they're in, changing each session. Each 3 purchases make that rival 1 skill stronger (up to +3).

## At the table: combat, music, the stash, finishing times and growing curses

- **Combat details**: under the initiative list the DM sets each fighter's max hit points, deals damage and healing, and adds conditions (Prone, Stunned, Concentrating…). Players and the TV see the conditions and whether a monster is bloodied or down (never its exact hit points). Click a hero's item to read its powers mid-fight.
- **Forge music**: Sound settings → *Forge music*. A quiet tune for each forge plays while you forge, faster as the item gets unstable.
- **Items in the party stash**: players can put a forged item into the party stash from their phone, and anyone can take it out.
- **Finishing times** (Forge menu → ⏳ Finishing times): when on, a new item needs game days before its powers wake (Common 1 day up to Legendary 30). Days pass with the calendar and travel, or with the +1 day / +1 week buttons; the DM can finish one early.
- **Growing curses**: a curse that is not lifted gets worse every two long rests, up to stage 3.
- **TV dice**: on the TV display every roll at the forge tumbles a big d20 with the result and its colour.

## Rivals with grudges, the reputation map, item voices, the booklet, Discord and wishlists

- **⚒ Rival smiths** (Items menu): each rival's record against you. Beat one and they practise: +1 to their rolls per net win, up to +3. When they win, what they made goes out into the world (an enemy's blade, a merchant's prize) and is listed there for you to use.
- **⭐ Reputation map**: on the city map, Layers → *Reputation* rings every town by how well the forge is known there.
- **🔊 Item voices**: sentient items speak their lines aloud with the browser's own voice, each essence with its own pitch and pace. The DM presses 🔊 Speak on an item in the Armory; players press 🔊 next to their item's line, and can let items speak by themselves at natural 20s and 1s.
- **📖 Item booklet** (Items menu, and in the Recap): every item, or one player's, as a printed book: a cover, contents, then a page per item with its drawing and powers. Choose *Save as PDF* in the print window.
- **📣 Discord** (Forge menu): paste a channel webhook link once. Then post the session log (a summary plus the full log as a file), post any item from the Armory with its picture, or let every finished item post itself.
- **📝 Wishlists**: players' requests now show who wants what; the DM can mark one 📌 *planned* (the player sees it), and forging a matching item for that player fulfils the request by itself.

## Loot, item paths, seasonal materials, a co-DM, the tutorial and enchantment slots

- **🎲 Loot** (Items menu): pick the party level and the kind of place (monster lair, treasure hoard, bandit cache, ancient ruin, wild place) and roll: gold, materials from the forge, gems, sometimes a legendary trophy or a rival smith's work. Hand it to the vault or a player, or copy it as text.
- **⑂ Item paths**: at levels 3 and 5 every item chooses one of two paths for good (a weapon: the Edge or the Guard, then the Executioner or the Champion; each forge has its own). The DM picks in the Armory, or the player asks from their phone and the DM approves.
- **✦ Enchantment slots**: an item opens a slot at level 2 and another at level 4 (a third at level 5 for legendary items). Sixteen enchantments (Keen, Returning, Warning, Lucky…). Players choose one on their phone and pay with their coin when the DM approves; the DM can also add one for free.
- **Seasonal materials** (in the 🌱 Seasons window): four materials each season, gathered once per season into the vault or straight to a player. When the season turns, four new ones come.
- **👥 Co-DM** (Forge menu): make a 6-letter code. A second DM opens the player page, joins with their name, presses *Aa Display → 👥 I am a co-DM* and types the code. They see every item, the bench, the log, requests and wishes, and can give coin, give item xp and send you notes. Only you forge and approve.
- **📘 Learn the forge** (Forge menu): a five-chapter tutorial for a new DM. Steps tick themselves off as you do them, and ▶ opens the right window.

## Gathering, monster parts, haggling, party titles, item lore and the stats page

- **⛏ Gathering**: once a day each player can go gathering from their phone (Market tab): a mine, forest, shore or ruins. They strike three times when a moving marker crosses a bright vein; good aim brings home one or two materials of that place (rarely a mythic one). The DM can turn it off in 🦴 Monster parts.
- **🦴 Monster part market** (Items menu): harvested parts sell for more the tougher the monster and the better the part (common, fine, prime), and each market day buyers want a few monsters at double price. Players see these prices when they sell from their phone.
- **🤝 Haggling**: when a forge fee is due on a player's own item, they can haggle on their phone: each push is a d20 plus their bonus against a rising DC. Win for 10% off (up to 40%); lose and the smith is offended, the price goes up and the haggling ends. Once per forging.
- **🏅 Party titles** (Items menu): twelve titles the whole table earns together (The Ten Hammers, Dragon-Touched, The Curse-Breakers…). Each pays every player coin once; the title you wear shows on players' pages and the TV.
- **📜 Item lore**: every item writes its own chronicle as it is used: fights, level-ups, deeds, paths and enchantments, with the place and season. It shows in the item's Story, on the player's page and in the booklet.
- **📊 Stats** (Items menu): most used materials, items per forge, rarity and player, the strongest essences, and each player's d20 record (rolls, average, 20s, 1s, best total) with the luckiest player.

## Several parties in one forge

DM page → 👥 Parties (in 🎲 Table, or the coloured party button at the top once you have two).
Each party is its own save: players, items, renown, coin, the table code players join with,
cloud save and the **Discord webhook**, so each group posts to its own server. Display and sound
settings are shared. Switching saves the open party and reloads the forge with the other one.
"Copy this party" duplicates items and setup with a new table code and no Discord or cloud save.
Backups and cloud saves hold only the open party; each party card has its own ⬇ Backup.

## The DM header

Everyday buttons stay on the bar (Undo, New forging, Armory, Players, the Forge Spirit, DM PC).
Everything else sits in 🛠 Forge, 🎒 Items, 🎲 Table, 🌍 World, Eberron, ⚙ Settings and 📖 Help,
in labelled sections with a one-line description. 🔎 Find (Ctrl+K) searches every tool by name.
⚙ Settings → This table has a **Momentum** switch: off means no streak bonus, no tier upgrade at 3,
and the Momentum box disappears from the forge and the players' pages. It is saved per party.
While it is off, Jar of Sparks and Tempo Drum leave the shop, Old Tom leaves the patron list,
Brother Hollis keeps his minigame bonus but loses his Great Bell boon, and the Hanged Smith omen is never rolled.

## Running it more easily

- **◐ Simple / ◑ Full** (top bar, or DM tools): Simple mode hides the Eberron menu and the advanced World tools (Landmarks, Bounties, Rival shops, Quick roll, Legends) and the Villain forge.
- **⭐ Favourites** (🛠 Forge menu): pin up to 6 menu buttons to the top bar.
- **⌨ Shortcuts:** M map, R quick roll, N next step (once the current one is done), V vault, A armory, P session prep, F favourites, ? the list, Esc closes a window. Ignored while typing.
- **Reactions:** players tap 🔥 😱 👏 😂 💀 ✨ on the anvil card; they float across the DM page and the TV display.
- **🔮 Predictions:** at the Awakening step, players guess the tier (Shattered, Plain, Fine, Wondrous, Legendary). Right guesses earn 2 renown.
- **🖼 Save as image:** players download any item as a card picture to share.
- **📜 Legends:** players tell a moment from their item's story; once you approve it (🎒 Items → Legends) it becomes one of the item's deeds.
- **🜏 Villain forge** (🎒 Items): an enemy smith forges items for your villains; mark them found, stolen or destroyed (found or stolen: +3 renown).
- **🏠 Home smithy:** set or move it from a town's pop-up on the map (moving costs 20 coin and 7 days). Forging at home: +1 at the Awakening and +1 to the town's first essence.
- **💾 Weekly backup reminder:** once a week has passed since your last backup, a small banner offers **Download now** or **Later**. Turn it off in DM tools.
- **⟲ New forging** (top bar): drops the forging in progress on the current bench (after asking) and starts a new item at the same forge, for the same player. Your Armory, renown, coin and finished items are not touched.

- **City setups (rebuilt):** each of the 91 towns stocks materials and techniques that fit its story. Its own essences count most, then its manifest zone, its dragonmarked house enclaves, its nation's character, then what its trade routes bring. Cities stock about 45 materials and 14–20 techniques per step, towns about 30 and 10–14, villages about 18 and 8–10. The Setups window shows each stock's focus. Existing city setups were rebuilt once with these rules.
- **🎁 Give finds to a player:** every item in the Vault has a player picker and **Give**, which moves one from the vault into that player's finds. The Collection has a **Give a found material to a player** list that gives a new copy, for rewards or testing.
- **Saved-data check:** when the forge opens, it checks that every saved field has the shape it expects. A broken one (from an older version or a bug) is set aside under `_bad` and reset, with a note in the log, instead of crashing a step.


### Shared vault in the material choice

When the forge asks a player to choose a material, their own finds are listed first under **🏆 Your finds**. Finds in the party's shared Trophy Vault (titan dives, rival shops, house rewards, city materials, quest rewards, anything you rolled yourself) appear in a separate **🏛 Shared vault** side panel, so players know they are extra items. Choosing one uses it up for everyone. On a phone the panel sits under the list.


### 🧪 DM PC (test player)

The **🧪 DM PC** button on the forge's top bar opens a stand-in player in a side panel: the real player page, linked to your forge on the same screen. Call rolls to it, give it finds, let it choose materials, hand it finished items, all without a second device. Its things are saved apart from real players', and **⟲ Reset** clears them. **↔** makes the panel wider; **✕ Close** removes it from the table. It needs Player.html next to the forge page (it is on the website and the Claude page).


### 🐉 D&D Beyond link (browser extension)

The `ddb-extension` folder is a browser extension for Opera, Chrome, Edge and Brave. It adds a red **🔨 Forge** tab to D&D Beyond character sheets. The tab opens the player page in a side panel, so players join your table right beside their sheet, and the character's name fills in by itself. Every roll made on the sheet is passed to the forge:

- When the forge calls on the player, the panel shows their latest sheet roll with **Use this roll for the forge** (the sheet's modifier is kept).
- **Use my rolls automatically** makes the next sheet roll answer the call on its own (after the call's minigame, if it has one).
- Other rolls (attacks, damage, saves) go to the table's roll feed.
- **➕ Add to D&D Beyond** on a finished item adds it to that character's inventory as a custom item with its full description, the same way the sheet's own *Add Custom Item* does.
- **Weapon experience:** a damage roll with a forged weapon on the D&D Beyond sheet (not the attack roll) gives the item 1 xp on the DM forge. In DM tools the DM picks off, once per fight (default) or every damage roll. The Armory shows a 🐉 D&D Beyond badge on items that are on a sheet, with the xp they got from it.
- **Extension 1.16:** each action carries its item's forge number, so items with similar names never mix; flying and swimming speeds follow equip; the panel shows progress while an item is made; "Limited-use damage as its own action" turns once-per-turn and per-rest damage into separate actions; the 🐞 report buttons are hidden until "Report a problem" is clicked.
- **Auto-update:** when an item changes at the forge (reforged, levelled up, Echo awakened, renamed), its D&D Beyond copy is remade and swapped in by itself, keeping it equipped and attuned (extension 1.13).
- **Automatic:** when the DM gives a player an item, it is added to their open D&D Beyond sheet by itself (or the next time they open the Forge panel there); the panel's "Add forged items to this sheet" box turns it off.
- **✨ Add to D&D Beyond as a magic item** makes the item a D&D Beyond homebrew magic item (extension 1.7) and adds it to the character, for all four forges: weapons and ranged weapons on their base weapon with the magic bonus and extra damage dice, armor and shields on their base armor with the extra AC, and arcane items as a wand, rod, staff, ring or wondrous item with their spell attack and save DC bonus. Rarity, attunement and charges (short or long rest) come along, so the sheet can roll its damage and track its charges. Its usable powers go on the Actions tab only while the item is equipped (and attuned if it needs it), and come off again when it is unequipped, so they never stack. On weapons, every power that adds damage on a hit is added to the weapon's own damage roll (its action then only tracks uses); area blasts and saves keep their own roll. The powers are stored hidden in the item's own D&D Beyond description, so this works from any computer, and the sheet reloads itself after each change (extension 1.10).

Download: https://grandforge.grandforge-dndforge.workers.dev/GrandForge-DDB.zip. Unzip it, open `opera://extensions`, turn on Developer mode, click **Load unpacked** and pick the folder. It picks up rolls from the messages D&D Beyond's dice roller sends to its game log (the same route AboveVTT uses), and from the result popup as a backup. If rolls stop arriving, the 🐞 button in the panel copies a report to send.

## Hosting it yourself (Docker + nginx)

The `deploy/` folder runs the forge in a hardened nginx container: on your own computer with Docker Desktop, or on a Linux server with HTTPS from Let's Encrypt. See [deploy/DEPLOY.md](deploy/DEPLOY.md).

## Signature techniques, trials, alloys and more (batch K)

**Forging**
- **Group rolls.** The DM starts a table-wide roll; everyone rolls on their phone before the timer ends, and enough successes carry it. Used by cleansing rituals and the dragon heist.
- **Signature techniques.** After using one technique often enough, a player can make it their signature: +2 on it, and +1 Forge Point on a Great Success.
- **Ascension trials.** Three escalating trials (DC 15, 18, 21) that raise a finished item to Ascended, with +30 renown.
- **Alloy lab.** Combine two materials into a new named alloy that joins the material tables for good (+10 renown to its discoverer).
- **Reforging from pieces.** Start a new forging from a shattered item's pieces; the new item remembers what it was.
- **Cleansing ritual.** A group roll that lifts a curse.
- **Divine trials.** Patrons set trials with deadlines; success blesses the next item, failure makes the patron hold a grudge.
- **Secret villain commission.** A villain secretly commissions a player: deliver, sabotage or trace it back.
- **Specializations.** At Forging skill rank 5 a player picks Weaponwright, Runesmith, Alchemist or Artificer, each with its own bonuses.
- **Personal forge stories.** A three-chapter story for each smith, advanced by forging, with rewards at each chapter.
- **Friendly rivalries.** Two players challenge each other for a session; points for great results, +15 renown for the winner.
- **Collectible item cards.** A card pack for every finished item and every session; open them on the phone.
- **Dream visions.** At the start of a session, each player may dream of a material (stocked in the market) or of a better forging (+1 Forge Point).

**DM tools**
- **Director mode.** Line up announcements, disasters, ghosts, dreams, markets and more, and fire them with one tap; a cue bar shows the next three.
- **Smith shop.** One click makes a shop for the current city with an owner, a personality and stock; players buy or haggle (d20) on their phones.
- **Items wake in combat.** During a fight, a player's item can surge, shield or speak; the DM confirms it and it plays on the TV and the bearer's phone.
- **Printable forge cards.** Poker-size cards for every material and technique of a forge, with DCs for the current campaign stage.
- **Campaign wiki.** One shareable page with the smiths, every item and its powers, retired legends, alloys and the full history.
- **Pacing.** Every forging is timed; a note suggests ways to speed up when one runs well past the usual length.

**TV and world**
- **Soundscape and forge cam.** A live forge soundscape that grows wilder with Instability, and an animated anvil that throws sparks in the essence colour on every roll.
- **Season finale.** An awards show on the TV (Item, Smith and Moment of the Season, Most Cursed) with votes on every phone; winners get +20 renown.
- **Live ticker.** A scrolling news banner on the TV: market stock, rival news, headlines, streaks, festivals, caravans and history.
- **Forge festivals.** Three market days with festival stalls, a guest smith (+3 on one check) and a contest for the best item (100 coin, 20 renown).
- **Trade caravans.** Players fund a caravan; it returns days later with double or more, breaks even, or is raided.
- **Dragon hoard heist.** A three-stage group-roll heist over as many sessions as you like; three alarms wake the dragon.
- **Lost forges.** Ancient forge sites that teach a unique technique each. The full edition adds Khorvaire sites (Xen'drik, Cannith, Dhakaan, the Mournland, Thelanis).

## Easier to start, safer to run, fairer to play (batch L)

**Getting started**
- **Beginner view.** A new forge shows the basic menus first and opens more as you forge items and play sessions. Turn it off in ⚙ All settings or the 🌱 chip.
- **🧭 Setup wizard** (Learn). Name the table, choose the campaign stage and difficulty, add your world's towns (sellable edition), choose beginner view and invite players. The sellable edition opens it on first run.
- **🧪 Demo campaign** (Learn). A campaign a few sessions in: four players, eight items, renown and a chronicle. It runs in the sandbox, so your real forge is untouched; end the sandbox to go back.
- **Tabbed groups.** Related panels share one menu button with tabs: Rivals, Markets, Legends, Recaps, Bounties, Loot, Balance, Prep and Smiths. Every panel is still found by 🔎 Find a tool.
- **🌙 Tonight** lists everything that needs attention: director cues, festivals, caravans, the heist, rivalries, divine trials, the secret commission, the night market, combat surges and the finale.
- **⚙ All settings** (This table): every on/off switch in one place.

**Safer**
- **↶ Undo DM actions** (Saving): the last 15 changes to the forge's save, each named, can be undone.
- **Save health.** Old logs are trimmed automatically, a warning shows before the browser's storage fills, and the health panel lists the largest parts of the save.
- **Session backups.** With a cloud code, starting a new session saves a backup of last night; *Restore last night* in ☁ brings it back.
- **Drop-outs.** The DM sees when a phone loses connection and when it comes back; phones keep their last 30 rolls while offline.
- **Faster opening.** The DM page reads its data faster, and installed or revisited pages open at once from the saved copy (the new-version banner offers the update).
- **Error reports**: see *Online at Cloudflare*.

**Fairer**
- **📊 Balance report** (Forge rules, and the first tab of ⚖ Balance): success rates, items by tier, Awakening strength by campaign stage, power warnings, the most learned skills and the most used techniques.
- **Difficulty presets.** 🌿 Relaxed (checks 2 easier, 25% less Instability, 25% more renown and coin), ⚖ Standard, 💀 Brutal (checks 2 harder, 25% more Instability, 15% less renown and coin).
- **Power check.** When a new item is more than one tier stronger than its campaign stage usually allows, the DM gets a warning, and it is kept in the report.
- **Skill review.** Skill-tree and other bonuses on top of the Forging skill are capped at +6 on a single check, so a full tree helps a lot without making every roll automatic.
- **Less streaky luck.** The same omen rarely comes twice in a row, the market changes at least half its stock each day, and a forge disaster can't strike again within three items.

**On the phone**
- **Next step bar.** A bar at the bottom shows what the player should do now: answer a roll call, join a group roll, vote in the finale, open card packs or spend skill points.


## Sturdier, clearer, closer to the rules (batch M)

**Saves**
- **Save versions.** Every save is stamped with its version; older saves are brought up to date when the forge opens, and a save made by a newer forge shows a warning instead of being damaged. Real saves from three older builds are kept in `tests/fixtures` and loaded by the tests.
- **Check and repair.** On opening, the forge checks every part of the save; a damaged part is kept aside (as `gfbroken.<name>`) and restored from the newest safety snapshot. 🩺 *Check the save* (Saving) runs it by hand and the health panel shows the last result.
- **🗑 Forget a player** (The party) removes everything about one player (renown, wallet, skills, records) and either deletes their items or leaves them unowned. A snapshot is taken first.

**At the table**
- **Take back a roll.** A free roll on a phone waits 5 seconds before it is sent, with a *Take back* button. Turn it off in the phone's Display panel.
- **✨ What's new** (Learn), and on the phone, after an update.
- **Accessibility.** Higher-contrast text, labels on every control, dialogs that screen readers announce, Escape closes the top panel, keyboard focus stays inside an open panel and returns when it closes, and every clickable item works with Enter and Space.
- **Sound settings.** Separate volumes for effects, music and soundscapes, and spoken voices, in 🔊 Sound on the DM page and in Display on the phone.

**Balance and rules**
- **Balance simulation.** `node tools/balance-sim.js [forgings] [page] [stages]` forges items at every campaign stage for a new, a typical and a veteran smith and prints success rates, item strength against the stage's target, shatters, Instability and how often items exceed the D&D rarity guidance. Its findings led to these changes:
  - one result upgrade per check: perks no longer chain a natural 1 into a Great Success;
  - the DC rise by stage is now +2, +2, +3, +4, +5, +5, +7, +8, +9, +10 (late-game checks had become almost automatic);
  - a smith new to a campaign forges at least at the campaign stage (stage 6 means at least +5), so late joiners are not hopeless.
- **D&D rarity.** Each tier's rarity and attunement now come from its real bonus (+1 Uncommon, +2 Rare, +3 Very Rare, more for extra dice, spells or sentience), never drop as tiers rise, and appear in every stat block, export and D&D Beyond item. The magic bonus in the stat block is the tier's own bonus.
- **📖 D&D rarity limits** (Forge rules, off by default): keeps finished items within the 2024 *Dungeon Master's Guide* guidance for the party's level (Uncommon to level 4, Rare to 10, Very Rare to 16, then Legendary). The Balance report shows the Armory's rarities next to the guidance.
- **2024 wording.** The build spells out shorthand in item text (*Disadv on Atk* becomes *Disadvantage on attack rolls*, *+2 Atk/Dmg* becomes *+2 to attack and damage rolls*, *Str save* becomes *Strength saving throw*) and capitalizes rules terms the 2024 way (Advantage, Bonus Action, Short Rest, Frightened…).
- **Proofreading.** Every text was spell-checked; the forge now uses American spelling throughout, as the D&D books do (armor, favor, color). Saved data keeps working.

**Sharing**
- **📤 Export** (each Armory item, and *Export all items* in Sharing): D&D Beyond homebrew text (name, type, rarity, attunement, description, ready to paste into *Create Magic Item*), a Foundry VTT item file or a one-click Foundry macro that adds every item to a dnd5e world, a Roll20 handout (copied as formatted text, or saved as a page), and LootStash.
- **📄 Player handout** (Learn): a one-page printable guide to the forge for players, with the join code.

**Testing**
- **Real network test.** `bash tests/realnet-server.sh` runs the site's own server code (`cloudflare/worker.js`) locally with Cloudflare's runtime; then `FORGE_URL=http://127.0.0.1:8787 node tests/realnet.js` connects the DM, six phones and the TV in separate browsers through the forge's own relay over real WebSockets: joining, items reaching each phone, rolls reaching the DM, the TV, and a phone dropping out and coming back. Without a server the test is skipped.
- **Nightly tests.** `.github/workflows/nightly-tests.yml` builds the forge every night, starts the server, runs every test (a failing test gets one retry) and the real network test, and opens an issue labelled *nightly* when something still fails. Run it by hand from the Actions tab.

## Rarer wonders at the anvil (batch N1)

- **Legendary events:** 48 in all (32 new), each with its own ancient technique and power. Besides being called down by the DM, one can strike on its own about once every 30 forgings.
- **Ancient methods:** 40 lost techniques. About once every 10 forgings, one surfaces at a later technique step. The table's discoveries are listed under This forging → Ancient methods.
- **Mythic expedition finds:** 24 per region, 240 in all.
- **Material memory:** the third time a table uses the same material, it reveals a hidden property that the finished item carries.
- **Hammer duet:** the DM picks two players; both play the hammer game on their phones, and if they keep the rhythm the forging gains up to 3 Forge Points.
- **Cracked molds:** about once in 25 technique steps, the item tries to become another shape. Let it (+2 to the Awakening and a shape-shift power) or fight it.
- **Forge relics:** 8 rare tools that change one rule while equipped. They turn up after legendary events or as DM treasure.
- **Price of power:** optional (off by default). A Legendary result or natural 20 asks for a sacrifice, or falls back to a Great Success.

All of these can be turned off in ⚙ All settings.

## Every monster at the harvest (batch N2)

- The harvest list grows from 93 to 494 monsters in the full forge: every SRD 5.2.1 creature (beasts, dragons of every color and age, demons, devils, giants, NPCs), the rest of the Monster Manual (beholders, mind flayers, githyanki, slaadi, modrons and more) and the monsters of Eberron (quori, living spells, Valenar animals, warforged titans and more).
- The sellable edition gets only the SRD creatures (322 in all), because the other Monster Manual creatures and Eberron's belong to Wizards of the Coast.
- The 93 original monsters keep their hand-written parts. The new ones get three parts each, built from the creature's type, name and challenge rating: a small passive part, a part usable once per rest, and a strong part whose dice and save DC grow with challenge rating.

## DM tools and long-running systems (batch N3)

- **🔭 Forge forecast** (Before the night): the next session's weather, a lucky essence (its techniques are 1 easier), sometimes a legendary night (events twice as often) and a market price swing. Players can plan for it; it comes true when you start a new session.
- **🔦 Item spotlight** (Before the night): each new session picks the item that has gone longest without attention and gives it a story hook for tonight.
- **⚔ Encounter tuner** (Before the night): reads every item the players carry (damage types, AC, healing, flight, lockdown, teleports) and suggests how to adjust encounters, with example monsters.
- **🗣 Town reactions** (During play): what townsfolk say and do about the party's items, ready to read aloud.
- **⚒ Forge traditions** (This forging): Runecraft, Beastbound and Clockwork. A pledged player earns standing with each forging (more when they use the tradition's essences). Rank 1: its techniques are 1 easier. Rank 2: its three signature techniques join every technique step. Rank 3: every item carries the tradition's mark.
- **📜 Legendary recipe hunts** (This forging): six lost recipes, each in five fragments. Fragments turn up in the slag (about 1 in 8 forgings) or as treasure. With all five, a forging can follow the recipe for its own technique and a unique power.
- **🏛 The great work** (This forging): the whole party forges one artifact over several sessions. Six contributions (one check each), then it's finished at the anvil: +1 to its Awakening for each success (+2 for a Great Success) and a gift from every contributor.

## Five essence levels, safer saves (batch O1)

- **Essence levels I to V.** I at 3, II at 5, III (the forge's Signature power) at 8, IV (Ascendant) at 11, V (Apex) at 14. Every one of the 30 essences has new level IV and V powers. Each level's power is added on the way up, as before.
- **Rebalanced essence gain.** A technique adds 1 on a Basic success, 2 on a Great, 3 on a Legendary (was 2), 4 on a natural 20 (was 3). In a simulation of a smith who aims every choice at one essence, before any bonuses: about 41% of items reach II, 28% III, 8% IV and 1.4% V.
- **Packed saves.** When browser storage passes half of its roughly 5 MB limit, big saves are packed with lz-string (MIT license) to a few percent of their size. A save that doesn't fit is packed and retried at once.
- **Second copy.** Every save is also copied to the browser's IndexedDB. 🩺 Health check shows it and can restore from it.
- **Fixes.** Mythic finds added in batch N1 now appear at the material step (before, they went to the vault but couldn't be used). The sound engine starts at the first click instead of at load, and the ember animation draws at 30 frames a second.

## New things at the anvil (batch O2)

- **🔗 Paired items** (This forging): forge the next item as the pair of one already made. Both items get the same Pair power, which works when one creature carries both or the two owners fight within 30 ft.
- **👁 Essence spirits** (This forging): bargain with one of the 30 spirits for +2 on the next check. The smith then owes it a favour suited to the essence (Flame: burn something you treasure). Each unpaid favour costs −2 at the Awakening.
- **🗑 The scrap pile** (Item life): melt three items into one Scrap item. It keeps one power from each and gains a wild d6 power. The three are gone for good.
- **🔣 The rune cipher** (Item life): every new item gets three of 20 old runes. The party learns a rune whenever a forging has three or more Great Successes, or the DM teaches one. When all of an item's runes are known, its hidden rune powers wake.
- **Full forge only** (Khorvaire): 🌕 the twelve moons. Each moon has its own cycle, and while it is full its two essences add +1 per success; the moons move on each session. 💎 Dragonshard grading: an Investigation check grades a Siberys, Eberron or Khyber shard from Flawed to Prismatic and adds +1 to +4 of its essences.

## Items and players (batch O3)

- **🕰 Patina** (automatic): an item that stays with its owner ages one step each session (🌙 New session). At 5, 10 and 20 sessions it gains Patina I · Weathered, II · Storied and III · Ancient.
- **🌳 Item family tree** (Item life): what an item was melted from, who carried it, its pair, what it was melted into, and its kin (same forge and main essence).
- **👀 Spectator link** (During play): a watch-only table display for friends away from the table. They can send reactions but can't roll, buy or forge. The DM and the TV show how many are watching.
- **📌 Player bounties** (During play, and the phone's ⚔ Items tab): players post jobs for each other with a reward. The DM approves each one, it shows on every phone, and whoever finishes it earns 2 renown.
- **Holo cards** (phones): rare, very rare, legendary and artifact items shimmer as the phone tilts. This is off when the phone asks for reduced motion.
- **📔 In-character journal** (phones): written as the character and kept on that phone only. A line is added when an item arrives, there is a daily prompt, and Copy all copies the whole journal.

## DM tools (batch O4)

- **🗺 Campaign arc planner** (Before the night): plan the campaign in acts. Each act has a goal, the session it should end by, a campaign stage and the forge moment that crowns it. A bar shows the session count (from 🌙 New session), the current act, and how many sessions an act is running over. Start from a 5-act template or add your own acts.
- **🧭 Session zero** (Before the night): six questions about each character and the forge, plus lines and veils. With *Send to phones* on, players answer privately on their phones. *Turn off every veiled feature* switches off the matching settings (price of power, forge disasters, ghost smiths, dream visions, rival party, cracked molds).
- **📥 Import a D&D Beyond item** (Before the night): paste a magic item's text from D&D Beyond (name, type line, description). It joins the Armory as an Imported item with the right rarity and attunement, and can be given to players like a forged item. The forge's own D&D Beyond export text reads back in too.
- **📤 Export**: Foundry VTT and Roll20 export was already there (batch M4). New: a Foundry VTT journal macro (one journal, a page per item, with lore) and a spreadsheet (CSV).

## Quality (batch O5)

- **⭐ Favorites bar**: pin up to 10 buttons (was 6), set their order, and the bar also shows the 3 menu buttons you used last (🕘). That can be turned off in ⚙ All settings.
- **▶ Two-minute tour** (phones): six short cards on how the forge works, with a practice roll that sends nothing to the DM. New players are offered it in the ⚔ Items tab; it's always in Aa Display.
- **Fix: tattoos.** A new tattoo couldn't be given to anyone, so it never reached a phone. It now goes to its first bearer; only moving it to someone else is blocked.
- **Code cleanup**: 15 functions nothing used were removed (checked with a JavaScript parser, every test still passes).
- **New tests**: `tests/sim20.js` plays a whole campaign (20 sessions, 4 players, 80 forgings, pairs, scrap, spirits, bounties, patina) and checks that nothing is lost after a reload. `tests/phoneshots.js` opens every phone tab at 320, 390 and 430 px wide and fails if anything sticks out sideways or a button is too small to tap; with `SHOTS_DIR` set it saves screenshots.

## Balance pass (batch P)

A simulation of 1,680 forgings (7 forges × 3 levels × 40 items with typical bonuses, plus a second run that breaks powers down by source) found three problems; all are fixed and the numbers rechecked:

- **Too many powers.** Mostly from the rune cipher: a fully read item gained three Rune powers. It now gains one (its first rune). Items already saved keep only their first Rune power. Average good powers per item went from 6–9.5 to 5–7.5.
- **Low-level rarity.** At levels 1–4 an item now stays Uncommon or lower; a natural 20 at the Awakening allows Rare. Rare-or-better at levels 1–2 went from 22–32 in 40 to 1–4 in 40. Switch: *Levels 1–4: items stay Uncommon* in ⚙ All settings (off also when the stricter *D&D rarity limits* switch is on).
- **Uneven forges.** Armor's rarity ladder now matches ranged (Rare from tier 5, Very Rare 7, Legendary 9, Artifact 13) with D&D armor bonuses (+1/+2/+3). Ranged and armor, the 11-step forges, forgive their first failed step's flaw.
- **Bug fixed:** the Awakening bonus table only had entries up to essence level III, so an item whose main essence reached IV or V got a score of NaN and woke at its forge's top tier. The bonus is now +5 at IV and +6 at V, a NaN score can never pick a tier again (it falls back to tier 2 and logs it), and on first load the DM is told once which saved items look affected (top tier, no recorded total).
- Test: `tests/batchP1.js`.

## Forge spells (batch P2)

Items no longer cast spells from the Player's Handbook. Whenever an item's power names a D&D spell, the forge replaces it with a forge spell built from parts:

- **Shape** comes from the spell's form: bolt, burst, zone, ward, heal, return, bind, step, sight, veil, craft, bane, unravel, blessing, glow, call, shift or wish.
- **Element and save** come from its family (fire, cold, storm, nature, healing, radiant, mind, ward, travel, death, lore, shadow, arcane).
- **Name**: the method, essence or fusion that gave the power, then a compound name ("Moonwell Kilnfield", "Stormglass Thundernova").
- **Level**: capped like a full caster: max spell level = 1st at levels 1–2, 2nd at 3–4 … 9th at 17+. A capped spell says where it grows ("4th at level 7"). The switch is in ⚙ All settings → Forging.

Each spell has a stat block (level, school, casting time, range, effect) on the DM item card, on players' phones and in the codex under ✦ Forge spells. The engine is `tools/forgespells.js`, shared by both pages. Test: `tests/batchP2.js`.

## Spell codex and menu layout (batch P3)

- **Codex:** every forge spell (259) is listed in the codex under *✦ Forge spells: Fire, Frost, Storm…*, at full power, on the DM page and on the phones. Spells on the party's own items keep their own group (*✦ Forge spells on your items*). Every spell has its own unique name.
- **Menus** (`MLAY` in `src/app.html`): 🛠 Forge (At the anvil · Techniques and recipes · Smiths · Forge rules), 🎒 Items (Finished items · Grow and change · Item world · Give and trade), 🎲 Session (Before the night · Plan ahead · At the table · Little extras · After the night), 👥 Party (The party · Home and safety · Groups and sharing · TV and screens), 🌍 World, ⚙ Settings, 📖 Help. A tool not listed in `MLAY` goes to a "More" section of its old menu, so nothing is lost. Test: `tests/batchP3.js`.

## Legendary techniques and the Collection (batch P4)

- **Legendary techniques** (📦 Collection → Methods): 30 secret methods above Master rank. One per forging: +3 at the Awakening, the rarity limit rises by one step, and the item gets a great power. Each has a price: Instability, every check 2 harder, a mythic expedition material used up (returned if set aside), or a drawback written onto the item. Learned when the DM teaches one, or from 3 fragments (a natural 20 at the Awakening, or finishing an item of Legendary rank or better).
- **Master techniques**: 38 now (30 new). Each gives +2 at the Awakening instead of +1, and the original eight have stronger powers.
- **📦 Collection menu**: Overview (one panel with Materials, Methods and Relics tabs, search, essence and source filters, and "use in this forging" buttons), Materials (vault, discovery book, relics, harvest, expeditions), Methods (legendary, master, ancient, signature, blueprints, recipe hunts). The 🧪 DM PC button moved to ⚙ Settings → Tools.
- **Phones**: the Renown tab shows the party's collection, read-only.
- Test: `tests/batchP4.js`.

## Anvil, items, legends, DM tools and content (batches Q1-Q4)

- **Search boxes** keep focus and the cursor while their panel redraws (harvest, vault, Collection, handout, armory, guide and every future one). Test: `tests/searchtype.js`.
- **Q1 anvil** (Forge → At the anvil): 🤝 Split the work (shaper, enchanter, finisher use their own Forging skill; the item names all three), 👯 Twin forging, 🔮 Sealed prophecy (a hidden prediction; if it comes true the item is Foretold), point of no return at high Instability (push on: +5, Instability rises faster; or stop and go to the Awakening), 🔔 forge echoes (every 10th item of a kind at a place is Echo-born, +3), 🌱 living metal (8 expedition materials; the item changes every 3 sessions), and material memories (a trophy material sometimes leaves a trait). Test: `tests/batchQ1.js`.
- **Q2 items and legends**: repairs add a story and a small heal, 📣 item reputations (fame from rank, deeds and rumours; shown on phones), breaking point (break into a vault shard, or sacrifice a power), inheritance when an item retires, 🗝 hidden powers on Legendary+ items (never sent to phones until unlocked), 🗺 fragment sites, legendary smith ghosts (a tip, or a challenge: checks +2 harder, +3 at the Awakening), ⛧ 15 forbidden techniques (+5, rarity limit +2, a permanent price; off by default). Test: `tests/batchQ2.js`.
- **Q3 DM and TV**: 📜 Smith's journals (print or copy), 🎲 what-if simulation inside the sandbox, 📏 power budget, 🪝 story hooks, 🗓 next session's forge plan, the Rival Forge answers Heroic+ items with a villain item (revealed on the TV), 📺 replay an item's making on the TV, and seasonal colours. Test: `tests/batchQ3.js`.
- **Q4 content**: 60 forge relics (new ones use rule lists: Awakening, check DCs, Forge Points, Instability, essence, first check), 90 legendary techniques, 50 legendary recipes, 70 expedition regions (200 new materials). Test: `tests/batchQ4.js`.
- **Q5 monsters** (full forge only): 629 more monsters from the other official books, 1,123 in all. Each has three harvest parts written fresh from its type, name and challenge rating. The sellable edition keeps the 322 SRD monsters. Test: `tests/batchQ5.js`.
