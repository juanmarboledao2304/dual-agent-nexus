<!--
  DualAgent Nexus — Claude Code Instruction Snippet
  Append this block to your ~/.claude/CLAUDE.md or project CLAUDE.md.
-->

## DualAgent Nexus & agy-cascade Protocol

> **Model ladder (2026-12-22):** best-to-worst Gemini order is Carbon > **Neon** > **Helium** >
> Hydrogen. The basic worker is **Gemini Helium** (`gemini-helium-*`), Hydrogen's successor.
> Gemini 4 Argon is Enterprise-only in Antigravity now. On the Claude side Antigravity serves
> Opus 5.5 and Sonnet 5.5; Opus 5.6 and Sonnet 5.6 run on Claude Direct.
> Run `agy models` to see what your plan offers.

When operating as the Conductor on this codebase:

1. **Heavy Work Delegation**:
   - For tasks involving complex refactoring, multi-file generation, test suite repairs, or parallel research, delegate to Google Antigravity via `agy-cascade`:
     ```bash
     agy-cascade --yolo --dir . "<clear, actionable instruction>"
     ```
   - Always run with `--dir <repo-path>` so Antigravity executes in the exact working directory.

2. **===DIGEST=== Output Discipline**:
   - Do NOT dump raw execution logs or lengthy transcripts back into the Claude context.
   - Demand that delegated subagents end their task with a structured `===DIGEST===` block:
     ```markdown
     ===DIGEST===
     - Status: SUCCESS | FAILURE
     - Files Touched: <comma-separated list>
     - Key Findings: <bulleted summary>
     - Follow-Ups: <recommended next steps>
     ```

3. **Git Checkpoint Protocol**:
   - Before launching external delegation or subagent swarms, checkpoint current progress:
     `git add -A && git commit -m "checkpoint: pre-delegation-<name>"`
   - Ensure every subagent produces exactly 1 commit per completed logical unit.
