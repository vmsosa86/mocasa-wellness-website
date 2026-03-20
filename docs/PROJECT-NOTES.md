# Mocasa Wellness Center Project Notes

## Status

This folder contains a new standalone `Next.js` rebuild for the public `mocasawc.com` site.

Current implementation:

- Custom one-page homepage
- First-pass About page
- New visual direction aligned to the current Mocasa brand colors
- Structured local content source
- Sanity-ready schema stubs for future CMS editing

## Project location

- App root: `/Users/victormsosa/Repos/mocasawc-next`
- Main homepage: `src/app/page.tsx`
- Global styles: `src/app/globals.css`
- Site content: `src/content/site.ts`
- Sanity schema stubs: `src/sanity/schemaTypes`

## What is already done

- Separate project folder created to avoid mixing with the hair transplant site
- Default Next.js starter content removed
- New homepage added with:
  - hero section
  - service architecture section
  - experience/value section
  - patient flow section
  - featured program section
  - FAQ section
  - CTA/contact section
- New About page added with:
  - cleaner practice overview
  - structured provider/team summaries
  - clinical research section
  - improved page hierarchy versus the live site
- Theme updated to use the current blue/cyan/white Mocasa palette
- Live Mocasa logo URL added into the header
- Live Booksy URL added as the main booking CTA
- Vercel deployment doc and base `vercel.json` added
- Metadata updated for Mocasa Wellness Center
- `npm run lint` passed
- `npm run build` passed

## Current live brand references

- Homepage reference: `https://mocasawc.com/`
- Logo asset currently used from the live site
- Booking CTA currently points to the live Booksy listing

## What is placeholder right now

- Some phone/address/business details may need confirmation
- Service list is provisional and should be replaced with final approved offerings
- No real brand photography yet
- No provider bios yet
- No dedicated service detail pages yet
- Sanity schemas exist, but Sanity is not installed or connected yet
- Logo is currently referenced remotely from the live site and should later be replaced with a local project asset

## Recommended next order

1. Confirm final business info:
   - official phone
   - booking URL
   - address
   - business hours
2. Finalize service list and treatment categories.
3. Replace placeholder copy with approved brand messaging.
4. Finalize and fact-check the About page bios and research positioning.
5. Add dedicated pages for key services.
6. Add local SEO content for Miami-focused queries.
7. Connect Sanity for ongoing edits.
8. Add forms, analytics, and conversion tracking.

## Suggested content collections for Sanity

- Site settings
- Services
- Programs
- FAQs
- Providers
- Testimonials
- Before and after gallery
- Promotions

## Run locally later

```bash
cd /Users/victormsosa/Repos/mocasawc-next
npm run dev
```

Then open `http://localhost:3000`.

## Notes for continuation

- Keep this project separate from the hair transplant repo.
- Treat this as the main brand/property for Mocasa Wellness Center.
- The current homepage is a strong design and architecture starting point, not final production copy.
