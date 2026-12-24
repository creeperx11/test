// Three newer forges: Jewelry, Instruments and Tattoos. Each is built on the same
// step shape as the Arcane Focus forge: a material, four technique steps with an
// event after each, Chaos and the Awakening. Technique results come from the
// technique's main essence (FX below); a second essence adds to the best results.

// What each essence does on a worn or played item, by result:
// [natural 1, fail, basic, great, legendary, natural 20]
const FX = {
  flame: ['Scorch: 1d6 fire to you', 'Smoulders, no effect', 'Resist cold', '+1d4 fire on your spells', '+1d6 fire on spells; ignite on a crit', 'Fireball once per long rest'],
  frost: ['Frostbite: -5 ft speed today', 'Rimes over, no effect', 'Resist fire', 'Slow a foe 10 ft on a hit (once per turn)', 'Ice armour: +2 AC for 1 min, 1/rest', 'Cone of Cold once per long rest'],
  radiant: ['Glare: blinded 1 round', 'Dims, no effect', 'Shed light 20 ft at will', '+1d4 radiant vs fiends and undead', 'Turn undead as a 5th-level cleric, 1/rest', 'Daylight and Sunbeam once per long rest'],
  shadow: ['Shade-bitten: disadvantage on Perception today', 'Fades, no effect', '+1 Stealth', 'Darkvision 60 ft', 'Invisible for 1 round after you are hit, 1/rest', 'Shadow step 60 ft as a bonus action, 3/day'],
  life: ['Sap: lose 1d4 hit points', 'Wilts, no effect', 'Heal 1 extra HP when healed', '+1d4 to healing you give', 'Revivify once per long rest', 'Regain 1d6 HP at the start of each turn while bloodied'],
  void: ['Hollow: -1 to saves today', 'Swallows itself, no effect', 'Resist force', 'Banish a creature 1 round on a failed save, 1/rest', 'Counterspell once per short rest', 'Plane Shift once per long rest'],
  storm: ['Static: 1d6 lightning to you', 'Crackles, no effect', 'Resist lightning', '+1d4 thunder on your spells', 'Lightning Bolt once per short rest', 'Call Lightning, no concentration, 1/day'],
  stone: ['Heavy: -5 ft speed', 'Crumbles, no effect', '+1 AC while not moving', 'Resist bludgeoning', "Stoneskin once per long rest", 'Immune to petrification and forced movement'],
  aether: ['Mana burn: lose your lowest spell slot', 'Fizzles, no effect', '+1 spell attack', '+1 spell save DC', 'Regain one 3rd-level slot, 1/long rest', 'Cast one spell per day without a slot'],
  iron: ['Rust: -1 AC today', 'Tarnishes, no effect', '+1 to Strength checks', 'Resist slashing', '+2 AC against the first hit each round', 'Cannot be disarmed or knocked prone'],
  mind: ['Migraine: disadvantage on Int saves today', 'Muddles, no effect', '+1 Insight', 'Advantage on Wis saves vs charm', 'Detect Thoughts at will', 'Dominate Person once per long rest'],
  beast: ['Feral: must make a Wis save to speak calmly', 'Growls, no effect', 'Speak with Animals at will', '+10 ft speed', 'Wild Shape (CR 1) once per long rest', 'Summon a beast companion (CR 3) for 1 hour, 1/day'],
  order: ['Rigid: cannot take reactions next round', 'Locks up, no effect', '+1 to concentration saves', 'Advantage on saves vs confusion', 'Reroll one failed save, 1/rest', 'Immune to charm and fear'],
  chaos: ['Wild surge: roll on the surge table', 'Flickers, no effect', 'Once a day add 1d4 or subtract 1d4 (your choice after the roll)', 'Wild surge on a crit (you may choose to keep it)', 'Maximise one spell, 1/long rest', 'Wish (one spell up to 6th level), then the item cracks'],
  song: ['Discord: disadvantage on Performance today', 'Off-key, no effect', '+1 Performance', 'Inspire: give an ally +1d6 once per short rest', 'Allies within 30 ft gain +1 to saves', 'Mass inspiration: every ally gains 1d8, 1/long rest'],
  silence: ['Mute: cannot cast verbal spells for 1 round', 'Goes quiet, no effect', 'Your steps make no sound', 'Silence once per short rest', 'Cast one spell with no verbal parts each turn', 'Antimagic hush: end one spell within 60 ft, 1/day'],
  luck: ['Jinx: your next roll has disadvantage', 'Loses its luck, no effect', 'Reroll a natural 1 once per day', 'Lucky: 1 luck point per long rest', 'Lucky: 3 luck points per long rest', 'Once a day turn any roll into a natural 20'],
  doom: ['Ill omen: -1 to all rolls for 1 hour', 'Darkens, no effect', 'Hex once per long rest', 'Enemies you hit take -1 to their next save', 'Bane, no concentration, 1/rest', 'Speak a doom: one creature has disadvantage on everything for 1 min, 1/day'],
  spirit: ['Haunted: hear whispers, disadvantage on Perception', 'Stays silent, no effect', 'See invisible spirits within 10 ft', 'Speak with Dead once per long rest', 'Spirit Guardians once per long rest', 'Call an ancestor to advise you each dawn'],
  flesh: ['Rash: 1 damage at each dawn until removed', 'Twitches, no effect', '+1 Constitution saves', 'Regrow a lost finger or eye over a week', 'Resist poison and disease', 'Shapechange your own features at will'],
  time: ['Lag: act last in the next initiative', 'Ticks, no effect', '+1 initiative', '+3 initiative', 'Take one extra action, 1/long rest', 'Time Stop once per long rest'],
  rot: ['Blight: the item eats 1 gp of metal each day', 'Withers, no effect', 'Resist necrotic', '+1d4 necrotic on your spells', 'Blight once per short rest', 'Creatures you kill rise as zombies under your command for 1 hour'],
  dream: ['Restless: no benefit from your next short rest', 'Drowses, no effect', 'Need only 4 hours of sleep', 'Dream once per long rest', 'Advantage on saves vs sleep and illusions', 'Sleep a crowd: Sleep at 9th level, 1/day'],
  truth: ['Blurt: you cannot lie for 1 hour', 'Clouds, no effect', 'Know when someone lies (once per day)', 'Zone of Truth once per long rest', 'See through illusions within 30 ft', 'True Seeing permanently while worn'],
  tide: ['Waterlogged: disadvantage on Dex checks', 'Ebbs, no effect', 'Breathe underwater', 'Swim speed equal to walking speed', 'Control Water once per long rest', 'Tsunami once per long rest'],
  sand: ['Grit: disadvantage on your next attack', 'Scatters, no effect', 'Ignore desert heat and thirst', 'Blind a foe with sand 1 round, 1/rest', 'Dust devil: 2d8 bludgeoning, 1/rest', 'Sandstorm hides the party for 1 hour, 1/day'],
  venom: ['Self-poisoned: poisoned for 1 hour', 'Sours, no effect', 'Resist poison', '+1d4 poison on your spells', 'Poison spray deals 4d12, 1/rest', 'Your bite or touch poisons: Con save or paralysed 1 round, 1/day'],
  balm: ['Numb: disadvantage on Dex checks for 1 hour', 'Goes cold, no effect', 'Cure a minor ailment once per day', 'Lesser Restoration once per long rest', 'Greater Restoration once per long rest', 'Heal once per long rest'],
  crown: ['Arrogance: disadvantage on Persuasion today', 'Tarnished glory, no effect', '+1 Persuasion', 'Advantage on Charisma checks with nobles', 'Command once per short rest', 'Mass Suggestion once per long rest'],
  chain: ['Bound: you are restrained 1 round', 'Snaps, no effect', 'Advantage on grapples', 'Hold Person once per long rest', 'Bind a creature with spectral chains (restrained 1 min), 1/rest', 'Imprisonment (chaining) once per item life'],
};
const QUAL = ['nat1', 'fail', 'basic', 'great', 'legendary', 'nat20'];

