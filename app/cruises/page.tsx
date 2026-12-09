import Image from "next/image";
import Link from "next/link";
import { Anchor, Check, Plane } from "lucide-react";
import { CruiseArt } from "@/components/art/CruiseArt";
import { FinalCta } from "@/components/home/FinalCta";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CallButton } from "@/components/ui/CallButton";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cabinTypes,
  cruiseDetails,
  cruiseRegions,
  cruiseServices,
  departurePorts,
} from "@/content/cruises";
import { cruiseFaqs } from "@/content/travel-faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cruises: Caribbean Sailings, Cabins and Port Transfers",
  description:
    "Call Travlcares to plan a cruise: compare sailings and cabins, fly to the port and book a transfer to the terminal. Travlcares is an independent travel service, not a cruise line.",
  path: "/cruises",
});

export default function CruisesPage() {
  return (
    <>
      <section className="on-dark bg-navy-900 text-white">
        <div className="container-page py-14 lg:py-16">
          <Breadcrumbs tone="dark" items={[{ label: "Cruises", href: "/cruises" }]} />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="h-display !text-white !text-[clamp(2.25rem,1.5rem+3.4vw,3.75rem)]">
                Set sail, with the flight and the ride sorted.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200">
                Call to talk through sailings, cabins and departure ports, then
                plan the flight in and the transfer to the pier. Sailings,
                fares and availability are confirmed when you book.
              </p>
              <div className="mt-8">
                <CallButton location="cruises-hero" label="Call About a Cruise" size="lg" showNumber />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-brand-700 to-navy-900 shadow-2xl ring-1 ring-white/15">
                <CruiseArt className="absolute inset-0 size-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="cruise-services-heading" className="section-y bg-white">
        <div className="container-page">
          <SectionHeading id="cruise-services-heading" eyebrow="Services" title="How we can help">
            <p>One call covers the cruise and the travel on either side of it.</p>
          </SectionHeading>
          <ul className="mt-12 grid gap-x-16 border-t border-navy-900 md:grid-cols-2">
            {cruiseServices.map((s, i) => (
              <li key={s.title} className="border-b border-line py-8">
                <span className="font-display text-sm font-extrabold tabular-nums text-aqua-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-navy-900">{s.title}</h3>
                <p className="mt-3 text-muted">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="regions-heading" className="section-y bg-paper">
        <div className="container-page">
          <SectionHeading id="regions-heading" eyebrow="Destinations" title="Popular cruise regions">
            <p>
              Example ports of call. Itineraries vary by ship, season and
              cruise line.
            </p>
          </SectionHeading>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cruiseRegions.map((r) => (
              <li key={r.name} className="flex flex-col overflow-hidden bg-white ring-1 ring-line shadow-lift">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={r.image}
                    alt={r.alt}
                    fill
                    sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-extrabold text-navy-900">{r.name}</h3>
                  <p className="mb-5 mt-2 text-sm text-muted">{r.ports}</p>
                  <CallButton
                    location={`cruise-region-${r.name}`}
                    label="Ask About Sailings"
                    variant="outline"
                    className="mt-auto"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cabins-heading" className="section-y bg-white">
        <div className="container-page">
          <SectionHeading id="cabins-heading" eyebrow="Cabins" title="Choose your stateroom">
            <p>Names and features differ between cruise lines and ships.</p>
          </SectionHeading>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {cabinTypes.map((c) => (
              <li key={c.name} className="flex flex-col border-t-4 border-brand-600 bg-paper p-7">
                <h3 className="font-display text-2xl font-extrabold text-navy-900">{c.name}</h3>
                <p className="mt-2 text-muted">{c.bestFor}</p>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-[0.9375rem] font-semibold text-navy-900">
                  {c.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-aqua-600" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ports-heading" className="section-y bg-paper">
        <div className="container-page">
          <SectionHeading id="ports-heading" eyebrow="Departure ports" title="Fly in, ride to the pier">
            <p>
              Common US departure ports near airports we already cover. Ask
              about a{" "}
              <Link href="/airlines" className="font-semibold text-brand-700 underline underline-offset-4">
                flight
              </Link>{" "}
              and a{" "}
              <Link href="/cabs" className="font-semibold text-brand-700 underline underline-offset-4">
                port transfer
              </Link>{" "}
              on the same call.
            </p>
          </SectionHeading>
          <ul className="mt-12 border-t border-navy-900">
            {departurePorts.map((p) => (
              <li
                key={p.port}
                className="flex flex-col gap-3 border-b border-line py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                    <Anchor className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {p.port}, {p.city}
                    </h3>
                    <p className="flex items-center gap-1.5 text-sm text-muted">
                      <Plane className="size-4" aria-hidden="true" />
                      Nearest airport: {p.airport}
                    </p>
                  </div>
                </div>
                <CallButton location={`cruise-port-${p.code}`} label="Plan This Departure" variant="outline" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cruise-faq-heading" className="section-y bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="h-section">Tell us when you call</h2>
            <ul className="mt-6 space-y-2.5">
              {cruiseDetails.map((d) => (
                <li key={d} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-aqua-600" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <h2 id="cruise-faq-heading" className="h-section mb-6">Cruise questions</h2>
            <FaqList faqs={cruiseFaqs} />
          </div>
        </div>
      </section>

      <FinalCta
        heading="Ready to cruise?"
        copy="Call Travlcares with your dates, destination and group size. Ask for the full price, including taxes, port fees and gratuities, before you confirm."
        label="Call About a Cruise"
        location="cruises-final"
      />
    </>
  );
}
