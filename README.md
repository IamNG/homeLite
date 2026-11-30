# Homelite Wholesale Growth Website

B2B catalogue and lead-generation website for Homelite, manufactured by Speedex Batteries (India). Built with Next.js 16, a private Google Sheets CMS, Google Drive media, SMTP notifications and consent-aware analytics hooks.

## Local setup

1. Copy `.env.example` to `.env.local` and add the Google service-account and SMTP credentials.
2. Share the CMS workbook and product-media folder with the service-account email.
3. Run `npm run dev`.

Without Google credentials, the site serves the bundled 39-product catalogue. In production, configure at least Google Sheets lead storage or SMTP delivery before accepting enquiries.

## Commands

- `npm run dev` – local development
- `npm run lint` – lint checks
- `npm run typecheck` – TypeScript checks
- `npm test` – unit tests
- `npm run build` – production build

See [docs/CMS-GUIDE.md](docs/CMS-GUIDE.md) for catalogue, campaign and lead workflows.