// [name, what it does as a passive, essences]
const J_MAT = [
  ['Silver Band', '+1 save vs lycanthropes and fey', 'radiant,life'], ['Gold Band', '+1 Persuasion with merchants', 'crown,luck'], ['Electrum Wire', '+1 to Dex saves', 'storm,luck'],
  ['Platinum Setting', 'Advantage on saves to keep hold of the item', 'order,crown'], ['Copper Coil', 'Resist lightning 1 hit per day', 'storm,iron'], ['Iron Ring', '+1 AC while unarmoured', 'iron,stone'],
  ['Mithral Filigree', 'Weighs nothing; no attunement penalty', 'aether,order'], ['Adamantine Band', 'Cannot be broken', 'stone,iron'], ['Cold Iron Torc', 'Fey must save to touch you', 'iron,frost'],
  ['Ruby', '+1 fire spell damage', 'flame,crown'], ['Sapphire', '+1 cold spell damage', 'frost,tide'], ['Emerald', '+1 to healing', 'life,beast'], ['Diamond', '+1 spell save DC once per day', 'radiant,truth'],
  ['Onyx', '+1 Stealth in darkness', 'shadow,doom'], ['Opal', 'Shimmers to show nearby magic', 'dream,chaos'], ['Pearl', 'Breathe underwater 10 min a day', 'tide,balm'], ['Amethyst', 'Advantage vs being drunk or poisoned', 'balm,mind'],
  ['Topaz', '+1 to initiative', 'time,flame'], ['Garnet', '+1 Constitution saves', 'flesh,life'], ['Jade', '+1 Insight', 'order,spirit'], ['Jet', 'Speak with Dead once a week', 'spirit,rot'], ['Moonstone', 'Darkvision 30 ft', 'dream,shadow'],
  ['Sunstone', 'Shed light at will', 'radiant,flame'], ['Bloodstone', 'Stabilise when dying once per day', 'life,flesh'], ['Lapis Lazuli', '+1 Arcana', 'truth,aether'], ['Obsidian Shard', '+1 necrotic spell damage', 'void,flame'],
  ['Amber', 'A trapped insect whispers warnings: +1 Perception', 'time,beast'], ['Coral', 'Swim speed 10 ft', 'tide,life'], ['Turquoise', 'Resist falling damage once a day', 'sand,luck'], ['Star Sapphire', '+1 to spell attacks at night', 'aether,dream'],
  ['Black Pearl', 'Hex once per long rest', 'doom,tide'], ['Fire Opal', 'Ignite small flames at will', 'flame,chaos'], ['Aquamarine', 'Calm water around you', 'tide,balm'], ['Tiger\'s Eye', '+1 Animal Handling', 'beast,luck'],
  ['Hematite', 'Advantage on grapples', 'chain,iron'], ['Quartz Crystal', 'Store one cantrip', 'aether,truth'], ['Dragon Scale Bezel', 'Resist one damage type of the dragon', 'beast,crown'], ['Ghost Glass', 'See invisible creatures within 5 ft', 'spirit,silence'],
  ['Clockwork Setting', 'Never late: know the exact time', 'time,order'], ['Serpent Wire', '+1 poison spell damage', 'venom,chain'], ['Hourglass Pendant', 'Reroll initiative once per day', 'time,sand'], ['Bone Charm', 'Undead sense you as one of them', 'rot,spirit'],
  ['Feather Locket', 'Feather Fall once per day', 'storm,dream'], ['Crown Fragment', 'Command once per day', 'crown,order'], ['Starmetal Nugget', '+1 force spell damage', 'void,aether'], ['Songsteel Chain', 'Chimes when danger nears: +1 initiative', 'song,time'],
  ['Wishbone Locket', 'Once per day add 1 to any roll', 'luck,spirit'], ['Shackle Link', 'Advantage vs being moved', 'chain,stone'], ['Truthglass Lens', 'Know if a written note is a forgery', 'truth,mind'], ['Silent Bell', 'Your spells make no sound', 'silence,shadow'],
];
const I_MAT = [
  ['Spruce Top', '+1 Performance', 'song,life'], ['Maple Body', 'Cannot be warped by weather', 'order,stone'], ['Rosewood Neck', 'Charms beasts that hear it', 'beast,song'], ['Ebony Fretboard', '+1 Stealth (plays silently)', 'shadow,silence'],
  ['Brass Bell', 'Heard a mile away', 'song,storm'], ['Bronze Gong', 'Frightens wild animals', 'iron,doom'], ['Silver Strings', 'Hurts lycanthropes who hear it', 'radiant,song'], ['Gut Strings', '+1 Constitution saves while playing', 'flesh,beast'],
  ['Bone Flute', 'Speak with Dead once a week', 'spirit,rot'], ['Reed Pipe', 'Speak with Animals (birds)', 'beast,life'], ['Horn of a Bull', 'Allies gain +5 ft speed on its call', 'beast,crown'], ['Drake Horn', 'Resist fire', 'flame,beast'],
  ['Drumskin of Yak', 'Allies have advantage vs fear', 'order,song'], ['Drumskin of Giant', '+1d4 thunder on spells', 'storm,stone'], ['Seashell Conch', 'Breathe underwater 10 min a day', 'tide,song'], ['Glass Harmonica', 'Shatters glass at will', 'truth,chaos'],
  ['Mithral Wire', 'Weighs nothing', 'aether,song'], ['Copper Kettle', 'Stays in tune in any weather', 'storm,order'], ['Whisperwood', 'Only the chosen listener hears it', 'silence,mind'], ['Starwood', '+1 spell save DC at night', 'aether,dream'],
  ['Thunder Oak', '+1d4 thunder on spells', 'storm,life'], ['Weeping Willow', 'Calms a crowd', 'balm,dream'], ['Ironwood', '+1 AC while playing', 'iron,stone'], ['Ghost Pine', 'Spirits gather to listen', 'spirit,shadow'],
  ['Sandglass Rattle', '+1 initiative', 'time,sand'], ['Serpent Skin', 'Charms snakes', 'venom,beast'], ['Crown Gold Trim', 'Advantage on Persuasion at court', 'crown,song'], ['Chain Mail Snare', 'Allies have advantage on grapples', 'chain,iron'],
  ['Dreamreed', 'Lull a listener to sleep once a day', 'dream,balm'], ['Doom Bell', 'Hex once per long rest', 'doom,song'], ['Luckwood', 'Reroll a 1 on Performance', 'luck,song'], ['Truthstring', 'Listeners cannot lie for a minute, 1/day', 'truth,order'],
  ['Wildfire Lacquer', 'Glows like embers when played', 'flame,chaos'], ['Frost Lacquer', 'Rimes the air: resist fire', 'frost,silence'], ['Tideglass', 'Swim speed 10 ft', 'tide,dream'], ['Rotten Hollow', '+1 necrotic spell damage', 'rot,void'],
  ['Clockwork Keys', 'Plays a set tune by itself', 'time,order'], ['Void Resonator', 'Swallows sound in 10 ft', 'void,silence'], ['Balmwood', 'Heal 1 extra HP on short rests', 'balm,life'], ['Phoenix Feather Quill', 'Warm to the touch: resist cold', 'flame,spirit'],
];
const T_MAT = [
  ['Squid Ink', 'Breathe underwater 10 min a day', 'tide,shadow'], ['Soot Ink', '+1 Stealth', 'shadow,flame'], ['Cinnabar', '+1 fire spell damage', 'flame,venom'], ['Woad', '+1 Intimidation', 'beast,doom'],
  ['Henna', 'Fades and returns each moon', 'time,life'], ['Gold Leaf Ink', '+1 Persuasion', 'crown,radiant'], ['Silver Ink', 'Shines near undead', 'radiant,spirit'], ['Blood Ink', 'Regain 1 HP when you take a short rest', 'flesh,life'],
  ['Ash of a Phoenix', 'Resist fire', 'flame,life'], ['Frost Giant Ichor', 'Resist cold', 'frost,stone'], ['Storm Glass Dust', 'Resist lightning', 'storm,aether'], ['Basilisk Bile', 'Advantage vs petrification', 'stone,venom'],
  ['Mind Flayer Ink', '+1 Int saves', 'mind,void'], ['Owlbear Pigment', '+1 Athletics', 'beast,flesh'], ['Dragon Blood', 'Resist one damage type', 'beast,crown'], ['Ghost Ink', 'See spirits within 10 ft', 'spirit,silence'],
  ['Starlight Ink', 'Darkvision 30 ft', 'aether,dream'], ['Nightshade Ink', 'Resist poison', 'venom,shadow'], ['Moonmilk', 'Need only 4 hours of sleep', 'dream,balm'], ['Clockwork Oil', '+1 initiative', 'time,order'],
  ['Desert Ochre', 'Ignore heat and thirst', 'sand,stone'], ['Grave Dirt', '+1 necrotic spell damage', 'rot,doom'], ['Truthwater', 'Know when someone lies, once a day', 'truth,order'], ['Chain Rust', 'Advantage on grapples', 'chain,iron'],
  ['Iron Filings', '+1 AC while unarmoured', 'iron,stone'], ['Lucky Clover Juice', 'Reroll a 1 once per day', 'luck,life'], ['Void Ink', 'Resist force', 'void,silence'], ['Song Ink', '+1 Performance', 'song,mind'],
  ['Balm Oil', 'Cure a minor ailment once a day', 'balm,life'], ['Chaos Ink', 'Changes design every dawn', 'chaos,dream'], ['Kraken Ink', 'Swim speed 10 ft', 'tide,beast'], ['Celestial Ink', '+1 radiant spell damage', 'radiant,order'],
  ['Demon Ichor', '+1 Intimidation; fiends sense it', 'doom,flame'], ['Fey Pollen', 'Advantage vs charm', 'dream,luck'], ['Spider Silk Ink', 'Spider Climb 1 min a day', 'chain,beast'], ['Hourglass Sand', 'Reroll initiative once per day', 'time,sand'],
  ['Crown Ink', 'Command once per day', 'crown,order'], ['Ink of Silence', 'Your footsteps make no sound', 'silence,shadow'], ['Ink of Mirrors', 'Your reflection warns you: +1 Perception', 'truth,dream'], ['Living Ink', 'The tattoo moves over your skin', 'life,chaos'],
];

