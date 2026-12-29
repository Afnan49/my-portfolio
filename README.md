# Afnan Mahmoud, portfolio

My portfolio site, built with Angular 22 and plain CSS. One codebase builds two versions:

| Version    | Run it locally            | Build it                   | Output            |
| ---------- | ------------------------- | -------------------------- | ----------------- |
| Full-stack | `npm start`               | `npm run build:full-stack` | `dist/full-stack` |
| Front-end  | `npm run start:front-end` | `npm run build:front-end`  | `dist/front-end`  |

## Getting started

```bash
npm install
npm start
```

Open http://localhost:4200. Use `npm test` to run the tests and `npm run build` to build both versions.

## How it works

- `src/app/content` holds all the text. `shared.ts` has what both versions use, and `portfolio.full-stack.ts` and `portfolio.front-end.ts` have the rest.
- `src/app/content/portfolio.ts` picks the version. The `front-end` configuration in `angular.json` replaces that file, and the HTML page, at build time.
- `src/app/components` holds one component for each part of the page. They take their content as inputs.
- `src/styles.css` holds the colors, text sizes and shared styles. The layout changes at 1200px and 810px.
- Project images are 1120 x 700 WebP files in `public/images`.

## Deployment

Every push to `master` runs the tests, builds both versions and publishes them to GitHub Pages (`.github/workflows/deploy.yml`):

- Full-stack: https://afnan49.github.io/my-portfolio/
- Front-end: https://afnan49.github.io/my-portfolio/front-end/

In a new repository, first set **Settings > Pages > Source** to **GitHub Actions**.

## Credits

Built with the help of Claude. Fonts: Anton and Manrope, from Fontsource.
