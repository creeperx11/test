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

All your original tables (materials, methods, events, chaos, awakening tiers) are used unchanged.

## Editing the tables

The tables live in the original pages in `original/`. After editing them, rebuild:

```bash
node tools/build.js            # writes GrandForge.html
node tools/build.js --report   # also prints the essence each row was tagged with
```

`tools/build.js` tags essences automatically from names and effect text. To change a tag, add an entry to `OVERRIDE` in that file. Edit the UI and rules in `src/app.html`.
