# Mocasa Wellness Center

Fresh `Next.js` rebuild for the public `mocasawc.com` site.

## Current state

- New standalone app in its own folder
- Replaced the default starter page with a branded wellness-center homepage
- Added a first-pass `About` page based on the current live Mocasa content
- Updated the design system to match the current live Mocasa brand colors
- Uses the live Mocasa logo and Booksy booking URL as the current brand reference
- Added structured local content in `src/content/site.ts`
- Added `Sanity`-ready schema stubs in `src/sanity/schemaTypes`
- Added Vercel deployment notes and base config

## Run locally

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Important files

- `src/app/page.tsx`: homepage
- `src/app/about/page.tsx`: About page
- `src/app/globals.css`: site theme and reusable visual styles
- `src/content/site.ts`: structured content source for homepage and About content
- `src/sanity/schemaTypes`: starter collections for moving content into Sanity
- `docs/DEPLOYMENT.md`: Vercel deployment notes
- `vercel.json`: base Vercel config with response headers

## Next steps

1. Add real photography and final approved provider bios.
2. Add dedicated service pages and local SEO pages.
3. Install and wire Sanity Studio when you are ready for non-developer editing.
4. Replace remote logo usage with a local asset once a final source file is available.
