# Paws & Play Pet Spa

A responsive website and installable PWA for Paws & Play Pet Spa in Lekki, Lagos.

## What's included

- Home, About, Services, Booking and Contact sections
- Four service packages and prices in Nigerian Naira
- Responsive mobile navigation and layout
- Booking form connected to Supabase when environment variables are configured
- Supabase SQL schema with row-level security enabled
- PWA manifest, paw icon and service worker for basic offline app-shell support
- Netlify build configuration

## Run locally

1. Install Node.js (version 20 or newer recommended).
2. Run `npm install`.
3. Copy `.env.example` to `.env` and add your Supabase Project URL and publishable/anon key.
4. Run `npm run dev`.

Without Supabase environment variables, the website still loads, but online booking is not enabled.

## Connect Supabase bookings

1. Create a Supabase project.
2. Open the project's SQL Editor.
3. Run the contents of `supabase/schema.sql`.
4. Copy the Project URL and publishable (or legacy anon) key from the Supabase API settings.
5. Add them as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your local `.env` and Netlify environment variables.
6. Redeploy the Netlify site.

Never put the Supabase service-role key in this website. The browser must only use the publishable/anon key. The SQL enables row-level security and allows public booking inserts only; it does not allow visitors to read booking records.

## Deploy to Netlify

- Import this GitHub repository into Netlify.
- Build command: `npm run build`
- Publish directory: `dist`
- Add the two Supabase environment variables before deploying if you want online bookings.

## Business details

- Address: 22 Admiralty Way, Lekki Phase 1, Lagos
- Hours: Tuesday–Sunday, 9:00 AM–6:00 PM; closed Mondays
- Phone and email currently display the contact details supplied for this project. Confirm they are the real customer-facing contact details before launch.

## Before going live

- Confirm the supplied phone number and email are real and monitored. The provided email uses the reserved `.example` domain, so it is a placeholder and will not receive real email.
- Confirm the address, opening hours, prices and service descriptions.
- Replace the sample pet photos with images you own or have permission to use.
- Add a staff-only way to review and manage booking requests before accepting real customer bookings.
