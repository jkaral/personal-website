# Handoff: my-website

Read this first. It tells you what this project is, how to work in it, what was just changed, and what is still open.

## 1. Project at a glance

- Personal website for Yianni Karakoulas.
- Stack: Next.js 15.5 (App Router), plain JavaScript (`.js`, no TypeScript), hand-written CSS in one file. Deployed on Vercel.
- Scripts: `npm run dev` (dev server), `npm run build`, `npm run start`. There is no test or lint script.
- Branch: `main`. Windows 11; the shell is PowerShell, and Git Bash is also available.

### Where things live

| Path | What it is |
|---|---|
| `content/site.js` | Almost all site copy and data: banner collage items and captions, hobby rows, cursor-trail image list, etc. **Most content edits happen here.** |
| `app/globals.css` | The single stylesheet for the whole site. |
| `app/layout.js` | Root layout. Mounts global pieces such as `<CursorTrail items={site.trail} />`. |
| `app/<route>/` | Pages: `hobbies`, `experience`, `projects`, `writing`, `awards`, `identity`, `my-mind`, `work-ethic`, `contact`, plus `api/`. |
| `components/` | UI pieces. Notable ones: `CursorTrail.js`, `BannerCollage.js`, `GeoNerd.js`, `sections.js` (includes the Reading section), `Sidebar.js`, `RecordShelf.js`. |
| `lib/` | Helpers: `live.js` (live data for the Reading shelf and Duolingo streak), `countries.js`, `writing.js`, `chatStore.js`. |
| `public/images/` | Images. `banner/` holds the carousel/collage art; `trail/` holds the cursor-trail paintings and sculptures. |
| `docs/`, `README.md` | Extra documentation. Check them before large changes. |

Ignore `.next`, `.next-old`, `.next-old-2`, `.next-old-3` and `.playwright-mcp`. They are build and tooling leftovers, not source.

## 2. Working rules (from the owner's global CLAUDE.md)

These apply to every session:

1. **Before editing, state which files you will touch, then touch only those.**
2. Run the narrowest test or check that covers your change, with quiet output.
3. **Never run `git push --force`, `git reset --hard` or `rm -rf` without asking first.**
4. Prefer small commits with clear messages.
5. If you are stuck after two attempts, stop and summarize what you tried.

Also:
- Do not commit or push unless asked. Nothing from the latest session has been committed.
- Commit messages end with: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- Treat the owner's name, email and personal details as private. Do not put them into outside services or tool calls.

## 3. What was just done (uncommitted)

`git status` shows three modified files. Two came from the latest session; the third is the owner's own work in progress.

### Done in the last session

1. **`components/CursorTrail.js`**: the cursor-trail images no longer appear over the **Geography Nerding** animation (the countries filling in) or the **Reading** list. The `INTERACTIVE` selector list gained `".geo-run", ".geo-world", ".reading-list"`. The trail already skips links, buttons, text and similar elements, and the new selectors use that same mechanism.
   - Limitation: an image spawned just outside these areas can still overlap their edges for the 0.5s it lives. If the owner wants that gone too, either widen the blocked selectors to the whole hobby rows or give the trail layer a lower z-index than those sections.
2. **`content/site.js`**: three banner-carousel captions changed.
   - olympiacos: `εισαι στο μυαλόοοο κάτι μαγικόοοο` (copied exactly as the owner typed it).
   - chicken joe: `the epitome of "chill"` (the extra text was removed).
   - Tobias Fünke: `A tortured savant`.

### Not mine: `app/globals.css`

This file was already modified before the session started. The change touches the `.recently` / `.recently-head` rules for the front-page hero: it hides the "Recently" label until expanded, then shows only a Collapse button at the right. **Leave it alone unless asked, and do not fold it into a commit with other work without checking with the owner.** Those edits are the owner's own work in progress.

## 4. How the cursor trail works (useful context)

- `components/CursorTrail.js` listens for `pointermove` and spawns a short-lived image under the mouse about every 100ms. The images are public-domain paintings and sculptures from `site.trail`.
- It is a `position: fixed` layer at `z-index: 15`, so it sits above ordinary page content but below the sidebar (40) and top bar. That is why it was drawing over page sections.
- It is disabled on `/contact`, on touch devices, at widths of 768px or less, and under `prefers-reduced-motion`.
- The page is zoomed through `html { zoom }`, so coordinates are divided by the computed zoom. Keep that if you edit the positioning code.
- CSS for it is in `app/globals.css` near the `.trail-layer` / `.trail-pop` rules (around line 1028).

## 5. Running and verifying the site

- Start the dev server with `npm run dev`. Port 3000 was occupied on this machine, so Next picked **3001** (`http://localhost:3001`). Read the port from the server output rather than assuming.
- The first dev run printed a harmless webpack warning (`Restoring pack failed … unexpected end of file`). Next rebuilds the cache itself. If builds act strangely, the cache in `.next` is the suspect, and deleting `.next` fixes it (**ask the owner before deleting anything**).
- **The dev server is currently NOT running.** It was stopped automatically because the machine was critically low on memory. Do not restart it unprompted. Ask first, because memory may still be tight.
- The edits have **not been visually verified in a browser yet**. Next step for whoever picks this up: once the owner says it's fine to start the server, check these two things.
  - Hover the Olympiacos, Chicken Joe and Tobias Fünke items in the banner carousel and confirm each caption.
  - Move the mouse over the Geography Nerding boxes and the Reading list and confirm no trail images appear there.
- A Playwright MCP is available (`.playwright-mcp` exists) if you want to check this automatically, but it also costs memory.

## 6. Conventions to follow

- Match the existing style: plain JS, no new dependencies, no TypeScript, no CSS framework. All styling goes in `app/globals.css`.
- Edit content in `content/site.js` rather than hard-coding copy in components.
- Keep changes small and scoped to what was asked. Do not refactor nearby code.
- The user writes captions in a lowercase, casual voice with some Greek. Copy their wording exactly, including accents and letter repetition. Do not "fix" or normalise it.
- Respect accessibility patterns already in the codebase, such as the `prefers-reduced-motion` handling.
- Run `npm run build` only when needed. It is heavy, and the machine has been short on memory.

## 7. Open items / suggestions

- Visually confirm the trail and caption changes (section 5).
- Decide whether the trail should also be blocked around the edges of the Geography and Reading sections (section 3, limitation).
- Ask the owner whether to commit the work. Suggested split if so: one commit for the trail fix, one for the caption changes, and `app/globals.css` only if the owner confirms it is ready.
- `.next-old*` folders are clutter. Suggest cleanup to the owner only; do not delete them yourself.

## 8. Quick checklist for a new session

1. Read this file and `README.md` (and skim `docs/`).
2. Run `git status` and `git log --oneline -5` to see the current state.
3. State the files you will touch before you edit anything.
4. Make the smallest change that does the job and run the narrowest check.
5. Report what changed, what you verified and what you could not verify, and do not commit or push without being asked.
