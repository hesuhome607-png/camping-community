# Deployment Rules

Follow these rules when deploying the web app with GitHub Pages.

## 1. Ask for approval

- When the code is finished and `npm run lint` and `npm run build` pass, show a deployment notice and ask the user for approval.
- The notice includes the repository name to create, its visibility (public), the deployment method (GitHub Pages), and the expected URL (`https://<user>.github.io/<repo>/`).
- Name the repository after the project in lowercase kebab-case, and check with `gh repo view` that the name is not already taken.
- Don't create a repository, push, or deploy before the user approves.

## 2. Deploy after approval

- Create a separate public repository for each project with the `gh` CLI, and push the code to it.
- Before pushing, confirm that `.env` files and other secrets are not included in the commit.
- Set `base` in `vite.config.js` to `/<repo>/`. Without it, the deployed page loads blank.
- If `react-router-dom` routes are used, prevent 404 errors on refresh with `HashRouter` or a `404.html` fallback.
- Deploy `dist/` with a GitHub Actions workflow (`.github/workflows/deploy.yml`), and set the Pages source to GitHub Actions.

## 3. Share the link

- When the deployment finishes, confirm that the page actually opens, then give the user the deployed URL so they can open it themselves.
- Also give the repository URL. If the deployment fails, report the error and the fix.
