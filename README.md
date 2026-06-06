# Surge Landing

Public landing page for [Surge](https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor) — a reliability-first Solana stream processor built in Rust.

## Stack

- **Framework:** [React](https://react.dev/) 19 + [Vite](https://vitejs.dev/) 7
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) 3.4 + shadcn/ui primitives
- **Animation:** GSAP + Lenis smooth scroll + Three.js particles
- **Deployment:** [Vercel](https://vercel.com) via Git push
- **Waitlist backend:** Vercel Serverless Function + Google Sheets

## Getting started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build

# Run the linter
npm run lint
```

## Waitlist setup (Google Sheets)

Beta signups on the landing page are saved to a Google Sheet via a Vercel API route.

1. **Create a Google Sheet** with a worksheet named `Signups` and headers `Email`, `Signed up at`, `Country`.
2. **Create a Service Account** in [Google Cloud Console](https://console.cloud.google.com/iam-admin/serviceaccounts):
   - Project → IAM & Admin → Service Accounts → Create
   - Grant role `Editor` (or more restrictive `Google Sheets Editor`)
   - Keys → Add Key → JSON. Скачай JSON-ключ.
3. **Share the sheet** с email-адресом Service Account (`...@...gserviceaccount.com`) с правами `Editor`.
4. **Add environment variables in Vercel**:
   - `GOOGLE_SERVICE_ACCOUNT_JSON` — весь JSON-ключ Service Account одной строкой (скопируй содержимое файла).
   - `GOOGLE_SHEET_ID` — ID таблицы из URL (`https://docs.google.com/spreadsheets/d/<ID>/edit`).
5. Redeploy.

## Deployment

This repository is connected to Vercel. Every push to `main` triggers a production deployment automatically.

## License

MIT / Apache-2.0
