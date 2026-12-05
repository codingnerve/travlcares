import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import { CabArt } from "@/components/art/CabArt";
import { JetArt } from "@/components/art/JetArt";
import { AirlineNotice } from "@/components/travel/AirlineNotice";
import { RouteFinder } from "@/components/travel/RouteFinder";
import { CallButton } from "@/components/ui/CallButton";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  airline,
  airports,
  cabins,
  featuredRouteIds,
  getRoute,
  routeDuration,
  routeId,
  routeMiles,
} from "@/content/airline";
import { cabServices } from "@/content/cabs";
import { travelFaqs } from "@/content/travel-faqs";

const moreLink =
  "group inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-600 hover:text-brand-700";

export function FlightHero() {
  return (
    <section aria-labelledby="hero-heading" className="on-dark bg-navy-900 text-white">
      <div className="container-page grid items-center gap-8 pt-14 lg:grid-cols-12 lg:pt-20">
        <div className="animate-rise lg:col-span-6">
          <p className="eyebrow !text-sun-300">Flights and airport cabs, by phone</p>
          <h1 id="hero-heading" className="h-display mt-5 !text-white">
            Your next flight starts with one call.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200 sm:text-xl">
            Explore {airline.name} routes, plan your trip and add a cab to or
            from the airport. Travlcares is an independent travel service, not
            the airline.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CallButton location="hero" label="Call to Book" size="lg" />
            <Link
              href="/airlines#routes"
              className="inline-flex min-h-14 items-center justify-center rounded-md border-2 border-white/60 px-7 py-3.5 text-lg font-bold text-white transition-colors hover:bg-white hover:text-navy-900"
            >
              View Flight Routes
            </Link>
          </div>
        </div>
        <div className="animate-rise lg:col-span-6 [animation-delay:120ms]">
          <JetArt className="block h-auto w-full" />
        </div>
      </div>
      <div className="container-page pb-14 pt-8 lg:pb-20">
        <RouteFinder />
        <AirlineNotice className="mt-4" />
      </div>
    </section>
  );
}

export function PopularRoutes() {
  const featured = featuredRouteIds.map(getRoute).filter((r) => r !== undefined);
  return (
    <section aria-labelledby="routes-heading" className="section-y bg-white">
      <div className="container-page">
        <SectionHeading id="routes-heading" eyebrow="Popular routes" title={`Where ${airline.name} can take you`}>
          <p>
            A few nonstop routes to start planning with. Times are estimates;
            availability is confirmed for your dates.
          </p>
        </SectionHeading>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((r) => (
            <li key={routeId(r)} className="flex flex-col border border-line p-6 shadow-lift">
              <p className="eyebrow">{r.region}</p>
              <p className="mt-4 flex items-center justify-between gap-3 font-display text-4xl font-extrabold text-navy-900">
                <span>{r.from}</span>
                <span aria-hidden="true" className="flex flex-1 items-center gap-2 text-brand-500">
                  <span className="h-px flex-1 border-t-2 border-dashed border-brand-100" />
                  <Plane className="size-5 rotate-45" />
                  <span className="h-px flex-1 border-t-2 border-dashed border-brand-100" />
                </span>
                <span className="sr-only">to</span>
                <span>{r.to}</span>
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-navy-900">
                {airports[r.from].city} to {airports[r.to].city}
              </h3>
              <p className="mt-1 text-sm text-muted">
                About {routeMiles(r).toLocaleString("en-US")} miles · roughly {routeDuration(r)}
                {r.mint ? " · Mint offered" : ""}
              </p>
              <div className="mt-5">
                <CallButton location={`home-route-${routeId(r)}`} label="Call About Flights" variant="navy" className="w-full" />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Link href="/airlines#routes" className={moreLink}>
            See the route map
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function OnboardPreview() {
  return (
    <section aria-labelledby="onboard-heading" className="section-y bg-paper">
      <div className="container-page">
        <SectionHeading id="onboard-heading" eyebrow="On board" title="Choose how you fly">
          <p>Cabin features vary by aircraft, route and fare.</p>
        </SectionHeading>
        <ul className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
          {cabins.map((c) => (
            <li key={c.name} className="bg-white p-7">
              <h3 className="font-display text-2xl font-extrabold text-navy-900">{c.name}</h3>
              <p className="mt-3 text-muted">{c.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Link href="/airlines#aircraft" className={moreLink}>
            Aircraft and cabin details
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CabTeaser() {
  return (
    <section aria-labelledby="cab-heading" className="on-dark section-y bg-navy-900 text-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading id="cab-heading" eyebrow="Cab service" title="Landed? Your ride can be sorted too." tone="dark">
            <p>Ask about airport transfers and other rides on the same call.</p>
          </SectionHeading>
          <ul className="mt-6 space-y-2.5">
            {cabServices.map((s) => (
              <li key={s.title} className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-sun-400" />
                {s.title}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CallButton location="home-cab" label="Call for a Cab" size="lg" />
            <Link
              href="/cabs"
              className="inline-flex min-h-14 items-center justify-center rounded-md border-2 border-white/60 px-7 py-3.5 text-lg font-bold text-white hover:bg-white hover:text-navy-900"
            >
              Explore Cab Service
            </Link>
          </div>
        </div>
        <CabArt className="block h-auto w-full" />
      </div>
    </section>
  );
}

const steps = [
  { title: "Pick your route", body: "Browse routes and note your cities, dates and number of travelers." },
  { title: "Call Travlcares", body: "We talk through flight options and any cab you need." },
  { title: "Check the details", body: "Confirm the total price, fees, fare rules and times before you agree to book." },
];

export function BookingSteps() {
  return (
    <section aria-labelledby="how-heading" className="section-y bg-white">
      <div className="container-page">
        <SectionHeading id="how-heading" eyebrow="How it works" title="Three simple steps" />
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-navy-900 pt-6">
              <span className="flex size-12 items-center justify-center rounded-full bg-sun-400 font-display text-xl font-extrabold text-navy-900">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-navy-900">{s.title}</h3>
              <p className="mt-3 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function TravelFaq() {
  return (
    <section aria-labelledby="faq-heading" className="section-y bg-paper">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-heading" eyebrow="FAQ" title="Common questions" />
          <div className="mt-8">
            <CallButton location="faq" label="Ask Us by Phone" />
          </div>
        </div>
        <div className="lg:col-span-8">
          <FaqList faqs={travelFaqs} />
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: travelFaqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </section>
  );
}