// [name, check, DC I, essences]
const J_TECH = {
  Setting: [['Prong Setting', 'Dex (Sleight of Hand)', 12, 'order,iron'], ['Bezel Wrap', 'Dex (Sleight of Hand)', 13, 'stone,order'], ['Channel Setting', 'Int (Tink)', 14, 'iron,time'], ['Tension Setting', 'Int (Tink)', 16, 'chain,storm'],
    ['Pavé Field', 'Dex (Sleight of Hand)', 15, 'radiant,luck'], ['Floating Setting', 'Int (Arcana)', 17, 'aether,void'], ['Thorn Claws', 'Dex (Sleight of Hand)', 15, 'venom,beast'], ['Crown Setting', 'Int (Tink)', 14, 'crown,radiant'],
    ['Halo Ring', 'Wis (Insight)', 13, 'radiant,spirit'], ['Serpent Coil', 'Dex (Sleight of Hand)', 14, 'venom,chain'], ['Clockwork Mount', 'Int (Tink)', 16, 'time,order'], ['Bone Setting', 'Wis (Medicine)', 14, 'rot,flesh'],
    ['Dream Cage', 'Int (Arcana)', 16, 'dream,mind'], ['Tide Cradle', 'Wis (Nature)', 13, 'tide,balm'], ['Sand Cast', 'Str (Athletics)', 12, 'sand,stone']],
  Cutting: [['Brilliant Cut', 'Dex (Sleight of Hand)', 15, 'radiant,truth'], ['Rose Cut', 'Dex (Sleight of Hand)', 13, 'life,crown'], ['Cabochon Polish', 'Wis (Perception)', 12, 'balm,dream'], ['Step Cut', 'Int (Investigation)', 14, 'order,time'],
    ['Star Cut', 'Int (Arcana)', 17, 'aether,luck'], ['Flame Facets', 'Dex (Sleight of Hand)', 15, 'flame,chaos'], ['Ice Cleave', 'Str (Athletics)', 14, 'frost,stone'], ['Shadow Cut', 'Dex (Stealth)', 15, 'shadow,silence'],
    ['Heart Cut', 'Wis (Insight)', 13, 'life,song'], ['Eye Cut', 'Wis (Perception)', 16, 'truth,mind'], ['Skull Carve', 'Int (Religion)', 15, 'doom,rot'], ['Storm Split', 'Con (Athletics)', 16, 'storm,chaos'],
    ['Teardrop Cut', 'Wis (Insight)', 13, 'tide,balm'], ['Fang Cut', 'Wis (Survival)', 14, 'beast,venom'], ['Hollow Core', 'Int (Arcana)', 17, 'void,spirit']],
  Engraving: [['Sigil Etching', 'Int (Arcana)', 14, 'aether,order'], ['Family Crest', 'Int (History)', 13, 'crown,spirit'], ['Prayer Lines', 'Wis (Religion)', 14, 'radiant,spirit'], ['Hidden Script', 'Dex (Stealth)', 15, 'shadow,truth'],
    ['Lullaby Bars', 'Cha (Performance)', 13, 'song,dream'], ['Curse Runes', 'Int (Religion)', 16, 'doom,chain'], ['Lucky Knots', 'Dex (Sleight of Hand)', 12, 'luck,life'], ['Wave Lines', 'Wis (Nature)', 13, 'tide,storm'],
    ['Thorn Script', 'Wis (Nature)', 14, 'life,venom'], ['Clock Dial', 'Int (Tink)', 16, 'time,mind'], ['Beast Totem', 'Wis (Survival)', 14, 'beast,flesh'], ['Void Glyph', 'Int (Arcana)', 17, 'void,silence'],
    ['Oath Words', 'Cha (Persuasion)', 14, 'truth,order'], ['Dune Pattern', 'Wis (Survival)', 13, 'sand,time'], ['Ember Script', 'Int (Arcana)', 15, 'flame,crown']],
  Enchanting: [['Moonlit Bath', 'Wis (Nature)', 14, 'dream,radiant'], ['Blood Oath', 'Con (Athletics)', 16, 'flesh,chain'], ['Starfall Charge', 'Int (Arcana)', 17, 'aether,luck'], ['Ancestor Rite', 'Wis (Religion)', 15, 'spirit,crown'],
    ['Storm Kiss', 'Con (Athletics)', 16, 'storm,flame'], ['Frost Vigil', 'Con (Survival)', 14, 'frost,order'], ['Silent Vow', 'Wis (Insight)', 15, 'silence,truth'], ['Song Binding', 'Cha (Performance)', 14, 'song,mind'],
    ['Grave Whisper', 'Int (Religion)', 16, 'rot,spirit'], ['Tide Blessing', 'Wis (Religion)', 13, 'tide,balm'], ['Hourglass Rite', 'Int (Arcana)', 17, 'time,void'], ['Gambler\'s Kiss', 'Cha (Deception)', 13, 'luck,chaos'],
    ['Venom Dip', 'Int (Medicine)', 15, 'venom,doom'], ['Wild Hunt', 'Wis (Survival)', 15, 'beast,chaos'], ['Desert Sun', 'Con (Survival)', 14, 'sand,radiant']],
};
const I_TECH = {
  Carving: [['Hollow Body', 'Int (Tink)', 13, 'song,order'], ['Scroll Head', 'Dex (Sleight of Hand)', 14, 'crown,song'], ['Beast Head', 'Wis (Survival)', 14, 'beast,flesh'], ['Rune Cut', 'Int (Arcana)', 16, 'aether,truth'],
    ['Skull Body', 'Int (Religion)', 16, 'rot,doom'], ['Tidewood Steam', 'Wis (Nature)', 13, 'tide,life'], ['Storm Split', 'Str (Athletics)', 15, 'storm,chaos'], ['Shadow Burn', 'Dex (Stealth)', 15, 'shadow,flame'],
    ['Lucky Notch', 'Dex (Sleight of Hand)', 12, 'luck,song'], ['Clockwork Case', 'Int (Tink)', 16, 'time,order'], ['Frost Shell', 'Con (Survival)', 14, 'frost,silence'], ['Dream Carve', 'Int (Arcana)', 16, 'dream,mind'],
    ['Thorn Inlay', 'Wis (Nature)', 14, 'life,venom'], ['Sand Polish', 'Str (Athletics)', 12, 'sand,stone'], ['Chain Hinge', 'Int (Tink)', 14, 'chain,iron']],
  Stringing: [['Silver Strings', 'Dex (Sleight of Hand)', 14, 'radiant,song'], ['Gut Strings', 'Wis (Medicine)', 13, 'flesh,beast'], ['Hair of a Unicorn', 'Wis (Nature)', 17, 'life,radiant'], ['Spider Silk', 'Dex (Sleight of Hand)', 15, 'chain,venom'],
    ['Wire of Iron', 'Str (Athletics)', 14, 'iron,storm'], ['Ghost Thread', 'Wis (Religion)', 16, 'spirit,silence'], ['Storm Wire', 'Con (Athletics)', 16, 'storm,chaos'], ['Dream Gossamer', 'Int (Arcana)', 16, 'dream,aether'],
    ['Sea Kelp', 'Wis (Nature)', 13, 'tide,balm'], ['Hourglass Wire', 'Int (Tink)', 15, 'time,sand'], ['Crown Thread', 'Cha (Persuasion)', 14, 'crown,order'], ['Doom Gut', 'Int (Religion)', 16, 'doom,rot'],
    ['Lucky Hair', 'Cha (Deception)', 12, 'luck,beast'], ['Truth Wire', 'Wis (Insight)', 15, 'truth,mind'], ['Ember Wire', 'Con (Athletics)', 15, 'flame,iron']],
  Tuning: [['Perfect Pitch', 'Wis (Perception)', 14, 'order,song'], ['Wild Tuning', 'Cha (Performance)', 15, 'chaos,song'], ['Minor Key', 'Cha (Performance)', 14, 'doom,shadow'], ['Major Key', 'Cha (Performance)', 13, 'radiant,crown'],
    ['Tide Rhythm', 'Wis (Nature)', 13, 'tide,time'], ['Heartbeat Drum', 'Con (Athletics)', 14, 'life,flesh'], ['War Cadence', 'Cha (Intimidation)', 15, 'iron,crown'], ['Lullaby Mode', 'Cha (Performance)', 13, 'dream,balm'],
    ['Silent Pitch', 'Wis (Insight)', 16, 'silence,mind'], ['Storm Chord', 'Con (Athletics)', 16, 'storm,flame'], ['Ghost Harmony', 'Wis (Religion)', 16, 'spirit,dream'], ['Beast Call', 'Wis (Animal Handling)', 14, 'beast,song'],
    ['Truth Tone', 'Wis (Insight)', 15, 'truth,order'], ['Lucky Chord', 'Cha (Performance)', 12, 'luck,chaos'], ['Frost Drone', 'Con (Survival)', 14, 'frost,void']],
  Voicing: [['First Song', 'Cha (Performance)', 14, 'song,spirit'], ['Battle Hymn', 'Cha (Intimidation)', 15, 'iron,crown'], ['Requiem', 'Wis (Religion)', 16, 'rot,spirit'], ['Sea Shanty', 'Cha (Performance)', 13, 'tide,luck'],
    ['Fire Dance', 'Dex (Acrobatics)', 15, 'flame,chaos'], ['Ice Ballad', 'Cha (Performance)', 14, 'frost,balm'], ['Thunder Roll', 'Con (Athletics)', 16, 'storm,stone'], ['Shadow Song', 'Dex (Stealth)', 15, 'shadow,silence'],
    ['Healing Hymn', 'Wis (Medicine)', 14, 'balm,life'], ['Dream Song', 'Int (Arcana)', 16, 'dream,mind'], ['Wild Hunt Call', 'Wis (Survival)', 15, 'beast,doom'], ['Royal Anthem', 'Cha (Persuasion)', 14, 'crown,order'],
    ['Chain Chant', 'Cha (Intimidation)', 15, 'chain,doom'], ['Hourglass Canon', 'Int (History)', 16, 'time,truth'], ['Starsong', 'Int (Arcana)', 17, 'aether,radiant']],
};
const T_TECH = {
  Design: [['Tribal Bands', 'Wis (Survival)', 13, 'beast,order'], ['Sacred Geometry', 'Int (Arcana)', 15, 'order,aether'], ['Family Crest', 'Int (History)', 13, 'crown,spirit'], ['Beast Portrait', 'Wis (Animal Handling)', 14, 'beast,life'],
    ['Skull and Bones', 'Int (Religion)', 15, 'doom,rot'], ['Waves and Ships', 'Wis (Nature)', 13, 'tide,luck'], ['Flame Sleeve', 'Dex (Sleight of Hand)', 15, 'flame,chaos'], ['Snowflake Lace', 'Dex (Sleight of Hand)', 14, 'frost,order'],
    ['Star Chart', 'Int (Arcana)', 17, 'aether,dream'], ['Chain Wrap', 'Str (Athletics)', 14, 'chain,iron'], ['Clock Face', 'Int (Tink)', 16, 'time,mind'], ['Serpent Coil', 'Dex (Sleight of Hand)', 14, 'venom,chain'],
    ['Eye of Truth', 'Wis (Insight)', 16, 'truth,mind'], ['Dune Lines', 'Wis (Survival)', 13, 'sand,time'], ['Storm Clouds', 'Con (Athletics)', 15, 'storm,shadow']],
  Ink: [['Fine Lines', 'Dex (Sleight of Hand)', 14, 'order,truth'], ['Bold Blackwork', 'Dex (Sleight of Hand)', 13, 'shadow,iron'], ['Watercolour Wash', 'Wis (Perception)', 14, 'dream,tide'], ['Dotwork', 'Dex (Sleight of Hand)', 15, 'luck,aether'],
    ['Glowing Ink', 'Int (Arcana)', 16, 'radiant,aether'], ['Blood Mix', 'Con (Medicine)', 15, 'flesh,life'], ['Venom Mix', 'Int (Medicine)', 16, 'venom,doom'], ['Ash Mix', 'Wis (Religion)', 14, 'flame,spirit'],
    ['Silence Mix', 'Wis (Insight)', 15, 'silence,void'], ['Frost Mix', 'Con (Survival)', 14, 'frost,balm'], ['Storm Mix', 'Con (Athletics)', 16, 'storm,chaos'], ['Gold Mix', 'Cha (Persuasion)', 14, 'crown,radiant'],
    ['Sand Mix', 'Wis (Survival)', 13, 'sand,stone'], ['Grave Mix', 'Int (Religion)', 16, 'rot,spirit'], ['Song Mix', 'Cha (Performance)', 13, 'song,balm']],
  Needlework: [['Single Needle', 'Dex (Sleight of Hand)', 13, 'order,truth'], ['Hand Poke', 'Con (Athletics)', 14, 'spirit,life'], ['Bone Needle', 'Wis (Medicine)', 15, 'rot,beast'], ['Silver Needle', 'Dex (Sleight of Hand)', 15, 'radiant,balm'],
    ['Thorn Needle', 'Wis (Nature)', 14, 'life,venom'], ['Storm Needle', 'Con (Athletics)', 16, 'storm,flame'], ['Frost Needle', 'Con (Survival)', 14, 'frost,silence'], ['Shadow Needle', 'Dex (Stealth)', 15, 'shadow,doom'],
    ['Dream Needle', 'Int (Arcana)', 16, 'dream,mind'], ['Iron Needle', 'Str (Athletics)', 13, 'iron,chain'], ['Clock Needle', 'Int (Tink)', 16, 'time,order'], ['Lucky Needle', 'Cha (Deception)', 12, 'luck,chaos'],
    ['Tide Needle', 'Wis (Nature)', 13, 'tide,song'], ['Sand Needle', 'Wis (Survival)', 13, 'sand,time'], ['Star Needle', 'Int (Arcana)', 17, 'aether,void']],
  Binding: [['Blood Oath', 'Con (Athletics)', 15, 'flesh,chain'], ['Ancestor Rite', 'Wis (Religion)', 15, 'spirit,crown'], ['Moon Rite', 'Wis (Nature)', 14, 'dream,tide'], ['Sun Rite', 'Wis (Religion)', 14, 'radiant,flame'],
    ['Pain Trance', 'Con (Athletics)', 16, 'flesh,doom'], ['Song Rite', 'Cha (Performance)', 13, 'song,balm'], ['Storm Rite', 'Con (Athletics)', 16, 'storm,chaos'], ['Grave Rite', 'Int (Religion)', 16, 'rot,void'],
    ['Silent Rite', 'Wis (Insight)', 15, 'silence,truth'], ['Beast Rite', 'Wis (Survival)', 14, 'beast,life'], ['Iron Rite', 'Con (Athletics)', 14, 'iron,order'], ['Hourglass Rite', 'Int (Arcana)', 17, 'time,aether'],
    ['Venom Rite', 'Int (Medicine)', 15, 'venom,shadow'], ['Gambler\'s Rite', 'Cha (Deception)', 13, 'luck,crown'], ['Frost Rite', 'Con (Survival)', 14, 'frost,stone']],
};
// [name, effect, focus points]
const J_EV = [['Cracked Stone', 'The gem has a hidden flaw: -1 to the next check.', -1], ['Lost Prong', 'Spend time re-setting: no other change.', 0], ['Golden Glint', 'The metal sings: +1 focus.', 1], ['Dust of Gems', 'Collect gem dust worth 10 gp.', 0],
  ['Wrong Size', 'It must be resized: -1 focus.', -1], ['Thief Watching', 'Someone saw the stones. The DM notes a rumor.', 0], ['Tarnish', 'The metal darkens: -1 focus.', -1], ['Inner Light', 'The gem glows: +2 focus.', 2], ['Steady Hand', 'Advantage on the next check.', 1], ['Shattered Gem', 'The gem splits in two: -2 focus.', -2]];
