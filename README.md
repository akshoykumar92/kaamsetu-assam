# KaamSetu Assam — Responsive PWA Starter

A React + Vite starter for a multilingual local skilled-worker marketplace.

## Included in this starter
- Responsive homepage for desktop, tablet and mobile
- English, Assamese and Hindi language switcher
- Service category cards and Sivasagar area selector
- Worker registration entry point (placeholder route)
- PWA manifest and service-worker generation via `vite-plugin-pwa`
- Installable app shell and basic static asset caching

## Requirements
- Node.js 18 or later
- npm

## Run locally
```bash
npm install
npm run dev
```

## Create production build
```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages
1. Push this project to a GitHub repository.
2. In Cloudflare Dashboard, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. Build command: `npm run build`
5. Build output directory: `dist`
6. Deploy.
7. Test the deployed site over HTTPS and install it from a supported browser.

## Important next development steps
1. Add React Router routes for `/workers`, `/register`, `/login` and `/admin`.
2. Connect Supabase Auth, database and Storage.
3. Add server-side validation and Row Level Security policies.
4. Build admin approval and the 60-day trial logic.
5. Integrate a payment gateway only after server-side payment verification and applicable legal/compliance review.

## PWA notes
The PWA plugin generates the service worker and web manifest during production build. Local development may not behave exactly like the installed production PWA. Test installability on the deployed HTTPS site.

The included offline behavior caches the app shell/static assets; search, login, registration, calls and payments still require an internet connection.

## Subscription note
The proposed ₹100/month subscription and 60-day trial are product requirements only. No real subscription, payment, OTP or worker data storage is implemented in this starter yet.
