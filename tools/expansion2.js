/*
 * Grand Forge expansion 2: techniques that bring every method step to 20.
 * Same row format as expansion.js:
 * [name, check, DC I, natural 1, failure, basic, great, legendary, natural 20, essences, synergy, risk]
 * The last row of each step is a "gamble": a higher DC and a harsher failure for a stronger top result.
 */
module.exports = {
weapon: {
 Fold: [
  ["Tidewrought Fold", "Wis (Nat)", 15, "Undertow: Prone", "Waterlogged. -1 Dmg", "Shove 5ft on hit 1/turn", "+1d4 Cold. Shove 10ft", "Pull 15ft 1/turn", "Riptide Edge: +2d6 Cold, drag target 20ft", "tide", "If Quench uses Tide: Swim Speed.", "If Finish uses Sand: Silted (-1 Atk)."],
  ["Serpent Fold", "Dex (Sleight)", 15, "Self-Poisoned: Poisoned 1 hr", "Brittle. -1 Atk", "+1d4 Poison", "+1d6 Poison", "Poisoned on crit (DC 14)", "Hydra Edge: +2d6 Poison, poison spreads to a 2nd target", "venom", "If Quench uses Venom: +1d4 Poison.", "If Soul uses Balm: Neutralized (No Poison)."],
  ["Regal Fold", "Cha (Persu)", 15, "Usurper: Disadv Cha 1 day", "Gaudy", "Adv Intimidation", "+1 Atk vs leaders", "Command 1/d", "Crown Edge: Command 3/d, allies +1 Atk within 10ft", "crown", "If Finish uses Crown: Adv Persuasion.", "If Soul uses Chain: Shackled (-1 Atk)."],
  ["Truthsteel Fold", "Wis (Insight)", 16, "Self-Doubt: Disadv Insight", "Dull. -1 Dmg", "Know if a target is lying 1/d", "+1d4 vs illusions", "See Invisibility 1/d", "Edge of Truth: True Seeing 1/d, ignore illusions", "truth", "If Soul uses Truth: +1d6 vs shapechangers.", "If Quench uses Dream: Clouded (-1 Atk)."],
  ["Dreamfire Fold (gamble)", "Cha (Arc)", 19, "Night Terror: Frightened 1 hr, 2d6 Psychic", "Hollow. -2 Atk", "+1d6 Psychic", "+2d6 Psychic. Sleep on crit", "Phantasmal Force 1/d", "Nightmare Edge: +3d8 Psychic, Phantasmal Killer 1/d", "dream,sand", "If Soul uses Dream: Sleep 1/d.", "If Finish uses Truth: Wakes (-1 Dmg)."]
 ],
 Quench: [
  ["Coronation Oil", "Cha (Hist)", 15, "Pretender: Disadv Persuasion", "Tarnished. -1 Dmg", "Gleams. Adv Persuasion", "+1d4 Radiant vs oathbreakers", "Heroism 1/d", "Kingsblade: +2d6 vs lawbreakers, Heroism on allies 3/d", "crown", "If Finish uses Crown: Adv Persuasion.", "If Fold uses Chaos: Usurped (-1 Atk)."],
  ["Hourglass Quench", "Int (Arc)", 16, "Time Slip: lose your next turn", "Sluggish. -1 Init", "+1 Init", "+2 Init. Reaction attack 1/d", "Haste 1/d (self)", "Chronoblade: Haste 1/d, extra attack 1/turn", "time", "If Soul uses Time: +2 Init.", "If Finish uses Rot: Aged (-1 Dmg)."],
  ["Dune Quench", "Con (Surv)", 14, "Sandblind: Blinded 1 rnd", "Gritty. -1 Atk", "Blind on crit 1/d", "+1d4 Slash. Ignore difficult sand", "Sandstorm Cloud 1/d", "Desert Fang: +2d6, Blindness 1/d, no thirst", "sand", "If Soul uses Sand: Blind 1/d.", "If Fold uses Tide: Clumped (-1 Dmg)."],
  ["Mindwell Quench", "Int (Inv)", 15, "Echoing Thoughts: Disadv Int", "Muddled", "Telepathy 30ft", "+1d4 Psychic", "Detect Thoughts 1/d", "Thinking Blade: +2d6 Psychic, Suggestion 1/d", "mind", "If Soul uses Mind: +1 Spell DC.", "If Finish uses Beast: Feral (-1 Atk)."],
  ["Maelstrom Quench (gamble)", "Con (Athl)", 19, "The vat explodes: 4d6 to you", "Warped. -2 Atk", "+1d6 random element", "+2d6 random element", "Wild Surge at will 1/d", "Chaos Tempest: +3d8 random element, Chaos Bolt 3/d", "chaos,storm", "If Finish uses Chaos: Surge on crit.", "If Soul uses Order: Splits (-2 Dmg)."]
 ],
 Soul: [
  ["Winter Spirit", "Wis (Surv)", 15, "Frostbitten: 1d6 Cold to you", "Chilled. -1 Dmg", "+1d4 Cold", "-10ft Speed on hit", "Ice Knife 1/d", "Wintersoul: +2d6 Cold, Cone of Cold 1/d", "frost", "If Quench uses Frost: +1d4 Cold.", "If Finish uses Flame: Thaws (-1 Dmg)."],
  ["Hollow Spirit", "Int (Arc)", 16, "The Void Looks Back: Disadv Saves 1 hr", "Empty", "+1d4 Force", "Ignore half cover", "Misty Step 1/d", "Voidsoul: +2d6 Force, Dimension Door 1/d", "void", "If Finish uses Void: Ignore cover.", "If Quench uses Radiant: Lit (-1 Atk)."],
  ["Sovereign Spirit", "Cha (Intim)", 16, "Arrogance: Disadv Insight", "Haughty", "Adv vs Charm", "Allies within 10ft +1 to saves", "Compelled Duel 1/d", "Throne Soul: Aura +2 saves, Command 3/d", "crown", "If Fold uses Regal: Command 1/d.", "If Finish uses Chain: Bound (-1 Atk)."],
  ["Oath Chain Spirit", "Wis (Relig)", 15, "Oathbreaker: Disadv Cha", "Heavy", "Tether 1/d (target cannot move away)", "+1d4 vs tethered", "Hold Person 1/d", "Bound Soul: Hold Monster 1/d, tethered foes have Disadv", "chain", "If Finish uses Chain: Tether 2/d.", "If Quench uses Chaos: Snaps (-1 Dmg)."],
  ["Clockwork Soul (gamble)", "Int (Inv)", 19, "Wound Too Tight: Stunned 1 rnd, 2d6 to you", "Jammed. Disadv first attack", "+1 Atk on your first turn", "Act first in the first round 1/d", "Slow 1/d", "Time Lord Soul: Time Stop 1/week, Haste 1/d", "time,order", "If Quench uses Hourglass: Haste 2/d.", "If Finish uses Chaos: Grinds (-2 Atk)."]
 ],
 Finish: [
  ["Ember Burnish", "Dex (Tools)", 14, "Burned: 1d6 Fire to you", "Smoky", "Sheds light 20ft", "+1d4 Fire", "Searing Smite 1/d", "Pyre Finish: +2d6 Fire, Fireball 1/d", "flame", "If Quench uses Flame: +1d4 Fire.", "If Soul uses Frost: Cracks (-1 Dmg)."],
  ["Thunder Etch", "Str (Athl)", 15, "Deafened 1 hr", "Rattles", "1d4 Thunder on crit", "+1d4 Lightning", "Thunderwave 1/d", "Storm Finish: +2d6 Lightning, Call Lightning 1/d", "storm", "If Soul uses Storm: +1d4 Lightning.", "If Quench uses Silence: Mute (No Thunder)."],
  ["Viper Inlay", "Dex (Sleight)", 15, "Pricked: Poisoned 1 hr", "Dull", "+1d4 Poison", "Poisoned on crit", "Ray of Sickness 1/d", "Serpent Finish: +2d6 Poison, ignore Poison resistance", "venom", "If Fold uses Serpent: +1d6 Poison.", "If Soul uses Balm: Neutralized."],
  ["Mercy Polish", "Wis (Med)", 14, "Too Gentle: -1 Dmg", "Soft", "Heal 1d4 on a kill", "Spare a foe: knock out instead of kill, +1d4", "Cure Wounds 1/d", "Mercy Finish: Mass Cure Wounds 1/d, foes you spare owe a favor", "balm", "If Soul uses Life: Heal +1d4.", "If Quench uses Venom: Tainted (-1 Dmg)."],
  ["Shackle Finish (gamble)", "Str (Athl)", 19, "The chain bites: Restrained 1 min, 2d6 to you", "Heavy. -5ft Speed", "Grapple on hit 1/turn", "+1d6. Restrained on crit", "Hold Monster 1/d", "Warden's Finish: +3d6, Forcecage 1/week, foes cannot teleport away", "chain,doom", "If Soul uses Chain: Tether 2/d.", "If Fold uses Wild: Breaks (-2 Atk)."]
 ]
},
ranged: {
 Heating: [
  ["Lightning Kiln", "Con (Athl)", 15, "Shocked: 1d6 Lightning to you", "Static", "1d4 Lightning on crit", "+1d4 Lightning", "Lightning Arrow 1/d", "Storm Kiln: +2d6 Lightning, chains to a 2nd target", "storm", "If Core uses Storm: Thunder Arrow.", "If Fletching uses Stone: Grounded."],
  ["Ironfire Heat", "Str (Athl)", 14, "Burned Hands: Disadv Atk 1 hr", "Soft", "+1 Dmg", "Ignore half cover", "Armor-Piercing (ignore 2 AC) 1/d", "Ironheart Kiln: +2d6, ignore AC bonus from shields", "iron", "If Shaping uses Iron: +1 Dmg.", "If Core uses Rot: Rusts."],
  ["Hunter's Fire", "Wis (Surv)", 15, "Spooked Prey: Disadv Perception", "Unseasoned", "Adv tracking", "+1d4 vs beasts", "Hunter's Mark 1/d", "Apex Kiln: Hunter's Mark free, +2d6 vs marked", "beast", "If Fletching uses Beast: Pack Shot.", "If Engraving uses Order: Leashed."],
  ["Measured Heat", "Int (Inv)", 15, "Overcooked: -1 Atk", "Uneven", "Min 2 on Dmg dice", "+1 Atk at long range", "No Disadv at long range", "Perfect Kiln: Max Dmg 1/turn", "order", "If Engraving uses Order: True Flight.", "If Core uses Chaos: Warps."],
  ["Gambler's Coals", "Cha (Decep)", 15, "Bad Luck: Nat 1 on 1-2", "Fickle", "Reroll 1 Dmg die", "Reroll 1 Atk/d", "Crit 19-20", "Fortune Kiln: Crit 18-20", "luck", "If Core uses Luck: Lucky Shot.", "If Fletching uses Doom: Jinxed."],
  ["Slow-Burn Kiln", "Wis (Nat)", 16, "Time Slip: lose a turn", "Late", "+1 Init", "Readied shots get +1d4", "Slow 1/d", "Ageless Kiln: Haste 1/d, extra shot 1/turn", "time", "If Core uses Time: Haste.", "If Engraving uses Rot: Ages."],
  ["Witness Flame", "Wis (Insight)", 15, "Burning Doubt: Disadv Insight", "Murky", "Arrows reveal invisible targets", "+1d4 vs illusions", "Faerie Fire 1/d", "Truth Kiln: True Seeing 1/d", "truth", "If Engraving uses Truth: Seeking Arrow.", "If Core uses Dream: Clouded."],
  ["Sunglass Furnace (gamble)", "Con (Surv)", 19, "Glass Burst: 3d6 to you, Blinded 1 rnd", "Shattered. -2 Atk", "Blind on crit", "+1d6 Fire. Blind on crit", "Sandstorm 1/d", "Desert Sun Kiln: +3d8 Fire, Sunbeam 1/d", "sand,flame", "If Core uses Sand: Blinding Shot.", "If Fletching uses Tide: Cracks."]
 ],
 Shaping: [
  ["Flamewood Bend", "Str (Athl)", 15, "Scorched: 1d6 Fire to you", "Smoky", "1d4 Fire on crit", "+1d4 Fire", "Fire Arrow 1/d", "Phoenix Limb: +2d6 Fire, Fireball 1/d", "flame", "If Heating uses Flame: +1d4 Fire.", "If Fletching uses Frost: Cracks."],
  ["Nightwood Bend", "Dex (Stealth)", 15, "Lost in Shadow: Blinded 1 rnd", "Pale", "Adv Stealth after a shot", "+1d6 Sneak", "Darkness 1/d", "Shadow Limb: Invisible after a shot 1/d", "shadow", "If Core uses Shadow: Ghost Arrow.", "If Engraving uses Radiant: Exposed."],
  ["Thoughtbent Limb", "Int (Arc)", 16, "Migraine: Disadv Int", "Muddled", "Telepathy 30ft", "+1d4 Psychic", "Detect Thoughts 1/d", "Mind Limb: arrows curve to a seen target, +2d6 Psychic", "mind", "If Core uses Mind: Psychic Shot.", "If Fletching uses Beast: Feral."],
  ["Hushed Bend", "Dex (Sleight)", 14, "Deaf 1 hr", "Muffled", "Silent shots", "Adv Stealth", "Silence 1/d", "Hush Limb: Invisible while still, silent", "silence", "If Fletching uses Silence: Whisper Arrow.", "If Core uses Song: Hums."],
  ["Gallows Bend", "Wis (Relig)", 16, "Grave Chill: 1d6 Necrotic to you", "Sickly", "Target -1 next save", "+1d4 Necrotic", "Bane 1/d", "Doom Limb: +2d6 Necrotic, no healing 1 rnd", "doom", "If Fletching uses Doom: Fated Arrow.", "If Core uses Luck: Clashes."],
  ["Clockspring Limb", "Int (Tink)", 15, "Snapped Spring: 1d6 to you", "Slow draw", "+1 Init", "Bonus action shot 1/d", "Haste 1/d (self)", "Chrono Limb: extra shot every turn", "time", "If Core uses Time: Haste.", "If Heating uses Rot: Ages."],
  ["Serpentine Limb", "Dex (Sleight)", 15, "Self-Poisoned: Poisoned 1 hr", "Brittle", "+1d4 Poison", "Poisoned on crit", "Ray of Sickness 1/d", "Viper Limb: +2d6 Poison, ignore resistance", "venom", "If Fletching uses Venom: Toxic Arrow.", "If Core uses Balm: Neutralized."],
  ["Riptide Limb (gamble)", "Str (Athl)", 19, "The limb whips back: 3d6 to you, Prone", "Warped. -2 Atk", "Shove 5ft on hit", "+1d6 Cold. Pull 10ft", "Tidal Wave 1/d", "Ocean Limb: +3d8 Cold, Tsunami arrow 1/week", "tide,storm", "If Core uses Tide: Tidal Arrow.", "If Heating uses Sand: Silted."]
 ],
 Fletching: [
  ["Hawk Feathers", "Wis (Ani)", 14, "Startled: Disadv Perception", "Ragged", "+30ft range", "Adv Perception (sight)", "Hunter's Mark 1/d", "Raptor Fletch: +2d6 vs flying, never Disadv at range", "beast", "If Heating uses Beast: Pack Shot.", "If Engraving uses Order: Leashed."],
  ["Thought Vanes", "Int (Arc)", 15, "Migraine", "Faint", "Arrows turn around corners 5ft", "+1d4 Psychic", "Detect Thoughts 1/d", "Mind Fletch: ignore all cover", "mind", "If Shaping uses Mind: Psychic Shot.", "If Core uses Beast: Feral."],
  ["Songbird Fletch", "Cha (Perf)", 15, "Shrieks: Deaf 1 rnd", "Off-key", "Whistling shots: allies +1 vs Fear", "+1d4 Thunder", "Inspire 1/d (+1d6)", "Chorus Fletch: +2d6 Thunder, allies +1 Atk", "song", "If Core uses Song: Singing Arrow.", "If Shaping uses Silence: Mute."],
  ["Raven Fletch", "Wis (Relig)", 16, "Ill Omen: Disadv saves 1 hr", "Black", "Target -1 next save", "+1d4 Necrotic", "Bane 1/d", "Omen Fletch: +2d6 Necrotic, target cannot heal 1 rnd", "doom", "If Shaping uses Gallows: Fated Arrow.", "If Core uses Luck: Clashes."],
  ["Wasp Fletch", "Dex (Sleight)", 15, "Stung: Poisoned 1 hr", "Dull", "+1d4 Poison", "Poisoned on crit (DC 14)", "Ray of Sickness 1/d", "Hive Fletch: +2d6 Poison, poison spreads", "venom", "If Shaping uses Venom: Toxic Arrow.", "If Core uses Balm: Neutralized."],
  ["Mending Fletch", "Wis (Med)", 14, "Too Gentle: -1 Dmg", "Soft", "Shots can heal an ally 1d4 1/d", "Healing Arrow 1d8 1/d", "Cure Wounds by arrow 1/d", "Balm Fletch: Mass Healing Word by arrow 1/d", "balm", "If Core uses Life: Healing Arrow +1d4.", "If Shaping uses Venom: Tainted."],
  ["Mold Fletch", "Con (Surv)", 15, "Spores: Poisoned 1 hr", "Rotten", "+1d4 Necrotic", "Target -1 AC 1 rnd", "Contagion-lite (Disadv Con) 1/d", "Rot Fletch: +2d6 Necrotic, armor corrodes (-1 AC)", "rot", "If Heating uses Rot: Blight Arrow.", "If Core uses Life: Withers."],
  ["Chaos Vanes (gamble)", "Cha (Arc)", 19, "Wild Surge on you, 2d6 to you", "Erratic. -2 Atk", "1d6 random element", "+2d6 random element", "Chaos Bolt 1/d", "Entropy Fletch: +3d8 random element, Wild Surge at will", "chaos", "If Core uses Chaos: Surge on crit.", "If Engraving uses Order: Unravels."]
 ],
 Engraving: [
  ["Ember Script", "Int (Arc)", 15, "Burned: 1d6 Fire to you", "Smudged", "1d4 Fire on crit", "+1d4 Fire", "Fire Arrow 1/d", "Ember Rune: +2d6 Fire, Fireball 1/d", "flame", "If Heating uses Flame: +1d4 Fire.", "If Core uses Frost: Cracks."],
  ["Rime Script", "Int (Arc)", 15, "Frostbite: 1d6 Cold to you", "Faded", "+1d4 Cold", "-10ft Speed on hit", "Ice Knife arrow 1/d", "Winter Rune: +2d6 Cold, Cone of Cold 1/d", "frost", "If Core uses Frost: Freezing Arrow.", "If Heating uses Flame: Thaws."],
  ["Thunder Script", "Int (Arc)", 15, "Deafened 1 hr", "Rattles", "1d4 Thunder on crit", "+1d4 Lightning", "Lightning Arrow 1/d", "Storm Rune: +2d6 Lightning, chains", "storm", "If Heating uses Storm: Thunder Arrow.", "If Fletching uses Stone: Grounded."],
  ["Null Script", "Int (Arc)", 16, "The script eats light: Blinded 1 rnd", "Blank", "+1d4 Force", "Ignore half cover", "Misty Step 1/d", "Void Rune: +2d6 Force, ignore all cover", "void", "If Core uses Void: Phase Arrow.", "If Heating uses Radiant: Lit."],
  ["Hymn Script", "Cha (Perf)", 15, "Shrieks", "Off-key", "Allies +1 vs Fear", "+1d4 Thunder", "Inspire 1/d", "Hymn Rune: allies +1 Atk, +2d6 Thunder", "song", "If Fletching uses Song: Singing Arrow.", "If Core uses Silence: Mute."],
  ["Ancestor Script", "Wis (Relig)", 15, "Haunted: Disadv Wis", "Pale", "Hits Ethereal", "+1d4 vs Undead", "Spirit Guardians-lite 1/d", "Spirit Rune: +2d8 vs Undead, Speak with Dead", "spirit", "If Core uses Spirit: Ghost Arrow.", "If Shaping uses Flesh: Rejected."],
  ["Royal Seal", "Cha (Hist)", 15, "Pretender: Disadv Cha", "Gaudy", "Adv Persuasion", "+1 Atk vs leaders", "Command 1/d", "Crown Rune: Command 3/d", "crown", "If Core uses Crown: Herald's Arrow.", "If Fletching uses Chain: Shackled."],
  ["Dream Script (gamble)", "Cha (Arc)", 19, "Night Terror: Frightened 1 hr, 2d6 Psychic", "Hollow. -2 Atk", "+1d6 Psychic", "+2d6 Psychic. Sleep on crit", "Sleep arrow 1/d", "Nightmare Rune: +3d8 Psychic, Phantasmal Killer 1/d", "dream", "If Core uses Dream: Sleep Arrow.", "If Heating uses Truth: Wakes."]
 ],
 Core: [
  ["Glacier Heart", "Con (Surv)", 15, "Frostbite: 1d6 Cold to you", "Chilled", "+1d4 Cold", "-10ft Speed on hit", "Ice Storm-lite 1/d", "Winter Heart: +2d6 Cold, Cone of Cold 1/d", "frost", "If Engraving uses Frost: Freezing Arrow.", "If Heating uses Flame: Thaws."],
  ["Shade Heart", "Dex (Stealth)", 15, "Lost in Shadow", "Pale", "Adv Stealth after a shot", "+1d6 Sneak", "Darkness 1/d", "Shadow Heart: Invisible after a shot 1/d", "shadow", "If Shaping uses Shadow: Ghost Arrow.", "If Engraving uses Radiant: Exposed."],
  ["Starless Heart", "Int (Arc)", 16, "The Void Looks Back", "Empty", "+1d4 Force", "Ignore half cover", "Dimension Door 1/d", "Void Heart: +2d6 Force, arrows pass through walls 1/d", "void", "If Engraving uses Null: Phase Arrow.", "If Heating uses Radiant: Lit."],
  ["Thinking Heart", "Int (Inv)", 15, "Migraine", "Muddled", "Telepathy 30ft", "+1d4 Psychic", "Suggestion 1/d", "Mind Heart: +2d6 Psychic, Dominate Beast 1/d", "mind", "If Fletching uses Thought: Psychic Shot.", "If Shaping uses Beast: Feral."],
  ["Wild Heart", "Wis (Ani)", 14, "Feral: Disadv Cha", "Lone", "Speak with Animals", "+5ft Speed", "Conjure Animals 1/d", "Beast Heart: summoned beasts +2 Atk", "beast", "If Fletching uses Hawk: Raptor Shot.", "If Engraving uses Order: Leashed."],
  ["Gravecore", "Wis (Relig)", 16, "Grave Chill", "Sickly", "Target -1 next save", "+1d4 Necrotic", "Bane 1/d", "Doom Heart: +2d6 Necrotic, Blight 1/d", "doom", "If Fletching uses Raven: Fated Arrow.", "If Heating uses Luck: Clashes."],
  ["Sovereign Heart", "Cha (Persu)", 15, "Arrogance", "Haughty", "Adv vs Charm", "Allies within 10ft +1 to saves", "Command 1/d", "Crown Heart: Aura +2 saves", "crown", "If Engraving uses Royal: Herald's Arrow.", "If Shaping uses Chain: Shackled."],
  ["Dreaming Heart (gamble)", "Cha (Arc)", 19, "Sleepwalker: Unconscious 1 rnd, 2d6 Psychic", "Hollow. -2 Atk", "+1d6 Psychic", "Sleep on crit", "Hypnotic Pattern 1/d", "Dreamer's Heart: +3d8 Psychic, Mental Prison 1/week", "dream,mind", "If Engraving uses Dream: Sleep Arrow.", "If Heating uses Truth: Wakes."]
 ]
},
armor: {
 Shaping: [
  ["Hoarfrost Hammering", "Con (Surv)", 15, "Frostbite: 1d6 Cold to you", "Brittle", "Resist Cold", "Attackers take 1d4 Cold", "-10ft Speed to attackers 1/d", "Winter Plate: Immune Cold, Armor of Agathys 1/d", "frost", "If Tempering uses Frost: Rime Shell.", "If Core uses Flame: Thaws."],
  ["Sunplate Hammering", "Wis (Relig)", 15, "Glare: Blinded 1 rnd", "Dull", "Shed light 10ft", "Resist Radiant", "Attackers Disadv 1/d (blinding flash)", "Dawn Plate: Immune Radiant, Daylight 1/d", "radiant", "If Runes uses Radiant: Halo.", "If Core uses Shadow: Dims."],
  ["Umbral Hammering", "Dex (Stealth)", 15, "Lost in Shadow", "Pale", "No Stealth Disadv", "Adv Stealth in dim light", "Darkness 1/d", "Night Plate: Invisible in darkness", "shadow", "If Core uses Shadow: Shade Mantle.", "If Runes uses Radiant: Exposed."],
  ["Living Shell", "Wis (Nat)", 14, "Grows Wild: -5ft Speed", "Brittle bark", "Max HP +2", "Regain 1d4 HP on short rest", "Regen 1/turn below half HP", "Greenheart Plate: Regen 3/turn, +1 AC", "life", "If Core uses Life: Living Carapace.", "If Runes uses Rot: Withers."],
  ["Lucky Hammering", "Cha (Decep)", 15, "Bad Luck: Disadv on first save", "Fickle", "Reroll 1 save/d", "Attackers reroll a crit 1/d", "Crits against you become hits 1/d", "Fortune Plate: Luck feat 3/d", "luck", "If Runes uses Luck: Charmed Shell.", "If Core uses Doom: Jinxed."],
  ["Ancestral Hammering", "Wis (Relig)", 15, "Haunted", "Pale", "Resist Necrotic", "Adv vs Frightened", "Spirit Guardians 1/d", "Ancestor Plate: Spirit Guardians 3/d", "spirit", "If Runes uses Spirit: Ghost Ward.", "If Joining uses Flesh: Rejected."],
  ["Oathplate Hammering", "Wis (Insight)", 15, "Self-Doubt", "Dull", "Know when you are lied to 1/d", "Adv vs illusions", "See Invisibility 1/d", "Truthplate: True Seeing 1/d", "truth", "If Runes uses Truth: Witness Ward.", "If Core uses Dream: Clouded."],
  ["Tidal Hammering (gamble)", "Str (Athl)", 19, "Undertow: 3d6 to you, Prone", "Waterlogged. -2 AC", "Swim Speed", "Resist Cold. Shove attackers 5ft", "Wall of Water 1/d", "Leviathan Plate: +2 AC, Tidal Wave 1/d, breathe water", "tide,frost", "If Tempering uses Tide: Wave Shell.", "If Core uses Sand: Silted."]
 ],
 Joining: [
  ["Storm Rivets", "Str (Athl)", 15, "Shocked", "Static", "Resist Lightning", "Attackers take 1d4 Lightning", "Shocking Grasp reaction 1/d", "Storm Mail: Immune Lightning, Call Lightning 1/d", "storm", "If Runes uses Storm: Thunder Ward.", "If Core uses Stone: Grounded."],
  ["Hide Stitching", "Wis (Surv)", 14, "Itches: Disadv Stealth", "Loose", "+5ft Speed", "Adv Str checks", "Climb Speed", "Beast Mail: Wild Shape keeps the armor", "beast", "If Core uses Beast: Wildhide.", "If Runes uses Order: Unruly."],
  ["Lawful Seams", "Int (Inv)", 15, "Over-measured: -1 AC", "Stiff", "Cannot be moved against your will", "+1 AC vs Shove", "Immune Charm while still", "Law Mail: +2 AC while still", "order", "If Runes uses Order: Aegis of Law.", "If Core uses Chaos: Buckles."],
  ["Chiming Links", "Cha (Perf)", 15, "Clanks: Disadv Stealth", "Off-key", "Allies +1 vs Fear", "Resist Thunder", "Inspire 1/d", "Choir Mail: allies within 10ft +1 AC", "song", "If Runes uses Song: Hymn Ward.", "If Tempering uses Silence: Mute."],
  ["Grave Lacing", "Wis (Relig)", 16, "Grave Chill", "Sickly", "Resist Necrotic", "Attackers -1 next save", "Bane 1/d", "Doom Mail: attackers Bane 3/d", "doom", "If Core uses Doom: Shroud.", "If Runes uses Luck: Clashes."],
  ["Sinew Seams", "Con (Athl)", 15, "Torn: 1d6 to you", "Heavy", "Max HP +2", "Adv Con saves", "Second Wind 1/d", "Flesh Mail: Regen 3/turn", "flesh", "If Core uses Flesh: Living Carapace.", "If Runes uses Spirit: Withers."],
  ["Dune Stitching", "Con (Surv)", 14, "Sandblind", "Gritty", "No thirst. Resist heat", "Attackers Blinded on a crit 1/d", "Sandstorm 1/d", "Desert Mail: Blink in sand 3/d", "sand", "If Tempering uses Sand: Glass Shell.", "If Core uses Tide: Clumped."],
  ["Crown Joining (gamble)", "Cha (Hist)", 19, "Usurper's Curse: Disadv Cha 1 week", "Gaudy. -2 AC", "Adv Persuasion", "Allies within 10ft +1 to saves", "Compelled Duel 1/d", "Emperor's Mail: Aura +2 saves, Command 3/d, +1 AC", "crown,radiant", "If Core uses Crown: Throne Heart.", "If Runes uses Chain: Shackled."]
 ],
 Tempering: [
  ["Greenwater Temper", "Wis (Med)", 14, "Overgrowth: -5ft Speed", "Soft", "Max HP +2", "Regain 1d4 on short rest", "Regen 1/turn", "Life Shell: Regen 3/turn", "life", "If Core uses Life: Living Carapace.", "If Runes uses Rot: Withers."],
  ["Mindglass Temper", "Int (Arc)", 15, "Migraine", "Faint", "Resist Psychic", "Adv Int/Wis saves", "Immune Charm 1/d", "Mind Shell: Immune Psychic", "mind", "If Runes uses Mind: Thought Ward.", "If Core uses Beast: Feral."],
  ["Hush Temper", "Dex (Stealth)", 14, "Deaf 1 hr", "Muffled", "No Stealth Disadv", "Silent", "Silence 1/d", "Hush Shell: Invisible while still", "silence", "If Joining uses Silence: Whisper Mail.", "If Runes uses Song: Hums."],
  ["Clover Temper", "Cha (Persu)", 15, "Unlucky: Disadv on first save", "Fickle", "Reroll 1 save/d", "Crits against you become hits 1/d", "Luck feat 1/d", "Fortune Shell: Luck feat 3/d", "luck", "If Runes uses Luck: Charmed Shell.", "If Core uses Doom: Jinxed."],
  ["Spiritwater Temper", "Wis (Relig)", 15, "Haunted", "Pale", "Resist Necrotic", "Adv vs Frightened", "Spirit Guardians 1/d", "Ghost Shell: Spirit Guardians 3/d", "spirit", "If Runes uses Spirit: Ghost Ward.", "If Joining uses Flesh: Rejected."],
  ["Slow Temper", "Int (Hist)", 16, "Time Slip: lose a turn", "Late", "+1 Init", "Reaction: +2 AC 1/d", "Slow attackers 1/d", "Ageless Shell: Time slows for attackers (Disadv 1/turn)", "time", "If Core uses Time: Haste.", "If Runes uses Rot: Ages."],
  ["Balm Bath", "Wis (Med)", 14, "Too Soft: -1 AC", "Soft", "Resist Poison", "Immune Poisoned", "Lesser Restoration 1/d", "Mercy Shell: Greater Restoration 1/d", "balm", "If Core uses Balm: Healing Heart.", "If Joining uses Venom: Tainted."],
  ["Chainfire Temper (gamble)", "Str (Athl)", 19, "The chains seize: Restrained 1 min, 2d6 to you", "Heavy. -2 AC", "Grapple attackers on a crit", "+1 AC. Adv vs Shove", "Hold Person 1/d", "Warden Shell: +2 AC, Forcecage 1/week", "chain,iron", "If Core uses Chain: Bound Heart.", "If Runes uses Chaos: Snaps."]
 ],
 Runes: [
  ["Fire Rune", "Int (Arc)", 15, "Burned", "Smudged", "Resist Fire", "Attackers take 1d4 Fire", "Fire Shield 1/d", "Pyre Ward: Immune Fire", "flame", "If Tempering uses Flame: Ember Shell.", "If Core uses Frost: Cracks."],
  ["Ice Rune", "Int (Arc)", 15, "Frostbite", "Faded", "Resist Cold", "Attackers -10ft Speed", "Armor of Agathys 1/d", "Winter Ward: Immune Cold", "frost", "If Tempering uses Frost: Rime Shell.", "If Core uses Flame: Thaws."],
  ["Null Rune", "Int (Arc)", 16, "The Void Looks Back", "Blank", "Resist Force", "Misty Step when hit 1/d", "Blink 1/d", "Void Ward: Dimension Door when hit 1/d", "void", "If Core uses Void: Phase Heart.", "If Shaping uses Radiant: Lit."],
  ["Storm Rune", "Int (Arc)", 15, "Shocked", "Static", "Resist Lightning", "Attackers take 1d4 Lightning", "Thunderwave 1/d", "Storm Ward: Immune Lightning", "storm", "If Joining uses Storm: Thunder Ward.", "If Core uses Stone: Grounded."],
  ["Thought Rune", "Int (Arc)", 15, "Migraine", "Faint", "Resist Psychic", "Adv Int saves", "Mind Blank-lite 1/d", "Mind Ward: Immune Charm", "mind", "If Tempering uses Mind: Thought Ward.", "If Core uses Beast: Feral."],
  ["Law Rune", "Int (Inv)", 15, "Rigid: -1 AC", "Stiff", "+1 AC vs Shove", "Adv vs Charm", "Globe of Protection 1/d", "Aegis of Law: +2 AC while still", "order", "If Joining uses Order: Aegis of Law.", "If Core uses Chaos: Buckles."],
  ["Witness Rune", "Wis (Insight)", 15, "Self-Doubt", "Murky", "Know when you are lied to 1/d", "Adv vs illusions", "See Invisibility 1/d", "Truth Ward: True Seeing 1/d", "truth", "If Shaping uses Truth: Witness Ward.", "If Core uses Dream: Clouded."],
  ["Tide Rune (gamble)", "Int (Arc)", 19, "Undertow: 3d6 to you, Prone", "Waterlogged. -2 AC", "Swim Speed", "Resist Cold", "Wall of Water 1/d", "Ocean Ward: +2 AC, Tidal Wave 1/d", "tide", "If Tempering uses Tide: Wave Shell.", "If Core uses Sand: Silted."]
 ],
 Core: [
  ["Frozen Heart", "Con (Surv)", 15, "Frostbite", "Chilled", "Resist Cold", "Attackers take 1d4 Cold", "Armor of Agathys 1/d", "Winter Heart: Immune Cold", "frost", "If Runes uses Ice: Winter Ward.", "If Tempering uses Flame: Thaws."],
  ["Iron Heart", "Str (Athl)", 14, "Heavy Heart: -5ft Speed", "Soft", "+1 AC vs crits", "Crits against you become hits 1/d", "+1 AC", "Ironheart: +2 AC, immune to crits 1/d", "iron", "If Shaping uses Iron: Bulwark.", "If Runes uses Rot: Rusts."],
  ["Law Heart", "Int (Inv)", 15, "Rigid", "Stiff", "Cannot be moved against your will", "Adv vs Charm", "Globe of Protection 1/d", "Throne of Law: +2 AC while still", "order", "If Runes uses Law: Aegis of Law.", "If Tempering uses Chaos: Buckles."],
  ["Lucky Heart", "Cha (Decep)", 15, "Unlucky", "Fickle", "Reroll 1 save/d", "Crits against you become hits 1/d", "Luck feat 1/d", "Fortune Heart: Luck feat 3/d", "luck", "If Tempering uses Clover: Charmed Shell.", "If Joining uses Doom: Jinxed."],
  ["Grave Heart", "Wis (Relig)", 16, "Grave Chill", "Sickly", "Resist Necrotic", "Attackers -1 next save", "Bane 1/d", "Doom Heart: Bane 3/d", "doom", "If Joining uses Grave: Shroud.", "If Tempering uses Luck: Clashes."],
  ["Clockwork Heart", "Int (Tink)", 15, "Jammed: lose a turn", "Late", "+1 Init", "Reaction +2 AC 1/d", "Slow 1/d", "Chrono Heart: Haste 1/d", "time", "If Tempering uses Slow: Ageless Shell.", "If Runes uses Rot: Ages."],
  ["Viper Heart", "Dex (Sleight)", 15, "Self-Poisoned", "Brittle", "Resist Poison", "Attackers take 1d4 Poison", "Ray of Sickness reaction 1/d", "Serpent Heart: Immune Poison, attackers Poisoned", "venom", "If Joining uses Venom: Toxic Mail.", "If Tempering uses Balm: Neutralized."],
  ["Abyssal Tide Heart (gamble)", "Con (Athl)", 19, "Drowning Heart: 3d6 to you, can't breathe 1 rnd", "Waterlogged. -2 AC", "Swim Speed. Breathe water", "Resist Cold and Lightning", "Wall of Water 1/d", "Leviathan Heart: +2 AC, Tsunami 1/week", "tide,void", "If Runes uses Tide: Ocean Ward.", "If Shaping uses Sand: Silted."]
 ]
},
arcane: {
 Shape: [
  ["Hollow Bore", "Int (Arcana)", 16, "The Void Looks Back (Disadv saves)", "Empty", "+1 Force die", "Misty Step 1/d", "Dimension Door 1/d", "Void Focus: Banishment 1/d", "void", "Void: +1 Force die", "Radiant: Lit (Disadv Stealth)"],
  ["Mindstone Cut", "Int (Arcana)", 15, "Migraine (Disadv Int)", "Faint", "Telepathy 30ft", "Detect Thoughts 1/d", "+1 DC Enchantment", "Mind Focus: Dominate Person 1/d", "mind", "Mind: +1 DC Enchantment", "Beast: Feral (Disadv Int)"],
  ["Hourglass Turning", "Int (History)", 16, "Time Slip (lose a turn)", "Late", "+1 Init", "Haste 1/d", "Slow 1/d", "Chrono Focus: Time Stop 1/week", "time", "Time: +1 Init", "Rot: Aged (lose 1 slot)"],
  ["Truthwood Carving", "Wis (Insight)", 15, "Self-Doubt (Disadv Insight)", "Murky", "Detect Lies 1/d", "Zone of Truth 1/d", "See Invisibility 1/d", "Truth Focus: True Seeing at will", "truth", "Truth: Zone of Truth +1 DC", "Dream: Clouded (Disadv Insight)"],
  ["Tidecut Coral (gamble)", "Con (Perf)", 19, "Undertow (3d6 to you, Prone)", "Waterlogged (lose 1 slot)", "Shape Water", "Tidal Wave 1/d", "Control Water 1/d", "Ocean Focus: Tsunami 1/week, +2 Spell DC", "tide,storm", "Tide: +1 Spell DC", "Sand: Silted (Disadv Concentration)"]
 ],
 Lattice: [
  ["Dawn Lattice", "Wis (Religion)", 15, "Glare (Blinded 1 rnd)", "Dull", "+1 per Radiant die", "Guiding Bolt 1/d", "Daylight 1/d", "Sun Lattice: Sunbeam 1/d", "radiant", "Radiant: +1 per Radiant die", "Shadow: Dims (lose 1 slot)"],
  ["Law Lattice", "Int (Investigation)", 15, "Rigid (Disadv Concentration)", "Stiff", "+1 Concentration", "Counterspell +1 1/d", "Globe of Protection 1/d", "Codex Lattice: Globe of Invulnerability 1/d", "order", "Order: +1 Concentration", "Chaos: Unravel (lose 1 slot)"],
  ["Choir Lattice", "Cha (Performance)", 15, "Shrieks (Deaf 1 rnd)", "Off-key", "Healing Word +1d4", "Inspire 1/d", "Mass Healing Word 1/d", "Choir Lattice: Mass Healing Word at 5th", "song", "Song: Healing Word +1d4", "Silence: Mute (No verbal 1 rnd)"],
  ["Clockwork Lattice", "Dex (Tinkers)", 16, "Jammed (lose a turn)", "Late", "+1 Init", "Haste 1/d", "Slow 1/d", "Chrono Lattice: extra cantrip each turn", "time", "Time: Haste 1/d", "Rot: Ages (lose 1 slot)"],
  ["Glass Desert Lattice (gamble)", "Con (Survival)", 19, "Glass Burst (3d6 to you, Blinded 1 rnd)", "Shattered (lose 1 slot)", "Blind on spell crit", "Sandstorm 1/d", "Sunbeam 1/d", "Desert Lattice: Sunburst 1/d, +2 Spell DC", "sand,radiant", "Sand: Blind 1/d", "Tide: Clumped (Disadv Concentration)"]
 ],
 Infuse: [
  ["Gloom Infusion", "Dex (Stealth)", 15, "Lost in Shadow (Blinded 1 rnd)", "Pale", "+1 per Necrotic die", "Darkness 1/d", "Shadow Blade 1/d", "Night Focus: Invisible after a spell 1/d", "shadow", "Shadow: +1 Necrotic die", "Radiant: Exposed (Disadv Stealth)"],
  ["Thought Infusion", "Int (Arcana)", 15, "Migraine", "Faint", "+1 Psychic die", "Detect Thoughts 1/d", "Synaptic Static 1/d", "Mind Focus: Feeblemind 1/week", "mind", "Mind: +1 DC Enchantment", "Beast: Feral (Disadv Int)"],
  ["Ancestor Infusion", "Wis (Religion)", 15, "Haunted (Disadv Wis)", "Pale", "Speak with Dead 1/d", "Spirit Guardians 1/d", "Spiritual Weapon free 1/d", "Spirit Focus: Spirit Guardians at 5th", "spirit", "Spirit: Spirit Guardians +1d8", "Flesh: Rejected (lose 1 slot)"],
  ["Venom Infusion", "Dex (Sleight)", 15, "Self-Poisoned (Poisoned 1 hr)", "Brittle", "+1 Poison die", "Ray of Sickness 1/d", "Poison Spray ignores resistance", "Serpent Focus: Cloudkill 1/d", "venom", "Venom: +1 Poison die", "Balm: Neutralized (No Poison)"],
  ["Crown Infusion (gamble)", "Cha (Intimidation)", 19, "Usurper's Curse (Disadv Cha 1 week)", "Gaudy (lose 1 slot)", "Adv Persuasion", "Command 1/d", "Mass Suggestion 1/d", "Crown Focus: Dominate Monster 1/week, +2 Spell DC", "crown,mind", "Crown: Command +1 target", "Chain: Shackled (Disadv Concentration)"]
 ],
 Polish: [
  ["Greenwood Polish", "Wis (Nature)", 14, "Overgrowth (-5ft Speed)", "Soft", "Healing +1", "Goodberry 1/d", "Cure Wounds free 1/d", "Life Focus: Mass Cure Wounds 1/d", "life", "Life: Healing +1", "Rot: Withers (lose 1 slot)"],
  ["Storm Polish", "Con (Survival)", 15, "Shocked (1d6 to you)", "Static", "+1 Lightning die", "Thunderwave 1/d", "Call Lightning 1/d", "Storm Focus: Chain Lightning 1/week", "storm", "Storm: +1 Lightning die", "Stone: Grounded (lose 1 slot)"],
  ["Wild Polish", "Cha (Deception)", 16, "Wild Surge on you", "Erratic", "Surge on crit (choose)", "Chaos Bolt 1/d", "Regain slot on 20", "Chaos Focus: Surge at will", "chaos", "Chaos: Surge on crit", "Order: Unravel (lose 1 slot)"],
  ["Lullaby Polish", "Cha (Performance)", 15, "Shrieks", "Off-key", "Vicious Mockery +1d4", "Inspire 1/d", "Hypnotic Pattern 1/d", "Song Focus: Otto's Dance 1/week", "song", "Song: Healing Word +1d4", "Silence: Mute (No verbal 1 rnd)"],
  ["Nightmare Polish (gamble)", "Cha (Arcana)", 19, "Night Terror (Frightened 1 hr, 2d6 Psychic)", "Hollow (lose 1 slot)", "+1 Psychic die", "Sleep 1/d", "Phantasmal Killer 1/d", "Dream Focus: Weird 1/week, +2 Spell DC", "dream", "Dream: Sleep +1d8", "Truth: Wakes (Disadv Concentration)"]
 ]
}
};