const I_EV = [['Snapped String', 'A string breaks: -1 focus.', -1], ['Warped Wood', 'Humidity warps the body: -1 to the next check.', -1], ['Sweet Tone', 'It rings true: +1 focus.', 1], ['Audience', 'A crowd gathers to listen: +1 renown.', 0],
  ['Cracked Glue', 'Re-glue the joint: no other change.', 0], ['Echo', 'A note echoes far too long: -1 focus.', -1], ['Muse', 'Inspiration strikes: +2 focus.', 2], ['Out of Tune', 'Spend an hour tuning: -1 focus.', -1], ['Perfect Note', 'Advantage on the next check.', 1], ['Split Seam', 'The body splits: -2 focus.', -2]];
const T_EV = [['Infection', 'The skin swells: -1 Con until a long rest.', -1], ['Blown Line', 'A line spreads: -1 focus.', -1], ['Calm Skin', 'It takes the ink well: +1 focus.', 1], ['Fainting', 'The subject faints: no other change.', 0],
  ['Smudge', 'A smudge must be covered: -1 focus.', -1], ['Vision', 'The subject sees a vision: +2 focus.', 2], ['Ink Runs Dry', 'Fetch more ink: -1 focus.', -1], ['Steady Breathing', 'Advantage on the next check.', 1], ['Twitch', 'The subject flinches: -1 to the next check.', -1], ['Scarring', 'A raised scar forms: -2 focus.', -2]];

