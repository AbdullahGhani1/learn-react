# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config({
   extends: [
      // Remove ...tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,
   ],
   languageOptions: {
      // other options...
      parserOptions: {
         project: ['./tsconfig.node.json', './tsconfig.app.json'],
         tsconfigRootDir: import.meta.dirname,
      },
   },
});
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

export default tseslint.config({
   plugins: {
      // Add the react-x and react-dom plugins
      'react-x': reactX,
      'react-dom': reactDom,
   },
   rules: {
      // other rules...
      // Enable its recommended typescript rules
      ...reactX.configs['recommended-typescript'].rules,
      ...reactDom.configs.recommended.rules,
   },
});
```

---

### Bootstrap 5 Setup with React + Vite + Bun (Monorepo)

A guide to integrating Bootstrap 5 with Sass into a React + Vite project using Bun as the package manager in a monorepo setup.

---

## 1. Install Dependencies

From your app's package directory (e.g. `apps/web`):

```sh
# Core Bootstrap + Popper
bun add bootstrap @popperjs/core

# Sass (dev dependency for custom SCSS)
bun add -d sass
```

---

## 2. Configure Vite

Update `vite.config.js` (or `vite.config.ts`):

```js
import { resolve } from 'path';

export default {
   root: resolve(__dirname, 'src'),
   build: {
      outDir: '../dist',
   },
   server: {
      port: 8080,
   },
   // Silence Bootstrap Sass deprecation warnings
   css: {
      preprocessorOptions: {
         scss: {
            silenceDeprecations: [
               'import',
               'mixed-decls',
               'color-functions',
               'global-builtin',
            ],
         },
      },
   },
};
```

> **Note:** The `silenceDeprecations` option suppresses known Bootstrap Sass warnings that appear with newer versions of the Dart Sass compiler.

---

## 3. Create the SCSS Entry File

Create `src/scss/styles.scss` and import Bootstrap:

```scss
// Optional: Override Bootstrap variables before importing
// $primary: #your-color;

@import 'bootstrap/scss/bootstrap';
```

---

## 4. Import Styles and Bootstrap JS in `main.tsx`

Add the Bootstrap imports **before** the React root render in `src/main.tsx`:

```tsx
import './scss/styles.scss';
import * as bootstrap from 'bootstrap';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
   <StrictMode>
      <App />
   </StrictMode>
);
```

> **Import order matters** — SCSS and Bootstrap JS must be imported before React mounts the app to ensure styles and plugins are available on first render.

---
