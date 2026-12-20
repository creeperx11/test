Grand Forge link for D&D Beyond
================================

Adds a red "Forge" tab to your D&D Beyond character sheets. Open it to join
your DM's Grand Forge table right there, beside your sheet. Every roll you make
on the sheet (skills, saves, attacks, damage) is sent to the forge:

  * When the forge calls on you for a roll, the panel shows your latest sheet
    roll with a "Use this roll for the forge" button.
  * Tick "Use my rolls automatically" and your next sheet roll answers the
    forge's call on its own.
  * Other rolls show up in the table's roll feed for your DM.

Updating from an older version: replace the folder's files with the new ones,
then click the reload arrow on the extension in opera://extensions and reload
your character sheet.

It reads the roll notice D&D Beyond shows ("... Rolled Acrobatics check 29")
and finds your bonus for that roll on the sheet, so the forge knows your
natural die (for natural 20s and 1s). It also works alongside AboveVTT.

Finished items: in the panel, open one of your items and click
"Add to D&D Beyond as a magic item". It becomes one of your D&D Beyond
homebrew magic items and goes into that character's inventory, so the sheet
can roll it. The item also gets its picture: the drawing the forge made of it
is uploaded as the homebrew item's image. It works for all four forges:
  - Weapons and ranged weapons: their base weapon (Longsword, Longbow...),
    the magic bonus, and extra damage dice (+1d6 fire etc.) as modifiers.
  - Armor and shields: their base armor and the extra AC.
  - Arcane items: a Wand, Rod, Staff or Ring if the name says so, otherwise
    a Wondrous Item, with its spell attack and spell save DC bonus and damage dice.
  Always-on powers become the item's modifiers: speed, AC, darkvision, flying
  or swimming speed, advantage (with its condition), resistances, damage dice.
  On a weapon, every power that adds damage on a hit (for example Storm Edge
  or Loyal) is added to the weapon's own damage, so one damage roll on the
  sheet rolls all of it. Area blasts and saves keep their own roll.
  Prefer to roll limited damage yourself? Tick "Limited-use damage as its own
  action" in the panel: damage that works once per turn or a few times per
  rest then becomes its own action, and your items update by themselves.
  A flying or swimming speed D&D Beyond will not take on an item is set on
  the character's Speeds while the item is equipped, and cleared when not.
  Powers you use (with uses, an action, or their own dice) are added to the
  character's Actions tab as custom actions you can roll, with their uses in
  the name, for example "Shadow II (1/short rest)". They follow the item:
  they appear when you equip it (and attune it, if it needs attunement) and
  are taken off when you unequip it, un-attune it or remove it, so they never
  stack. This works on any computer or phone browser with the extension: the
  powers are stored, hidden, in the item's own description on D&D Beyond.
  The sheet reloads itself after each change, so you never have to refresh.
  While an item is being made or updated, the panel shows what it is doing.
  Each action is marked with its item's forge number, so two items with
  similar names never take each other's actions.
  All of them get their rarity, attunement, charges (and when they come back:
  short rest or long rest) and the full description.
Everything stays connected:
- A damage roll with a forged weapon on the sheet (not the attack roll)
  gives it 1 xp on the DM's forge. The DM chooses in DM tools: off, once per
  fight (10 minutes, the default) or every damage roll. The DM's Armory marks
  each item that is on a D&D Beyond sheet, with the xp it got from it.
- When the item changes at the forge (reforged, levelled up, an Echo awakens),
  its D&D Beyond copy is remade by itself: the new copy takes the old one's
  place, keeps it equipped and attuned, swaps its actions, and the old copy is
  removed from your homebrew if D&D Beyond lets the extension do that.
New items the DM gives you are added to the open sheet by themselves (turn
this off with "Add forged items to this sheet" in the panel). If the sheet
was not open, they are added the next time you open the Forge panel on it.
It takes about 10 seconds. You must be signed in to D&D Beyond. If D&D Beyond
cannot take a part (for example a modifier it has no name for), the item is
still made and the message says what was left out; you can add that part on
the item's homebrew page. "As plain text" adds a simple custom item instead.

Install in Opera (works the same in Chrome, Edge and Brave):
  1. Unzip this folder somewhere you will keep it.
  2. Open opera://extensions (chrome://extensions in Chrome).
  3. Turn on "Developer mode" (top right).
  4. Click "Load unpacked" and choose the unzipped folder.
  5. Open one of your characters on dndbeyond.com. The red "Forge" tab is on
     the right edge. Click it, type your DM's table code and join.

Something not working? Click "🐞 Report a problem" in the panel: it copies a
short report you can send so the extension can be fixed. That also shows the
🐞 report buttons (at the top of the panel and on homebrew pages) until you
click "hide report buttons".

The panel uses the forge on grandforge.grandforge-dndforge.workers.dev. To use another copy of the
forge, click "Forge address" at the bottom of the panel.

Forge fees (1.18): when the DM's forge shows a fee for your item, the forge panel on your character sheet shows a Pay button. After you confirm, the gold is taken from your character's coins (with change if needed) and the forge marks the fee paid.
