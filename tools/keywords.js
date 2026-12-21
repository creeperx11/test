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
  ['No Stealth Disadv', 'No Disadv Stealth|No Disadv|No AC Disadv', 'Armour that normally gives disadvantage on Stealth (or another penalty shown) no longer does.'],
  ['Translucent', '', 'Half-see-through: +2 AC (as shown) and advantage on Stealth in dim light.'],
  ['Rainbow', 'Rainbow (All 5 Resist)|Rainbow light', 'Resist acid, cold, fire, lightning and thunder. "Rainbow light": sheds coloured light 10 ft and gives advantage against illusions.'],
  ['Reflect', 'Reflect 1d8|Reflect 2d6', 'When a spell or magical attack damages you, the caster takes the damage shown (once per turn).'],
  ['Unbreakable / Indestructible', 'Unbreakable|Indestructible|Never rusts|No Disarm|Cannot be disarmed', 'The item cannot be broken, bent or rusted by normal means. No Disarm: nobody can make you drop it against your will.'],
  ['Damage Threshold', 'Damage Threshold 3', 'Ignore any single hit that deals less damage than the number shown; a hit that meets it deals full damage.'],
  ['Rekindles / Rebirth', 'Rekindles|Rebirth|Eternal Flame', 'When you drop to 0 HP, you instead regain hit points (Rekindles: half your max HP; Rebirth: all of them) and burst in flame (Rebirth adds a Fireball centred on you). Uses as shown.'],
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
  ['Armour powers', 'Mindshield|Spirit Ward|Ghost Ward|Dream Ward|Witness Ward|Winter Ward|Thunder Ward|Spellward|Bastion|Bulwark|Immovable|Mountain\'s Mantle|Shade Mantle|Shroud|Shroudmail|Hushmail|Whisper Mail|Tempest Mail|Furnace Plate|Rimeguard|Rime Shell|Wave Shell|Mercy Shell|Charmed Shell|Barkskin Heart|Chrono Heart|Throne Heart|Bound Heart|Adaptation|Psychic Reprisal', 'Mindshield: immune to charm and mind-reading. Spirit / Ghost Ward: resist necrotic, and undead attacks against you have disadvantage. Dream Ward: immune to sleep and nightmares, advantage on Wisdom saves. Witness Ward: you see through illusions within 10 ft. Winter Ward: immune to cold. Thunder Ward: resist thunder and lightning; melee attackers take 1d6 thunder. Spellward: advantage on saves against spells. Bastion / Bulwark: +1 AC, and you cannot be pushed or knocked prone. Immovable / Mountain\'s Mantle: you cannot be moved against your will and have advantage on Strength saves. Shade Mantle / Shroud / Shroudmail: advantage on Stealth, and once per day become invisible in dim light or darkness until you attack. Hushmail / Whisper Mail: no noise; cast Silence 3/d and you are invisible while you don\'t move (Hushmail). Tempest Mail: resist lightning; attackers that hit you in melee take 1d8 lightning. Furnace Plate: resist fire and cold; melee attackers take 1d6 fire. Rimeguard / Rime Shell: resist cold; melee attackers take 1d6 cold and lose 10 ft speed. Wave Shell: swim speed, breathe water, resist acid. Mercy Shell: cast Greater Restoration 1/d. Charmed Shell: once per day, make an attack that hits you miss. Barkskin Heart: your AC can\'t be lower than 16. Chrono Heart: cast Haste on yourself 1/d. Throne Heart: advantage on Persuasion and Intimidation; allies within 10 ft can\'t be frightened. Bound Heart: you know where your bonded ally is. Adaptation: you can breathe in any environment and ignore extreme heat and cold. Psychic Reprisal: a creature that hits you takes 1d8 psychic.']
]);
kwAdd('Flaws on the item', [
  ['Soft, Muted, Quenched, Chilled', 'Soft|Too Soft|Muted|Quenched|Chilled|Rusted|Rusting|Bleaches|Dries Out|Meltwater|Unravels|Bound|Withered|Weak|Flaking|Erodes|Ages|Yellows|Dented', 'The magic went in weaker than planned: -1 damage (or -1 AC on armour, or the number shown). "Weak: Vuln Acid": the item is easily eaten by acid.'],
  ['Recoils, Flickers, Sour Note, Spalls', 'Recoils|Flickers|Sour Note|Spalls|Sweats|Profaned|Torn|Tangled|Clumsy|Shakes|Splinters|Dead Wood|Muddled', 'The item fights your aim: -1 to attack rolls (or the number shown). Dead Wood (No Magic): plain wood, no magic.'],
  ['Rejects You', 'Angry Spirit|Rejects Bonds', 'Rejects You: disadvantage on attack rolls with it until it accepts you (the DM decides, usually after a deed it approves of). Angry Spirit: on a natural 1 the item\'s spirit attacks you instead (take the weapon\'s damage). Rejects Bonds: it cannot form item bonds or kindred resonance.'],
  ['Cursed', 'Cursed (Disadv Saves)|Cursed Gold|Jinx', 'Disadvantage on saving throws (or on your first save each day, for Jinx) while you are attuned. You cannot end the attunement until the curse is removed (Remove Curse).'],
  ['Corrupted', 'Corrupted (Necrotic only)', 'The item\'s extra damage all turns necrotic, or -1 AC on armour, as shown.'],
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
