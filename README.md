# DualAgent Nexus

**The command center for every AI agent you run.** Watch Claude Code and Google Antigravity work side by side, see who delegated to whom, know exactly how much Claude quota you have left, and step in only when something needs you. Local-first: everything runs on your machine.

[![MIT License](https://img.shields.io/badge/License-MIT-f3ebdd?style=flat-square)](./LICENSE)
[![Tests](https://img.shields.io/badge/Tests-560%2B%20client%20%2B%20server-8fc7a3?style=flat-square)](./server/__tests__/)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-hooks-f0603c?style=flat-square)](https://docs.claude.com/en/docs/claude-code)
[![Google Antigravity](https://img.shields.io/badge/Antigravity-agy--cascade-9b7bff?style=flat-square)](./contrib/agy-cascade/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.22-3fc8e4?style=flat-square)](https://nodejs.org)

![The Command screen: what needs you, how much Claude Direct quota is left, and what your agents are doing right now](./docs/screenshots/command.png)

**See it in 44 seconds:** [watch the tour (MP4, with voice-over)](./docs/media/dualagent-nexus-promo.mp4)

![A short loop of the promo: the Nexus logo, the Needs-you slips, and the Claude Direct fuel gauge](./docs/media/dualagent-nexus-tour.gif)

> [!TIP]
> **Full guides:** [English](./README-EN.md) · [中文](./README-CN.md) · [Tiếng Việt](./README-VN.md) · [한국어](./README-KO.md) · [Español](./README-ES.md) · [agy-cascade starter kit](./contrib/agy-cascade/README.md)

> [!IMPORTANT]
> **Want your AI credits to go further? Get [DualAgent Nexus Pro on Agensi](https://www.agensi.io/r/JUANARBOLEDA).** The free dashboard shows you what your agents are doing; **Pro is the installable skill that does the routing for you**: a configurable quota cascade across subscriptions *and* API keys, a brain you can choose (Claude, Codex or Gemini) with a shared memory across agents, brain / router / executor roles, MCP management for 7 agents, a `/usage`-style quota view, slash commands, and 8 worked examples. Works in Claude Code, Cursor, Copilot, Codex, Gemini CLI, Windsurf and Cline. [What Pro adds ↓](#dualagent-nexus-pro)

---

## Why it exists

You run a conductor in Claude Code that hands bulk work to Antigravity (`agy-cascade`), which fans out to more subagents across three quota pools. That is a lot of moving parts. Nexus answers the three questions that matter, in this order:

1. **Does anything need me?** An approval prompt, an error, an agent stuck in a loop, a pool out of quota.
2. **How much Claude Direct quota is left, and when does it run out?** The pool you pay for directly and want to protect.
3. **What are my agents doing right now?** Who is working, on what, with which model, and for how long.

Everything else (full history, costs, analytics, your Claude setup) is one click away.

## Quick start

**Prerequisites:** Node.js 22.22+ and npm 9+.

```bash
git clone https://github.com/juanmarboledao2304/dual-agent-nexus.git
cd dual-agent-nexus
npm run setup          # installs server, client, and MCP dependencies
npm run build          # builds the dashboard
npm start              # serves it on http://localhost:7770
```

Then connect your agents (one command, non-destructive, keeps your existing hooks):

```bash
npm run install-hooks --all
```

- **Claude Code** hooks go to `~/.claude/settings.json` and stream to `http://127.0.0.1:7770/api/hooks`.
- **Google Antigravity** hooks go to `~/.gemini/config/hooks.json`.
- A transcript watcher tails `~/.claude/projects/**/*.jsonl` and `~/.gemini/**/*.jsonl` to capture subagents.
- Every 5 seconds Nexus also reads Claude Code's own session registry (`~/.claude/sessions/`), so a finished background job closes, a job waiting for your reply surfaces, and sessions keep their real names, on Windows too.

For your **real Claude limits** (5-hour and weekly use, reset time), point Claude Code's statusline at the Nexus script in `~/.claude/settings.json`, then restart Claude Code:

```json
{ "statusLine": { "type": "command", "command": "node \"/path/to/dual-agent-nexus/statusline/nexus-statusline.js\"" } }
```

Claude Code hands `rate_limits` only to the statusline, and the script forwards them to Nexus. Without it, the quota is an estimate from token counts and says so. Details in [`statusline/README.md`](./statusline/README.md#nexus-statusline-real-claude-limits).

Open **http://localhost:7770**. No agents running yet? Go to **Agents** and press **Simulate swarm** to play a 25-second demo of a three-level cascade (conductor, `agy-cascade` bridge, fan-out), including a pool running out of quota and an approval prompt. For development with hot reload use `npm run dev` and open http://localhost:5173.

---

## A tour of the five sections

The top bar is the same on every page: the five sections, a search field (`Ctrl K` / `Cmd K`), the **Claude Direct fuel gauge**, the **Needs you** bell, the live connection status, the language picker, and **Run agent**.

### Command

![Command](./docs/screenshots/command.png)

The home screen. Top to bottom:

- **Needs you.** Only the things that block work, printed as paper slips so your eye lands there first: waiting for your approval, waiting for your reply (a background job blocked on a question), its pool ran out of quota, stopped with an error (last 30 minutes), repeating the same tool, quiet for 10+ minutes while marked as working, or Claude Direct under 20% of its 5-hour window. Quiet agents fold into one slip. When nothing needs you, it is a single line: *Nothing needs you right now.*
- **Claude Direct quota.** With the Nexus statusline, the big number is how much of your real 5-hour limit is free, with its reset time and your weekly use (*Real Claude limit · resets in 2h 05m · week 61% used*). Without it, the card shows the token-count estimate: time until the window fills at the current pace, tokens used, and burn rate. Under either: an 8-bit fuel bar, the agy-cascade waterfall (which pool is in use, which is on standby or out of quota), and how many tokens digests kept off Claude Direct.
- **Today.** Agents live, active sessions, events today and all time, total cost.
- **Live agents.** The live agent tree, one line per agent: sprite, task, current tool, model, context use, status. Finished subagents fold into *N finished*. Click any row to open the inspector with its event log.
- **Latest events.** The last tool calls as they happen; *All events* opens the full stream.

### Agents

One page, four views of the same agents. The cascade hierarchy is drawn in exactly one place.

| Tree | Timeline |
| --- | --- |
| ![Agents, Tree](./docs/screenshots/agents-tree.png) | ![Agents, Timeline](./docs/screenshots/agents-timeline.png) |
| **Who delegated to whom.** An indented outline; switch to **Graph** for the node-link view. | **What ran when, and for how long.** One bar per agent, coloured by pool, in a 30 min / 2 h / 12 h window. Spot concurrency and stalls. |
| **Board** | **World** |
| ![Agents, Board](./docs/screenshots/agents-board.png) | ![Agents, World](./docs/screenshots/agents-world.png) |
| **Agents by status:** Needs you, Working, Waiting, Done. Quiet agents are flagged in place. | **Your agents as 8-bit characters** in a 3/4-perspective office. Live agents are read-only; sandbox agents can be created, paused, moved, and deleted. |

Every view shares the agent inspector. **Simulate swarm** lives here too.

### Sessions

![Sessions](./docs/screenshots/sessions.png)

Every recorded session with status, last activity, duration, agents, and cost (Claude sessions follow what Claude Code itself reports: working, waiting for approval, waiting for your reply, or done), plus search, project filter, and status filters. Switch to **Events** for the live event stream (pause, filter by type, tool, or session). Open a session for its agents, the full conversation, and a timeline.

### Usage

![Usage](./docs/screenshots/usage.png)

Quota first, analytics second:

- **Waterfall:** each pool's state and cooldown, and what digests saved.
- **Claude Direct:** 5-hour window, time to empty, burn rate, cache efficiency, input/output/cache tokens, subagents by effort.
- **Antigravity:** session tokens, flow credits, context bandwidth, request and token burn, Helium : Pro mix.
- **Digest return:** tokens kept off Claude Direct and the share of the 5-hour window they represent.
- **Analytics:** 52-week activity heatmap, daily cost, cost by model and weekday, token, productivity, and workflow analytics.

The same breakdown opens from the fuel gauge in the top bar.

### Settings

![Settings](./docs/screenshots/settings.png)

Three sections:

- **Dashboard:** appearance (theme), data source (Claude Code, Codex, or both), model pricing, hooks, session data locations, import history, remote sources, the optional Tabby companion, sounds, notifications, alerts, data, and about. One section at a time, picked from the side menu.
- **Your Claude setup:** skills, subagents, slash commands, memory, plugins, marketplaces, MCP servers, hooks, keybindings, settings, and output styles found on this machine.
- **System health:** database, server, hooks, and cache status.

### Run agent

![Run agent](./docs/screenshots/launch.png)

**Run agent** opens the Launch panel with two ways to start work:

- **Interactive conversation** with Claude Code or Codex in a working directory, turn by turn.
- **Dispatch a task:** one prompt sent to `agy-cascade` (the 3-pool waterfall), an AGY fan-out with a digest, Claude Code, Antigravity, or a dual swarm. Presets fill engine, model, effort, and a prompt template; output streams live and you can stop it at any time. Running dispatches keep streaming when you close the panel. Dispatches run the real CLI (on Windows, `agy-cascade` runs through Git Bash), so the engine's command must be on the server's `PATH`; if it cannot be launched, the dispatch fails with that reason instead of pretending to succeed. When the process exits, its session closes and a `===DIGEST===` block in the output is picked up.

### Search and keyboard

Press `Ctrl K` (`Cmd K` on macOS) anywhere to jump to a section, view, session, Settings section, or Claude config tab, or to run an action (check for updates, toggle sounds, run an agent). Recent commands come first.

---

## How the colours work

Colour always means something, and status never relies on colour alone.

| Meaning | Ink | Where you see it |
| --- | --- | --- |
| **Claude Direct** (Anthropic subscription, pool 3) | Vermilion | Pool dots, the fuel gauge, the thin left edge of agent rows, timeline bars |
| **Antigravity Claude** (Google-paid Opus / Sonnet, pool 1) | Violet | Same forms |
| **Antigravity Gemini** (Google-paid Carbon / Neon / Helium / Hydrogen, pool 2) | Cyan | Same forms |
| **Needs you** | Paper (inverted) | Slips on Command, the bell badge, the Board's first column |
| Working / Waiting / Error / Done | Green / Amber / Coral / Grey | A dot plus the word |

Two themes ship, both with the same meanings: **Duet** (default: plum carbon with the two agent inks, Needs-you items printed on paper, pixel numerals) and **Console** (warm graphite with an ember accent). Switch in **Settings > Dashboard > Appearance**.

---

## The 3-pool waterfall

```mermaid
flowchart TD
  L1["<b>Level 1: Conductor</b><br/>Claude Code"]
  L1 -->|"agy-cascade --yolo"| Bridge["<b>Level 2: Bridge</b><br/>agy-cascade waterfall"]
  subgraph Waterfall["<b>Pools, in order</b>"]
    direction TB
    Pool1["<b>Pool 1: agy-claude</b> (Google)<br/>Opus 5.5, Sonnet 5.5"]
    Pool2["<b>Pool 2: agy-gemini</b> (Google)<br/>Gemini 4 Carbon, Gemini 4 Neon, Gemini Helium, Gemini 4 Hydrogen"]
    Pool3["<b>Pool 3: claude-direct</b> (Anthropic)<br/>Opus 5.6, Sonnet 5.6, Haiku 5.5<br/>Conductor and final fallback"]
    Pool1 -->|"exit 10, 30 min cooldown"| Pool2
    Pool2 -->|"exit 10, 30 min cooldown"| Pool3
  end
  Bridge --> Waterfall
  Waterfall -->|"invoke_subagent"| L3["<b>Level 3: fan-out</b><br/>specialist subagents"]
  L3 -->|"git checkpoints + ===DIGEST==="| Bridge
  Bridge -->|"compact summary (~400 tokens)"| L1
```

Work pours from pool 1 to pool 3; Claude Direct is the pool to protect. Cooldowns are tracked from `~/.cache/agy-cascade/<pool>.exhausted` and pushed live over WebSocket (`cascade:status`). The [`contrib/agy-cascade`](./contrib/agy-cascade/) kit has the reference script, a ready-to-paste `CLAUDE.md` snippet, and the full manual.

---

### Model roster (December 2026)

Every model has its own 8-bit character, and badges read the version from the model id.

![The 8-bit character of each current model](./docs/screenshots/roster.png)

| Family | Current models |
| --- | --- |
| **Claude** (direct) | Fable 5.2, Mythos 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5 |
| **OpenAI Codex** | GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna |
| **Antigravity Gemini** | Gemini 4 Carbon, Gemini 4 Neon, Gemini Helium, Gemini 4 Hydrogen |
| **Antigravity Claude** | Opus 5.5, Sonnet 5.5 (Antigravity does not serve 5.6 yet) |

Older models already in your history keep their names, characters, and prices.

---

## DualAgent Nexus Pro

The free repo stays free and MIT-licensed: the dashboard, the hooks, and the reference `agy-cascade` script. **DualAgent Nexus Pro** is the deeper version, packaged as an agent skill and sold on [Agensi.io](https://www.agensi.io/r/JUANARBOLEDA). It is built to stretch the credits you already pay for: bulk work goes to cheaper pools, and only a short digest comes back to your main agent.

| | Free (this repo) | **Pro (on Agensi)** |
| --- | --- | --- |
| Live dashboard of your agents and quota | Yes | Use it alongside Pro |
| Quota waterfall | Reference bash script, 3 fixed pools | **Configurable controller, any number of pools**, retries, cooldown locks, timeouts |
| Pay-per-use API keys | No | **Anthropic and any OpenAI-compatible endpoint** (DeepSeek, OpenAI, OpenRouter, local servers), with cost estimates and budgets |
| Who thinks, who routes, who executes | Fixed | **Brain / router / executor / reviewer roles** with presets; pin the router to a specific model |
| Choose the brain | Claude only | **Make Claude, Codex or Gemini the conductor** with one command; run Claude Code and Codex CLI as executors, each on its own account |
| Shared memory across agents | No | **One brain journal per project**: Claude Code and Codex turns are captured by hooks, executors get the context, and another AI can take over when a subscription runs out |
| MCP servers | Manual per agent | **One list, synced to 7 agents** with dry runs and backups (KiCad PCB example included) |
| Quota view | Dashboard gauge | **`/usage`-style screen** for every pool, plus telemetry reports and a quota planner |
| Delegate or do it yourself? | Your judgement | **Routing heuristic** with break-even maths, optional LLM router |
| Commands and templates | `CLAUDE.md` snippet | **9 slash commands** for Claude Code, Gemini CLI, Codex and Cursor; rule files for 7 agents |
| Learning material | README | **14 reference guides and 8 end-to-end worked examples** |

Everything runs locally on the Python standard library. The only network calls go to the API endpoints you configure yourself.

**[Get DualAgent Nexus Pro on Agensi →](https://www.agensi.io/r/JUANARBOLEDA)**

> [!NOTE]
> Buying other agent skills on Agensi? Signing up through [this affiliate link](https://www.agensi.io/r/JUANARBOLEDA) costs you nothing extra and directly supports development of this free dashboard.

---

## Coming from v3.1?

Every old address still works and redirects:

| Old | New |
| --- | --- |
| `/` Overview | `/` **Command** |
| `/world`, `/rooms`, `/kanban`, `/cascade-graph` | `/agents` (`?mode=world`, `board`, `tree`) |
| `/activity` | `/sessions?show=events` |
| `/quota-roi`, `/analytics`, `/workflows` | `/usage` |
| `/cc-config` | `/settings?section=claude` |

The always-on quota strip is now the fuel gauge and its popover; the floating Command Center dock is now **Run agent**; Tabby is off by default (turn it on in Settings).

---

## More

- **CLI:** `ccam` gives terminal access to everything the dashboard shows (`ccam help`, reference in [`docs/CLI.md`](./docs/CLI.md)).
- **MCP server:** dashboard operations as tools for your agents ([`docs/MCP.md`](./docs/MCP.md)).
- **Extensions:** 14 plugins, 66 plugin skills, 18 Claude subagents, 34 Claude commands, and 77 total repository skills across Claude Code and Codex.

```bash
claude plugin marketplace add juanmarboledao2304/dual-agent-nexus
codex plugin marketplace add juanmarboledao2304/dual-agent-nexus
```

## Attribution and license

- **DualAgent Nexus**, the 3-pool `agy-cascade` waterfall, and the Nexus Console interface: designed and built by **Juan Manuel Arboleda Orozco** ([@juanmarboledao2304](https://github.com/juanmarboledao2304)).
- **Base platform:** adapted under the MIT License from [Claude-Code-Agent-Monitor](https://github.com/hoangsonww/Claude-Code-Agent-Monitor) by **Son Nguyen** ([@hoangsonww](https://github.com/hoangsonww)).
- Pixel display font: [Departure Mono](https://departuremono.com) by Helena Zhang, SIL Open Font License 1.1.
- **License:** [MIT](./LICENSE).
