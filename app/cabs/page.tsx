import Image from "next/image";
import { Briefcase, Users } from "lucide-react";
import { FinalCta } from "@/components/home/FinalCta";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CallButton } from "@/components/ui/CallButton";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { airportRides, cabServices, rideDetails, vehicles } from "@/content/cabs";
import { cabFaqs } from "@/content/travel-faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cab Service and Airport Transfers",
  description:
    "Call Travlcares about airport pickups and drop-offs, city rides, long-distance travel and hourly cab booking.",
  path: "/cabs",
});

export default function CabsPage() {
  return (
    <>
      <section className="on-dark bg-navy-900 text-white">
        <div className="container-page py-14 lg:py-16">
          <Breadcrumbs tone="dark" items={[{ label: "Cab Service", href: "/cabs" }]} />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="h-display !text-white !text-[clamp(2.25rem,1.5rem+3.4vw,3.75rem)]">
                Cabs to the airport, and everywhere after.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200">
                Call to arrange an airport transfer or another ride. Vehicle
                and area availability is confirmed when you book.
              </p>
              <div className="mt-8">
                <CallButton location="cabs-hero" label="Call for a Cab" size="lg" showNumber />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15">
                <Image
                  src="/images/travel/cabs-hero.jpg"
                  alt="Executive sedan cab waiting outside a bright airport terminal entrance"
                  fill
                  priority
                  sizes="(min-width: 1024px) 580px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="section-y bg-white">
        <div className="container-page">
          <SectionHeading id="services-heading" eyebrow="Services" title="Rides you can ask about" />
          <ul className="mt-12 grid gap-x-16 border-t border-navy-900 md:grid-cols-2">
            {cabServices.map((s, i) => (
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

      <section aria-labelledby="vehicles-heading" className="section-y bg-paper">
        <div className="container-page">
          <SectionHeading id="vehicles-heading" eyebrow="Vehicles" title="Pick the right size">
            <p>Capacities are typical figures. The exact vehicle can vary.</p>
          </SectionHeading>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.name} className="flex flex-col overflow-hidden bg-white ring-1 ring-line shadow-lift">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={v.image}
                    alt={`${v.name} cab vehicle`}
                    fill
                    sizes="(min-width: 768px) 380px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl font-extrabold text-navy-900">{v.name}</h3>
                  <p className="mt-2 text-muted">{v.bestFor}</p>
                  <ul className="mb-6 mt-5 space-y-2.5 border-t border-line pt-5 font-semibold text-navy-900">
                    <li className="flex items-center gap-3">
                      <Users className="size-5 text-brand-600" aria-hidden="true" />
                      {v.passengers} passengers
                    </li>
                    <li className="flex items-center gap-3">
                      <Briefcase className="size-5 text-brand-600" aria-hidden="true" />
                      {v.bags}
                    </li>
                  </ul>
                  <CallButton location={`cabs-${v.name}`} label="Call to Book" variant="navy" className="mt-auto" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="transfers-heading" className="section-y bg-white">
        <div className="container-page">
          <SectionHeading id="transfers-heading" eyebrow="Airport transfers" title="Common airport rides">
            <p>
              Examples to help you plan. Distances are approximate, and not
              every area may be available.
            </p>
          </SectionHeading>
          <ul className="mt-12 border-t border-navy-900">
            {airportRides.map((r) => (
              <li key={r.airport} className="flex flex-col gap-3 border-b border-line py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-navy-900 ring-1 ring-line">
                    <Image
                      src={`/images/destinations/${r.airport.toLowerCase()}.jpg`}
                      alt={r.from}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <span className="w-12 font-display text-xl font-extrabold text-brand-600">{r.airport}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {r.from} to {r.to}
                    </h3>
                    <p className="text-sm text-muted">About {r.miles} miles by road</p>
                  </div>
                </div>
                <CallButton location={`transfer-${r.airport}`} label="Ask About This Ride" variant="outline" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cab-faq-heading" className="section-y bg-paper">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="h-section">Tell us when you call</h2>
            <ul className="mt-6 space-y-2.5">
              {rideDetails.map((d) => (
                <li key={d} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-aqua-600" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <h2 id="cab-faq-heading" className="h-section mb-6">Cab questions</h2>
            <FaqList faqs={cabFaqs} />
          </div>
        </div>
      </section>

      <FinalCta
        heading="Need a ride?"
        copy="Call Travlcares with your pickup, drop-off and time, and ask for the total price before you confirm."
        label="Call for a Cab"
        location="cabs-final"
      />
    </>
  );
}
