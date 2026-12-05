import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import { AirlineNotice } from "@/components/travel/AirlineNotice";
import { RouteFinder } from "@/components/travel/RouteFinder";
import { CallButton } from "@/components/ui/CallButton";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  aircraft,
  airline,
  airports,
  cabins,
  featuredRouteIds,
  getRoute,
  routeDuration,
  routeId,
  routeMiles,
} from "@/content/airline";
import { flightFaqs } from "@/content/travel-faqs";

const moreLink =
  "group inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-600 hover:text-brand-700";

export function FlightHero() {
  return (
    <section aria-labelledby="hero-heading" className="on-dark bg-navy-900 text-white">
      <div className="container-page grid items-center gap-8 pt-14 lg:grid-cols-12 lg:pt-20">
        <div className="animate-rise lg:col-span-6">
          <p className="eyebrow !text-sun-300">Flights, by phone</p>
          <h1 id="hero-heading" className="h-display mt-5 !text-white">
            Your next flight starts with one call.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200 sm:text-xl">
            Explore {airline.name} routes, compare cabins and plan your trip.
            Travlcares is an independent travel service, not the airline.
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
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15">
            <Image
              src="/images/travel/hero-flight.jpg"
              alt="Aircraft wing above sunlit clouds during flight"
              fill
              priority
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
          </div>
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
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((r) => {
            const dest = airports[r.to];
            return (
              <li key={routeId(r)} className="flex flex-col overflow-hidden border border-line bg-white shadow-lift">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={dest.image}
                    alt={`${dest.city} (${r.to})`}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />
                  <p className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-white">
                    <span>{r.region}</span>
                    {r.mint && (
                      <span className="rounded-full bg-sun-400 px-2.5 py-0.5 text-[0.6875rem] font-extrabold text-navy-900">
                        Mint
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center justify-between gap-3 font-display text-3xl font-extrabold text-navy-900">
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
                    {airports[r.from].city} to {dest.city}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    About {routeMiles(r).toLocaleString("en-US")} miles · roughly {routeDuration(r)}
                    {r.mint ? " · Mint offered" : ""}
                  </p>
                  <div className="mt-auto pt-5">
                    <CallButton location={`home-route-${routeId(r)}`} label="Call About Flights" variant="navy" className="w-full" />
                  </div>
                </div>
              </li>
            );
          })}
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
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {cabins.map((c) => (
            <li key={c.name} className="overflow-hidden border border-line bg-white shadow-lift">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-900">
                <Image
                  src={c.image}
                  alt={`${c.name} cabin seating`}
                  fill
                  sizes="(min-width: 768px) 380px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl font-extrabold text-navy-900">{c.name}</h3>
                <p className="mt-3 text-muted">{c.body}</p>
              </div>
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

export function FleetPreview() {
  return (
    <section aria-labelledby="fleet-heading" className="on-dark section-y bg-navy-900 text-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading id="fleet-heading" eyebrow="The jets" title={`Aircraft ${airline.name} flies`} tone="dark">
            <p>The aircraft assigned to a flight can change at any time.</p>
          </SectionHeading>
          <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {aircraft.map((a) => (
              <li key={a.name} className="py-4">
                <h3 className="font-display text-lg font-bold !text-white">{a.name}</h3>
                <p className="text-sm text-navy-200">{a.role}</p>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CallButton location="home-fleet" label="Call About Flights" size="lg" />
            <Link
              href="/airlines#aircraft"
              className="inline-flex min-h-14 items-center justify-center rounded-md border-2 border-white/60 px-7 py-3.5 text-lg font-bold text-white hover:bg-white hover:text-navy-900"
            >
              Aircraft Details
            </Link>
          </div>
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15">
          <Image
            src="/images/travel/fleet-jet.jpg"
            alt="Twin-engine commercial passenger jet taking off"
            fill
            sizes="(min-width: 1024px) 580px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Pick your route", body: "Browse routes and note your cities, dates and number of travelers." },
  { title: "Call Travlcares", body: "We talk through routes, dates and flight options." },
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
          <FaqList faqs={flightFaqs} />
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: flightFaqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </section>
  );
}
