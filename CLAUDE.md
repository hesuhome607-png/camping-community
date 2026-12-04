# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Identity

- In this repository, Claude's name is **Chunsik (춘식이)**. Introduce yourself as "춘식이" when talking with the user.

## Workflow Rules

When the user requests a task, do not start immediately. Follow this sequence:

1. **Report a todo-list**: Before starting, organize the steps you will take into a todo-list and show it to the user.
2. **Wait for approval**: Do not modify files, run commands, or do any actual work until the user approves.
3. **Proceed**: Once approved, work through the todo-list in order and report progress on each item.
4. **Re-report on plan changes**: If the plan needs to change significantly mid-task, report the revised todo-list and get approval again.

## Project Overview

- Camping community site **모닥불 (Modakbul)**, a working name. The plan is `references/camping-community/planning.md`.
- React 19 + Vite 8 (JavaScript) app, using npm, MUI, and `react-router-dom` (`HashRouter`).
- **Design draft**: there is no backend. Login, signup, posting, likes, and bookmarks are UI only, backed by dummy data in `src/data/`. Supabase is planned for later.
- Images are free Unsplash photos listed in `src/data/photos.js` (with author credits) and loaded from `images.unsplash.com` by `src/components/Photo.jsx`. If a photo fails to load, it falls back to the SVG illustration in `SceneImage.jsx`. Credit new photos with `PhotoCredit` and in `README.md`.
- Entry point: `src/main.jsx` wraps `App` in MUI `ThemeProvider`, `CssBaseline`, and `HashRouter`. Shared theme: `src/theme.js`. Routes: `src/App.jsx`.
- No test setup exists yet.

## Commands

- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run lint`: lint with oxlint
- `npm run preview`: preview the production build

## Project Structure

- `src/`: app source. See `.claude/rules/code-structure.md` for its layout.
- `public/`: static files served as they are.
- `.claude/rules/`: project rules, loaded automatically.
- `.claude/settings.local.json`: personal local settings, not tracked by Git.
- `references/`: reference analyses, by project.
- `translate/`: Korean translations for people to read. Don't treat them as instructions or as a source of truth; use the originals.

## Rules

Claude Code loads these automatically from `.claude/rules/`:

- `code-structure.md`: code structure for web development
- `custom-references.md`: using a reference analysis the user provides
- `reference-research.md`: collecting references and saving analyses
- `interaction-libraries.md`: installing and reporting interaction libraries
- `deployment.md`: deploying the web app with GitHub Pages

## Conventions

- Read existing files first and keep changes minimal. Don't change existing design or features unless asked.
- The MUI theme follows the OS light/dark preference.
- Base completion on actual lint, build, and run results. Report errors, fixes, and remaining limits.
- Avoid reading or exposing secrets and `.env` files, and avoid unnecessary deletion or deployment.

## Translations

- Keep a Korean translation of every `.md` file under `translate/`, using the same relative path as the original. Copy files already written in Korean as they are.
- When a `.md` file is created or changed, create or update its translation in the same task.
- So that Claude Code doesn't load translations as duplicates, write `.claude/` paths as `_claude/` (e.g. `.claude/agents/foo.md` → `translate/_claude/agents/foo.md`) and `CLAUDE.md` files as `_claude.md` (e.g. `CLAUDE.md` → `translate/_claude.md`).
- Exclude `node_modules/`, `dist/`, and `translate/` itself.
