/* Keyword codex: what the short ability words on forged items mean in play.
   Shared by the DM page (Codex > Keywords) and the player page (📚 Keywords).
   Each entry: [name, also-matches (| separated, may be ''), rule]. */
var KW_GLOSS = [
  ['How to read item text', [
    ['Numbers in brackets', '', 'A bracket gives the exact rule, and the word before it is just the name. "Rusts (-1 Hit)" means -1 to attack rolls; "Heavy (Str Req 15)" means you need Strength 15. When a word appears with no bracket, use the rule in this codex.'],
    ['1/d, 2/d, 1/wk', '1/day|3/d|1/rest', 'Uses per day (regained at dawn or after a long rest), per week, or per rest. "Blink 1/d" means you can use Blink once, then again after a long rest.'],
    ['/t, /turn, rnd', '1/turn|1 rnd', '/t = once on each of your turns. rnd = round (6 seconds, until the start of your next turn).'],
    ['Atk, Hit, Dmg', 'Atk/Dmg', 'Atk or Hit = attack rolls made with the item. Dmg = its damage rolls. "+2 Atk/Dmg" = +2 to both.'],
    ['Adv / Disadv', 'Advantage|Disadvantage', 'Roll two d20s and keep the higher (Adv) or the lower (Disadv). "Adv Stealth" = advantage on Stealth checks; "Disadv Wis" = disadvantage on Wisdom checks and saves.'],
    ['Str, Dex, Con, Int, Wis, Cha', 'Perc|Athl|Init', 'Ability scores and their checks. Perc = Perception, Athl = Athletics, Init = Initiative.'],
    ['Resist, Immune, Vuln', 'Resistance|Immunity|Vulnerable|Vuln Fire', 'Resist = take half that damage type. Immune = take none. Vuln = take double. "Vuln Fire" means you (or the item, if it says so) take double fire damage.'],
    ['Elem / Elemental', '+1d6 Elemental', 'Extra damage of the item\'s strongest element. Use the damage type of its dominant essence (fire for Flame, cold for Frost, lightning for Storm, and so on); the DM decides if it is unclear.'],
    ['Rad, Necro, Bludg, Pierce', 'Radiant|Necrotic', 'Damage types: radiant, necrotic, bludgeoning, piercing.'],
    ['Nat 1 / Nat 20', 'Nat 1-2|on 1', 'The number shown on the d20 itself, before any bonus. "Shatters on Nat 1" happens only when the die shows 1.'],
    ['BA', 'Bonus Action', 'Bonus Action. "Load BA" means reloading takes a bonus action instead of your action.'],
    ['Daily Spell', '1 Daily Spell', 'The item can cast one spell once per day, with no spell slot. The DM and player choose a spell that fits its essences, of a level no higher than the item\'s tier allows (5th for Legendary unless stated).'],
    ['Failed-step marks', 'Off-key|Faint|Fickle|Late|Lone|Empty|Murky|Static|Faded|Rotten|Cloudy|Sickly|Plain', 'Off-key, Faint, Fickle, Late, Lone, Empty, Murky, Static, Faded, Rotten, Cloudy, Sickly and Plain mark a forge step that failed. They have no rule effect: that step simply added nothing to the item.']
  ]],
  ['Critical hits and killing blows', [
    ['Keen', 'Keen 19|Crit 19-20|Crit 19', 'Your attacks with this item score a critical hit on a roll of 19 or 20. "Crit 19-20 vs Objects" works only against objects and structures. Keen does not stack with itself.'],
    ['Crit 18-20', 'Crit 18', 'Critical hit on a roll of 18, 19 or 20.'],
    ['Vorpal', 'Vorpal 20|Vorpal 19-20|Behead on 20', 'On a natural 20 against a creature with a head, you cut off one of its heads. It dies if it cannot survive without it. A creature that is immune to slashing damage, has no head, or has legendary actions instead takes an extra 6d8 slashing damage. "Vorpal 19-20" works on a 19 or 20.'],
    ['Instakill', 'Instakill 20', 'On a natural 20 the target must make a Constitution save (DC shown, DC 20 if none). On a fail, a creature with 100 HP or fewer drops to 0 HP; a bigger one takes an extra 10d10 damage instead.'],
    ['Brutal', 'Brutal Crit', 'When you score a critical hit, roll one extra weapon damage die and add it.'],
    ['Siege Monster', 'Siege', 'Double damage to objects and structures (doors, walls, siege engines, constructs\' armour is not included).'],
    ['Bane (Fey Bane, Were Bane...)', 'Fey Bane|Were/Ghost Bane|Ghost Bane', 'The item is the bane of that creature type: +1d8 damage against it, and the creature has disadvantage on saves against the item\'s powers. "Bane 1/d" is the Bane spell, once per day.'],
    ['Lifesteal', 'Life Steal|Drain|Life Drain', 'When you hit, you regain hit points equal to the extra damage shown ("Lifesteal 1d4": deal 1d4 extra necrotic and heal 1d4). "Life Drain 1/d" works once per day for 3d6. Undead and constructs give no healing.'],
    ['Absorb', 'Absorb 1st|Absorb soul', '"Absorb 1st 1/d": once per day, when a 1st-level spell targets you, you can use your reaction to cancel it and store 1 charge, adding 1d6 to your next hit. "Absorb soul on crit": a creature killed by your critical hit cannot be raised for 7 days.'],
    ['Executioner', 'Dread Executioner', 'Advantage on attacks against creatures at half their hit points or fewer.']
  ]],
  ['Weapon masteries (2024 rules)', [
    ['Cleave', '', 'When you hit with a melee attack, you can make one more attack against a second creature within 5 ft of the first, also in reach. It deals no ability modifier damage. Once per turn.'],
    ['Graze', '', 'If your attack misses, the target still takes damage equal to your ability modifier (same damage type).'],
    ['Nick', '', 'The extra attack from fighting with two light weapons is part of your Attack action, so it does not cost your bonus action. Once per turn.'],
    ['Push', 'Push 10', 'On a hit, push a Large or smaller creature up to 10 ft straight away from you ("Push 10" means 10 ft).'],
    ['Sap', '', 'On a hit, the target has disadvantage on its next attack roll before the start of your next turn.'],
    ['Slow (mastery)', '', 'On a hit, the target\'s speed drops by 10 ft until the start of your next turn. Hitting it again does not stack this.'],
    ['Topple', '', 'On a hit, the target makes a Constitution save (DC 8 + your attack ability modifier + proficiency bonus) or falls prone.'],
    ['Vex', '', 'On a hit, you have advantage on your next attack against that creature before the end of your next turn.']
  ]],
  ['Slowing, holding and moving enemies', [
    ['Slowed', 'Slow on crit|Enemies Slowed|Slowed 1 rnd', 'A slowed creature has half speed, -2 to AC and Dexterity saves, and cannot take reactions, until the end of its next turn (or for the time shown). "Slow on crit": your critical hits slow the target. "Enemies Slowed": enemies within 10 ft of you start their turns slowed.'],
    ['Slow 1/d', 'Slow (spell)', 'Cast the Slow spell once per day (save DC: your spell save DC, or 15 if you have none).'],
    ['-10ft Speed on hit', '-5ft Speed', 'A creature you hit loses that much speed until the start of your next turn.'],
    ['Tether', 'Tether 1/d|Tether 2/d', 'When you hit a creature, a spectral chain binds it to you: it cannot move farther away from you until the end of its next turn (Strength save DC 15 ends it early).'],
    ['Shackled', '', 'A flaw: a chain essence that did not bond. -1 to attack rolls (or as shown).'],
    ['Restrained, Prone, Grappled', 'Restrained|Prone|Grapple', 'Standard D&D conditions. Restrained: speed 0, attacks against it have advantage, its attacks and Dex saves have disadvantage. Prone: must crawl or spend half its speed to stand; melee attacks against it have advantage.']
  ]],
  ['Boons and powers', [
    ['Regen', 'Regen 1/turn|Regen 3/turn|HP regen', 'Regain the hit points shown at the start of each of your turns, as long as you have at least 1 HP.'],
    ['Lucky', 'Lucky 2/d', 'Reroll a d20 (an attack, check or save) after you see the roll, and use the new roll. Uses per day as shown.'],
    ['Reroll', 'Reroll 1 Dmg die|Reroll 1 Atk/d', 'Reroll the die named, once per turn for damage dice or per day as shown, and take the new result.'],
    ['Blink', 'Blink 1/d|Blink 3/d', 'As a bonus action, teleport up to 30 ft to a space you can see.'],
    ['Phase Shift', '', 'As a bonus action, step into the Ethereal Plane until the start of your next turn: you can pass through creatures and objects and cannot be targeted from the material world.'],
    ['Ethereal / Incorporeal', 'Hits Ethereal|Ethereal|Incorporeal|Possess', '"Hits Ethereal": the weapon can hit creatures on the Ethereal Plane and incorporeal creatures normally. "Ethereal" or "Incorporeal" on you: you can pass through objects (ending a turn inside one deals 1d10 force) and cannot be grappled or held.'],
    ['Weightless / Featherweight', 'Weightless|Featherweight', 'The item weighs almost nothing: +5 ft speed or double thrown range, as shown, and no Strength requirement.'],
    ['Inspire', 'Inspire 1/d|Mass Inspire', 'As a bonus action, give an ally within 60 ft a d6 (or the die shown) to add to one attack, check or save in the next 10 minutes. Mass Inspire: every ally of your choice.'],
    ['Subtle', 'Subtle casting|Subtle spell', 'Cast a spell with no verbal or somatic parts, so nobody can tell you are casting. Uses as shown.'],
    ['Aegis', 'Aegis of Law', 'Once per turn, when you take bludgeoning, piercing or slashing damage, reduce that hit to 0 damage.'],
    ['Aura / Holy Aura', 'Aura 10ft|Holy Aura', 'An aura around you of the size shown. "+1d8 Rad. Aura 10ft": enemies that start their turn in it take 1d8 radiant. Holy Aura: allies in it have advantage on saves, and attackers have disadvantage against them; fiends and undead that hit them are blinded.'],
    ['Halo', 'Halo Arrow', 'The item sheds bright light 20 ft; undead and fiends in it have disadvantage on attacks against you. A Halo Arrow does +1d6 radiant and makes the target glow for 1 minute, so it cannot become invisible.'],
    ['Sheds light / Glows', 'Sheds|Glows', 'The item gives light (bright in the radius shown, dim for the same again), or glows faintly when the named creatures are within 60 ft, warning you.'],
    ['Magic Resist', 'Magic Resistance|Spellguard', 'Advantage on saving throws against spells and other magic. Spellguard (armour): the same, and spell attacks against you have disadvantage.'],
    ['Shifting Resist', '', 'At the start of each of your turns, choose one damage type (acid, cold, fire, lightning or thunder): you resist it until your next turn.'],
    ['Thought Ward', '', 'Immunity to being charmed and to having your thoughts read. Psychic damage against you is halved.'],
    ['Pyre Ward', '', 'Immunity to fire damage. Creatures that hit you in melee take 1d6 fire.'],
    ['Pack Tactics', '', 'Advantage on an attack roll if an ally who is not incapacitated is within 5 ft of the target.'],
    ['Freedom', 'Freedom of Movement', 'As the Freedom of Movement spell, always on: difficult terrain does not slow you, and magic cannot reduce your speed, paralyze or restrain you.'],
    ['Sentient / Sentience', 'Sentient|Sentience', 'The item is a character with the Intelligence shown, its own personality and goals, and can speak to its wielder (Telepathy if listed). If it disagrees with you, the DM can have it resist (a Charisma contest).'],
    ['Telepathy', 'Telepathy 30ft', 'Speak mind-to-mind with any creature within the range shown that knows a language.'],
    ['Wild Surge', 'Wild Surge on crit', 'Roll on the Wild Magic Surge table (Player\'s Handbook, Sorcerer) when this triggers. "Your choice" means you may decide not to roll.'],
    ['Avatar', 'Avatar of the Bear|Divine Avatar', 'Once per long rest, as an action, take the form named for 1 minute and gain the listed benefits.'],
    ['Choir Mail', '', 'Allies within 10 ft of you get +1 AC.'],
    ['Living Carapace', '', 'The armour heals itself and you: regain 1d4 HP at the start of each turn while below half HP, and you resist poison.'],
    ['Lucky Mail', '', 'Once per rest, one attack that hits you misses instead (50% chance if stated). Reroll any 1 once per day.'],
    ['Grave Plate', '', 'Creatures that attack you have disadvantage on saves against your powers. When you drop to 0 HP, everything within 10 ft takes 6d8 necrotic.'],
    ['Phase Silk', '', 'Cast Etherealness once per day, or Misty Step at will, as shown.'],
    ['Wildhide', '', 'The armour changes with you: it stays on when you Wild Shape or polymorph and keeps its AC bonus.'],
    ['Doom Heart', '', '+2d6 necrotic on hits, and cast Blight (or Bane) the number of times shown.'],
    ['Named arrows', 'Fated Arrow|Freezing Arrow|Phase Arrow|Ghost Arrow|Singing Arrow|Thunder Arrow|Herald\'s Arrow|Healing Arrow|Blight Arrow', 'Special shots, uses as shown (once per day if not). Fated: this shot automatically hits and crits. Freezing: +2d6 cold and the target is slowed. Phase and Ghost: ignore cover and walls, and can hit ethereal targets. Singing: +1d6 thunder and an ally within 30 ft gets a d6 Inspiration. Thunder: +2d6 thunder and the target is pushed 10 ft. Herald\'s: allies within 30 ft of the target gain advantage on their next attack. Healing: instead of damage, the target regains the HP shown. Blight: 4d8 necrotic (Con save half).']
  ]],
  ['Flaws on the item', [
    ['Rusts / Rusty', 'Rusts|Rusty', 'Water got into the metal: -1 to attack rolls (or damage, as shown) until a smith cleans it.'],
    ['Corroded', '', 'Acid ate the surface: -1 to hit (or -2 AC on armour, as shown).'],
    ['Brittle', 'Brittle (Break on 1)', 'Fragile: the penalty shown, and if no penalty is shown, the item breaks on a natural 1.'],
    ['Shatters / Snaps / Splits', 'Shatters|Snaps|Splits|Shattered', 'The item breaks when stated (on a natural 1, or at once). A broken item does nothing until it is reforged. "Shattered" is a step that broke: the penalty shown, often "No Magic".'],
    ['Cracks / Cracked', 'Cracked Bell', 'A crack: the penalty shown, or the named power is lost ("Cracks (No Telepathy)").'],
    ['Warped / Bent / Buckles', 'Warps|Warped|Bent|Buckles', 'The shape is off: -1 to attack rolls (Buckles: -1 AC).'],
    ['Weakened, Withers, Pale, Dull', 'Weakened|Withers|Pale|Dull|Dull Bite|Thaws|Rigid|Leashed|Wakes|Clumped|Tarnished|Hollow|Hollowed|Rots|Aged|Tainted|Rejected|Too Gentle', 'All mean the magic went in weaker than planned: -1 damage (or the number shown).'],
    ['Exposed, Jinxed, Clashes, Gritty', 'Exposed|Jinxed|Clashes|Silted|Gritty|Smoky|Erratic|Feral|Lit', 'The item fights your aim: -1 to attack rolls (or as shown).'],
    ['Stiff / Too Heavy', 'Stiff|Too Heavy|Heavy (Range -10)', '-5 ft speed while you carry or wear it, or less range, as shown.'],
    ['Heavy (Str Req)', 'Heavy', 'Small creatures have disadvantage with it. "Str Req 15": without Strength 15, you have disadvantage on attacks (armour: -10 ft speed).'],
    ['Gaudy', '', 'Overdecorated: -2 AC, or it loses one enchant slot, as shown.'],
    ['Waterlogged', '', 'Swollen with water: range halved, or -1 damage, as shown.'],
    ['Grounded, Muffled, Dims, Doused', 'Grounded|Muffled|Dims|Doused|Mute|Neutralized|Scorched|Anchored|Clouded', 'One of the item\'s powers is switched off, named in the bracket: Grounded = no lightning, Muffled = no thunder, Dims = no light, Doused = no magic, Mute = no charm or inspire, Neutralized = no poison, Scorched = no regen, Anchored = no teleport (or no reach), Clouded = no bonus.'],
    ['Hums / Rattles / Loud', 'Hums|Rattles|Loud', 'It makes noise: no Stealth bonus, or disadvantage on Stealth, as shown.'],
    ['Unruly / Unstable', 'Unruly|Unstable', 'Unruly: -1 initiative (or disadvantage on initiative). Unstable: disadvantage on saving throws, as shown.'],
    ['Smoulders', '', 'It stays hot: you are vulnerable to fire while you hold or wear it.'],
    ['Loose / Slippery', 'Loose|Slippery', 'Loose: -1 AC. Slippery: you drop the weapon on a natural 1.'],
    ['Jams', 'Jams on Nat 1', 'On the natural roll shown, the weapon jams: it cannot attack until you spend an action clearing it.'],
    ['No Magic / Unravel', 'No Magic|Unravel', 'No Magic: the item works as a plain, non-magical item. Unravel: it loses one enchant slot.']
  ]],
  ['Backlash on the wielder', [
    ['Burned / Burns You', 'Burned|Burns You', 'You take the fire damage shown (1d6 Fire/t = at the start of each of your turns while holding it; otherwise once, when the step fails).'],
    ['Shocked, Frostbite, Grave Chill', 'Shocked|Frostbite|Grave Chill|Grave Rot|Arcane Backlash|Bleeds you', 'The smith or wielder takes the damage shown once, when the step goes wrong.'],
    ['Drain 1 HP/t', 'Drains 1 HP/turn', 'The item feeds on you: lose 1 HP at the start of each of your turns while attuned.'],
    ['Self-Poisoned / Spores', 'Self-Poisoned|Spores|Fever', 'You are poisoned (disadvantage on attacks and checks) for the time shown.'],
    ['Haunted, Possessed, Migraine', 'Haunted|Possessed|Migraine|Self-Doubt|Penance|Broken Oath|Burning Doubt', 'Disadvantage on the checks shown (Wisdom, Intelligence, Insight...) until a long rest unless a time is given.'],
    ['Night Terror', '', 'Frightened of the item for 1 hour and 2d6 psychic damage.'],
    ['Glare / Lost in Shadow', 'Glare|Lost in Shadow', 'Blinded for 1 round.'],
    ['Shrieks / Ringing Ears', 'Shrieks|Ringing Ears', 'Deafened for 1 round.'],
    ['Time Slip', '', 'You lose your next turn.'],
    ['Unlucky / Bad Luck', 'Unlucky|Bad Luck', 'A d20 roll of 1 or 2 counts as a natural 1 for the time shown (until a long rest if not), or disadvantage on your first save, as shown.'],
    ['Exhaust', 'Exhaust 1', 'Gain the levels of Exhaustion shown (each level: -2 to d20 rolls and -5 ft speed).'],
    ['Soul Nick', '', 'Your maximum HP drops by the amount shown until a long rest.'],
    ['Aged', 'Aged (you age', 'You age the number of years shown.'],
    ['The Void Looks Back', '', 'Disadvantage on saving throws for 1 hour.']
  ]]
];

