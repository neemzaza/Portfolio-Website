<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## from-sarut-suggestion

> **Role:** **Sarut** is the **Project Manager (PM)** of this project.

When writing Tailwind CSS classes, group utilities by category onto separate lines for readability and easier customization:

- **Layout & positioning:** e.g. `relative flex items-center justify-center`, `absolute inset-x-0 top-2 bottom-0`
- **Sizing & spacing:** e.g. `w-full h-fit`, `gap-4 p-4`
- **Colors & background:** e.g. `bg-primary-500 text-text-primary`
- **Typography:** e.g. `text-button whitespace-nowrap`
- **Borders, radius & shadows:** e.g. `rounded-tag border-3 border-tag-border` (place long arbitrary `shadow-[...]` utilities on their own line)
- **Transforms & transitions:** e.g. `duration-100 transition-all`, `-translate-y-2`
- **Interaction & state variants:** keep `cursor-pointer select-none` together, and separate `hover:` / `active:` / `group-hover:` / `group-active:` lines by state

Keep each line concise — **do not reach 5–6 properties per line** (aim for 1–4 related utilities per line).

### Icons

- Always use **Bootstrap Icons** (`bootstrap-icons`, e.g. `<i className="bi bi-envelope" />`, `bi-line`, `bi-code-slash`) whenever applying any UI/social icon in this project — do not download or hand-write duplicate SVGs for icons that already exist in Bootstrap Icons. Keep custom non-icon artwork (such as the musical G-clef) as local SVGs in `public/`.

### Verification (`npm` / `tsc` / `build`)

- **Do NOT run** `npm run lint`, `npx tsc --noEmit`, `npm run build`, or other `npm` verification commands when the request is only:
  - updating `TASK.md`
  - adding or editing comments in a requested section
  - Tailwind CSS styling-only changes
- **DO run** verification (`npm run lint`, `npx tsc --noEmit`, `npm run build`) when the request involves:
  - adding a new component
  - adding or applying a new interface/type
  - converting demo hard-coded data to functional/data-driven code
  - adding or modifying functional logic (`useState`, `useEffect`, or new functions)
