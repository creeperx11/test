# Publishing the Grand Forge extension

Everything the stores ask for is in this folder or linked below. Upload
`GrandForge-DDB.zip` (in the repository root) as the package.

## Where to publish

| Store | Cost | Who it reaches |
|---|---|---|
| Chrome Web Store (chrome.google.com/webstore/devconsole) | one-time US$5 developer fee | Chrome, Brave, Vivaldi, and Opera (through Opera's "Install Chrome Extensions" add-on) |
| Opera add-ons (addons.opera.com/developer) | free | Opera directly |
| Microsoft Edge Add-ons (partner.microsoft.com, Edge program) | free | Edge |

Review usually takes a few days. Once a listing is live, paste its link into
`extension.html` where it says "Store links coming soon".

## Listing text

**Name:** Grand Forge link for D&D Beyond

**Summary (132 characters max):**
Unofficial Grand Forge companion: join your forge table from a D&D Beyond sheet, send rolls, add forged items.

**Category:** Entertainment (Chrome: "Entertainment"; Opera/Edge: "Entertainment" or "Fun")

**Description:**

Play the Grand Forge, a D&D magic item forging game, straight from your D&D Beyond character sheet.

- Join your Dungeon Master's forge table from a panel on your sheet. No account needed: just the table code.
- Roll on your sheet as you always do. When the forge asks you for a check, your D&D Beyond roll answers it.
- Items you forge are added to your character as real D&D Beyond magic items: rarity, attunement, charges, AC and speed bonuses, advantages, darkvision, flying speed, and every extra damage die rolls with the weapon's own damage.
- The item's powers appear on the Actions tab while it is equipped (and attuned), and come off when it is not, so they never stack.
- When your item is reforged, levels up or awakens an Echo, it updates on your sheet by itself.
- Damage rolls with a forged weapon give it experience at the forge.

This is a fan-made tool. It is not made by, endorsed by or connected with D&D Beyond or Wizards of the Coast.

Privacy policy: https://grandforge.grandforge-dndforge.workers.dev/privacy.html

## Images

- **Icon (128x128):** `ddb-extension/icons/icon128.png`
- **Small promo tile (440x280):** `store/promo-440x280.png`
- **Screenshots (1280x800, at least one):** take them on your own sheet, so they show the real thing:
  1. Open a character sheet with the Forge panel open, in a browser window sized near 1280x800.
  2. Take one with the panel showing a forge roll call.
  3. Take one of the Actions tab with a forged item's powers, or the item's details.
  4. Crop or resize to exactly 1280x800 (or 640x400).
  Avoid showing a real player's name or code you don't want public.

## Privacy and permissions answers

**Single purpose:** Connects a D&D Beyond character sheet to the Grand Forge item-forging game: it sends the sheet's rolls to the forge table and adds forged items to the character.

**Permission justifications:**
- *storage*: remembers the player's settings (forge table, automatic rolls) and a short diagnostic log, only in their browser.
- *Host access to www.dndbeyond.com* (content scripts): reads the open character sheet's rolls and name, shows the Forge panel, and, when the player chooses, adds forged items to their character using their own signed-in session.

**Remote code:** No. The extension runs only the code in its package. The Forge panel shows the Grand Forge web page (grandforge.grandforge-dndforge.workers.dev) in a frame, as a web page, not as extension code.

**Data use (Chrome's checkboxes):**
- Personally identifiable information: No
- Health, financial, authentication information: No (the extension uses the site's own sign-in token to make requests the player asked for, but never stores or sends it anywhere else)
- Personal communications, location, web history: No
- User activity: No
- Website content: Yes. It reads the character sheet's rolls and character name, to send to the player's forge table.

Certify all three: not sold to third parties; not used for unrelated purposes; not used for creditworthiness or lending.

## Before you submit

- Make sure the zip you upload is the latest (`GrandForge-DDB.zip`, version in `ddb-extension/manifest.json`).
- Publish the privacy page first (it is on the GitHub site already).
- Each later update: raise the version number in `manifest.json`, rebuild the zip, and upload it to each store as a new version. Installed copies update by themselves.
