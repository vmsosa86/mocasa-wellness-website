# Deployment

## Vercel

This project is set up as a standard `Next.js` app and is ready to deploy on Vercel.

### Recommended project settings

- Framework preset: `Next.js`
- Root directory: `.`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `.next`

### Current domain target

- Primary production domain should eventually be `mocasawc.com`

### Deploy flow

1. Import the GitHub repo into Vercel.
2. Select the repository: `vmsosa86/mocasa-wellness-website`
3. Keep the default `Next.js` project settings.
4. Deploy.
5. After the first successful deploy, connect the custom domain.

### Environment variables

No required environment variables yet.

Future likely variables:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_BOOKING_URL`
- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_META_PIXEL_ID`
- `SANITY_PROJECT_ID`
- `SANITY_DATASET`
- `SANITY_API_TOKEN`

### Notes

- The site currently uses the live Mocasa logo from a remote URL.
- Long term, replace that with a local image asset committed into the project.
- When Sanity is connected later, add preview and webhook deployment settings here.
