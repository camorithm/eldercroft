# Eldercroft website

The eldercroft.co.uk site rebuilt on [Payload CMS](https://payloadcms.com) 3 + Next.js, with a
[Neon](https://neon.tech) Postgres database. It replaces the old WordPress/Elementor site.

## What's in the CMS (`/admin`)

- **Pages**: each page is built from blocks — Hero, Intro with cards, Image + text, Services
  grid, Testimonials, Contact form, Quote, FAQs, Rich text. Pages have drafts, version history
  and an SEO tab. The page with slug `home` is the homepage.
- **Media**: image uploads (stored in Vercel Blob in production).
- **Enquiries**: every contact-form submission is saved here (and emailed if Resend is set up).
- **Header / Footer / Site settings** (globals): logo, phone, address, menu, header button,
  footer copyright and social links, favicon, default SEO description, Google Tag Manager /
  Google tag IDs, and the email address enquiries are sent to.

## Local development

Requires Node 22+ and pnpm.

```bash
cp .env.example .env   # fill in DATABASE_URL (a Neon branch or local Postgres) and PAYLOAD_SECRET
pnpm install
pnpm seed              # loads the content from the old WordPress site
pnpm dev               # http://localhost:3000, admin at /admin (create your first user there)
```

In development Payload pushes schema changes to the database automatically.

### Images

`pnpm seed` loads the photos in `src/seed/images/`. They are **CC0 placeholder stock photos**
(see `src/seed/images/CREDITS.md`), not photos of Eldercroft, its residents or staff, and should
be replaced with real photography in Admin → Media. Re-running the seed is safe: it updates the
Home and Contact pages and the globals, and never overwrites the Amenities / Why choose
Eldercroft? / About us pages once they exist.

## SEO

- Per-page SEO title, description and share image (Pages → SEO tab). Without a share image the
  page's hero photo is used, or a branded image is generated at `/og`.
- schema.org JSON-LD on every page: `NursingHome` (name, address, phone, area served, CQC and
  LinkedIn links), `WebSite`, `WebPage`, `BreadcrumbList`, and `FAQPage` wherever a FAQs block is
  used. Business details live in **Site settings → Business details**; add the postcode,
  email, map coordinates and visiting hours there to strengthen local search.
- `/sitemap.xml` (published pages only) and `/robots.txt` are generated automatically.
- Canonical URLs, Open Graph / Twitter cards, `en-GB` language and Google Search Console
  verification (Site settings → Analytics).

## Database changes (migrations)

Production does not auto-push schema. After changing collections/blocks/fields:

```bash
pnpm migrate:create <name>   # generates src/migrations/*
```

Commit the migration. Pending migrations run automatically when the app starts in production
(`prodMigrations` in `payload.config.ts`); you can also run `pnpm migrate` manually.

## Deploying (Vercel + Neon)

1. Create a Neon project (region: London / `eu-west-2`) and copy the **pooled** connection
   string. Or add Neon via Vercel → Storage, which sets `DATABASE_URL` for you.
2. Import this repo into Vercel (framework: Next.js).
3. Add a Blob store (Vercel → Storage → Blob); this sets `BLOB_READ_WRITE_TOKEN`.
4. Set `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL=https://eldercroft.co.uk` and optionally
   `RESEND_API_KEY` / `EMAIL_FROM_ADDRESS`.
5. Deploy, then seed the production database once from your machine:
   `DATABASE_URL="<neon url>" BLOB_READ_WRITE_TOKEN="<token>" PAYLOAD_SECRET=... pnpm seed`
   (run `pnpm migrate` first with the same env if you seed before the first deploy).
6. Visit `/admin`, create the first admin user, fill in and publish the draft pages.
7. Point the eldercroft.co.uk domain at Vercel.

Old WordPress URLs with a trailing slash (e.g. `/about-us/`) redirect to the new ones
automatically.
