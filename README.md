# The Grand Forge

One page that runs all four crafting forges: **Weapon, Ranged, Armor and Arcane Focus**. Open `GrandForge.html` in any browser. It works offline and needs no install.

## What's new compared with the separate forges

| | Old forges | Grand Forge |
|---|---|---|
| Rolling | You clicked the outcome button yourself | Enter the natural d20 and your modifier, or press Roll. The forge compares the total with the DC (Basic / +5 Great / +10 Legendary, nat 1/20). Manual mode is still there. |
| DCs | Shown but never used | Campaign tier (Apprentice / Journeyman / Master) picks DC I / II / III |
| Choice | Only which row to pick | **Approach** (Careful / Standard / Reckless) and three **Reagents** (Quicksilver +3, Tempering Salt -3 Instability, Fate Ember to reroll an event). Unspent reagents add +1 at awakening. |
| Risk | None | **Instability** builds from reckless work, demanding techniques, failures and bad events. It drags down event rolls and sets the forge state at awakening (Serene / Tempered / Volatile / Critical). |
| Synergies | Loose string matching that often never fired | One parser handles every format (`Mat Ash`, `If Quench uses Water Trough`, `Wood:`, `Heating Fire`). A technique's synergy only fires if it succeeded. Unconditional entries fire on Legendary+ (synergy) or a failure (risk). |
| Identity | Name was just the material | **Essences.** Ten elemental essences in five opposed pairs. Building toward one unlocks Resonance powers (tiers I-III) and an awakening bonus. Opposed essences cause Discord, or a **Paradox** power if you push both. Items get generated names ("Rimebound Mithral Aegis of the Breaking Sky") and sentient items get a temperament. |
| Reference | Four separate glossary pages | Built-in searchable **Codex** covering rules, essences, every table across all forges, and awakening tiers |
| Keeping items | Lost on reload | **Copy stat block** (Markdown) and a saved **Armory** (browser storage, exportable as JSON) |
| Other | | Undo for every step, live essence and instability meters, highlighted reachable tier band at awakening |

All your original tables (materials, methods, events, chaos, awakening tiers) are used unchanged.

## Editing the tables

The tables live in the original pages in `original/`. After editing them, rebuild:

```bash
node tools/build.js            # writes GrandForge.html
node tools/build.js --report   # also prints the essence each row was tagged with
```

`tools/build.js` tags essences automatically from names and effect text. To change a tag, add an entry to `OVERRIDE` in that file. Edit the UI and rules in `src/app.html`.
