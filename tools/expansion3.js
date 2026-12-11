/*
 * Grand Forge expansion 3: ten more techniques per step (30 per step).
 * Same row format as expansion.js:
 * [name, check, DC I, natural 1, failure, basic, great, legendary, natural 20, essences, synergy, risk]
 * Rows named "(gamble)" are high-risk, high-reward (a second gamble per step).
 */
module.exports = {
weapon: {
 Fold: [
  ["Ashen Fold", "Con (Athl)", 15, "Choking Ash: Disadv Con 1 hr", "Sooty. -1 Atk", "+1d4 Fire", "+1d6 Fire. Ignite on crit", "Burning Hands 1/d", "Cinder Edge: +2d6 Fire, foes hit cannot hide in smoke", "flame,rot", "If Quench uses Flame: +1d4 Fire.", "If Soul uses Life: Chokes (-1 Dmg)."],
  ["Glacial Fold", "Wis (Surv)", 15, "Frostbite: 1d6 Cold to you", "Brittle. -1 Dmg", "+1d4 Cold", "-10ft Speed on hit", "Ice Knife 1/d", "Glacier Edge: +2d6 Cold, Restrained on crit", "frost", "If Soul uses Frost: Winter's Bite.", "If Finish uses Flame: Thaws (-1 Dmg)."],
  ["Sunwoven Fold", "Wis (Relig)", 15, "Glare: Blinded 1 rnd", "Dull. -1 Atk", "+1d4 Radiant", "+1d6 vs Undead", "Guiding Bolt 1/d", "Dawn Edge: +2d6 Radiant, Daylight 1/d", "radiant", "If Soul uses Radiant: Halo.", "If Quench uses Shadow: Dims (-1 Dmg)."],
  ["Mire Fold", "Con (Surv)", 14, "Bog Rot: Poisoned 1 hr", "Rusted. -1 Dmg", "+1d4 Necrotic", "Target -1 AC 1 rnd", "Ray of Sickness 1/d", "Rot Edge: +2d6 Necrotic, armor corrodes (-1 AC)", "rot,venom", "If Finish uses Rot: Corrodes.", "If Soul uses Balm: Cleansed (-1 Dmg)."],
  ["Hallowed Fold", "Wis (Relig)", 15, "Penance: Disadv Wis", "Plain", "+1d4 vs Fiends", "Protection from Evil 1/d", "Bless 1/d", "Saint's Edge: +2d8 vs Fiends and Undead", "spirit,radiant", "If Soul uses Spirit: +1d6 vs Undead.", "If Finish uses Doom: Profaned (-1 Atk)."],
  ["Thornbriar Fold", "Wis (Nat)", 14, "Pricked: 1d4 to you", "Tangled. -1 Atk", "+1d4 Piercing", "Grapple on hit 1/turn", "Ensnaring Strike 1/d", "Briar Edge: +2d6, Entangle 1/d", "life,beast", "If Soul uses Beast: Pack Tactics.", "If Quench uses Flame: Burns (-1 Dmg)."],
  ["Echoing Fold", "Cha (Perf)", 15, "Ringing Ears: Deaf 1 rnd", "Off-key", "1d4 Thunder on crit", "+1d4 Thunder", "Thunderous Smite 1/d", "Bell Edge: +2d6 Thunder, push 10ft", "song,storm", "If Finish uses Song: Allies +1 vs Fear.", "If Soul uses Silence: Muted (-1 Dmg)."],
  ["Shrouded Fold", "Dex (Stealth)", 15, "Lost in Shadow: Blinded 1 rnd", "Pale", "Adv Stealth", "+1d6 Sneak", "Darkness 1/d", "Shade Edge: Invisible after a kill 1/d", "shadow,silence", "If Soul uses Shadow: +1d6 Sneak.", "If Finish uses Radiant: Exposed (-1 Atk)."],
  ["Lodestone Fold", "Str (Athl)", 15, "Magnetized: weapon sticks to armor", "Heavy. -1 Atk", "Cannot be disarmed", "+1 Atk vs metal armor", "Pull 10ft on hit 1/d", "Lodestar Edge: +2d6 vs metal armor, disarm on crit", "iron,stone", "If Finish uses Iron: Unbreakable.", "If Quench uses Storm: Demagnetized (-1 Atk)."],
  ["Starfall Fold (gamble)", "Int (Arc)", 19, "Star Burn: 3d6 Radiant to you, Blinded 1 rnd", "Shattered Star. -2 Atk", "+1d6 Force", "+2d6 Force. Ignore resistance", "Meteor strike 1/d (3d6, 10ft)", "Sky-Iron Edge: +3d8 Force, Meteor Swarm 1/year", "aether,void", "If Soul uses Void: Ignore cover.", "If Finish uses Stone: Grounded (-2 Dmg)."]
 ],
 Quench: [
  ["Brimstone Quench", "Con (Athl)", 15, "Sulfur Burn: 1d6 Fire to you", "Smoky. -1 Atk", "+1d4 Fire", "Ignite on crit", "Hellish Rebuke 1/d", "Brimstone Edge: +2d6 Fire, foes cannot heal 1 rnd", "flame,doom", "If Soul uses Flame: +1d4 Fire.", "If Finish uses Balm: Cooled (-1 Dmg)."],
  ["Moonwell Quench", "Wis (Relig)", 15, "Moonstruck: Disadv Wis", "Pale", "Shed moonlight 10ft", "+1d4 Radiant vs shapechangers", "Moonbeam 1/d", "Lunar Edge: +2d8 vs shapechangers, Moonbeam 3/d", "radiant,dream", "If Soul uses Dream: Sleep 1/d.", "If Fold uses Flame: Sunburnt (-1 Dmg)."],
  ["Blood Quench", "Con (Med)", 16, "Anemia: max HP -5 until a long rest", "Rusty. -1 Dmg", "Lifesteal 1 HP on hit", "Lifesteal 1d4", "Vampiric Touch 1/d", "Crimson Edge: Lifesteal 2d6, +2d6 Necrotic", "flesh,rot", "If Soul uses Flesh: Lifesteal +1d4.", "If Finish uses Radiant: Burns (-1 Dmg)."],
  ["Spring Quench", "Wis (Nat)", 14, "Overgrowth: -5ft Speed", "Soft", "Heal 1d4 on a kill", "+1d4 Radiant", "Cure Wounds 1/d", "Verdant Edge: Regen 3/turn while wielded", "life,balm", "If Soul uses Life: Heal +1d4.", "If Finish uses Rot: Withers (-1 Dmg)."],
  ["Thunderbath Quench", "Con (Athl)", 15, "Shocked: 1d6 Lightning to you", "Static", "+1d4 Lightning", "1d4 Thunder in 5ft on crit", "Shocking Grasp 1/d", "Thunder Edge: +2d6 Lightning, Lightning Bolt 1/d", "storm", "If Finish uses Storm: Chains.", "If Soul uses Stone: Grounded (-1 Dmg)."],
  ["Oath Quench", "Cha (Persu)", 15, "Broken Oath: Disadv Cha", "Plain", "Adv vs Charm", "+1 Atk vs oathbreakers", "Compelled Duel 1/d", "Sworn Edge: +2d6 vs oathbreakers, Zone of Truth 1/d", "truth,order", "If Soul uses Truth: +1d6 vs liars.", "If Fold uses Chaos: Forsworn (-1 Atk)."],
  ["Rimewater Quench", "Wis (Surv)", 15, "Frostbite: 1d6 Cold to you", "Brittle", "+1d4 Cold", "-10ft Speed on hit", "Armor of Agathys 1/d", "Rime Edge: +2d6 Cold, Cone of Cold 1/d", "frost,tide", "If Soul uses Frost: Winter's Bite.", "If Finish uses Flame: Thaws."],
  ["Fable Quench", "Cha (Hist)", 15, "Lost in Stories: Disadv Int 1 hr", "Mundane", "Adv History", "+1d4 vs fey", "Charm Person 1/d", "Storied Edge: +2d6 vs fey, Mass Suggestion 1/week", "dream,crown", "If Soul uses Dream: Sleep 1/d.", "If Finish uses Truth: Wakes (-1 Dmg)."],
  ["Gilded Quench", "Cha (Persu)", 14, "Gold Fever: Disadv Wis", "Gaudy", "Adv Persuasion", "+1 Atk vs leaders", "Command 1/d", "Golden Edge: Command 3/d, allies +1 Atk", "crown,luck", "If Finish uses Crown: Adv Persuasion.", "If Soul uses Chain: Shackled (-1 Atk)."],
  ["Abyss Quench (gamble)", "Con (Surv)", 19, "The deep answers: 3d6 Necrotic to you, Frightened 1 hr", "Drowned. -2 Atk", "+1d6 Necrotic", "+2d6 Necrotic. Frightened on crit", "Hunger of Hadar 1/d", "Abyssal Edge: +3d8 Necrotic, Black Tentacles 1/d", "void,tide", "If Soul uses Void: Ignore cover.", "If Finish uses Radiant: Lit (-2 Dmg)."]
 ],
 Soul: [
  ["Phoenix Spirit", "Cha (Perf)", 16, "Burned: 2d6 Fire to you", "Smoldering", "+1d4 Fire", "Resist Fire", "Rise at 1 HP once per long rest", "Phoenix Soul: Revivify on yourself 1/week, +2d6 Fire", "flame,life", "If Quench uses Flame: +1d4 Fire.", "If Finish uses Frost: Quenched (-1 Dmg)."],
  ["Kraken Spirit", "Str (Athl)", 15, "Undertow: Prone", "Waterlogged", "Swim Speed", "Grapple on hit 1/turn", "Watery Sphere 1/d", "Leviathan Soul: +2d6 Bludgeoning, Grapple 2 creatures", "tide,beast", "If Fold uses Tide: Swim Speed.", "If Finish uses Sand: Silted (-1 Atk)."],
  ["Night Owl Spirit", "Wis (Perc)", 14, "Night-Blind: Disadv Perception", "Dozy", "Darkvision 60ft", "Adv Perception", "Flight at night 1/d (10 min)", "Watcher Soul: Truesight 30ft at night", "beast,truth", "If Finish uses Truth: See Invisibility.", "If Quench uses Dream: Drowsy (-1 Atk)."],
  ["Nine Muses Spirit", "Cha (Perf)", 15, "Writer's Block: Disadv Cha", "Mute", "Inspire 1/d (+1d4)", "Allies +1 vs Fear", "Heroism 1/d", "Muse Soul: Inspire 3/d (+1d8)", "song,dream", "If Finish uses Song: Allies +1 vs Fear.", "If Quench uses Silence: Muted (-1 Dmg)."],
  ["Plague Spirit", "Con (Med)", 16, "Fever: Poisoned 1 day", "Sickly", "+1d4 Poison", "Poisoned on crit", "Contagion 1/week", "Pestilence Soul: +2d6 Poison, Cloudkill 1/d", "venom,rot", "If Quench uses Venom: +1d4 Poison.", "If Finish uses Balm: Cured (-1 Dmg)."],
  ["Gambler Spirit", "Cha (Decep)", 15, "Bad Luck: Nat 1 on 1-2", "Fickle", "Reroll 1 Dmg die", "Reroll 1 Atk/d", "Crit 19-20", "Fortune Soul: Crit 18-20, Luck feat 1/d", "luck,chaos", "If Finish uses Luck: Lucky 1/d.", "If Quench uses Doom: Jinxed (-1 Atk)."],
  ["Warden Spirit", "Wis (Insight)", 15, "Overprotective: Disadv on your own attacks 1 rnd", "Stern", "+1 AC while an ally is adjacent", "Protection fighting style", "Warding Bond 1/d", "Guardian Soul: Warding Bond 3/d, +1 AC", "order,balm", "If Finish uses Order: +1 Atk.", "If Fold uses Chaos: Unruly (-1 Init)."],
  ["Sandglass Spirit", "Int (Hist)", 15, "Time Slip: lose a turn", "Late", "+1 Init", "Reaction attack 1/d", "Slow 1/d", "Dune Soul: Haste 1/d, Blindness 1/d", "sand,time", "If Quench uses Hourglass: Haste 2/d.", "If Finish uses Tide: Clumped (-1 Dmg)."],
  ["Hollow King Spirit", "Cha (Intim)", 16, "Usurped: Disadv Cha", "Haughty", "Adv Intimidation", "Frightened on crit", "Fear 1/d", "Dread King Soul: Fear 3/d, Command 3/d", "crown,doom", "If Finish uses Crown: Adv Persuasion.", "If Quench uses Radiant: Exposed (-1 Atk)."],
  ["Worldsoul (gamble)", "Wis (Relig)", 19, "Overwhelmed: Stunned 1 rnd, 3d6 Psychic", "Fractured. -2 Atk", "+1d6 of your strongest element", "+2d6. Adv on one save 1/d", "Commune with Nature 1/d", "World Soul: +3d8, Foresight 1/week", "spirit,stone", "If Quench uses Spirit: +1d6 vs Undead.", "If Finish uses Void: Hollowed (-2 Dmg)."]
 ],
 Finish: [
  ["Frost Etch", "Dex (Tools)", 15, "Frostbite: 1d6 Cold to you", "Faded", "+1d4 Cold", "-10ft Speed on hit", "Ice Knife 1/d", "Winter Finish: +2d6 Cold, Cone of Cold 1/d", "frost", "If Soul uses Frost: Winter's Bite.", "If Quench uses Flame: Thaws (-1 Dmg)."],
  ["Lifeline Inlay", "Wis (Med)", 14, "Over-healed: Disadv Con", "Soft", "Heal 1d4 on a kill", "Spare the Dying at range", "Cure Wounds 1/d", "Lifeline Finish: Mass Cure Wounds 1/d", "life", "If Soul uses Life: Heal +1d4.", "If Quench uses Rot: Withers (-1 Dmg)."],
  ["Mindsilver Engrave", "Int (Inv)", 15, "Migraine: Disadv Int", "Faint", "Telepathy 30ft", "+1d4 Psychic", "Detect Thoughts 1/d", "Mindsilver Finish: +2d6 Psychic, Suggestion 1/d", "mind", "If Soul uses Mind: +1 Spell DC.", "If Fold uses Beast: Feral (-1 Atk)."],
  ["Wolfbone Hilt", "Wis (Ani)", 14, "Feral: Disadv Cha", "Lone", "Adv Perception (smell)", "+5ft Speed", "Pack Tactics", "Wolf Finish: Summon Dire Wolf 1/d", "beast", "If Soul uses Beast: Pack Tactics.", "If Quench uses Order: Leashed (-1 Dmg)."],
  ["Chaos Filigree", "Cha (Decep)", 16, "Wild Surge on you", "Erratic. -1 Atk", "1d4 random element", "Wild Surge on crit (your choice)", "Chaos Bolt 1/d", "Entropy Finish: +2d6 random element", "chaos", "If Fold uses Wild: Surge on crit.", "If Soul uses Order: Unravels (-1 Dmg)."],
  ["Graveward Pommel", "Wis (Relig)", 15, "Grave Chill: 1d6 Necrotic to you", "Sickly", "+1d4 vs Undead", "Turn Undead 1/d", "Spirit Guardians 1/d", "Gravewarden Finish: +2d8 vs Undead", "spirit,doom", "If Soul uses Spirit: +1d6 vs Undead.", "If Quench uses Life: Clashes (-1 Atk)."],
  ["Silent Wrap", "Dex (Stealth)", 14, "Deaf 1 hr", "Muffled", "Silent", "Adv Stealth", "Silence 1/d", "Hush Finish: Invisible while still", "silence", "If Soul uses Shadow: +1d6 Sneak.", "If Fold uses Echoing: Hums (No Stealth)."],
  ["Lucky Tassel", "Cha (Persu)", 14, "Unlucky: Nat 1 on 1-2", "Fickle", "Reroll 1 Dmg die", "Reroll 1 Atk/d", "Crit 19-20", "Fortune Finish: Luck feat 2/d", "luck", "If Soul uses Luck: Crit 19-20.", "If Quench uses Doom: Jinxed (-1 Atk)."],
  ["Aether Lacquer", "Int (Arc)", 15, "Arcane Backlash: 1d6 Force to you", "Dull", "+1d4 Force", "Counts as magical", "Magic Missile 1/d", "Aether Finish: +2d6 Force, Dispel Magic 1/d", "aether", "If Soul uses Aether: +1 Spell DC.", "If Quench uses Void: Hollowed (-1 Dmg)."],
  ["Godslayer Rune (gamble)", "Int (Relig)", 19, "Divine Rebuke: 3d6 Radiant to you, Stunned 1 rnd", "Profaned. -2 Atk", "+1d6 vs celestials and fiends", "+2d6. Ignore resistance", "Banishment 1/d", "Deicide Finish: +3d8 vs celestials and fiends, they cannot teleport", "void,truth", "If Soul uses Void: Ignore cover.", "If Quench uses Radiant: Rejected (-2 Dmg)."]
 ]
},
ranged: {
 Heating: [
  ["Frostfire Kiln", "Con (Surv)", 15, "Frostburn: 1d6 to you", "Cracked", "+1d4 Cold or Fire", "Switch element each shot", "Ice Knife arrow 1/d", "Frostfire Kiln: +2d6 Cold and Fire", "frost,flame", "If Core uses Frost: Freezing Arrow.", "If Engraving uses Storm: Shatters."],
  ["Sunwell Kiln", "Wis (Relig)", 15, "Glare", "Dull", "+1d4 Radiant", "+1d6 vs Undead", "Guiding Bolt arrow 1/d", "Dawn Kiln: +2d6 Radiant, Daylight 1/d", "radiant", "If Engraving uses Radiant: Halo Arrow.", "If Core uses Shadow: Dims."],
  ["Nightkiln", "Dex (Stealth)", 15, "Lost in Shadow", "Pale", "Adv Stealth after a shot", "+1d6 Sneak", "Darkness 1/d", "Night Kiln: Invisible after a shot 1/d", "shadow", "If Core uses Shadow: Ghost Arrow.", "If Engraving uses Radiant: Exposed."],
  ["Verdant Kiln", "Wis (Nat)", 14, "Overgrowth", "Soft", "Healing Arrow 1d4 1/d", "+1d4 Radiant", "Cure Wounds by arrow 1/d", "Grove Kiln: arrows sprout Entangle", "life", "If Core uses Life: Healing Arrow +1d4.", "If Fletching uses Rot: Withers."],
  ["Void Kiln", "Int (Arc)", 16, "The Void Looks Back", "Empty", "+1d4 Force", "Ignore half cover", "Misty Step 1/d", "Starless Kiln: +2d6 Force", "void", "If Core uses Void: Phase Arrow.", "If Engraving uses Radiant: Lit."],
  ["Spirit Kiln", "Wis (Relig)", 15, "Haunted", "Pale", "Hits Ethereal", "+1d4 vs Undead", "Spirit arrow 1/d", "Ghost Kiln: +2d8 vs Undead", "spirit", "If Core uses Spirit: Ghost Arrow.", "If Shaping uses Flesh: Rejected."],
  ["Fleshforge Kiln", "Con (Med)", 15, "Burned Skin: 1d6 to you", "Heavy", "Lifesteal 1 HP on hit", "Lifesteal 1d4", "Vampiric arrow 1/d", "Blood Kiln: Lifesteal 2d6", "flesh", "If Core uses Flesh: Living Arrow.", "If Engraving uses Spirit: Withers."],
  ["Dream Kiln", "Cha (Arc)", 15, "Night Terror", "Hollow", "+1d4 Psychic", "Sleep on crit", "Sleep arrow 1/d", "Dream Kiln: +2d6 Psychic", "dream", "If Engraving uses Dream: Sleep Arrow.", "If Core uses Truth: Wakes."],
  ["Chainfire Kiln", "Str (Athl)", 15, "Seized: Restrained 1 rnd", "Heavy", "Tether arrow 1/d", "Restrained on crit", "Hold Person arrow 1/d", "Warden Kiln: Hold Monster arrow 1/d", "chain", "If Core uses Chain: Bound Heart.", "If Fletching uses Chaos: Snaps."],
  ["Hellforge Kiln (gamble)", "Con (Athl)", 19, "Infernal Backdraft: 4d6 Fire to you", "Slagged. -2 Atk", "+1d6 Fire", "+2d6 Fire. Ignore resistance", "Fireball arrow 1/d", "Hellfire Kiln: +3d8 Fire, Fire Storm 1/week", "flame,doom", "If Core uses Flame: Burning Arrow.", "If Engraving uses Frost: Quenched."]
 ],
 Shaping: [
  ["Frostbent Limb", "Wis (Surv)", 15, "Frostbite", "Brittle", "+1d4 Cold", "-10ft Speed on hit", "Ice Knife arrow 1/d", "Winter Limb: +2d6 Cold", "frost", "If Core uses Frost: Freezing Arrow.", "If Heating uses Flame: Thaws."],
  ["Dawnbent Limb", "Wis (Relig)", 15, "Glare", "Dull", "+1d4 Radiant", "+1d6 vs Undead", "Guiding Bolt arrow 1/d", "Sun Limb: +2d6 Radiant", "radiant", "If Engraving uses Radiant: Halo Arrow.", "If Core uses Shadow: Dims."],
  ["Greenwood Limb", "Wis (Nat)", 14, "Splinters", "Soft", "+1 Dmg", "Healing Arrow 1d4 1/d", "Goodberry 1/d", "Living Limb: regrows if broken", "life", "If Core uses Life: Healing Arrow.", "If Heating uses Rot: Withers."],
  ["Luckwood Limb", "Cha (Persu)", 14, "Bad Luck", "Fickle", "Reroll 1 Dmg die", "Reroll 1 Atk/d", "Crit 19-20", "Fortune Limb: Crit 18-20", "luck", "If Core uses Luck: Lucky Shot.", "If Fletching uses Doom: Jinxed."],
  ["Ward Limb", "Int (Inv)", 15, "Rigid", "Stiff", "No Disadv at long range", "+1 Atk at long range", "Arrows ignore wind", "Law Limb: Max Dmg 1/turn", "order", "If Engraving uses Order: True Flight.", "If Core uses Chaos: Warps."],
  ["Chaoswood Limb", "Cha (Decep)", 16, "Wild Surge on you", "Erratic", "1d4 random element", "Surge on crit", "Chaos Bolt arrow 1/d", "Entropy Limb: +2d6 random element", "chaos", "If Fletching uses Chaos: Surge on crit.", "If Engraving uses Order: Unravels."],
  ["Spiritwood Limb", "Wis (Relig)", 15, "Haunted", "Pale", "Hits Ethereal", "+1d4 vs Undead", "Spirit arrow 1/d", "Ghost Limb: +2d8 vs Undead", "spirit", "If Core uses Spirit: Ghost Arrow.", "If Heating uses Flesh: Rejected."],
  ["Kingswood Limb", "Cha (Hist)", 15, "Pretender", "Gaudy", "Adv Persuasion", "+1 Atk vs leaders", "Command arrow 1/d", "Royal Limb: Command 3/d", "crown", "If Core uses Crown: Herald's Arrow.", "If Fletching uses Chain: Shackled."],
  ["Sandwood Limb", "Con (Surv)", 14, "Sandblind", "Gritty", "Blind on crit 1/d", "+1d4 Slash", "Sandstorm arrow 1/d", "Dune Limb: Blindness arrow 3/d", "sand", "If Core uses Sand: Blinding Shot.", "If Heating uses Tide: Clumped."],
  ["Worldtree Limb (gamble)", "Wis (Nat)", 19, "The tree rejects you: 3d6 to you, Restrained 1 rnd", "Dead Wood. -2 Atk", "+1d6 Piercing", "+2d6. Entangle on crit", "Conjure Woodland Beings 1/d", "Yggdrasil Limb: +3d8, Tree Stride 1/d", "life,spirit", "If Core uses Life: Healing Arrow.", "If Heating uses Flame: Burns."]
 ],
 Fletching: [
  ["Phoenix Fletch", "Cha (Perf)", 16, "Burned", "Smoldering", "+1d4 Fire", "Ignite on crit", "Fire arrow 1/d", "Phoenix Fletch: +2d6 Fire, arrow returns", "flame", "If Heating uses Flame: +1d4 Fire.", "If Core uses Frost: Cracks."],
  ["Frost Owl Fletch", "Wis (Surv)", 15, "Frostbite", "Brittle", "+1d4 Cold", "-10ft Speed on hit", "Ice Knife arrow 1/d", "Snow Owl Fletch: +2d6 Cold", "frost", "If Core uses Frost: Freezing Arrow.", "If Heating uses Flame: Thaws."],
  ["Dove Fletch", "Wis (Relig)", 14, "Glare", "Dull", "+1d4 Radiant", "Healing arrow 1d4 1/d", "Guiding Bolt arrow 1/d", "Dove Fletch: +2d6 Radiant", "radiant,balm", "If Engraving uses Radiant: Halo Arrow.", "If Core uses Shadow: Dims."],
  ["Bat Fletch", "Dex (Stealth)", 15, "Lost in Shadow", "Pale", "Blindsight 10ft", "+1d6 Sneak", "Darkness 1/d", "Night Fletch: arrows find hidden foes", "shadow", "If Core uses Shadow: Ghost Arrow.", "If Engraving uses Radiant: Exposed."],
  ["Thunderbird Fletch", "Con (Athl)", 15, "Shocked", "Static", "+1d4 Lightning", "1d4 Thunder in 5ft on crit", "Lightning arrow 1/d", "Thunderbird Fletch: +2d6 Lightning", "storm", "If Heating uses Storm: Thunder Arrow.", "If Shaping uses Stone: Grounded."],
  ["Ironquill Fletch", "Str (Athl)", 14, "Heavy", "Wobbly", "+1 Dmg", "Ignore half cover", "Armor-piercing (ignore 2 AC) 1/d", "Ironquill Fletch: +2d6 vs armored", "iron", "If Shaping uses Iron: +1 Dmg.", "If Core uses Rot: Rusts."],
  ["Clockquill Fletch", "Int (Tink)", 15, "Jammed", "Late", "+1 Init", "Bonus action shot 1/d", "Haste 1/d", "Chrono Fletch: extra shot 1/turn", "time", "If Core uses Time: Haste.", "If Heating uses Rot: Ages."],
  ["Truthquill Fletch", "Wis (Insight)", 15, "Self-Doubt", "Murky", "Arrows reveal invisible", "+1d4 vs illusions", "Faerie Fire 1/d", "Truth Fletch: True Seeing 1/d", "truth", "If Engraving uses Truth: Seeking Arrow.", "If Core uses Dream: Clouded."],
  ["Crownquill Fletch", "Cha (Persu)", 15, "Pretender", "Gaudy", "Adv Persuasion", "+1 Atk vs leaders", "Command arrow 1/d", "Royal Fletch: Command 3/d", "crown", "If Core uses Crown: Herald's Arrow.", "If Shaping uses Chain: Shackled."],
  ["Wyrmscale Fletch (gamble)", "Con (Surv)", 19, "Scale Burn: 3d6 to you", "Scorched. -2 Atk", "+1d6 of a dragon's element", "+2d6. Resist that element", "Dragon's Breath arrow 1/d", "Wyrm Fletch: +3d8, breath weapon arrow 1/d", "flame,crown", "If Core uses Crown: Herald's Arrow.", "If Heating uses Frost: Quenched."]
 ],
 Engraving: [
  ["Life Script", "Wis (Med)", 14, "Overgrowth", "Faded", "Healing arrow 1d4 1/d", "+1d4 Radiant", "Cure Wounds arrow 1/d", "Life Rune: Mass Healing Word arrow 1/d", "life", "If Core uses Life: Healing Arrow.", "If Heating uses Rot: Withers."],
  ["Shadow Script", "Dex (Stealth)", 15, "Lost in Shadow", "Pale", "Adv Stealth after a shot", "+1d6 Sneak", "Darkness 1/d", "Shadow Rune: Invisible after a shot 1/d", "shadow", "If Core uses Shadow: Ghost Arrow.", "If Shaping uses Radiant: Exposed."],
  ["Mind Script", "Int (Arc)", 15, "Migraine", "Faint", "+1d4 Psychic", "Detect Thoughts 1/d", "Suggestion arrow 1/d", "Mind Rune: +2d6 Psychic", "mind", "If Core uses Mind: Psychic Shot.", "If Fletching uses Beast: Feral."],
  ["Beast Script", "Wis (Ani)", 14, "Feral", "Lone", "+1d4 vs beasts", "Hunter's Mark 1/d", "Conjure Animals 1/d", "Beast Rune: +2d6 vs beasts", "beast", "If Heating uses Beast: Pack Shot.", "If Core uses Order: Leashed."],
  ["Silence Script", "Dex (Sleight)", 14, "Deaf", "Muffled", "Silent shots", "Silence arrow 1/d", "Target can't cast verbal spells 1 rnd", "Hush Rune: Silence 3/d", "silence", "If Fletching uses Silence: Whisper Arrow.", "If Core uses Song: Hums."],
  ["Luck Script", "Cha (Persu)", 14, "Bad Luck", "Fickle", "Reroll 1 Dmg die", "Reroll 1 Atk/d", "Crit 19-20", "Fortune Rune: Crit 18-20", "luck", "If Core uses Luck: Lucky Shot.", "If Fletching uses Doom: Jinxed."],
  ["Rot Script", "Con (Med)", 15, "Spores", "Rotten", "+1d4 Necrotic", "Target -1 AC 1 rnd", "Blight arrow 1/d", "Rot Rune: +2d6 Necrotic", "rot", "If Heating uses Rot: Blight Arrow.", "If Core uses Life: Withers."],
  ["Venom Script", "Dex (Sleight)", 15, "Self-Poisoned", "Brittle", "+1d4 Poison", "Poisoned on crit", "Ray of Sickness arrow 1/d", "Venom Rune: +2d6 Poison", "venom", "If Fletching uses Venom: Toxic Arrow.", "If Core uses Balm: Neutralized."],
  ["Chain Script", "Str (Athl)", 15, "Seized", "Heavy", "Tether arrow 1/d", "Restrained on crit", "Hold Person arrow 1/d", "Chain Rune: Hold Monster arrow 1/d", "chain", "If Core uses Chain: Bound Heart.", "If Fletching uses Chaos: Snaps."],
  ["Apocalypse Script (gamble)", "Int (Arc)", 19, "The script reads you back: 3d6 Psychic, Frightened 1 hr", "Illegible. -2 Atk", "+1d6 Necrotic", "+2d6 Necrotic. Frightened on crit", "Blight arrow 1/d", "End Rune: +3d8 Necrotic, Power Word Kill arrow 1/year", "doom,time", "If Core uses Doom: Fated Arrow.", "If Heating uses Life: Rejected."]
 ],
 Core: [
  ["Ember Heart", "Con (Athl)", 15, "Burned", "Smoky", "+1d4 Fire", "Ignite on crit", "Fire arrow 1/d", "Fire Heart: +2d6 Fire", "flame", "If Heating uses Flame: Burning Arrow.", "If Shaping uses Frost: Cracks."],
  ["Sun Heart", "Wis (Relig)", 15, "Glare", "Dull", "+1d4 Radiant", "+1d6 vs Undead", "Guiding Bolt arrow 1/d", "Sunfire Heart: +2d6 Radiant", "radiant", "If Engraving uses Radiant: Halo Arrow.", "If Shaping uses Shadow: Dims."],
  ["Storm Heart", "Con (Athl)", 15, "Shocked", "Static", "+1d4 Lightning", "Chains to a 2nd target 1/d", "Lightning arrow 1/d", "Tempest Heart: +2d6 Lightning", "storm", "If Heating uses Storm: Thunder Arrow.", "If Fletching uses Stone: Grounded."],
  ["Stone Heart", "Str (Athl)", 14, "Heavy Heart", "Cracked", "+1 Dmg", "Prone on crit", "Earth Tremor arrow 1/d", "Mountain Heart: +2d6 Bludgeoning", "stone", "If Shaping uses Stone: Mountain Shot.", "If Heating uses Tide: Erodes."],
  ["Aether Heart", "Int (Arc)", 15, "Arcane Backlash", "Dull", "+1d4 Force", "Counts as magical", "Magic Missile arrow 1/d", "Aether Heart: +2d6 Force", "aether", "If Engraving uses Aether: True Flight.", "If Heating uses Void: Hollowed."],
  ["Song Heart", "Cha (Perf)", 15, "Shrieks", "Off-key", "Whistling arrows: allies +1 vs Fear", "+1d4 Thunder", "Inspire 1/d", "Choir Heart: allies +1 Atk", "song", "If Fletching uses Song: Singing Arrow.", "If Shaping uses Silence: Mute."],
  ["Silent Heart Core", "Dex (Stealth)", 14, "Deaf", "Muffled", "Silent shots", "Adv Stealth", "Silence arrow 1/d", "Hush Heart: Invisible while still", "silence", "If Engraving uses Silence: Whisper Arrow.", "If Fletching uses Song: Hums."],
  ["Rot Heart", "Con (Med)", 15, "Spores", "Rotten", "+1d4 Necrotic", "Target -1 AC 1 rnd", "Blight arrow 1/d", "Rot Heart: +2d6 Necrotic", "rot", "If Engraving uses Rot: Blight Arrow.", "If Heating uses Life: Withers."],
  ["Balm Heart", "Wis (Med)", 14, "Too Gentle", "Soft", "Healing arrow 1d4 1/d", "Lesser Restoration arrow 1/d", "Cure Wounds arrow 1/d", "Mercy Heart: Mass Healing Word arrow 1/d", "balm", "If Fletching uses Mending: Healing Arrow.", "If Engraving uses Venom: Tainted."],
  ["Black Hole Heart (gamble)", "Int (Arc)", 19, "Event Horizon: 3d6 Force to you, pulled 10ft", "Collapsed. -2 Atk", "+1d6 Force", "+2d6 Force. Pull 10ft on hit", "Gravity Well arrow 1/d", "Singularity Heart: +3d8 Force, Reverse Gravity 1/week", "void,time", "If Engraving uses Null: Phase Arrow.", "If Heating uses Radiant: Lit."]
 ]
},
armor: {
 Shaping: [
  ["Emberplate Hammering", "Con (Athl)", 15, "Burned", "Smoky", "Resist Fire", "Attackers take 1d4 Fire", "Fire Shield 1/d", "Pyre Plate: Immune Fire", "flame", "If Runes uses Fire: Pyre Ward.", "If Tempering uses Frost: Cracks."],
  ["Stormplate Hammering", "Str (Athl)", 15, "Shocked", "Static", "Resist Lightning", "Attackers take 1d4 Lightning", "Thunderwave 1/d", "Storm Plate: Immune Lightning", "storm", "If Runes uses Storm: Thunder Ward.", "If Core uses Stone: Grounded."],
  ["Mindplate Hammering", "Int (Arc)", 15, "Migraine", "Faint", "Resist Psychic", "Adv Int saves", "Immune Charm 1/d", "Mind Plate: Immune Psychic", "mind", "If Runes uses Thought: Thought Ward.", "If Core uses Beast: Feral."],
  ["Songplate Hammering", "Cha (Perf)", 15, "Clanks", "Off-key", "Allies +1 vs Fear", "Resist Thunder", "Inspire 1/d", "Choir Plate: allies +1 AC within 10ft", "song", "If Joining uses Chiming: Choir Mail.", "If Tempering uses Silence: Mute."],
  ["Doomplate Hammering", "Wis (Relig)", 16, "Grave Chill", "Sickly", "Resist Necrotic", "Attackers -1 next save", "Bane 1/d", "Doom Plate: attackers Bane 3/d", "doom", "If Core uses Grave: Doom Heart.", "If Runes uses Luck: Clashes."],
  ["Timeplate Hammering", "Int (Hist)", 16, "Time Slip", "Late", "+1 Init", "Reaction +2 AC 1/d", "Slow attackers 1/d", "Ageless Plate: Haste 1/d", "time", "If Core uses Clockwork: Chrono Heart.", "If Runes uses Rot: Ages."],
  ["Dreamplate Hammering", "Cha (Arc)", 15, "Night Terror", "Hollow", "Resist Psychic", "Attackers Disadv 1/d (illusory double)", "Mirror Image 1/d", "Dream Plate: Mislead 1/week", "dream", "If Runes uses Dream: Dream Ward.", "If Core uses Truth: Wakes."],
  ["Venomplate Hammering", "Dex (Sleight)", 15, "Self-Poisoned", "Brittle", "Resist Poison", "Attackers take 1d4 Poison", "Ray of Sickness reaction 1/d", "Serpent Plate: Immune Poison", "venom", "If Core uses Viper: Serpent Heart.", "If Tempering uses Balm: Neutralized."],
  ["Balmplate Hammering", "Wis (Med)", 14, "Too Soft", "Soft", "Resist Poison", "Regain 1d4 on short rest", "Lesser Restoration 1/d", "Mercy Plate: Greater Restoration 1/d", "balm", "If Tempering uses Balm: Mercy Shell.", "If Joining uses Venom: Tainted."],
  ["Dragonscale Hammering (gamble)", "Str (Athl)", 19, "Scale Burn: 4d6 Fire to you", "Scorched. -2 AC", "Resist Fire", "+1 AC. Attackers take 1d6 Fire", "Dragon Fear 1/d", "Dragonscale Plate: +2 AC, Immune Fire, breath weapon 1/d", "flame,crown", "If Core uses Crown: Throne Heart.", "If Tempering uses Frost: Cracks."]
 ],
 Joining: [
  ["Ember Rivets", "Con (Athl)", 15, "Burned", "Smoky", "Resist Fire", "Attackers take 1d4 Fire", "Fire Shield 1/d", "Ember Mail: Immune Fire", "flame", "If Runes uses Fire: Pyre Ward.", "If Tempering uses Frost: Cracks."],
  ["Frost Links", "Con (Surv)", 15, "Frostbite", "Brittle", "Resist Cold", "Attackers -10ft Speed", "Armor of Agathys 1/d", "Rime Mail: Immune Cold", "frost", "If Runes uses Ice: Winter Ward.", "If Core uses Flame: Thaws."],
  ["Radiant Seams", "Wis (Relig)", 15, "Glare", "Dull", "Shed light 10ft", "Resist Radiant", "Blinding flash 1/d", "Dawn Mail: Daylight 1/d", "radiant", "If Runes uses Radiant: Halo.", "If Core uses Shadow: Dims."],
  ["Shadow Stitching", "Dex (Stealth)", 15, "Lost in Shadow", "Pale", "No Stealth Disadv", "Adv Stealth in dim light", "Darkness 1/d", "Night Mail: Invisible in darkness", "shadow", "If Core uses Shadow: Shade Mantle.", "If Runes uses Radiant: Exposed."],
  ["Void Links", "Int (Arc)", 16, "The Void Looks Back", "Empty", "Resist Force", "Misty Step when hit 1/d", "Blink 1/d", "Void Mail: Dimension Door when hit 1/d", "void", "If Core uses Void: Phase Heart.", "If Shaping uses Radiant: Lit."],
  ["Aether Seams", "Int (Arc)", 15, "Arcane Backlash", "Dull", "Adv vs spells 1/d", "Resist Force", "Shield 1/d", "Aether Mail: Counterspell 1/d", "aether", "If Runes uses Aether: Spellguard.", "If Core uses Void: Hollowed."],
  ["Mind Links", "Int (Arc)", 15, "Migraine", "Faint", "Resist Psychic", "Adv Wis saves", "Immune Charm 1/d", "Mind Mail: Immune Psychic", "mind", "If Runes uses Thought: Thought Ward.", "If Core uses Beast: Feral."],
  ["Chaos Seams", "Cha (Decep)", 16, "Wild Surge on you", "Erratic", "Resist a random element each day", "Teleport 10ft when hit 1/d", "Shifting Resist", "Chaos Mail: Resist 2 random", "chaos", "If Tempering uses Chaos: Shifting Resist.", "If Runes uses Order: Unstable."],
  ["Time Links", "Int (Hist)", 16, "Time Slip", "Late", "+1 Init", "Reaction +2 AC 1/d", "Slow 1/d", "Ageless Mail: Haste 1/d", "time", "If Core uses Clockwork: Chrono Heart.", "If Runes uses Rot: Ages."],
  ["Soulbound Joining (gamble)", "Wis (Relig)", 19, "Soul Nick: max HP -10 until a long rest", "Rejected. -2 AC", "Resist Necrotic", "+1 AC. Adv vs Frightened", "Spirit Guardians 1/d", "Soulbound Mail: +2 AC, return from death 1/year", "spirit,life", "If Runes uses Spirit: Ghost Ward.", "If Shaping uses Flesh: Rejected."]
 ],
 Tempering: [
  ["Ember Temper", "Con (Athl)", 15, "Burned", "Smoky", "Resist Fire", "Attackers take 1d4 Fire", "Fire Shield 1/d", "Ember Shell: Immune Fire", "flame", "If Runes uses Fire: Pyre Ward.", "If Core uses Frost: Cracks."],
  ["Sunlit Temper", "Wis (Relig)", 15, "Glare", "Dull", "Resist Radiant", "Shed light 10ft", "Blinding flash 1/d", "Dawn Shell: Daylight 1/d", "radiant", "If Runes uses Radiant: Halo.", "If Core uses Shadow: Dims."],
  ["Voidwater Temper", "Int (Arc)", 16, "The Void Looks Back", "Empty", "Resist Force", "Misty Step when hit 1/d", "Blink 1/d", "Void Shell: Etherealness 1/week", "void", "If Core uses Void: Phase Heart.", "If Runes uses Radiant: Lit."],
  ["Aether Temper", "Int (Arc)", 15, "Arcane Backlash", "Dull", "Adv vs spells 1/d", "Resist Force", "Shield 1/d", "Aether Shell: Counterspell 1/d", "aether", "If Runes uses Aether: Spellguard.", "If Joining uses Void: Hollowed."],
  ["Beastblood Temper", "Wis (Surv)", 14, "Feral", "Lone", "+5ft Speed", "Adv Str checks", "Climb Speed", "Beast Shell: Wild Shape keeps the armor", "beast", "If Core uses Beast: Wildhide.", "If Runes uses Order: Unruly."],
  ["Lawwater Temper", "Int (Inv)", 15, "Rigid", "Stiff", "+1 AC vs Shove", "Adv vs Charm", "Globe of Protection 1/d", "Law Shell: +2 AC while still", "order", "If Runes uses Law: Aegis of Law.", "If Core uses Chaos: Buckles."],
  ["Songwater Temper", "Cha (Perf)", 15, "Shrieks", "Off-key", "Allies +1 vs Fear", "Resist Thunder", "Inspire 1/d", "Choir Shell: allies +1 AC", "song", "If Joining uses Chiming: Choir Mail.", "If Runes uses Silence: Mute."],
  ["Doomwater Temper", "Wis (Relig)", 16, "Grave Chill", "Sickly", "Resist Necrotic", "Attackers -1 next save", "Bane 1/d", "Doom Shell: Bane 3/d", "doom", "If Core uses Grave: Doom Heart.", "If Runes uses Luck: Clashes."],
  ["Dreamwater Temper", "Cha (Arc)", 15, "Night Terror", "Hollow", "Resist Psychic", "Attackers Disadv 1/d", "Mirror Image 1/d", "Dream Shell: Mislead 1/week", "dream", "If Runes uses Dream: Dream Ward.", "If Core uses Truth: Wakes."],
  ["Starsteel Temper (gamble)", "Int (Arc)", 19, "Star Burn: 3d6 Radiant to you", "Shattered. -2 AC", "Resist Force and Radiant", "+1 AC. Adv vs spells", "Shield of Stars 1/d (+5 AC)", "Starsteel Shell: +2 AC, Spell Turning 1/d", "aether,radiant", "If Runes uses Aether: Spellguard.", "If Core uses Void: Hollowed."]
 ],
 Runes: [
  ["Radiant Rune", "Wis (Relig)", 15, "Glare", "Dull", "Resist Radiant", "Blinding flash 1/d", "Daylight 1/d", "Dawn Ward: Immune Radiant", "radiant", "If Shaping uses Radiant: Halo.", "If Core uses Shadow: Dims."],
  ["Shadow Rune", "Dex (Stealth)", 15, "Lost in Shadow", "Pale", "No Stealth Disadv", "Adv Stealth in dim light", "Darkness 1/d", "Night Ward: Invisible in darkness", "shadow", "If Core uses Shadow: Shade Mantle.", "If Shaping uses Radiant: Exposed."],
  ["Life Rune", "Wis (Med)", 14, "Overgrowth", "Faded", "Max HP +2", "Regain 1d4 on short rest", "Regen 1/turn below half", "Green Ward: Regen 3/turn", "life", "If Core uses Life: Living Carapace.", "If Joining uses Rot: Withers."],
  ["Stone Rune", "Str (Athl)", 14, "Heavy", "Cracked", "+1 AC vs Shove", "Cannot be knocked prone", "Stoneskin 1/d", "Mountain Ward: +2 AC", "stone", "If Shaping uses Stone: Bulwark.", "If Tempering uses Tide: Erodes."],
  ["Beast Rune", "Wis (Ani)", 14, "Feral", "Lone", "Speak with Animals", "+5ft Speed", "Beast Sense 1/d", "Beast Ward: Wild Shape keeps the armor", "beast", "If Core uses Beast: Wildhide.", "If Joining uses Order: Unruly."],
  ["Silence Rune", "Dex (Sleight)", 14, "Deaf", "Muffled", "No Stealth Disadv", "Silent", "Silence 1/d", "Hush Ward: Invisible while still", "silence", "If Joining uses Silence: Whisper Mail.", "If Core uses Song: Hums."],
  ["Flesh Rune", "Con (Athl)", 15, "Bruised", "Heavy", "Max HP +2", "Adv Con saves", "Second Wind 1/d", "Flesh Ward: Regen 3/turn", "flesh", "If Core uses Flesh: Living Carapace.", "If Shaping uses Spirit: Withers."],
  ["Rot Rune", "Con (Med)", 15, "Spores", "Rotten", "Resist Necrotic", "Attackers -1 AC 1 rnd", "Blight reaction 1/d", "Rot Ward: attackers take 1d6 Necrotic", "rot", "If Core uses Grave: Doom Heart.", "If Tempering uses Life: Withers."],
  ["Sand Rune", "Con (Surv)", 14, "Sandblind", "Gritty", "No thirst", "Attackers Blinded on a crit 1/d", "Sandstorm 1/d", "Dune Ward: Blink in sand 3/d", "sand", "If Joining uses Dune: Desert Mail.", "If Core uses Tide: Clumped."],
  ["Runes of Unmaking (gamble)", "Int (Arc)", 19, "The runes unmake you: 3d6 Force, -1 max HP permanently until Greater Restoration", "Erased. -2 AC", "Resist Force", "Adv vs spells", "Dispel Magic reaction 1/d", "Unmaking Ward: +2 AC, Antimagic Field 1/week", "void,chain", "If Core uses Void: Phase Heart.", "If Shaping uses Aether: Unravels."]
 ],
 Core: [
  ["Ember Core", "Con (Athl)", 15, "Burned", "Smoky", "Resist Fire", "Attackers take 1d4 Fire", "Fire Shield 1/d", "Ember Heart: Immune Fire", "flame", "If Runes uses Fire: Pyre Ward.", "If Tempering uses Frost: Cracks."],
  ["Storm Core", "Str (Athl)", 15, "Shocked", "Static", "Resist Lightning", "Attackers take 1d4 Lightning", "Thunderwave 1/d", "Storm Heart: Immune Lightning", "storm", "If Runes uses Storm: Storm Ward.", "If Shaping uses Stone: Grounded."],
  ["Aether Core", "Int (Arc)", 15, "Arcane Backlash", "Dull", "Adv vs spells 1/d", "Resist Force", "Shield 1/d", "Aether Heart: Counterspell 1/d", "aether", "If Runes uses Aether: Spellguard.", "If Joining uses Void: Hollowed."],
  ["Mind Core", "Int (Arc)", 15, "Migraine", "Faint", "Resist Psychic", "Adv Int saves", "Immune Charm 1/d", "Mind Heart: Immune Psychic", "mind", "If Runes uses Thought: Thought Ward.", "If Joining uses Beast: Feral."],
  ["Chaos Core", "Cha (Decep)", 16, "Wild Surge on you", "Erratic", "Resist a random element each day", "Teleport 10ft when hit 1/d", "Shifting Resist", "Chaos Heart: Resist 2 random", "chaos", "If Tempering uses Chaos: Shifting Resist.", "If Runes uses Order: Unstable."],
  ["Song Core", "Cha (Perf)", 15, "Shrieks", "Off-key", "Allies +1 vs Fear", "Resist Thunder", "Inspire 1/d", "Choir Heart: allies +1 AC", "song", "If Joining uses Chiming: Choir Mail.", "If Tempering uses Silence: Mute."],
  ["Truth Core", "Wis (Insight)", 15, "Self-Doubt", "Murky", "Know when you are lied to 1/d", "Adv vs illusions", "See Invisibility 1/d", "Truth Heart: True Seeing 1/d", "truth", "If Runes uses Witness: Truth Ward.", "If Shaping uses Dream: Clouded."],
  ["Rot Core", "Con (Med)", 15, "Spores", "Rotten", "Resist Necrotic", "Attackers -1 AC 1 rnd", "Blight reaction 1/d", "Rot Heart: attackers take 1d6 Necrotic", "rot", "If Runes uses Rot: Rot Ward.", "If Tempering uses Life: Withers."],
  ["Balm Core", "Wis (Med)", 14, "Too Soft", "Soft", "Resist Poison", "Regain 1d4 on short rest", "Lesser Restoration 1/d", "Mercy Heart: Greater Restoration 1/d", "balm", "If Tempering uses Balm: Mercy Shell.", "If Joining uses Venom: Tainted."],
  ["Phoenix Core (gamble)", "Cha (Perf)", 19, "Burned Alive: 4d6 Fire to you", "Ashen. -2 AC", "Resist Fire", "+1 AC. Rise at 1 HP once per long rest", "Fire Shield 1/d", "Phoenix Heart: +2 AC, Revivify yourself 1/week", "flame,life", "If Runes uses Fire: Pyre Ward.", "If Tempering uses Frost: Cracks."]
 ]
},
arcane: {
 Shape: [
  ["Ember Whittling", "Con (Perf)", 15, "Burned (1d6 to you)", "Smoky", "+1 Fire die", "Burning Hands 1/d", "Fireball +1d6", "Pyre Focus: Fire Storm 1/week", "flame", "Flame: +1 Fire die", "Frost: Cracks (lose 1 slot)"],
  ["Frost Whittling", "Wis (Survival)", 15, "Frostbite", "Brittle", "+1 Cold die", "Ice Knife 1/d", "Cone of Cold +1d8", "Winter Focus: Freezing Sphere 1/week", "frost", "Frost: +1 Cold die", "Flame: Thaws (lose 1 slot)"],
  ["Shadow Turning", "Dex (Stealth)", 15, "Lost in Shadow", "Pale", "+1 Necrotic die", "Darkness 1/d", "Shadow Blade 1/d", "Night Focus: Invisible after a spell 1/d", "shadow", "Shadow: +1 Necrotic die", "Radiant: Exposed (Disadv Stealth)"],
  ["Venom Carving", "Dex (Sleight)", 15, "Self-Poisoned", "Brittle", "+1 Poison die", "Ray of Sickness 1/d", "Poison Spray ignores resistance", "Serpent Focus: Cloudkill 1/d", "venom", "Venom: +1 Poison die", "Balm: Neutralized (No Poison)"],
  ["Chain Carving", "Str (Athletics)", 15, "Seized (Restrained 1 rnd)", "Heavy", "Hold Person +1 DC", "Tether 1/d", "Hold Monster 1/d", "Chain Focus: Forcecage 1/week", "chain", "Chain: Hold +1 DC", "Chaos: Snaps (lose 1 slot)"],
  ["Flesh Shaping", "Con (Medicine)", 15, "Bruised (1d6 to you)", "Heavy", "Healing +1", "False Life 1/d", "Vampiric Touch 1/d", "Flesh Focus: Regenerate 1/week", "flesh", "Flesh: False Life +1d4", "Spirit: Withers (lose 1 slot)"],
  ["Silence Carving", "Dex (Sleight)", 14, "Deaf 1 hr", "Muffled", "Subtle casting 1/d", "Silence 1/d", "Counterspell +1 1/d", "Hush Focus: cast without words always", "silence", "Silence: Subtle 1/d", "Song: Hums (Disadv Stealth)"],
  ["Luck Carving", "Cha (Persuasion)", 14, "Bad Luck (Nat 1 on 1-2)", "Fickle", "Reroll 1 spell damage die", "Reroll a save 1/d", "Spell crit on 19-20", "Fortune Focus: Luck feat 3/d", "luck", "Luck: reroll 1 die", "Doom: Jinxed (Disadv 1st save)"],
  ["Sand Shaping", "Con (Survival)", 14, "Sandblind", "Gritty", "Blind on spell crit", "Sandstorm 1/d", "Blindness 1/d", "Dune Focus: Sunburst 1/week", "sand", "Sand: Blind 1/d", "Tide: Clumped (Disadv Concentration)"],
  ["Heartwood of the World (gamble)", "Wis (Nature)", 19, "The tree remembers you: 3d6 to you, Restrained 1 rnd", "Dead Wood (lose 1 slot)", "+1 spell save DC vs fey", "Commune with Nature 1/d", "Tree Stride 1/d", "World Focus: Shapechange 1/year, +2 Spell DC", "life,spirit", "Life: Healing +1", "Rot: Withers (Disadv Concentration)"]
 ],
 Lattice: [
  ["Ember Lattice", "Con (Performance)", 15, "Burned", "Smoky", "+1 Fire die", "Burning Hands 1/d", "Fireball +1d6", "Pyre Lattice: Fire Storm 1/week", "flame", "Flame: +1 Fire die", "Frost: Cracks (lose 1 slot)"],
  ["Shadow Lattice", "Dex (Stealth)", 15, "Lost in Shadow", "Pale", "+1 Necrotic die", "Darkness 1/d", "Shadow Blade 1/d", "Night Lattice: Invisible after a spell 1/d", "shadow", "Shadow: +1 Necrotic die", "Radiant: Exposed (Disadv Stealth)"],
  ["Beast Lattice", "Wis (Animal)", 14, "Angry Spirit", "Lifeless", "Speak with Animals", "Beast Sense 1/d", "Conjure Animals +1 beast", "Wild Lattice: Conjure Animals 1/d free", "beast", "Beast: Conjure +1 beast", "Order: Unruly (Disadv Concentration)"],
  ["Chaos Lattice", "Cha (Deception)", 16, "Wild Surge on you", "Erratic", "Surge on crit (choose)", "Chaos Bolt 1/d", "Regain slot on 20", "Entropy Lattice: Surge at will", "chaos", "Chaos: Surge on crit", "Order: Unravel (lose 1 slot)"],
  ["Doom Lattice", "Wis (Medicine)", 16, "Grave Rot", "Sickly", "Target -1 next save", "Bane 1/d", "Blight +1d8", "Doom Lattice: Circle of Death 1/d", "doom", "Doom: Bane +1 DC", "Luck: Jinx (Disadv 1st save)"],
  ["Rot Lattice", "Con (Medicine)", 15, "Spores", "Rotten", "+1 Necrotic die", "Ray of Sickness 1/d", "Blight 1/d", "Rot Lattice: Contagion 1/d", "rot", "Rot: +1 Necrotic die", "Life: Withers (lose 1 slot)"],
  ["Tide Lattice", "Wis (Nature)", 15, "Undertow", "Waterlogged", "Shape Water", "Tidal Wave 1/d", "Control Water 1/d", "Ocean Lattice: Tsunami 1/week", "tide", "Tide: +1 Spell DC", "Sand: Silted (Disadv Concentration)"],
  ["Balm Lattice", "Wis (Medicine)", 14, "Too Gentle", "Soft", "Healing +1", "Lesser Restoration 1/d", "Mass Cure Wounds +1d8", "Mercy Lattice: Heal 1/week", "balm", "Balm: Healing +1", "Venom: Tainted (lose 1 slot)"],
  ["Crown Lattice", "Cha (Intimidation)", 15, "Usurper", "Gaudy", "Adv Persuasion", "Command 1/d", "Mass Suggestion 1/d", "Throne Lattice: Dominate Person 1/d", "crown", "Crown: Command +1 target", "Chain: Shackled (Disadv Concentration)"],
  ["Lattice of Ages (gamble)", "Int (History)", 19, "Aged (you age 1d10 years)", "Brittle with age (lose 1 slot)", "+1 Init", "Haste 1/d", "Slow +1 target", "Ageless Lattice: Time Stop 1/week, +2 Spell DC", "time,aether", "Time: Haste 1/d", "Rot: Ages (Disadv Concentration)"]
 ],
 Infuse: [
  ["Frost Infusion", "Wis (Survival)", 15, "Frostbite", "Brittle", "+1 Cold die", "Ice Knife 1/d", "Cone of Cold +1d8", "Winter Focus: Freezing Sphere 1/week", "frost", "Frost: +1 Cold die", "Flame: Thaws (lose 1 slot)"],
  ["Iron Infusion", "Str (Athletics)", 14, "Heavy", "Rusted", "+1 AC while concentrating", "Shield 1/d", "Concentration Adv", "Iron Focus: Wall of Force 1/d", "iron", "Iron: +1 Concentration", "Rot: Rusts (lose 1 slot)"],
  ["Stone Infusion", "Str (Athletics)", 14, "Heavy", "Cracked", "+1 Concentration", "Stoneskin 1/d", "Wall of Stone 1/d", "Mountain Focus: Earthquake 1/week", "stone", "Stone: +1 Concentration", "Tide: Erodes (lose 1 slot)"],
  ["Silence Infusion", "Dex (Sleight)", 14, "Deaf", "Muffled", "Subtle casting 1/d", "Silence 1/d", "Counterspell +1 1/d", "Hush Focus: cast without words always", "silence", "Silence: Subtle 1/d", "Song: Hums (Disadv Stealth)"],
  ["Luck Infusion", "Cha (Persuasion)", 14, "Bad Luck", "Fickle", "Reroll 1 spell damage die", "Reroll a save 1/d", "Spell crit on 19-20", "Fortune Focus: Luck feat 3/d", "luck", "Luck: reroll 1 die", "Doom: Jinxed (Disadv 1st save)"],
  ["Dream Infusion", "Cha (Arcana)", 15, "Night Terror", "Hollow", "+1 Psychic die", "Sleep 1/d", "Hypnotic Pattern 1/d", "Dream Focus: Dream 1/week", "dream", "Dream: Sleep +1d8", "Truth: Wakes (Disadv Concentration)"],
  ["Truth Infusion", "Wis (Insight)", 15, "Self-Doubt", "Murky", "Detect Lies 1/d", "Zone of Truth 1/d", "See Invisibility 1/d", "Truth Focus: True Seeing at will", "truth", "Truth: Zone of Truth +1 DC", "Dream: Clouded (Disadv Insight)"],
  ["Chain Infusion", "Str (Athletics)", 15, "Seized", "Heavy", "Hold Person +1 DC", "Tether 1/d", "Hold Monster 1/d", "Chain Focus: Forcecage 1/week", "chain", "Chain: Hold +1 DC", "Chaos: Snaps (lose 1 slot)"],
  ["Time Infusion", "Int (History)", 16, "Time Slip", "Late", "+1 Init", "Haste 1/d", "Slow 1/d", "Chrono Focus: extra cantrip each turn", "time", "Time: Haste 1/d", "Rot: Ages (lose 1 slot)"],
  ["Elder Brain Infusion (gamble)", "Int (Arcana)", 19, "Mind Flayed: Stunned 1 rnd, 3d6 Psychic", "Hollow Mind (lose 1 slot)", "+1 Psychic die", "Telepathy 120ft", "Synaptic Static 1/d", "Elder Focus: Dominate Monster 1/week, +2 Spell DC", "mind,void", "Mind: +1 DC Enchantment", "Beast: Feral (Disadv Concentration)"]
 ],
 Polish: [
  ["Ember Polish", "Con (Performance)", 15, "Burned", "Smoky", "+1 Fire die", "Burning Hands 1/d", "Fireball +1d6", "Pyre Focus: Fire Storm 1/week", "flame", "Flame: +1 Fire die", "Frost: Cracks (lose 1 slot)"],
  ["Radiant Polish", "Wis (Religion)", 15, "Glare", "Dull", "+1 Radiant die", "Guiding Bolt 1/d", "Daylight 1/d", "Dawn Focus: Sunbeam 1/d", "radiant", "Radiant: +1 Radiant die", "Shadow: Dims (lose 1 slot)"],
  ["Beast Polish", "Wis (Animal)", 14, "Angry Spirit", "Lifeless", "Speak with Animals", "Beast Sense 1/d", "Conjure Animals +1 beast", "Wild Focus: Conjure Animals 1/d free", "beast", "Beast: Conjure +1 beast", "Order: Unruly (Disadv Concentration)"],
  ["Order Polish", "Int (Investigation)", 15, "Rigid", "Stiff", "+1 Concentration", "Counterspell +1 1/d", "Globe of Protection 1/d", "Codex Focus: Globe of Invulnerability 1/d", "order", "Order: +1 Concentration", "Chaos: Unravel (lose 1 slot)"],
  ["Doom Polish", "Wis (Medicine)", 16, "Grave Rot", "Sickly", "Target -1 next save", "Bane 1/d", "Blight +1d8", "Doom Focus: Circle of Death 1/d", "doom", "Doom: Bane +1 DC", "Luck: Jinx (Disadv 1st save)"],
  ["Rot Polish", "Con (Medicine)", 15, "Spores", "Rotten", "+1 Necrotic die", "Ray of Sickness 1/d", "Blight 1/d", "Rot Focus: Contagion 1/d", "rot", "Rot: +1 Necrotic die", "Life: Withers (lose 1 slot)"],
  ["Balm Polish", "Wis (Medicine)", 14, "Too Gentle", "Soft", "Healing +1", "Lesser Restoration 1/d", "Mass Cure Wounds +1d8", "Mercy Focus: Heal 1/week", "balm", "Balm: Healing +1", "Venom: Tainted (lose 1 slot)"],
  ["Chain Polish", "Str (Athletics)", 15, "Seized", "Heavy", "Hold Person +1 DC", "Tether 1/d", "Hold Monster 1/d", "Chain Focus: Forcecage 1/week", "chain", "Chain: Hold +1 DC", "Chaos: Snaps (lose 1 slot)"],
  ["Tide Polish", "Wis (Nature)", 15, "Undertow", "Waterlogged", "Shape Water", "Tidal Wave 1/d", "Control Water 1/d", "Ocean Focus: Tsunami 1/week", "tide", "Tide: +1 Spell DC", "Sand: Silted (Disadv Concentration)"],
  ["Polish of the Void Sun (gamble)", "Int (Arcana)", 19, "Eclipsed: Blinded 1 hr, 3d6 Necrotic", "Lightless (lose 1 slot)", "+1 Radiant or Necrotic die", "Darkness or Daylight 1/d", "Sunbeam or Hunger of Hadar 1/d", "Eclipse Focus: Sunburst and Darkness at will 1/d, +2 Spell DC", "void,radiant", "Void: +1 Force die", "Radiant: Lit (Disadv Stealth)"]
 ]
}
};
