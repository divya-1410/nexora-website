# NEXORA — Online MUN website
Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide

## Run locally
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start   # test the production build

## Edit details
All contact links, the form URL and the date placeholder live in `lib/site.ts`.
The "committees / agendas" placeholder card is in `components/Experience.tsx`.

## Deploy (Vercel)
1. Push to GitHub: `git init && git add . && git commit -m "NEXORA site" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
2. vercel.com → Add New → Project → import the repo (Next.js is auto-detected, no settings to change) → Deploy.
3. Optional: Project → Settings → Domains to add a custom domain later; set NEXT_PUBLIC_SITE_URL to it for correct share-preview links.
