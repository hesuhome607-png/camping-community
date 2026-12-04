# Code Structure Rules

Follow these rules when developing the web app in this project.

## Rules from the current configuration

- Use JavaScript (`.jsx`, `.js`) and ES modules. Use npm as the only package manager.
- Use relative imports, because `vite.config.js` defines no path aliases.
- Follow the Rules of Hooks. Component files export only components; exporting constants is allowed (`.oxlintrc.json`).
- Manage shared values in `src/theme.js`. For styling, prefer theme values and `sx`, and don't hard-code colors.
- Keep `ThemeProvider` and `CssBaseline` only in `src/main.jsx`.
- Put the router in `src/main.jsx` and route definitions in `src/App.jsx`.
- After changing code, run `npm run lint` and `npm run build` and confirm both pass.

## Folder structure

Create folders only when they are needed.

```text
src/
├── main.jsx      Entry point, providers
├── App.jsx       Route definitions
├── theme.js      Shared MUI theme
├── pages/        Route-level screens
├── components/   Reusable components
├── hooks/        Custom hooks (useXxx.js)
└── assets/       Images and other static assets
```

## Writing conventions

- Write function components, with one main component per file. Name files `PascalCase.jsx`.
- Follow the existing code style: no semicolons, single quotes.
- Import MUI components by path, such as `@mui/material/Button`.
- Use semantic tags, keyboard operability, image `alt` text, and responsive layouts.
