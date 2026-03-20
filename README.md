# Mocasa Wellness Center

Fresh `Next.js` rebuild for the public `mocasawc.com` site.

## Current state

- New standalone app in its own folder
- Replaced the default starter page with a branded wellness-center homepage
- Updated the design system to match the current live Mocasa brand colors
- Uses the live Mocasa logo and Booksy booking URL as the current brand reference
- Added structured local content in `src/content/site.ts`
- Added `Sanity`-ready schema stubs in `src/sanity/schemaTypes`

## Run locally

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Important files

- `src/app/page.tsx`: homepage
- `src/app/globals.css`: site theme and reusable visual styles
- `src/content/site.ts`: structured content source for services, FAQs, and CTAs
- `src/sanity/schemaTypes`: starter collections for moving content into Sanity

## Next steps

1. Add real photography, provider details, and approved brand copy.
2. Add dedicated service pages and local SEO pages.
3. Install and wire Sanity Studio when you are ready for non-developer editing.
4. Replace remote logo usage with a local asset once a final source file is available.
