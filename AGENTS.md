# Agents: kazu

- **Ports.** Only 8675 to 8699 (this repo's block): 8675 demo and dev server, 8676 browser tests, 8677 pictures, 8678 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