function kwFlat() {
  var a = [];
  KW_GLOSS.forEach(function (g) { g[1].forEach(function (e) { a.push({ g: g[0], n: e[0], also: e[1], t: e[2] }); }); });
  return a;
}
function kwEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
// Body of the keyword codex, filtered by q. idPrefix keeps ids apart on each page.
function kwListHtml(q) {
  q = String(q || '').trim().toLowerCase();
  var all = kwFlat(), hit = all.filter(function (e) { return !q || (e.n + ' ' + e.also + ' ' + e.t + ' ' + e.g).toLowerCase().indexOf(q) >= 0; });
  if (!hit.length) return '<p class="hint">No keyword matches "' + kwEsc(q) + '". Ask the DM: it may be a standard D&D spell or rule.</p>';
  var h = '', last = '';
  hit.forEach(function (e) {
    if (e.g !== last) { h += '<h4 style="margin:14px 0 6px">' + kwEsc(e.g) + '</h4>'; last = e.g; }
    h += '<div class="kwe" style="padding:7px 10px;margin:0 0 5px;border-radius:8px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07)"><b style="color:#fde68a">' + kwEsc(e.n) + '</b>' +
      (e.also ? ' <small style="opacity:.6">' + kwEsc(e.also.split('|').slice(0, 6).join(' · ')) + '</small>' : '') +
      '<div style="margin-top:3px;line-height:1.45">' + kwEsc(e.t) + '</div></div>';
  });
  return h;
}
function kwCodexHtml(inputId, listId) {
  return '<p class="hint" style="margin-top:0">What the short ability words on forged items do at the table. Spell names (Fireball, Misty Step...) work as the spell in the Player\'s Handbook, once per day unless the item says otherwise.</p>' +
    '<input id="' + inputId + '" placeholder="Search: vorpal, keen, slow, rusts..." oninput="document.getElementById(\'' + listId + '\').innerHTML=kwListHtml(this.value)" style="width:100%;box-sizing:border-box;margin:0 0 6px;padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.35);color:inherit;font:inherit">' +
    '<div id="' + listId + '">' + kwListHtml('') + '</div>';
}
