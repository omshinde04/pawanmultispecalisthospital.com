# Pawan Multispeciality Hospital — Website Demo

A production-ready Next.js (App Router, JavaScript, Tailwind CSS) healthcare website demo built for **Pawan Multispeciality Hospital**, Station Rd, Shramik Nagar, Ghoti, Ghoti Budruk, Maharashtra 422402.

## Features

- **Pages**: Home (`/`), About Us (`/about`), Services (`/services`), Doctors (`/doctors`), Facilities (`/facilities`), Appointment Enquiry (`/appointment`), Contact (`/contact`), Privacy Policy (`/privacy-policy`), and Disclaimer (`/disclaimer`).
- **Central Configuration**: Edit `lib/hospital.js` to populate `verifiedServices`, `verifiedDoctors`, and verified hospital photography without modifying page layouts.
- **Appointment & Contact Enquiries**: Full client + server validation (`lib/validation.js`, `/api/appointment`, `/api/contact`) with Web3Forms / Formspree support and an automatic clearly labeled **Demo Mode** fallback when credentials are not configured.
- **SEO & Accessibility**: Dynamic `sitemap.xml`, `robots.txt`, Open Graph / Twitter metadata, JSON-LD `Hospital` structured data, semantic landmarks, and mobile sticky call/appointment actions.

## Getting Started

```bash
npm install
npm run dev
```

## Environment Variables (Optional)

Copy `.env.example` to `.env.local` if you want to connect live enquiry email delivery or Plausible analytics:

- `NEXT_PUBLIC_SITE_URL` — Canonical URL (Vercel automatically uses `VERCEL_URL` as fallback).
- `ENQUIRY_PROVIDER` — `"web3forms"` or `"formspree"`.
- `WEB3FORMS_ACCESS_KEY` / `FORMSPREE_ENDPOINT` — Provider credentials.
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` — Optional privacy-first analytics domain.

## Production Build

```bash
npm run build
npm run start
```