const DEF = {
  jewelry: { title: 'Jewelry', points: 'Lustre', nouns: ['Ring', 'Amulet', 'Circlet', 'Bracelet'], icon: '💍', mat: J_MAT, tech: J_TECH, ev: J_EV },
  instrument: { title: 'Instrument', points: 'Resonance', nouns: ['Lute', 'Lyre', 'Drum', 'Horn'], icon: '🎻', mat: I_MAT, tech: I_TECH, ev: I_EV },
  tattoo: { title: 'Tattoo', points: 'Ink', nouns: ['Tattoo', 'Sigil', 'Mark', 'Brand'], icon: '🖋', mat: T_MAT, tech: T_TECH, ev: T_EV, bound: true },
};

module.exports = function build(template, keywordsFor) {
  const out = {};
  const chaos = template.stages.find(s => s.id === 'chaos');
  Object.keys(DEF).forEach(key => {
    const d = DEF[key], f = { key, title: d.title, points: d.points, nouns: d.nouns, icon: d.icon, stages: [], awaken: JSON.parse(JSON.stringify(template.awaken)), bonds: [] };
    if (d.bound) f.bound = 1;
    f.stages.push({ id: 'material', kind: 'material', name: 'Material', title: 'Material', rows: d.mat.map((m, i) => { const ess = m[2].split(','); return { roll: i + 1, name: m[0], passive: m[1], syn: '', risk: '', lore: '', ess, kw: keywordsFor(m[0], ess) }; }) });
    Object.keys(d.tech).forEach((stName, si) => {
      const n = si + 2;
      f.stages.push({ id: 'm' + n, kind: 'method', name: stName, title: stName, rows: d.tech[stName].map((t, ti) => {
        const all = t[3].split(','), A = FX[all[0]], B = FX[all[1]] || A, o = {};
        // Most techniques carry one essence (as in the original forges); about one in five keeps its second.
        const ess = (ti + si * 2) % 5 === 0 ? all : all.slice(0, 1);
        QUAL.forEach((q, qi) => { o[q] = A[qi]; });
        o.legendary = A[4] + '; ' + B[3].charAt(0).toLowerCase() + B[3].slice(1);
        o.nat20 = A[5] + '; ' + B[4].charAt(0).toLowerCase() + B[4].slice(1);
        return { name: t[0], check: t[1], dcs: [t[2], t[2] + 3, t[2] + 6], out: o, syn: '', risk: '', ess, kw: keywordsFor(t[0], ess), lore: {} };
      }) });
      f.stages.push({ id: 'ev' + n, kind: 'event', name: stName + ' Event', title: stName + ' Event', parent: stName, rows: d.ev.map((e, i) => ({ roll: i + 1, name: e[0], eff: e[1], fm: e[2] })) });
    });
    // Bonds: a material and a technique that share an essence work together (20 per forge, like the originals).
    const mats = f.stages[0].rows, meth = f.stages.filter(s => s.kind === 'method');
    for (let k = 0; k < mats.length && f.bonds.length < 20; k += 2) {
      const m = mats[k], st = meth[k % meth.length], j = st.rows.findIndex(r => r.ess.some(e => m.ess.indexOf(e) >= 0));
      if (j < 0) continue;
      const e = st.rows[j].ess.find(x => m.ess.indexOf(x) >= 0), X = FX[e];
      f.bonds.push({ t: 'syn', n: m.name.split(' ').slice(-1)[0] + ' ' + st.rows[j].name.split(' ').slice(-1)[0], e: X[4] + '.', lore: m.name + ' worked with ' + st.rows[j].name.toLowerCase() + ': their shared essence runs true.', a: ['material', k], b: [st.id, j] });
    }
    f.stages.push(JSON.parse(JSON.stringify(chaos)));
    f.stages.push({ id: 'awaken', kind: 'awaken', name: 'Awaken', title: 'Awakening' });
    out[key] = f;
  });
  return out;
};
module.exports.FX = FX;
