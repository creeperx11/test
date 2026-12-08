# Tests

Browser tests for the forge and the player page, using Playwright.

```
cd tests
npm install
npx playwright install chromium   # once, if you have no Chromium for Playwright
node ../tools/build.js            # build the pages first
node run.js
```

- Most tests open the built pages and play through forgings, minigames, calls, votes and items.
- `mockroom.js` stands in for Claude's live connection, so two pages in one browser can talk.
- The `p2p/` tests start a local PeerJS server and a local MQTT relay to test the no-login table over the direct link and the relay.
- Screenshots go to `tests/out/`, which is not committed.
