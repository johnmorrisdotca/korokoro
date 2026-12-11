# Agents: korokoro

- **Ports.** Only 8700 to 8724 (this repo's block): 8700 demo and dev server, 8701 browser tests, 8702 pictures, 8703 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
