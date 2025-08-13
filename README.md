# Consulting Insights (Mock Only) — Next.js 14 + Tailwind + Framer Motion

A premium-feel app that lets users upload a PDF and then view mock insights
(Overview, KPIs, Actions, Sources). Ready for Vercel.

## Run Locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel
- Push this folder to GitHub.
- Go to https://vercel.com/new and import your repo.
- Framework Preset: **Next.js**. Click **Deploy**.

## Notes
- API is mock-only: `app/api/analyze/route.js`.
- Upload page (`/`) posts the file, then navigates to `/insights` which fetches cached insights from the API.
- Tailwind & Framer Motion are preconfigured.
