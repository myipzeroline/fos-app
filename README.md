# FOS — Foundry of Space

Architectural portfolio built with Next.js 16.5.3, React 19.3.1 and TypeScript.

## Run

```sh
npm install
npm run dev
```

Open http://localhost:3000. For production: `npm run build && npm start`.

## Content

Original snapshots: `content/source`. Parsed public content: `content/site.json`.
55 projects, 92 news entries, 22 publications, three retained biography pages.
The current Practice listing keeps the two people actually visible on the original website; the third biography remains accessible by its legacy redirect.
Original photos and documents are local in `public/media` (approximately 742 MB).

`npm run migrate` regenerates structured content from snapshots.
`npm run verify:content` verifies counts and downloaded files.
`npm run typecheck` checks TypeScript.
`npm run test:smoke` checks desktop/mobile interactions using installed Google Chrome.
`node scripts/check-routes.mjs` checks routes against a running local server.

## Validation

Production build and TypeScript passed. All downloaded image files decoded successfully using Sharp. Browser and HTTP integration scripts are provided but could not run in the restricted execution environment (Chrome SIGABRT and local network EPERM). Perform these before publishing. No production deployment has been performed.

## Corporate presentation additions

- Case-study section navigation, project facts, original narrative/credits, gallery and enquiry links.
- Selected recognition data in `content/recognition.json`, linked to source news and the relevant project. Finalist is distinguished from Winner.
- Expertise examples and a downloadable seven-page company profile.
- Rebuild profile: `node scripts/company-profile.mjs`.
- Verify new links/content: `node scripts/verify-company.mjs` after build.
- Enquiry button opens the visitor's email application with a project brief template; it does not submit or store information on the server.

## Responsive images and link sharing

All website photos now use Next.js Image with intrinsic dimensions and responsive srcsets. The Next.js server negotiates WebP, resizes images on demand and caches results; production must run with Next.js image optimization support. Original files remain available for archival use.

`node scripts/image-metadata.mjs` regenerates dimensions and 170 JPEG social previews after source images change. `node scripts/verify-images.mjs` checks rendered metadata, canonical URLs, responsive image attributes and preview dimensions after a production build.

The latest checks passed for 170 previews and 1,120 rendered image elements. Chrome-based viewport/interaction tests were attempted again but launch terminated with SIGABRT in the restricted environment. Performance timing and visual mobile/tablet QA are still pending; the smoke script now covers 320, 390, 820 and 1440 pixel widths and theme persistence.
# fos-app
