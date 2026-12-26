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
    ['Siege Monster', 'Siege', 'Double damage to objects and structures (doors, walls, siege engines, constructs\' armor is not included).'],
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
    ['Magic Resist', 'Magic Resistance|Spellguard', 'Advantage on saving throws against spells and other magic. Spellguard (armor): the same, and spell attacks against you have disadvantage.'],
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
    ['Living Carapace', '', 'The armor heals itself and you: regain 1d4 HP at the start of each turn while below half HP, and you resist poison.'],
    ['Lucky Mail', '', 'Once per rest, one attack that hits you misses instead (50% chance if stated). Reroll any 1 once per day.'],
    ['Grave Plate', '', 'Creatures that attack you have disadvantage on saves against your powers. When you drop to 0 HP, everything within 10 ft takes 6d8 necrotic.'],
    ['Phase Silk', '', 'Cast Etherealness once per day, or Misty Step at will, as shown.'],
    ['Wildhide', '', 'The armor changes with you: it stays on when you Wild Shape or polymorph and keeps its AC bonus.'],
    ['Doom Heart', '', '+2d6 necrotic on hits, and cast Blight (or Bane) the number of times shown.'],
    ['Named arrows', 'Fated Arrow|Freezing Arrow|Phase Arrow|Ghost Arrow|Singing Arrow|Thunder Arrow|Herald\'s Arrow|Healing Arrow|Blight Arrow', 'Special shots, uses as shown (once per day if not). Fated: this shot automatically hits and crits. Freezing: +2d6 cold and the target is slowed. Phase and Ghost: ignore cover and walls, and can hit ethereal targets. Singing: +1d6 thunder and an ally within 30 ft gets a d6 Inspiration. Thunder: +2d6 thunder and the target is pushed 10 ft. Herald\'s: allies within 30 ft of the target gain advantage on their next attack. Healing: instead of damage, the target regains the HP shown. Blight: 4d8 necrotic (Con save half).']
  ]],
  ['Flaws on the item', [
    ['Rusts / Rusty', 'Rusts|Rusty', 'Water got into the metal: -1 to attack rolls (or damage, as shown) until a smith cleans it.'],
    ['Corroded', '', 'Acid ate the surface: -1 to hit (or -2 AC on armor, as shown).'],
    ['Brittle', 'Brittle (Break on 1)', 'Fragile: the penalty shown, and if no penalty is shown, the item breaks on a natural 1.'],
    ['Shatters / Snaps / Splits', 'Shatters|Snaps|Splits|Shattered', 'The item breaks when stated (on a natural 1, or at once). A broken item does nothing until it is reforged. "Shattered" is a step that broke: the penalty shown, often "No Magic".'],
    ['Cracks / Cracked', 'Cracked Bell', 'A crack: the penalty shown, or the named power is lost ("Cracks (No Telepathy)").'],
    ['Warped / Bent / Buckles', 'Warps|Warped|Bent|Buckles', 'The shape is off: -1 to attack rolls (Buckles: -1 AC).'],
    ['Weakened, Withers, Pale, Dull', 'Weakened|Withers|Pale|Dull|Dull Bite|Thaws|Rigid|Leashed|Wakes|Clumped|Tarnished|Hollow|Hollowed|Rots|Aged|Tainted|Rejected|Too Gentle', 'All mean the magic went in weaker than planned: -1 damage (or the number shown).'],
    ['Exposed, Jinxed, Clashes, Gritty', 'Exposed|Jinxed|Clashes|Silted|Gritty|Smoky|Erratic|Feral|Lit', 'The item fights your aim: -1 to attack rolls (or as shown).'],
    ['Stiff / Too Heavy', 'Stiff|Too Heavy|Heavy (Range -10)', '-5 ft speed while you carry or wear it, or less range, as shown.'],
    ['Heavy (Str Req)', 'Heavy', 'Small creatures have disadvantage with it. "Str Req 15": without Strength 15, you have disadvantage on attacks (armor: -10 ft speed).'],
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

// ---- Second pass: every remaining keyword found in the forge's item text ----
function kwAdd(group, entries) {
  var g = KW_GLOSS.filter(function (x) { return x[0] === group; })[0];
  if (!g) { g = [group, []]; KW_GLOSS.push(g); }
  entries.forEach(function (e) { g[1].push(e); });
}
kwAdd('How to read item text', [
  ['More short forms', 'Psy|Lgt|Psn|Ele|SA|Spd|Lvl|Atks|Imm|Imm Force|Imm Fire|Imm Necro|Darkvis|See Inv|Tele|Prot Evil|Prof|No Prof', 'Psy = psychic, Lgt = lightning, Psn = poison, Ele = elemental, SA = Sneak Attack damage, Spd = speed, Lvl = level, Atks = attacks, Imm = immune to, Darkvis = darkvision, See Inv = see invisible creatures, Tele = teleport, Prot Evil = Protection from Evil and Good, Prof = proficiency. "No Prof": you do not add your proficiency bonus with it.'],
  ['Rarity words', 'Common|Uncommon|Rare|Very Rare|Legendary|Artifact|Mythic|Masterwork|Enchanted|Standard|Mundane|Non-magical', 'The item\'s tier. Common to Artifact follow D&D rarity. Masterwork is a fine non-magical item (+1 to hit). Standard, Mundane and Non-magical mean no magic at all. "Artifact. +3 AC": the item counts as an artifact (it cannot be destroyed by normal means) and gives the bonus shown.'],
  ['Spells on an item', 'Cast|Spell Slot|No Slot|Cantrip|Random Cantrip|Recharge|without a slot|at will', 'A spell name with a use count ("Misty Step 1/d") casts that spell from the item with no spell slot, using your spell save DC and attack bonus (DC 15 and +7 if you have none). "At will" = no limit. "Random Cantrip": each dawn, roll a random cantrip the item knows that day. "Recharge" = regain the use on a d6 roll of 5-6 at the start of your turn.'],
  ['Spells cast this way', 'Concentration', 'Spells from an item still need concentration if the spell normally does. "+1 Concentration": +1 to Constitution saves to keep concentrating. "Adv Concentration": advantage on them.'],
  ['Seasons and places', 'Spring|Summer|Autumn|Winter|The Ashen Peaks|The Drowned Library|The Frozen Wastes', 'Region and season names are where a material came from or when a bonus is active. They are not powers.']
]);
kwAdd('Critical hits and killing blows', [
  ['Max Dmg', 'Max Dmg 1/turn|Perfect Form', 'Once per turn, when you hit, don\'t roll this weapon\'s damage dice: they count as their highest number.'],
  ['Min 2 Dmg dice', 'Min|Damage dice roll at least', 'Any damage die that rolls below the number shown counts as that number ("Min 2": a 1 counts as 2).'],
  ['Sneak (+1d6 Sneak, SA)', 'Sneak|SA|Silent Kill', 'Extra damage when you have advantage on the attack or an ally is next to the target (the Sneak Attack rule, once per turn). Silent Kill: the extra damage applies only while you are hidden.'],
  ['Ignore Res', 'Ignore Res/Imm|Ignores|Ignore cover/AC|Ignore immunity', 'The damage ignores resistance (and immunity, if shown). "Ignores +1 AC from shields": the target\'s shield bonus does not count. "Ignore cover": half and three-quarters cover give the target no bonus.'],
  ['Ignite', 'Ignite on crit', 'The target catches fire: 1d6 fire at the start of each of its turns until it or an ally uses an action to put it out.'],
  ['Hellfire', 'Hellfire Burn', 'The extra damage shown is half fire and half necrotic, so fire resistance only halves part of it.'],
  ['Garg Slayer', '', '+2d6 damage against giants and gargantuan creatures, and your shots ignore their resistance to non-magical damage.'],
  ['World Breaker', '', 'Double damage to objects and structures, and your critical hits against them destroy a 10-ft section outright.'],
  ['Heal on hit', 'Heal 1 HP on crit|Heal 1 on hit|Regain', 'You regain the HP shown when the condition happens (on a hit, a crit, a kill, below half HP, on a short rest).']
]);
kwAdd('Slowing, holding and moving enemies', [
  ['Shove / Pull', 'Shove|Pull|Shove 5ft|Pull 10ft', 'On a hit, move the target the distance shown away from you (Shove) or toward you (Pull). Huge and bigger creatures can make a Strength save (DC 15) to resist.'],
  ['Trample', 'Trample (Prone)|Trample Shot', 'On a hit, a creature your size or smaller is knocked prone.'],
  ['Black Hole / Gravity Well', 'Black Hole|Gravity Well', 'Creatures within 15 ft of the point are pulled 15 ft toward it, and have disadvantage on checks to escape a grapple or restraint while there. Gravity Well (arrow): the same around where the arrow lands, once per day.'],
  ['Target -1 AC / -1 save', 'Target -|Attackers -1|Attackers below', 'The creature you hit gets the penalty shown until the start of your next turn (or on its next save).'],
  ['Cold Aura', 'Cold Aura (Slow)', 'Enemies that start their turn within 10 ft of you are slowed (see Slowed) and take 1d6 cold.']
]);
kwAdd('Boons and powers', [
  ['Silent / Unheard', 'Silent|Unheard|Whisper Arrow|Silent footfalls', 'The item makes no sound. Silent: advantage on Stealth while it is sheathed. Unheard / Whisper Arrow: attacking with it does not reveal your position if you were hidden.'],
  ['No Stealth Disadv', 'No Disadv Stealth|No Disadv|No AC Disadv', 'Armor that normally gives disadvantage on Stealth (or another penalty shown) no longer does.'],
  ['Translucent', '', 'Half-see-through: +2 AC (as shown) and advantage on Stealth in dim light.'],
  ['Rainbow', 'Rainbow (All 5 Resist)|Rainbow light', 'Resist acid, cold, fire, lightning and thunder. "Rainbow light": sheds colored light 10 ft and gives advantage against illusions.'],
  ['Reflect', 'Reflect 1d8|Reflect 2d6', 'When a spell or magical attack damages you, the caster takes the damage shown (once per turn).'],
  ['Unbreakable / Indestructible', 'Unbreakable|Indestructible|Never rusts|No Disarm|Cannot be disarmed', 'The item cannot be broken, bent or rusted by normal means. No Disarm: nobody can make you drop it against your will.'],
  ['Damage Threshold', 'Damage Threshold 3', 'Ignore any single hit that deals less damage than the number shown; a hit that meets it deals full damage.'],
  ['Rekindles / Rebirth', 'Rekindles|Rebirth|Eternal Flame', 'When you drop to 0 HP, you instead regain hit points (Rekindles: half your max HP; Rebirth: all of them) and burst in flame (Rebirth adds a Fireball centered on you). Uses as shown.'],
  ['Regrows / Regrowth', 'Regrows|Regrowth|Regrows nicks|Regenerate', 'The item repairs its own damage overnight. "Repair 1/d": once a day it can undo a Brittle, Cracked or broken result.'],
  ['Ghost Touch', 'Hits Ethereal', 'The weapon hits incorporeal and ethereal creatures normally and ignores their resistance.'],
  ['Spirit Sight', 'See 30ft into the Ethereal|Sense Life|Beast Sense', 'See ghosts, spirits and the Ethereal Plane within 30 ft (Sense Life: sense living creatures within 30 ft through walls).'],
  ['Glide', 'Glide 30ft|Flight|Fly', 'Glide: when you fall, you drift 30 ft sideways for every 5 ft down and take no falling damage. Fly / Flight: a flying speed (the number shown, or equal to your speed).'],
  ['Lava Walk', '', 'You can walk on lava and burning ground without harm.'],
  ['Disengage Bonus', '', 'You can take the Disengage action as a bonus action.'],
  ['Parry Reaction', 'Parry', 'When a melee attack would hit you, use your reaction to add +3 to AC against it.'],
  ['Load Free / Load BA', 'Load Free|Load BA|Reload', 'Load Free: the weapon ignores the Loading property. Load BA: reloading it takes a bonus action.'],
  ['Seeker / Seeking Arrow', 'Seeker|Seeking Arrow|True Line|True Flight|Long Shot', 'Shots curve to their target: no disadvantage at long range, and they ignore half and three-quarters cover. Long Shot: long range doubles.'],
  ['Fear Aura / Dread Aura / Dragon Fear', 'Fear Aura|Dread Aura|Dragon Fear|Frightful Presence', 'Enemies within 30 ft who can see you make a Wisdom save (DC 15) or are frightened of you for 1 minute, repeating the save at the end of each turn. A creature that succeeds is immune for 24 hours.'],
  ['Silence Aura', 'Silence Aura 5ft|Silence Aura (10ft)', 'No sound in the radius around you: nobody in it can cast spells that need speech, and everyone in it is deafened.'],
  ['Poison Aura', 'Plague Aura', 'Enemies that start their turn within 10 ft of you take 1d6 poison (Con save DC 15 or also poisoned for the turn).'],
  ['Spend HP for slots', 'Spend HP|Blood Focus|Crimson Focus', 'Instead of a spell slot, lose 5 HP per spell level (1d8 back on a kill, as shown).'],
  ['Recall', '', 'Once per day, regain one expended 1st-level spell slot.'],
  ['Know Lies', 'Know if a target is lying|Know|Detect Lies', 'Once per day, ask a creature one question: you know whether its answer was a deliberate lie.'],
  ['Alpha / Pack', 'Alpha|Summon Dire Wolf', 'Beasts are friendly to you unless attacked. Alpha Soul summons a dire wolf ally once per day for 1 hour.'],
  ['Abyssal Rage', '', 'Once per day, as a bonus action, rage for 1 minute: +2 damage on melee hits and resistance to bludgeoning, piercing and slashing.'],
  ['Winter\'s Bite', '', 'Your hits deal +1d6 cold, and a creature that takes this cold damage cannot take reactions until its next turn.'],
  ['Wail', 'Wail Arrow', 'Once per day, a ghostly scream: creatures within 30 ft (or around the arrow) make a Wisdom save (DC 15) or take 3d6 psychic and are frightened until the end of their next turn.'],
  ['Laser Beam / Lightning Loop', 'Laser Beam|Lightning Loop', 'Laser Beam: once per day, a 60-ft line of light, 4d8 radiant (Dex save half). Lightning Loop: cast Shocking Grasp (or the lightning spell shown) for free once per turn.'],
  ['Inferno', 'Inferno: 2d6 Fire/t', 'Your hits set the target burning: 2d6 fire at the start of each of its turns until it uses an action to put it out.'],
  ['Storm Sphere / Earth Tremor / Tidal Wave', 'Storm Sphere|Earth Tremor|Tidal Wave|Tsunami|Sandstorm', 'These are D&D spells (Xanathar\'s Guide to Everything). Cast as shown with no slot. Sandstorm: a 20-ft-radius cloud for 1 minute; creatures in it are blinded and take 1d4 slashing at the start of their turns.'],
  ['Psychic Shot / Thoughtseeker', 'Psychic Shot|Thoughtseeker', 'Your shots deal psychic damage instead (Thoughtseeker: and ignore cover against creatures you can sense with telepathy).'],
  ['More named arrows', 'Sleep Arrow|Stun Arrow|Toxic Arrow|Burning Arrow|Fire Arrow|Lightning Arrow|Blinding Shot|Scatter Shot|Ghostflight|Explosion', 'Sleep: Wisdom save DC 15 or fall asleep for 1 minute (wakes if damaged). Stun: Con save DC 15 or stunned until the end of its next turn. Toxic: +2d6 poison and poisoned 1 minute (Con save ends). Burning / Fire: +2d6 fire and Ignite. Lightning: as the Lightning Arrow spell. Blinding: Con save DC 15 or blinded 1 round. Scatter: one attack roll against up to three creatures within 10 ft of each other. Ghostflight: the shot passes through walls up to 5 ft thick. Explosion: 3d6 fire in a 10-ft radius around the target (Dex save half).'],
  ['Armor powers', 'Mindshield|Spirit Ward|Ghost Ward|Dream Ward|Witness Ward|Winter Ward|Thunder Ward|Spellward|Bastion|Bulwark|Immovable|Mountain\'s Mantle|Shade Mantle|Shroud|Shroudmail|Hushmail|Whisper Mail|Tempest Mail|Furnace Plate|Rimeguard|Rime Shell|Wave Shell|Mercy Shell|Charmed Shell|Barkskin Heart|Chrono Heart|Throne Heart|Bound Heart|Adaptation|Psychic Reprisal', 'Mindshield: immune to charm and mind-reading. Spirit / Ghost Ward: resist necrotic, and undead attacks against you have disadvantage. Dream Ward: immune to sleep and nightmares, advantage on Wisdom saves. Witness Ward: you see through illusions within 10 ft. Winter Ward: immune to cold. Thunder Ward: resist thunder and lightning; melee attackers take 1d6 thunder. Spellward: advantage on saves against spells. Bastion / Bulwark: +1 AC, and you cannot be pushed or knocked prone. Immovable / Mountain\'s Mantle: you cannot be moved against your will and have advantage on Strength saves. Shade Mantle / Shroud / Shroudmail: advantage on Stealth, and once per day become invisible in dim light or darkness until you attack. Hushmail / Whisper Mail: no noise; cast Silence 3/d and you are invisible while you don\'t move (Hushmail). Tempest Mail: resist lightning; attackers that hit you in melee take 1d8 lightning. Furnace Plate: resist fire and cold; melee attackers take 1d6 fire. Rimeguard / Rime Shell: resist cold; melee attackers take 1d6 cold and lose 10 ft speed. Wave Shell: swim speed, breathe water, resist acid. Mercy Shell: cast Greater Restoration 1/d. Charmed Shell: once per day, make an attack that hits you miss. Barkskin Heart: your AC can\'t be lower than 16. Chrono Heart: cast Haste on yourself 1/d. Throne Heart: advantage on Persuasion and Intimidation; allies within 10 ft can\'t be frightened. Bound Heart: you know where your bonded ally is. Adaptation: you can breathe in any environment and ignore extreme heat and cold. Psychic Reprisal: a creature that hits you takes 1d8 psychic.']
]);
kwAdd('Flaws on the item', [
  ['Soft, Muted, Quenched, Chilled', 'Soft|Too Soft|Muted|Quenched|Chilled|Rusted|Rusting|Bleaches|Dries Out|Meltwater|Unravels|Bound|Withered|Weak|Flaking|Erodes|Ages|Yellows|Dented', 'The magic went in weaker than planned: -1 damage (or -1 AC on armor, or the number shown). "Weak: Vuln Acid": the item is easily eaten by acid.'],
  ['Recoils, Flickers, Sour Note, Spalls', 'Recoils|Flickers|Sour Note|Spalls|Sweats|Profaned|Torn|Tangled|Clumsy|Shakes|Splinters|Dead Wood|Muddled', 'The item fights your aim: -1 to attack rolls (or the number shown). Dead Wood (No Magic): plain wood, no magic.'],
  ['Rejects You', 'Angry Spirit|Rejects Bonds', 'Rejects You: disadvantage on attack rolls with it until it accepts you (the DM decides, usually after a deed it approves of). Angry Spirit: on a natural 1 the item\'s spirit attacks you instead (take the weapon\'s damage). Rejects Bonds: it cannot form item bonds or kindred resonance.'],
  ['Cursed', 'Cursed (Disadv Saves)|Cursed Gold|Jinx', 'Disadvantage on saving throws (or on your first save each day, for Jinx) while you are attuned. You cannot end the attunement until the curse is removed (Remove Curse).'],
  ['Corrupted', 'Corrupted (Necrotic only)', 'The item\'s extra damage all turns necrotic, or -1 AC on armor, as shown.'],
  ['Flammable', 'Flammable (Vuln Fire)|Smoldering', 'The item can catch fire: you are vulnerable to fire while you hold or wear it.'],
  ['Weeps, Creaks, Revealed, Bald', 'Weeps|Creaks|Revealed|Bald|Musky|Rust', 'It gives you away: disadvantage on Stealth (Bald: no Stealth bonus, or -30 range on a bow, as shown). Rust: -1 AC (or disadvantage, as shown).'],
  ['Restless / Numb', 'Restless|Numb|Nightmares', '-1 initiative, or disadvantage on Wisdom, as shown. Nightmares: you get no benefit from a long rest\'s dreams; disadvantage on Wisdom checks and saves.'],
  ['Dulls, Snuffed, Solidifies, Shorted', 'Dulls|Snuffed|Solidifies|Fades|Shorted|Dried|Melt|Evaporated|Banished|Lifeless|Smudged|Blank', 'One of the item\'s powers is switched off, named in the bracket: Dulls = no light, Snuffed = no resistance, Solidifies = no bonus, Fades = no reroll, Shorted = no magic, Dried = all material properties lost, Melt = no cold, and so on. With no bracket, the item gives nothing from that step.'],
  ['Jammed / Drop', 'Jammed|Drop|Drop weapon|Drop on 1|Breaks|Breaks Crit|Broken|Broken Scrap|Molten Slag', 'Jammed: disadvantage on your first attack each fight (or on reloading). Drop: on a natural 1 you drop it. Breaks (Cosmetic): looks broken but works. Breaks Crit: your critical hits count as normal hits. Broken Scrap / Molten Slag: the forging failed completely; the item is useless.'],
  ['Pretender / Haughty / Greedy', 'Pretender|Haughty|Greedy|Stern|Dour|Distant|Hungry|Madness', 'Personality quirks of the item. Pretender: disadvantage on Persuasion. Madness: the DM can impose one short-term madness when it awakens. The rest are roleplay only, with no rule effect.'],
  ['Overgrowth', 'Overgrowth: -5ft Speed', 'Plants grow on it: -5 ft speed.'],
  ['Consumed', 'Consumed. 1d4 Necro/t|Consumed (Necro Dmg)', 'The item eats at you: 1d4 necrotic at the start of each of your turns while attuned.']
]);
kwAdd('Backlash on the wielder', [
  ['Sandblind / Seized / Undertow', 'Sandblind|Seized|Undertow|Tangled: Restrained|Discord', 'Sandblind: blinded 1 round. Seized / Tangled: restrained 1 round. Undertow: knocked prone (and takes the damage shown). Discord: deafened 1 round.'],
  ['Torn / Bruised', 'Torn: 1d6 to you|Bruised: 1d6 to you|Lose 1d4 HP/t|Lose 1d4 Int', 'You take the damage shown once, or each turn if it says /t. "Lose 1d4 Int": your Intelligence drops by 1d4 until a long rest.'],
  ['Brain Damage', '', 'You lose 1d4 Intelligence permanently (Greater Restoration restores it).'],
  ['Black String', '', 'One level of Exhaustion that does not go away with a long rest until the string is cut (Remove Curse).'],
  ['No Heal / Withered', 'No Heal|Withered|No healing', 'You cannot regain hit points while attuned (Withered: also your max HP drops by 10 until the curse ends).'],
  ['Rand Tele / Tele Miss', 'Rand Tele|Tele Miss', 'Rand Tele: on a natural 1 you teleport 1d6 x 10 ft in a random direction. Tele Miss: when you miss, you teleport 5 ft in a random direction.']
]);

kwAdd('Boons and powers', [
  ['Shadow Walk', 'Shadow Walk 1/d|Shadow Plane Walker', 'Once per day, as a bonus action, step into any shadow and out of another area of dim light or darkness you can see within 120 ft. You are invisible until the start of your next turn.']
]);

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
  return '<p class="hint" style="margin-top:0">What the short ability words on forged items do at the table. Spells on items are forge spells, made from the method, essence or fusion that gave them; look each one up under ✦ Forge spells. They work once per day unless the item says otherwise.</p>' +
    '<input id="' + inputId + '" placeholder="Search: vorpal, keen, slow, rusts..." oninput="document.getElementById(\'' + listId + '\').innerHTML=kwListHtml(this.value)" style="width:100%;box-sizing:border-box;margin:0 0 6px;padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.35);color:inherit;font:inherit">' +
    '<div id="' + listId + '">' + kwListHtml('') + '</div>';
}

// ---- Spells and spell-like powers named on items (summaries; full text in the Player's Handbook) ----
var KW_SPELLS = {
  'Absorb Elements': 'Reaction when you take acid, cold, fire, lightning or thunder damage: resist that type until your next turn, and your next melee hit deals +1d6 of it.',
  'Aid': 'Up to three creatures gain 5 to their current and maximum HP for 8 hours.',
  'Animate Dead': 'Raise a skeleton or zombie from a corpse or bones; it obeys you for 24 hours.',
  'Antimagic Field': 'A 10-ft sphere around you for up to 1 hour where spells and magic items stop working.',
  'Armor of Agathys': 'Gain 5 temporary HP for 1 hour; while you have them, a creature that hits you in melee takes 5 cold.',
  'Augury': 'Ask about a plan in the next 30 minutes: the DM answers Weal, Woe, Weal and woe, or Indifference.',
  'Banishing Smite': 'On a hit, +5d10 force; if that leaves the target at 50 HP or fewer, it is banished (as Banishment) for up to 1 minute.',
  'Banishment': 'Charisma save or the target is sent to a harmless demiplane (or its home plane) for up to 1 minute; if it lasts the full minute, an outsider does not come back.',
  'Bane': 'Up to three creatures (Cha save) subtract 1d4 from attack rolls and saves for up to 1 minute.',
  'Barkskin': 'Your AC cannot be lower than 17 (16 in older rules) for up to 1 hour.',
  'Bestow Curse': 'On touch, Wisdom save or the target is cursed for up to 1 minute: disadvantage on one ability, or wastes turns, or takes +1d8 necrotic from you.',
  'Bless': 'Up to three creatures add 1d4 to attack rolls and saves for up to 1 minute.',
  'Blight': 'One creature makes a Con save: 8d8 necrotic, half on a success. Plants fail automatically.',
  'Blindness': 'Con save or the target is blinded for up to 1 minute (it repeats the save each turn).',
  'Blinding Smite': 'On a hit, +3d8 radiant and the target is blinded (Con save each turn ends it).',
  'Blindsight': 'You perceive everything within the range shown without sight, including invisible creatures, in darkness, without seeing them.',
  'Blink': 'For 1 minute, roll a d6 at the end of each turn: on 4-6 you vanish to the Ethereal Plane until your next turn.',
  'Blur': 'Attackers have disadvantage against you for up to 1 minute unless they can see invisible creatures.',
  'Burning Hands': '15-ft cone: 3d6 fire, Dex save for half.',
  'Call Lightning': 'For up to 10 minutes, each action calls a bolt into a 5-ft area within 120 ft: 3d10 lightning, Dex save half.',
  'Calm Emotions': 'Creatures in a 20-ft sphere (Cha save) stop being charmed or frightened, or stop being hostile, for up to 1 minute.',
  'Chain Lightning': 'A bolt hits one target and jumps to three more: 10d8 lightning each, Dex save half.',
  'Chaos Bolt': 'Ranged spell attack: 2d8 + 1d6 damage of a random type; if the two d8s match, it leaps to another creature.',
  'Charm Person': 'Wisdom save or a humanoid is charmed by you (friendly) for 1 hour or until you or allies harm it.',
  'Chill Touch': 'Necrotic attack; the target cannot regain HP until your next turn.',
  'Circle of Death': '60-ft-radius sphere: 8d8 necrotic, Con save half.',
  'Clone': 'Grows a body that your soul moves into when you die.',
  'Cloudkill': '20-ft poison cloud for up to 10 minutes that drifts 10 ft a turn: 5d8 poison, Con save half.',
  'Color Spray': 'Creatures in a 15-ft cone (Con save) are blinded until the end of your next turn.',
  'Command': 'One word (Approach, Drop, Flee, Grovel, Halt): Wisdom save or the target obeys on its next turn.',
  'Commune': 'Ask your deity up to three yes-or-no questions.',
  'Commune with Nature': 'Learn facts about the land within 3 miles (terrain, water, creatures, plants).',
  'Comprehend Languages': 'Understand any spoken or written language for 1 hour.',
  'Cone of Cold': '60-ft cone: 8d8 cold, Con save half.',
  'Confusion': 'Creatures in a 10-ft sphere (Wis save) act randomly for up to 1 minute.',
  'Conjure Animals': 'Summon spirit beasts (a pack of animals) that fight with you for up to 10 minutes.',
  'Conjure Woodland Beings': 'Summon fey spirits that fight with you for up to 10 minutes.',
  'Contagion': 'On touch, the target is poisoned and makes Con saves; after three fails it catches a magical disease for 7 days.',
  'Control Water': 'Raise, part, redirect or whirlpool water in a 100-ft cube for up to 10 minutes.',
  'Control Weather': 'Change the weather within 5 miles over the next hours.',
  'Counterspell': 'Reaction when a creature within 60 ft casts a spell: it makes a Con save or the spell fails.',
  'Crown of Madness': 'Wisdom save or a humanoid is charmed and must attack a creature you choose each turn.',
  'Cure Wounds': 'Touch: a creature regains 2d8 + your spellcasting modifier HP (1d8 + mod in older rules).',
  'Dancing Lights': 'Up to four floating lights you can move for 1 minute.',
  'Darkness': '15-ft sphere of magical darkness for up to 10 minutes; darkvision cannot see through it.',
  'Darkvision': 'See in darkness within the range shown as if it were dim light.',
  'Daylight': '60-ft sphere of bright light for 1 hour; it dispels magical darkness it overlaps.',
  'Death Ward': 'The first time the creature would drop to 0 HP in 8 hours, it drops to 1 instead.',
  'Detect Magic': 'Sense magic within 30 ft and see its aura for up to 10 minutes.',
  'Detect Thoughts': 'Read surface thoughts of creatures within 30 ft for up to 1 minute; probe deeper with a Wis save.',
  'Dimension Door': 'Teleport yourself (and one willing creature) up to 500 ft.',
  'Disguise Self': 'Look like another humanoid for 1 hour.',
  'Dispel Magic': 'End one spell on a creature, object or area (automatic up to 3rd level, a check for higher).',
  'Divine Favor': 'Your weapon hits deal +1d4 radiant for 1 minute.',
  'Divination': 'Ask one question about something in the next 7 days and get a truthful (if cryptic) answer.',
  'Dominate Beast': 'Wisdom save or a beast is charmed and obeys your commands for up to 1 minute.',
  'Dominate Monster': 'Wisdom save or any creature is charmed and obeys your commands for up to 1 hour.',
  'Dominate Person': 'Wisdom save or a humanoid is charmed and obeys your commands for up to 1 minute.',
  "Dragon's Breath": 'For up to 1 minute, a creature can use its action to breathe a 15-ft cone of the chosen element: 3d6, Dex save half.',
  'Dream': 'Enter a sleeping creature\'s dreams to talk with it (or give it a nightmare that ruins its rest).',
  'Dust Devil': 'A 5-ft whirlwind for up to 1 minute: 1d8 bludgeoning and pushed 10 ft (Str save).',
  'Earth Tremor': 'Creatures within 10 ft: 1d6 bludgeoning and knocked prone (Dex save negates); the ground becomes difficult terrain.',
  'Earthquake': 'A 100-ft-radius quake for up to 1 minute: creatures may fall prone, structures crack and collapse, fissures open.',
  'Eldritch Blast': 'Ranged spell attack: 1d10 force (more beams at higher level).',
  'Elemental Weapon': 'A weapon gains +1 to hit and +1d4 damage of a chosen element for up to 1 hour.',
  'Enhance Ability': 'Advantage on checks with one ability for up to 1 hour.',
  'Enlarge': 'A creature doubles in size for up to 1 minute: advantage on Strength checks and saves, +1d4 weapon damage.',
  'Ensnaring Strike': 'On a hit, Strength save or thorny vines restrain the target and deal 1d6 piercing each turn.',
  'Entangle': '20-ft square of grasping plants: Strength save or restrained for up to 1 minute.',
  'Erupting Earth': '20-ft cube: 3d12 bludgeoning, Dex save half; the area becomes difficult terrain.',
  'Etherealness': 'Step onto the Ethereal Plane for up to 8 hours: you can move through walls and objects, see and hear the normal world in grey, and nothing there can see or touch you (and you can\'t affect it) until you return.',
  'Faerie Fire': 'Creatures in a 20-ft cube (Dex save) glow for up to 1 minute: attacks against them have advantage and they can\'t be invisible.',
  'False Life': 'Gain 2d4 + 4 temporary HP for 1 hour.',
  'Fear': 'Creatures in a 30-ft cone (Wis save) drop what they hold and are frightened, fleeing you, for up to 1 minute.',
  'Feather Fall': 'Up to five falling creatures fall slowly (60 ft a round) and take no falling damage.',
  'Feeblemind': '4d6 psychic and Int save or the target\'s Int and Cha become 1 until cured.',
  'Finger of Death': '7d8 + 30 necrotic, Con save half; a humanoid killed rises as your zombie.',
  'Fire Bolt': 'Ranged spell attack: 1d10 fire (more at higher level).',
  'Fire Shield': 'For 10 minutes, resist cold or fire, and a creature within 5 ft that hits you in melee takes 2d8 fire or cold.',
  'Fire Storm': 'Ten 10-ft cubes of fire: 7d10 fire, Dex save half.',
  'Fireball': '20-ft-radius explosion within 150 ft: 8d6 fire, Dex save half.',
  'Flame Strike': '10-ft-radius column: 5d6 fire + 5d6 radiant, Dex save half.',
  'Fly': 'A creature gains a 60-ft flying speed for up to 10 minutes.',
  'Fog Cloud': '20-ft sphere of heavy fog for up to 1 hour (heavily obscured).',
  'Forcecage': 'An invisible cage of force traps creatures for 1 hour; no save, and they can\'t teleport out without a Cha save.',
  'Foresight': 'For 8 hours: advantage on attacks, checks and saves, and attackers have disadvantage against you.',
  'Freedom of Movement': 'For 1 hour: difficult terrain does not slow you, and you can\'t be paralyzed or restrained by magic; escaping grapples costs 5 ft.',
  'Freezing Sphere': '60-ft-radius burst: 10d6 cold, Con save half; it can freeze water.',
  'Gate': 'Open a portal to another plane, or summon a named creature through it.',
  'Globe of Invulnerability': '10-ft barrier around you for up to 1 minute: spells of 5th level or lower cast from outside can\'t affect anything inside.',
  'Globe of Protection': 'A smaller globe: spells of 3rd level or lower from outside can\'t affect anything inside (a forge version of Globe of Invulnerability).',
  'Glyph of Warding': 'Inscribe a trap rune that triggers a stored spell or a 5d8 explosion.',
  'Goodberry': 'Ten berries; each heals 1 HP and feeds a creature for a day.',
  'Greater Restoration': 'End one effect: a level of exhaustion, charm, petrification, a curse, an ability or max HP reduction.',
  'Guidance': 'The creature adds 1d4 to one ability check.',
  'Guiding Bolt': 'Ranged spell attack: 4d6 radiant, and the next attack against the target has advantage.',
  'Gust of Wind': 'A 60-ft line of wind for up to 1 minute: Str save or pushed 15 ft; it disperses gas and fog.',
  'Harm': '14d6 necrotic and max HP reduced by the same, Con save half (it can\'t drop the target below 1 HP max).',
  'Haste': 'One creature for up to 1 minute: double speed, +2 AC, advantage on Dex saves, and one extra limited action (one attack, Dash, Disengage, Hide or Use an Object) each turn. When it ends, the creature loses its next turn.',
  'Heal': 'A creature regains 70 HP and is cured of blindness, deafness and diseases.',
  'Healing Word': 'Bonus action at range: a creature regains 2d4 + your spellcasting modifier HP.',
  'Hellish Rebuke': 'Reaction when damaged: the attacker takes 2d10 fire, Dex save half.',
  'Heroism': 'For up to 1 minute: immune to being frightened and gain temporary HP equal to your spellcasting modifier each turn.',
  'Hex': 'Bonus action curse: +1d6 necrotic on your hits against the target and disadvantage on one of its ability checks.',
  'Hold Monster': 'Wisdom save or any creature is paralyzed for up to 1 minute (it repeats the save each turn).',
  'Hold Person': 'Wisdom save or a humanoid is paralyzed for up to 1 minute (it repeats the save each turn).',
  'Holy Aura': 'For up to 1 minute, allies within 30 ft have advantage on saves and attackers have disadvantage against them; fiends and undead that hit them are blinded.',
  'Hunger of Hadar': '20-ft sphere of freezing darkness for up to 1 minute: 2d6 cold at the start of a turn, 2d6 acid at the end (Dex save).',
  "Hunter's Mark": 'Bonus action: your weapon hits deal +1d6 to the marked creature and you have advantage on checks to find it; move the mark when it dies.',
  'Hypnotic Pattern': 'Creatures in a 30-ft cube (Wis save) are charmed and incapacitated, speed 0, for up to 1 minute or until damaged or shaken awake.',
  'Ice Knife': 'Ranged spell attack: 1d10 piercing, then it bursts: 2d6 cold to everything within 5 ft (Dex save).',
  'Ice Storm': '20-ft-radius cylinder: 2d10 bludgeoning + 4d6 cold, Dex save half; difficult terrain until your next turn.',
  'Identify': 'Learn a magic item\'s properties, how to use it, and spells affecting a creature or object.',
  'Inflict Wounds': 'Necrotic touch: 2d10 necrotic, Con save half (3d10 as an attack in older rules).',
  'Invisibility': 'A creature becomes invisible for up to 1 hour, until it attacks, deals damage or casts a spell.',
  'Jump': 'A creature\'s jump distance triples for 1 minute.',
  'Legend Lore': 'Learn significant lore about a named person, place or object.',
  'Lesser Restoration': 'End blinded, deafened, paralyzed or poisoned on a creature.',
  'Levitate': 'A creature or object rises up to 20 ft and floats for up to 10 minutes (Con save for an unwilling target).',
  'Light': 'An object sheds bright light 20 ft for 1 hour.',
  'Lightning Arrow': 'Your next ranged weapon attack turns to lightning: 4d8 lightning on the target (half on a miss) and 2d8 to everything within 10 ft (Dex save).',
  'Lightning Bolt': '100-ft line: 8d6 lightning, Dex save half.',
  'Locate Creature': 'Sense the direction to a creature you know, within 1,000 ft, for up to 1 hour.',
  'Mage Armor': 'An unarmored creature\'s AC becomes 13 + Dex modifier for 8 hours.',
  'Mage Hand': 'A floating spectral hand that can lift up to 10 lb within 30 ft.',
  'Magic Missile': 'Three darts that always hit, 1d4 + 1 force each.',
  'Magic Weapon': 'A non-magical weapon becomes +1 for up to 1 hour.',
  'Mass Cure Wounds': 'Up to six creatures in a 30-ft sphere regain 5d8 + your spellcasting modifier HP.',
  'Mass Heal': 'Restore up to 700 HP split among creatures you choose, and cure blindness, deafness and diseases.',
  'Mass Healing Word': 'Bonus action: up to six creatures regain 2d4 + your spellcasting modifier HP.',
  'Mass Suggestion': 'Up to twelve creatures (Wis save) follow a reasonable suggestion for 24 hours.',
  'Mending': 'Repair a single break or tear in an object.',
  'Message': 'Whisper a message to a creature within 120 ft, who can reply.',
  'Meteor Swarm': 'Four 40-ft-radius blasts: 20d6 fire + 20d6 bludgeoning each, Dex save half.',
  'Mind Blank': 'For 24 hours: immune to psychic damage, to charm, and to reading thoughts or divination.',
  'Minor Illusion': 'Create a sound or a still image for 1 minute.',
  'Mirror Image': 'Three illusory duplicates: each attack that would hit you may hit a duplicate instead (destroying it).',
  'Mislead': 'You turn invisible and an illusory double of you appears that you can control for up to 1 hour.',
  'Modify Memory': 'Wisdom save or you rewrite up to 10 minutes of a creature\'s memory.',
  'Moonbeam': '5-ft-radius beam for up to 1 minute: 2d10 radiant, Con save half; shapechangers revert.',
  'Pass Without Trace': 'You and allies within 30 ft get +10 to Stealth and leave no tracks for up to 1 hour.',
  'Passwall': 'Open a tunnel through a wall up to 20 ft deep for 1 hour.',
  'Phantasmal Force': 'Int save or the target sees an illusion that can deal 1d8 psychic each turn, for up to 1 minute.',
  'Phantasmal Killer': 'Wis save or the target is frightened and takes 4d10 psychic each turn, for up to 1 minute.',
  'Plane Shift': 'Travel with up to eight creatures to another plane, or banish one creature there (Cha save).',
  'Plant Growth': 'Plants in a 100-ft radius become overgrown (difficult terrain costing 4 ft per foot), or enrich land for a year.',
  'Poison Spray': 'Ranged attack or Con save: 1d12 poison.',
  'Polymorph': 'Wisdom save or a creature turns into a beast for up to 1 hour.',
  'Power Word Kill': 'A creature with 100 HP or fewer dies (no save).',
  'Power Word Stun': 'A creature with 150 HP or fewer is stunned (it repeats a Con save each turn).',
  'Prestidigitation': 'Minor magical tricks: clean, light a candle, chill or warm food, make a small mark.',
  'Prismatic Spray': '60-ft cone of eight rays: each creature is hit by a random color (fire, acid, lightning, poison, cold, restrained-to-petrified, blinded, or banished), 12d6 for the damaging ones, Dex save half.',
  'Protection from Evil': 'For up to 10 minutes, aberrations, celestials, elementals, fey, fiends and undead have disadvantage to attack the creature and can\'t charm, frighten or possess it.',
  'Protection from Evil and Good': 'For up to 10 minutes, aberrations, celestials, elementals, fey, fiends and undead have disadvantage to attack the creature and can\'t charm, frighten or possess it.',
  'Raise Dead': 'Return a creature dead up to 10 days to life with 1 HP.',
  'Ray of Frost': 'Ranged spell attack: 1d8 cold and -10 ft speed.',
  'Ray of Sickness': 'Ranged spell attack: 2d8 poison and Con save or poisoned until your next turn.',
  'Regeneration': 'For 1 hour, regain 1 HP every turn, and severed limbs grow back.',
  'Resistance': 'The creature adds 1d4 to one saving throw (or resists one damage type, in newer rules).',
  'Resurrection': 'Return a creature dead up to a century to life with full HP.',
  'Revivify': 'Touch a creature that died in the last minute: it returns to life with 1 HP.',
  'Reverse Gravity': 'Gravity flips in a 50-ft-radius cylinder for up to 1 minute; everything falls upward.',
  'Sacred Flame': 'Dex save or 1d8 radiant (more at higher level); cover does not help.',
  'Sanctuary': 'For 1 minute, a creature attacking the warded creature must make a Wisdom save or choose another target; ends if the warded creature attacks.',
  'Scrying': 'See and hear a creature or place on the same plane for up to 10 minutes (Wis save for creatures).',
  'Searing Smite': 'On a hit, +1d6 fire and the target burns for 1d6 each turn until a Con save.',
  'See Invisibility': 'See invisible creatures and the Ethereal Plane for 1 hour.',
  'Sending': 'Send a 25-word message to a creature you know anywhere on the plane; it can reply.',
  'Shadow Blade': 'A sword of shadow for up to 1 minute: 2d8 psychic, Finesse, Light, Thrown, advantage on attacks in dim light or darkness.',
  'Shape Water': 'Move, shape, color or freeze a small amount of water.',
  'Shapechange': 'Turn into any creature you have seen (CR up to your level) for up to 1 hour, and change form again as an action.',
  'Shatter': '10-ft-radius burst of sound: 3d8 thunder, Con save half (constructs have disadvantage).',
  'Shield': 'Reaction when hit: +5 AC until your next turn, and Magic Missile can\'t hurt you.',
  'Shield of Faith': '+2 AC for up to 10 minutes.',
  'Shocking Grasp': 'Melee spell attack: 1d8 lightning, the target can\'t take reactions; advantage against metal armor.',
  'Silence': '20-ft sphere of total silence for up to 10 minutes: no sound, no spells with spoken parts, everyone inside is deafened.',
  'Simulacrum': 'Create an obedient duplicate of a creature with half its HP.',
  'Sleep': 'Creatures in a 5-ft sphere (Wis save) fall unconscious for up to 1 minute (older rules: 5d8 HP of creatures fall asleep).',
  'Slow': 'Up to six creatures (Wis save) for up to 1 minute: half speed, -2 AC and Dex saves, no reactions, only an action or a bonus action, and only one attack.',
  'Spare the Dying': 'A dying creature becomes stable.',
  'Speak with Animals': 'Talk with beasts for 10 minutes.',
  'Speak with Dead': 'Ask a corpse up to five questions.',
  'Speak with Plants': 'Talk with plants for 10 minutes; they can also move to help or hinder.',
  'Spell Turning': 'Spells that target only you are reflected back at the caster (a forge power).',
  'Spider Climb': 'Climb walls and ceilings with your hands free for up to 1 hour.',
  'Spirit Guardians': 'For up to 10 minutes, spirits fill 15 ft around you: enemies there have half speed and take 3d8 radiant or necrotic each turn (Wis save half).',
  'Spirit Shroud': 'For up to 1 minute, your hits deal +1d8 radiant, necrotic or cold, and creatures you damage can\'t regain HP.',
  'Spiritual Weapon': 'A floating weapon you attack with as a bonus action: 1d8 + spellcasting modifier force.',
  'Staggering Smite': 'On a hit, +4d6 psychic and Wis save or the target can\'t take reactions and has disadvantage on its next attacks.',
  'Stoneskin': 'Resist bludgeoning, piercing and slashing for up to 1 hour.',
  'Storm Sphere': '20-ft sphere of storm for up to 1 minute: 2d6 bludgeoning to creatures inside, and you can throw 4d6 lightning bolts from it.',
  'Suggestion': 'Wisdom save or a creature follows a reasonable course of action you suggest for up to 8 hours.',
  'Sunbeam': 'For up to 1 minute, a 60-ft line of sunlight each action: 6d8 radiant and blinded, Con save half and not blinded.',
  'Sunburst': '60-ft-radius burst of sunlight: 12d6 radiant and blinded for 1 minute, Con save half and not blinded.',
  'Synaptic Static': '20-ft sphere: 8d6 psychic (Int save half); those who fail subtract 1d6 from attacks and checks for 1 minute.',
  'Telekinesis': 'Move creatures (Str contest) or objects up to 1,000 lb with your mind for up to 10 minutes.',
  'Teleport': 'Teleport yourself and up to eight others to a place you know, anywhere on the plane.',
  'Thaumaturgy': 'Minor wonders: booming voice, flickering flames, tremors, slamming doors.',
  'Thunderclap': 'Everything within 5 ft: 1d6 thunder, Con save negates.',
  'Thunderous Smite': 'On a hit, +2d6 thunder and Str save or pushed 10 ft and knocked prone.',
  'Thunderwave': '15-ft cube: 2d8 thunder and pushed 10 ft, Con save half and not pushed.',
  'Tidal Wave': '30-ft-long wave: 4d8 bludgeoning and knocked prone, Dex save half and not prone.',
  'Time Stop': 'You take 1d4 + 1 extra turns in a row; it ends early if you affect another creature.',
  'Toll the Dead': 'Wis save or 1d8 necrotic (1d12 if the target is already hurt).',
  'Tongues': 'A creature understands and speaks every language for 1 hour.',
  'Tree Stride': 'Step into one tree and out of another of the same kind within 500 ft, for up to 1 minute.',
  'Tremorsense': 'Sense creatures that touch the ground within the range shown, even without seeing them.',
  'True Polymorph': 'Turn a creature or object into another creature or object; it can become permanent.',
  'True Seeing': 'For 1 hour: truesight to 120 ft (see invisible things, through illusions and shapechanges, into the Ethereal Plane).',
  'True Strike': 'Your next weapon attack uses your spellcasting ability and can deal radiant damage (older rules: advantage on your next attack).',
  'Truesight': 'See in normal and magical darkness, see invisible creatures, see through illusions and the true form of shapechangers, and see into the Ethereal Plane, within the range shown.',
  'Tsunami': 'A 300-ft wall of water for up to 6 rounds: 6d10 bludgeoning, Str save half, that sweeps creatures along.',
  'Turn Undead': 'Undead within 30 ft (Wis save) are frightened and flee you for 1 minute or until damaged.',
  'Vampiric Touch': 'For up to 1 minute, melee spell attacks deal 3d6 necrotic and you regain half the damage dealt.',
  'Vicious Mockery': 'Wis save or 1d6 psychic and disadvantage on its next attack (more at higher level).',
  'Wall of Fire': 'A 60-ft wall of flame for up to 1 minute: 5d8 fire to creatures that enter or end their turn near its hot side (Dex save half).',
  'Wall of Force': 'An invisible, unbreakable wall or dome for up to 10 minutes.',
  'Wall of Ice': 'A wall of ice for up to 10 minutes: 10d6 cold when it appears, then freezing air beyond it.',
  'Wall of Stone': 'A permanent stone wall if you concentrate for 10 minutes.',
  'Wall of Thorns': 'A wall of thorns for up to 10 minutes: 7d8 piercing to creatures that enter, and difficult terrain.',
  'Wall of Water': 'A wall of water for up to 10 minutes: difficult terrain, ranged attacks through it have disadvantage, fire damage through it is halved.',
  'Water Breathing': 'Up to ten creatures can breathe underwater for 24 hours.',
  'Water Walk': 'Up to ten creatures can walk on water and other liquids for 1 hour.',
  'Watery Sphere': '10-ft ball of water for up to 1 minute: Str save or restrained inside it, and you can roll it around.',
  'Web': '20-ft cube of webs for up to 1 hour: Dex save or restrained; difficult terrain.',
  'Wild Shape': 'Turn into a beast (as a druid\'s Wild Shape) for the time shown.',
  'Wish': 'Duplicate any spell of 8th level or lower, or ask the DM for something greater (with risk).',
  'Word of Recall': 'Teleport yourself and up to five others to a sanctuary you prepared.',
  'Zone of Truth': '15-ft-radius sphere for 10 minutes: creatures inside (Cha save) can\'t lie deliberately.'
};
(function () {
  var es = Object.keys(KW_SPELLS).sort().map(function (k) { return [k, '', KW_SPELLS[k]]; });
  // Items now cast forge spells (tools/forgespells.js); the D&D spell glossary stays for lookups but is not listed.
  if (typeof window !== 'undefined' && window.KW_DND_SPELLS) KW_GLOSS.push(['Spells cast by items', es]);
})();

// ---- Third pass: named powers that appear on items with no explanation ----
(function () {
  var S = {
    'Misty Step': 'Bonus action: teleport up to 30 ft to a space you can see. "At will" = as often as you like; "BA" = it is a bonus action.',
    'Disintegrate': 'A green ray: Dex save or 10d6 + 40 force; a creature reduced to 0 HP turns to dust. It destroys force walls and large objects.',
    'Witch Bolt': 'Ranged spell attack: 2d12 lightning (1d12 in older rules), and each later turn you can deal 1d12 again as a bonus action while it stays in range.',
    'Dissonant Whispers': 'Wis save or 3d6 psychic and the target must use its reaction to move away from you (half damage on a success, no movement).',
    "Otto's Dance": "Otto's Irresistible Dance: a creature dances for up to 1 minute: it can't move, attacks against it have advantage and its attacks and Dex saves have disadvantage (Wis save each turn ends it).",
    'Weird': 'Creatures in a 30-ft sphere (Wis save) see their worst fears: frightened and 10d10 psychic each turn until they save.',
    'Storm of Vengeance': 'A 300-ft storm for up to 1 minute: thunder, acid rain, lightning bolts, hail and freezing wind round by round.',
    'Imprisonment': 'Wis save or the target is imprisoned forever (buried, chained, shrunk into a gem, or slumbering) until a condition you set is met.',
    'Forbiddance': 'Wards up to 40,000 sq ft for a day: no teleporting in, and chosen creature types take 5d10 radiant or necrotic when entering.',
    'Grease': '10-ft square of slick grease for 1 minute: Dex save or fall prone; difficult terrain.',
    'Druidcraft': 'Tiny nature tricks: predict weather, make a flower bloom, light or snuff a candle.',
    'Create or Destroy Water': 'Create up to 10 gallons of clean water or rain, or destroy as much water or fog.',
    'Compelled Duel': 'Wis save or the target has disadvantage attacking anyone but you and can\'t willingly move more than 30 ft away from you, for up to 1 minute.',
    'Warding Bond': 'A willing ally gets +1 AC and saves and resists all damage for 1 hour, but you take the same damage it does.',
    'Black Tentacles': 'Evard\'s Black Tentacles: a 20-ft square of tentacles for up to 1 minute: 3d6 bludgeoning and Str save or restrained.',
    'Evasion': 'When an effect lets you make a Dex save for half damage, you take none on a success and half on a failure.',
    'Uncanny Dodge': 'Reaction when an attacker you can see hits you: halve the damage.',
    'Action Surge': 'Once (per use shown), take one extra action on your turn.',
    'Second Wind': 'Bonus action: regain 1d10 + your level in HP.',
    "Cat's Grace": 'Enhance Ability (Dexterity): advantage on Dexterity checks for up to 1 hour.',
    'Mind Blast': '60-ft cone: Int save or 4d8 psychic and stunned for 1 minute (save each turn).',
    'Banish': 'Banishment: see the spell. "Banish 1/d" casts it once per day.',
    'Spell Eater / Absorb Spell': 'When a spell of the level shown targets you, use your reaction to cancel it and store its energy to cast one spell of that level or lower without a slot.'
  };
  KW_GLOSS.forEach(function (g) { if (g[0] === 'Spells cast by items') Object.keys(S).forEach(function (k) { g[1].push([k, k === 'Misty Step' ? 'Misty Step At-Will|Misty At-Will|Misty Step BA' : k === 'Banish' ? 'Banish 1/d' : k === "Otto's Dance" ? "Otto's Irresistible Dance" : k === 'Spell Eater / Absorb Spell' ? 'Absorb Spell|Absorb Any Spell|Spell Eater|Absorb Ele|Absorb 9th' : k === "Cat's Grace" ? 'Enhance Ability' : k === 'Uncanny Dodge' ? 'Reflexes' : '', S[k]]); }); });
})();
kwAdd('Shots and arrows', [
  ['Ghost / Seeking / Homing Arrows', 'Ghost Arrows|Seeking Arrows|Homing|Eagle Eye|Hunter\'s Sight|Mark Prey|Pass Trace|Through walls', 'Ghost Arrows ignore cover and walls up to 1 ft thick. Seeking / Homing: no disadvantage at long range and ignore half cover; Homing also gives the bonus shown. Eagle Eye / Hunter\'s Sight: no disadvantage at long range and advantage on Perception to spot targets. Mark Prey: as Hunter\'s Mark once per day. Pass Trace: as Pass Without Trace once per day.'],
  ['Pack Hunter / Pack Shot / Pack Guard', 'Pack Hunter|Pack Shot|Pack Guard', 'Advantage on an attack if an ally is within 5 ft of the target (Pack Shot: for ranged attacks, an ally within 5 ft of the target). Pack Guard: +1 AC while an ally is within 5 ft of you.'],
  ['Lucky Shot', '', 'Once per day, reroll a missed ranged attack.'],
  ['Volley / Scatter / Extra Shot / Rapid Shot', 'Volley|Scatter|Extra Shot|Rapid Shot|Arc Shot|Switch element each shot', 'Volley: once per day, make one ranged attack against every creature in a 10-ft radius you can see. Scatter: one attack roll against up to three creatures within 10 ft of each other. Extra Shot / Rapid Shot: make one extra ranged attack as a bonus action (once per day for Extra Shot). Arc Shot: on a hit, lightning jumps to a second creature within 10 ft for half the damage. Switch element: choose the damage type of each shot\'s extra damage.'],
  ['Elemental arrows', 'Flaming Arrows|Searing Arrow|Hellfire Arrow|Tidal Arrow|Abyssal Arrow|Blood Arrow|Drain Arrow|Holy Shot|Wind Shot|Mountain Shot|Raptor Shot|Thorn Arrows|Living Arrow|Burn Sun', 'Shots that deal +1d6 of their kind (+2d6 for once-a-day ones): Flaming / Searing = fire, Hellfire = fire and necrotic, Tidal = cold and the target is pushed 10 ft, Abyssal = necrotic, Blood = +2d6 and you take 1d4, Drain = necrotic and you heal half, Holy = radiant (double vs undead), Wind = thunder and pushed 10 ft, Mountain = bludgeoning and prone (Str save), Raptor = advantage against flying targets, Thorn / Living = piercing and -10 ft speed.'],
  ['Control arrows', 'Slowing Shot|Harpoon Shot|Stampede Shot|Knockback|Entangling Arrow|Petrify Shot|Color Spray Arrow|Blink Arrow|Hush Arrow|Execute Shot|Dirge Shot|Guiding Arrow|Rebirth Arrow|Armor-Piercing|Armor-piercing', 'Slowing: the target is slowed for 1 round. Harpoon: pull the target 10 ft toward you. Stampede: prone (Str save). Knockback: push 10 ft. Entangling: restrained (Str save ends). Petrify: Con save or restrained, and petrified after a second failure (once per week). Color Spray: blinded 1 round (Con save). Blink: you teleport next to where the arrow lands. Hush: Silence 5 ft around the target for 1 round. Execute: a crit against a creature under 1/4 HP. Dirge: +1d6 psychic and the target has disadvantage on its next save. Guiding: the next attack on the target has advantage. Rebirth: an ally within 30 ft regains 2d4 HP. Armor-piercing: ignore 2 points of AC once per day.'],
  ['Strings and limbs', 'Regenerating String|Regen String|Slack String|Dull String|Brittle Vanes|Restring|Frayed|Sundered|Twangs|Bends|Sap Boils|Kindling', 'Regenerating String: the string never breaks and repairs itself. Slack / Dull String: -1 damage. Brittle Vanes: -1 to hit at long range. Restring: you must restring it after each fight (1 minute). Frayed: breaks on a natural 1. Sundered / Bends / Sap Boils: range reduced as shown. Twangs: disadvantage on Stealth. Kindling: vulnerable to fire.'],
  ['Readied / Long range', 'Readied|Long range has no Disadv|Long', 'Readied shots (Ready action) get the bonus shown. "Long range has no Disadv": attacks at long range are not at disadvantage.'],
  ['Infinity Ammo / Returning', 'Infinity Ammo|Returning|Return hand', 'Infinity Ammo: the weapon makes its own ammunition. Returning: a thrown weapon flies back to your hand after the attack.'],
  ['Jam / Load Act / Unseasoned', 'Jam|Load Act|Unseasoned|Uneven|Wobbly|Misaligned|Scope', 'Jam: on a natural 1 it jams until you use an action. Load Act: reloading takes an action. Unseasoned, Uneven, Wobbly, Misaligned: -1 to hit (or -1 Perception, as shown). "Scope shatters": the sight broke, no range bonus.']
]);
kwAdd('Armor powers', [
  ['Wards on armor', 'Hymn Ward|Storm Ward|Truth Ward|Rot Ward|Ocean Ward|Engrave Ward|Engrave Glyph|Aegis of Dawn|Silent Guard|Stampede Guard|Trample Guard|Harvest Guard|Dirge Guard', 'Hymn Ward: allies within 10 ft get +1 on saves against fear and charm. Storm Ward: resist lightning and thunder. Truth Ward: illusions within 10 ft can\'t fool you. Rot Ward: immune to disease, resist necrotic. Ocean Ward: +2 AC and Tidal Wave once per day. Engrave Ward / Glyph: +2 AC. Aegis of Dawn: radiant aura, undead have disadvantage attacking you. Silent Guard: no noise, advantage on Stealth. Stampede / Trample Guard: you can\'t be knocked prone or pushed. Harvest Guard: heal 1d6 when a creature within 10 ft dies. Dirge Guard: attackers that hit you take 1d4 psychic.'],
  ['Shells and mails', 'Glass Shell|Ember Shell|Ageless Shell|Toxic Mail|Desert Mail|Phase Armor|Phase Heart|Serpent Heart|Frost Aura|Hellfire Aura|Static Field|Fright Aura|Fear Aura|Frightening Presence|Aura of Life|Burn Melee|Pulse', 'Glass Shell: reflect one ray or ranged spell per day. Ember Shell: resist fire; melee attackers take 1d4 fire. Ageless Shell: you don\'t age, immune to magical ageing and slowing. Toxic Mail: melee attackers take 1d6 poison. Desert Mail: ignore heat and thirst, resist fire. Phase Armor / Phase Heart: once per day, a hit passes through you (no damage). Serpent Heart: immune to poison, advantage against grapples. Frost / Hellfire Aura: creatures that end their turn within 5 ft take 1d6 cold / fire. Static Field: melee attackers take 1d4 lightning. Fright / Fear Aura: see Fear Aura. Aura of Life: allies within 10 ft regain 1 HP at the start of their turn if they have at least 1. Burn Melee / Pulse: creatures that hit you in melee take the damage shown.'],
  ['Reprisals', 'Shatter Reprisal|Drain Reprisal|Thunder Reprisal|Stun Reprisal|Chains Attack|Melee attackers', 'Use your reaction when hit: Shatter = 3d8 thunder to the attacker, Drain = it takes 1d8 necrotic and you heal that much, Thunder = 2d6 thunder and pushed 10 ft, Stun = Con save or stunned 1 round, Chains Attack = the armor\'s chains make an attack (1d8 + 3). "Melee attackers take X": automatic, no reaction.'],
  ['Donning', 'Don|Dons|Don Bonus Act|Don Free Action|Donning|Don 1 Min', 'Changes how long putting the armor on or off takes (normally 1 to 10 minutes): to a bonus action, a free action, 1 action, or longer, as shown.'],
  ['Defensive powers', 'Shield of Stars|Change Resist|Random Resist|Adaptive|Impenetrable|Dmg Thresh|Dragon Hide|Watertight|Waterproof|Water Resistant|Self-repairs|Self-repair|Self-Repair|Self-repairing|Below half HP|Crit Immunity|Obj Immunity|Slips', 'Shield of Stars: once per day, +5 AC until your next turn as a reaction. Change Resist: at the start of each turn, choose a damage type to resist. Random Resist: each dawn, roll a random damage type you resist that day. Impenetrable (Dmg Thresh 5): ignore hits of less than 5 damage. Dragon Hide: +3 AC and immunity to one dragon\'s element. Watertight / Waterproof: works and doesn\'t rust underwater. Self-repair: fixes itself after a long rest. Below half HP: the bonus shown only while you are under half HP. Crit Immunity: critical hits against you count as normal hits. Obj Immunity: can\'t be damaged as an object. Slips: advantage to escape grapples, nets and restraints.']
]);
kwAdd('Boons and powers', [
  ['Initiative / Saves bonuses', 'Initiative|Saves|Death Saves|Act first|Fast|Speed of Light|Concentration Adv|Arcana|History|Intimidate|Intimidate Adv|Intim Adv|Persuade Adv|Sleight|Acro|Surv|Stat|Stats|All Stats|Perception', 'A flat bonus to the roll named ("+1 Initiative", "+1 Saves" to all saving throws, "+1 Death Saves"). "Adv" = advantage on it. "+1 Stats" = +1 to every ability score (max 20). Act first: once per day you go first in the first round. Fast: +5 initiative. Speed of Light: +10 initiative and two turns in the first round.'],
  ['Spell boosts', 'Slot|Highest|Slot Cost|Free Cast|Cast Twice|Duration|Double Duration|Enchant double dur|Enchantment|Light Cantrip|Utility|Random 1st slot|Infinite Range|Echo Chamber', '+1 Slot: one extra spell slot of that level (or your highest, as shown) per long rest. Free Cast: cast that spell without a slot. Cast Twice: once per day, cast a second spell as a bonus action. Double Duration: your spells from it last twice as long. "+1 DC Enchantment": +1 to the save DC of enchantment spells. Utility: one 1st-level utility spell once per day. Infinite Range (Line): your line spells reach as far as you can see. Echo Chamber: once per day, a spell repeats on the next turn for free.'],
  ['Senses', 'See Invisible|See Invis|Sees Inv|See Ethereal|Divine Sight|Sense life|Sense|DV|True|Detect Mag|Identify At-Will|Read thoughts|Whisper Secrets|Comprehend Lang', 'See Invisible: see invisible creatures within the range shown. See Ethereal: see into the Ethereal Plane. Divine Sight: as True Seeing. Sense life: know where living creatures are within the range shown. DV = darkvision range. "True 60" = truesight 60 ft. Detect Mag / Identify At-Will: cast Detect Magic or Identify whenever you like. Read thoughts: as Detect Thoughts on a creature you hit. Whisper Secrets: once per day, ask the item\'s spirit one question about the area; the DM answers truthfully. Comprehend Lang: as Comprehend Languages.'],
  ['Movement', 'Dash|Dash Bonus|Phasing|FoM Always|Walk Walls|Pass Wall|Haste Always|Haste SR|Jumps doubled|Floats|Hover|Perm Fly|Angel Wings|Burrow|Breathe water|Squeeze|Ooze Form', 'Dash Bonus: Dash as a bonus action. Phasing: move through enemies\' spaces. FoM Always: Freedom of Movement all the time. Walk Walls / Pass Wall: walk through walls (ending a turn inside one deals 1d10 force). Haste Always: permanently hasted (no lost turn). Haste SR: cast Haste once per short rest. Floats: stand on water for 1 minute once per day. Hover / Perm Fly: a permanent flying speed that lets you hover. Burrow: a burrowing speed. Breathe water: breathe underwater for the time shown. Ooze Form: squeeze through 1-inch gaps and immune to acid.'],
  ['Forms', 'Adult Form|Adult Dragon|Draconic Shape|Dragon Form|Breath Weapon|Breath|Lichdom|Ghost Form|Lunar Veil|Lord of Shadows|Elder Brain|Mind Flayer|Druidic', 'Once per long rest, transform for 1 minute (or as shown). Adult Form / Dragon Form: fly 60 ft, +2 AC and a Breath Weapon (a 30-ft cone of the item\'s element, damage shown, Dex save half, recharge 5-6). Lichdom: you count as undead (immune to poison and necrotic, no need to breathe), but healing spells only half-work. Ghost Form: invisible until you attack. Lunar Veil: invisible at night. Lord of Shadows: Invisibility 3/day and 120-ft darkvision. Elder Brain: Mind Blast once per day.'],
  ['Execute / Smite-like', 'Execute|Phase Strike|Hidden Blade|First hit from hiding|Dirge|Freeze|Shock Bolt|Shock Grasp|Burst|Stampede|Frightful Roar|Draconic Roar|Petrify Glance|Puppet Master|Blood Puppet|Groot Protocol|Auto-Heal|Auto Crit|Fail an enemy save|Undo|Rewind|Rise|Auto-rebirth|Harvest|Steal|Soul Eater', 'Execute: your hits crit against creatures under 1/4 of their HP. Phase Strike: once per day, an attack that ignores armor (target AC 10). Hidden Blade / First hit from hiding: advantage on (or the bonus shown to) your first attack each fight. Dirge: +1d6 once per day. Freeze: once per day, a hit stops the target (speed 0) for 1 round. Shock Bolt / Shock Grasp: as Shocking Grasp. Burst: the damage shown to everything within 5 ft. Stampede: once per day, everything in a 30-ft line takes 2d6 and falls prone (Str save). Frightful / Draconic Roar: Frightful Presence once per day. Petrify Glance: once per week, Con save or petrified (as a basilisk). Puppet Master / Blood Puppet: Dominate Person once per week. Groot Protocol: regain 1d6 HP at the start of each turn while below half HP. Auto Crit 19-20: rolls of 19-20 are crits. Fail an enemy save: once per day, a creature automatically fails a save against you. Undo: once per rest, reroll a failed save. Rise: once per long rest, drop to 1 HP instead of 0. Harvest: heal 1d6 on a kill. Steal: on a hit, you gain 1d6 temporary HP. Soul Eater: on a kill, gain the max HP bonus shown until a long rest.'],
  ['Item quirks (no rule effect)', 'Mischief|Shy|Dozy|Arrogance|Usurper|Brainy|Blessed|Shiny|Matte|Glow|Red Color|Light Color|Salty|Scaly|Peeling|Molting|Hair stands up|Draw feels alive|Perfectly balanced|Folds down|Gleams|Quality|Value|Counts as magical|Hardened|Reliable|Wrapped grip|Makes no sound|Life Domain|Liquid|Tick|Time Trick|Demands food|Dragons regard you as kin', 'Personality or look of the item, for roleplay. "Counts as magical": overcomes resistance to non-magical attacks. "+1 Value": sells for more. "Perfectly balanced", "Draw feels alive", "Quality": only the bonus written next to them applies. "Folds down": it collapses to dagger size to carry or hide. "Gleams": advantage on Persuasion, as shown.'],
  ['Wild Magic', 'Wild Magic|Wild Magic Surge|Mana Leak|Random Eff|Random Cantrip every turn|Alter Reality|Godhood|God-Tier|Fey Touched|Infinity', 'Wild Magic +5: when you cast a spell, roll a d20; on a 1-5 (instead of 1) you roll on the Wild Magic Surge table. Mana Leak / Random Eff: each time you cast, roll on that table. Fey Touched: Misty Step and one 1st-level spell once per day each. Alter Reality, Godhood, God-Tier, Infinity: mythic results; the DM decides what the item can do, starting from one Wish per year.']
]);
kwAdd('Flaws on the item', [
  ['More -1 flaws', 'Ash|Dulled|Yellowed|Clunky|Open|Sooty|Chokes|Corrodes|Cleansed|Demagnetized|Shattered Star|Usurped|Cooled|Sunburnt|Forsworn|Grinds|Drowsy|Cured|Fractured|Slagged|Illegible|Collapsed|Drowned|Erased|Ashen|Melting|Arc Leak|Dull Flash|Tarnished Luck|Sluggish|Dim|Dazzled|Tangle|Hunted|Glue|Broken Limb|Scratched|Ragged|Fizzles|Distracted|Bulky|Foggy|Clanks|Shaky|Rigidity|Stuck|Unbalanced|Stifling|Fading|Wounds Open|Rotting|Heavy Encumbrance|Weighed Down|Spilled|Strangled|Melted|Extinguished|Snuffed Out|Dissolved|Absorbed|Snapped|Burned Strings|Diluted|Anemic|Cools Too Fast|Washed Out|Lightless|Bust|Hollow Mind|Solidified|Reflected|Imploded|Fried|Conductive|Magnetism|Loose Stone|Turned|Blasphemy|Cut|Leaked|Greasy|Bloated|Sliced|Wrong|Forgotten|Mechanism breaks|Core shatters|Engraving burned|Fletching destroyed', 'A forge step that went wrong. Use the penalty written next to it (-1 Atk, -2 AC, Disadv, lose 1 slot, Vuln Fire...). With no number: -1 to attack rolls for a weapon, -1 AC for armor, -1 spell DC for a focus. Notable ones: Spilled / Strangled = speed 0 for 1 round; Greasy = you drop it on a natural 1; Wrong = your spell hits a random target on a natural 1; Leaked = vulnerable to acid; Conductive = vulnerable to lightning; Bloated = it counts as Heavy; Sliced = you bleed 1d4 at the start of your turns until healed.'],
  ['Breaks / Destroyed', 'Break|Destroy|Destroyed|Catastrophe|Melts|Failure|Useless|Becomes non-magical|Becomes Heavy', 'The item is ruined by that step: Destroyed, Catastrophe, Failure and Useless mean it has to be forged again from scratch. "Becomes non-magical": it keeps its shape but loses all magic. "Becomes Heavy": it gains the Heavy property.']
]);
kwAdd('Backlash on the wielder', [
  ['More backlash', 'Unconscious|Sleepwalker|Echoes|Bad Omen|Bad Beat|Self-Judged|Usurper\'s Curse|Fey Curse|Sin|Scar|Crush|Crushed|Lvl Drain|Level drain|Self Pain|Corrupts|Drains|Doomed|Damned|Scourged|Exhaustion|Causes Exhaustion|Allergy|Sickened|Mercury|Sneeze|Weeping|Refraction|Glass Burst|Dragon\'s Curse|Greed|Feywild Charm|Perm Charm|Perm|Void Touched|Oily|Contact Poison|Void Suck|Random Teleport|Random Target|Dizzy|Screech|Berserk|Thief|Ashes|Speed Halved|Time Lag|Singularity|Ongoing|Bleeds|Take 1d4|Focus goes dead|Crumbles|Structural', 'Something goes wrong for the wielder, as written next to it. Unconscious / Sleepwalker: unconscious for 1 round. Echoes: disadvantage on Concentration saves. Bad Omen / Bad Beat: disadvantage on your first save each day. Self-Judged / Sin / Usurper\'s / Fey Curse: the disadvantage or -1 shown until a long rest (Usurper\'s: 1 week). Scar: permanent -1 Cha until Greater Restoration. Crush: -1 Str until a long rest. Level drain: you lose one level until Greater Restoration. Self Pain / Corrupts / Drains / Doomed: lose the HP shown each turn while holding it. Exhaustion: one level. Allergy / Sickened / Mercury: poisoned until a long rest. Sneeze: disadvantage on Stealth. Weeping / Refraction: blinded 1 round. Glass Burst: 3d6 to you and blinded 1 round. Dragon\'s Curse: dragons are hostile to you. Greed / Perm Charm: charmed by gold or by the fey until Remove Curse. Perm: deafened permanently until healed. Void Touched / Oily: vulnerable to necrotic / fire. Contact Poison: touching it poisons you (Con save DC 13). Void Suck: 1d6 force to you on a natural 1. Random Teleport: when hit, teleport 1d6 x 5 ft randomly. Dizzy: disadvantage on Dex saves. Screech: deafened 1 round. Berserk: on a natural 1 you must attack the nearest creature. Thief: it vanishes to a random pocket nearby once per day. Speed Halved / Time Lag / Singularity: the speed loss shown. Take 1d4 on each draw: damage every time you draw it. Focus goes dead / Crumbles: the focus stops working and you take the psychic damage shown.']
]);
kwAdd('Boons and powers', [
  ['Giant / Gargantuan Slayer', 'Giant Slayer|Gargantuan Slayer', '+1d10 damage (or as shown) against Large or bigger creatures, and they have disadvantage on saves against being knocked prone by you.'],
  ['Weapon properties', 'Versatile|Finesse|Thrown|Loading|Medium|Two-Handed|Light|Reach', 'Standard D&D properties. Versatile (d8): use the bigger die two-handed. Finesse: use Str or Dex. Thrown: you can throw it (range shown). Loading: one shot per action. Light: good for two-weapon fighting. Reach: +5 ft reach. Medium (armor): add up to +2 Dex to AC.'],
  ['Lite spells', 'Contagion-lite|Spirit Guardians-lite|Ice Storm-lite|Mind Blank-lite|Fog Cloud Hit|Cone Cold|Sandstorm Cloud|Antimagic Cone', 'Weaker versions of the spell, once per day unless shown: Contagion-lite = poisoned and disadvantage on Con saves for 1 minute; Spirit Guardians-lite = 10-ft radius, 1d8 per turn; Ice Storm-lite = 2d8 cold in a 10-ft radius; Mind Blank-lite = immune to charm and mind reading for 1 hour; Fog Cloud Hit = a hit creates a 10-ft fog cloud; Cone Cold = Cone of Cold; Sandstorm Cloud = see Storm Sphere / Sandstorm; Antimagic Cone = a 30-ft cone where magic stops working for 1 round.'],
  ['Dissolve / Corrode', 'Dissolve Non-Mag|Dissolve Magic|Dissolve Armor|Corrode Arm|Dissolve', 'On a hit, the target\'s armor loses 2 AC for 1 minute (Non-Mag: only non-magical armor; Magic: magical armor too). Corrode Arm: a creature that hits you with a metal weapon has it lose 1 from its damage until repaired.'],
  ['Permanent Invisibility', 'Permanent Invis|Perm Invis|Undetectable', 'You are always invisible. Attacking does not end it, but creatures can still guess your square by sound. Undetectable: magic like See Invisibility or Truesight does not reveal you.'],
  ['Sanctuary / Cantrips At-Will', 'Sanctuary At-Will|Cantrips At-Will|Speak Plants|Speak Plants/Animals', 'Cast the spell whenever you like, with no limit. Speak Plants/Animals: as Speak with Plants and Speak with Animals.'],
  ['Aquatic Mastery', 'Vacuum|Storm King|Moon Gate|Time Weaver|Mental Prison|Titan\'s|God-Touch|Quick|Copper|Psionic', 'Aquatic Mastery: breathe water, 60-ft swim speed, Tsunami once per week. Storm King: Control Weather once per day. Moon Gate: teleport, as the spell, at night. Time Weaver: once per day, take two turns in a row. Mental Prison: once per week, Int save or the target is trapped in an illusion for 1 minute (incapacitated). Titan\'s: +1 Strength (max 22). God-Touch: +3 AC, resist all damage once per day for 1 minute. Quick: Uncanny Dodge. Copper: Lightning Loop. Psionic: your spells need no verbal or somatic parts. Vacuum: creatures within 5 ft can\'t breathe or speak (no verbal spells).'],
  ['Hide BA / Intimidating', 'Hide BA|Intimidating|Frighten DC|Fear DC|Entangle Adv|Auto-reflect MM|Dmg Type|Survival|Life Bond|Oathbreakers|Moonlight Burn|Instant Success|Instant|Fused|Effects', 'Hide BA: Hide as a bonus action (in dim light, as shown). Intimidating: advantage on Intimidation. Frighten / Fear DC: the save DC of its fear effect. Entangle Adv: creatures you entangle have disadvantage to escape. Auto-reflect MM: Magic Missile aimed at you bounces back. "+1d4 Dmg Type": extra damage of the item\'s main essence. Survival: +1 or advantage as shown. Life Bond: you and the item share HP; it heals 1 HP each time you heal. Oathbreakers cannot wield it: it refuses anyone who broke a sworn oath. Moonlight Burn: +1d6 radiant against shapechangers. Instant Success: once, a check automatically succeeds. Fused to hand: you can\'t drop it or be disarmed, but can\'t put it down either until Remove Curse. Effects can\'t be dispelled: as written.'],
  ['Smited / Rejection / Sun Metal', 'Smited|Rejection|Sun Metal|Unraveled|Dents|Heavy Heart|Sticky|Bleeding|MaxHP|Str Save Fail', 'Forge results with the effect written beside them. Smited: the item takes the radiant or necrotic damage shown and loses 1 slot. Rejection: the essence refuses the material, disadvantage as shown. Sun Metal: the metal glows (bright light 20 ft) and deals +1d4 fire. Unraveled: loses 1 enchant slot. Dents: a rune is dented, -1 to its bonus. Heavy Heart: disadvantage on Charisma checks. Sticky: disadvantage on Athletics. Bleeding: 1d4 at the start of your turns until healed. MaxHP -10: your maximum HP is 10 lower while attuned. Str Save Fail: you automatically fail one Strength save.']
]);
