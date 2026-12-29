# Static multilingual pages

Run `npm install`, `npx playwright install chromium`, then `npm run build` in this directory with Python 3.11+ available. Commit generated documents under ../public with the source. Next.js serves them via beforeFiles rewrites. Shared styles, media, runtime JS and robots.txt live in ../public. Article sources and the build-only localization scripts are under anchored-web. For removals, also delete the retired output and redirect its URL. Check old project pages and /api/roblox after changes.
