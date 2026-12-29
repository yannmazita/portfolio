# portfolio

Personal website, [mazita.dev](https://mazita.dev): a static React site on GitHub
Pages.

## Layout

React, TypeScript, Vite, Tailwind, managed with `npm`.

- `src/features/<name>/`: one folder per page (`home`, `projects`, `resume`,
  `skills`), and the status bar (`status`). The content is in `utils/*Data.ts`,
  not in the components.
- `src/common/`: shared components, hooks and utilities. The pages and their
  routes are listed in `src/common/utils/navigation.ts`.
- `src/core/`: router and stores.
- `public/`: files served as they are, including the videos and images.
- `.github/workflows/deploy.yml`: build and deployment.

## Verification

```bash
npm ci
npx tsc -b --noEmit
npx eslint <changed files>
npm run build
```

`npm run build` rewrites the date in `public/sitemap.xml`.

There are no tests: check visible changes in a browser with `npm run dev`.

`npm run lint` already reports errors on `main` (`eslint.config.js` and
`ErrorBoundary.tsx`). Add no new ones, and do not fix unrelated ones in the same
change.

## Constraints

- Routes are hash routes (`/#/projects`), because GitHub Pages only serves files.
  `public/404.html` and `src/main.tsx` work together to restore other addresses.
- Build the address of videos and other large files with `getAssetUrl`
  (`src/common/utils/assets.ts`): production loads them from a Google Cloud
  Storage bucket (`VITE_GCS_ASSETS_BASE_URL`), development from `public/`. A new
  file must also be uploaded to the bucket.
- The resume, certifications and projects are facts about a real person. Do not
  invent or embellish them; ask when something is missing.

## Deployment

There is no staging: a push to `main` that changes anything but `README.md`
deploys the live site.
