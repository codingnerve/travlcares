# Travlcares.com

A call-focused website for an independent travel service: JetBlue route
information and cab service. The goal is simple: help visitors plan and **call
to book**. Travlcares is **not affiliated with JetBlue**.

Built with Next.js (App Router), TypeScript, Tailwind CSS 4, and Lucide icons.
There is deliberately **no** backend: no database, CRM, admin panel, email
service, forms, or payment gateway.

> This project uses a newer Next.js release than most documentation covers.
> Check `node_modules/next/dist/docs/` before changing framework-level code,
> as `AGENTS.md` instructs.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build
npm run start    # serve the production build
```

## Before launch checklist

Everything the business must supply lives in **`config/site.ts`** or the
environment. Details that are not supplied yet are left off the site.

1. **Phone number.** The site uses `(877) 694-3555`, set in `config/site.ts`.
   Every call button, link, and the mobile call bar read from this one place.
   `NEXT_PUBLIC_PHONE_DISPLAY` and `NEXT_PUBLIC_PHONE_E164` override it when
   set (see `.env.example`), so check your host's settings.
2. **Airline relationship.** The site says Travlcares is independent of
   JetBlue (`components/travel/AirlineNotice.tsx`, footer, FAQs, terms). Keep
   those notices, do not add airline logos, and do not present the phone number
   as airline customer service.
3. **Routes and cabs.** Check `content/airline.ts` against the airline's
   published schedule and update `ROUTES_REVIEWED`. Confirm the services,
   vehicles and areas in `content/cabs.ts`.
4. **Business details.** Fill `business` (legal name, seller of travel
   registration, registered states, address, hours, legal effective date). Ask
   an attorney which seller of travel and passenger transport rules apply.
4. **Legal pages.** `/privacy`, `/terms`, and `/accessibility` have **not been
   reviewed by an attorney**. Still missing: specific fee, cancellation and
   refund terms, limitation of liability, governing law, dispute terms,
   state-specific privacy notices and call recording and retention practices.
   Have an attorney review and complete them.
5. **Site URL.** Set `NEXT_PUBLIC_SITE_URL` to the production domain.
6. **Photography (optional).** The jet and cab artwork is original vector art.

## Hidden insurance site

The earlier insurance pages and content are still in the repository but are not
linked, and `redirects` in `next.config.ts` sends `/insurance` and `/resources`
URLs to the homepage.

## Where things live

| Path | Purpose |
| --- | --- |
| `config/site.ts` | Phone, business details, navigation, images |
| `content/airline.ts` | Airports, routes, aircraft and cabins |
| `content/cabs.ts` | Cab services, vehicles and airport rides |
| `content/travel-faqs.ts` | Flight and cab FAQs |
| `components/ui/CallButton.tsx` | The single click-to-call button |
| `components/travel/*` | Homepage sections, route finder and route map |
| `app/airlines`, `app/cabs` | The two service pages |
| `app/sitemap.ts`, `app/robots.ts` | Technical SEO |

## Content rules

The copy is written to avoid unsupported claims. Keep it that way: no invented
statistics, reviews, awards, registrations, partnerships, fares, schedules or
savings claims, and no guarantees of availability.

## Analytics

Call buttons carry `data-cta="call"` and `data-cta-location="..."` attributes
so click-to-call events can be tracked without collecting personal data.
Google Tag Manager (`GTM-PT7CKSFZ`) is loaded on every page from
`components/analytics/GoogleTagManager.tsx`. If the tags set up in it change what
is collected, update the privacy page to match.

## Deployment

Any Node.js host that supports Next.js works (for example Vercel or a
self-hosted Node server). Set the environment variables above in your host's
settings, run `npm run build`, then `npm run start`. See
`node_modules/next/dist/docs/01-app/01-getting-started/17-deploying.md`.
