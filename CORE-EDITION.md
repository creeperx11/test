# Two editions from one source

`node tools/build.js` writes both editions on every build:

| Edition | Files | For |
|---|---|---|
| **Full** | `GrandForge.html`, `Player.html` (repo root) | The owner's campaign: Khorvaire, dragonmarks, houses, the Galifar calendar and the rest. |
| **Core** | everything in `core/` | The sellable forge: every forge feature, with a blank world the DM builds (their own map, towns and nations). |

## How the cut works

- In `src/app.html` and `src/player.html`, anything setting-specific sits between `/*@EB{*/` and `/*}@EB*/`. The full build only deletes those markers. The core build deletes the markers and everything between them.
- `/*}@EB:something*/` puts `something` in its place in the core build. For example, `var CITIES=/*@EB{*/[...]/*}@EB:[]*/;` gives the core edition an empty town list. The replacement text can't contain `*/`.
- `src/core-shims.js` is added only to the core DM page. It holds simple stand-ins for helpers that shared features call (a plain day counter instead of the setting's calendar, no landmarks, no houses).
- `tools/core-words.js` lists every setting name (`banned`) and renames stray mentions in shared text (`replace`). The build prints any setting name still left in `core/`. Run `CORE_STRICT=1 node tools/build.js` to make the build fail instead.

**When you add a feature:** if it uses the campaign setting, wrap it in the markers. If it's general, leave it unwrapped, and it reaches both editions.

## Testing the core edition

```
FORGE_ROOT=/path/to/repo/core/ node tests/itemtest.js
```

Every test reads `FORGE_ROOT` if it is set. `tests/batch6.js` assumes a built-in city, so it doesn't apply to the blank core world.

## Putting the core edition online

`wrangler.core.jsonc` deploys `core/` as a second Cloudflare Worker named `grandforge-core`, with its own relay, cloud saves and DM password (secret `DM_PASSWORD`):

```
npx wrangler deploy --config wrangler.core.jsonc
```

Before selling it, keep its code in a **private** repository. Anyone can copy a public one.

## The product repository

The sellable edition lives in the private repository `grand-forge-core`. Don't edit it by hand: build features here, then export.

```
node tools/build.js
node tools/export-core.js /path/to/grand-forge-core
cd /path/to/grand-forge-core && node tools/build.js && git add -A && git commit -m "..." && git push
```

The export writes the sources with the setting cut out and the stand-ins inlined, plus the build, the tests that don't use the setting, the Worker and the site files. It refuses to write anything if any file still holds a setting name or the owner's own address or account names.
