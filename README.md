This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Travel enquiries

1. Apply `supabase/migrations/20261202000400_create_travel_enquiries.sql`.
2. Set `SUPABASE_SECRET_KEY` to a Supabase `sb_secret_` key on the Next.js server and restart it. Keep this key server-only. The staff inbox uses the existing staff login configuration.
3. Review new submissions at `/admin/enquiries`. Historical enquiries remain in the old MySQL database. The admin inbox shows enquiries stored in Supabase. Email notifications require a separate integration.

Apply a request limit for public enquiry submissions at your deployment edge before launch.

## Sacred Valleys & Dzongs

The homepage and `/destinations` read published Supabase destinations on each request. Staff manage destinations at `/admin/destinations`.

To import existing Strapi content into a new Supabase environment, apply both destination migrations. With `STRAPI_URL`, `SUPABASE_URL`, and `SUPABASE_SECRET_KEY` configured, run `node --env-file=.env.local scripts/import-destinations.mjs --write` from `kora-frontend`. The import copies published destinations, gallery photos, and responsive variants. Existing Supabase entries with the same slug keep their edits. Run without `--write` to check the source first.

Enter one highlight per line. The first uploaded photo is the cover. If there are no uploaded photos, the destination key selects a bundled fallback image.

## Curated tours and itineraries

The homepage, `/tours`, itinerary detail pages, and the enquiry tour selector read published itineraries from Supabase on each request. Staff manage itineraries at `/admin/itineraries`.

To import Strapi itineraries into a new Supabase environment, apply `supabase/migrations/20261202000700_create_itineraries.sql`, then run `node --env-file=.env.local scripts/import-itineraries.mjs --write` from `kora-frontend`. The import preserves existing tour slugs and legacy Strapi links and copies photos and responsive variants to Supabase Storage.

Set the slug before the first save. It stays fixed after creation to preserve existing tour links. Enter one highlight per line. The admin editor accepts durations such as `7 Days / 6 Nights`, `7 Days`, or `6 Nights`. An empty duration leaves the tour out of duration-filtered results. Tours use the uploaded cover or the default mountain photo.

## Travel Guide

The homepage guide preview and `/travel-guide` use local content from `data/travel-guide.json`.

## Search and social previews

Set `SITE_URL` to the public frontend origin before building and starting production. The sitemap lists public pages and published Supabase itineraries. Tour links use their uploaded photo for social previews, so uploaded image URLs must be publicly reachable over HTTPS.

## Homepage FAQs

Apply `supabase/migrations/20261202000300_create_faqs.sql` to create the FAQ table and import the four published Strapi FAQs from December 1, 2026. Staff can manage FAQs at `/admin/faqs`. The homepage reads published FAQs from Supabase without caching.

## Staff portal

Use Node.js 22.13 or newer. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `.env.local`, then restart Next.js. Create staff accounts in Supabase Auth with an email and password, and use the trusted Auth Admin API to set `app_metadata.role` to `staff`. Disable public signup for the project. Staff can sign in at `/admin/login`.

The dashboard at `/admin` links to content management and the enquiry inbox. Apply the Supabase migrations in filename order when setting up a new environment. The content revisions migration is required by the destination and itinerary edit pages.

Staff sign in with a password and a six-digit code from an authenticator app. On first sign-in, the portal guides staff through setup. Keep TOTP enrollment and verification enabled in Supabase Auth. Deploy the authenticator sign-in flow before applying `supabase/migrations/20261202000900_require_staff_mfa.sql`, which also requires verified MFA for staff database reads and writes and image uploads.

The frontend and staff portal use Supabase at runtime. `STRAPI_URL` is only needed when using the optional import scripts against a legacy Strapi instance.
