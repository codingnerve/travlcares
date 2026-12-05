import Image from "next/image";
import { FinalCta } from "@/components/home/FinalCta";
import { AirlineNotice } from "@/components/travel/AirlineNotice";
import { RouteExplorer } from "@/components/travel/RouteExplorer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CallButton } from "@/components/ui/CallButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aircraft, airline, cabins } from "@/content/airline";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Airlines: JetBlue Routes and Flight Details",
  description:
    "Explore selected JetBlue nonstop routes, aircraft and cabins. Travlcares is an independent travel service and is not affiliated with JetBlue.",
  path: "/airlines",
});

const prepare = [
  "Departure and arrival cities, and your travel dates",
  "Number of travelers, including children and infants",
  "Checked bags, seat preferences and any special assistance",
  "Whether your dates are flexible",
];

export default function AirlinesPage() {
  return (
    <>
      <section className="on-dark bg-navy-900 text-white">
        <div className="container-page py-14 lg:py-16">
          <Breadcrumbs tone="dark" items={[{ label: "Airlines", href: "/airlines" }]} />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="h-display !text-white !text-[clamp(2.25rem,1.5rem+3.4vw,3.75rem)]">
                {airline.name} flights and routes
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200">
                See where the airline flies from New York, Boston, Fort
                Lauderdale and Orlando, what you can expect on board, and call
                us to plan your trip.
              </p>
              <div className="mt-8">
                <CallButton location="airlines-hero" label="Call to Book" size="lg" showNumber />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15">
                <Image
                  src="/images/travel/fleet-jet.jpg"
                  alt="Twin-engine commercial passenger jet climbing after takeoff"
                  fill
                  priority
                  sizes="(min-width: 1024px) 580px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <AirlineNotice className="mt-8" />
        </div>
      </section>

      <section id="routes" aria-labelledby="routes-heading" className="section-y bg-white">
        <div className="container-page">
          <SectionHeading id="routes-heading" eyebrow="Route map" title="Explore nonstop routes">
            <p>Choose a departure city, then select a route to see its details.</p>
          </SectionHeading>
          <div className="mt-10">
            <RouteExplorer />
          </div>
        </div>
      </section>

      <section id="aircraft" aria-labelledby="aircraft-heading" className="section-y bg-paper">
        <div className="container-page">
          <SectionHeading id="aircraft-heading" eyebrow="The jets" title="Aircraft in the fleet">
            <p>The aircraft assigned to a flight can change at any time.</p>
          </SectionHeading>
          <ul className="mt-12 border-t border-navy-900">
            {aircraft.map((a) => (
              <li key={a.name} className="grid items-center gap-6 border-b border-line py-8 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy-900 shadow-sm ring-1 ring-line">
                    <Image
                      src={a.image}
                      alt={a.name}
                      fill
                      sizes="(min-width: 768px) 360px, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="md:col-span-4">
                  <p className="eyebrow">{a.role}</p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold text-navy-900">{a.name}</h3>
                </div>
                <p className="text-muted md:col-span-4">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="cabins" aria-labelledby="cabins-heading" className="section-y bg-white">
        <div className="container-page">
          <SectionHeading id="cabins-heading" eyebrow="On board" title="Cabins and seats">
            <p>
              Inclusions and charges depend on your fare and flight. Check the
              current rules before booking.
            </p>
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
                  <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[0.9375rem]">
                    {c.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-aqua-600" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-14 max-w-3xl">
            <h2 className="h-section">Have this ready when you call</h2>
            <ul className="mt-5 space-y-2.5 text-lg">
              {prepare.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-aqua-600" />
                  {p}
                </li>
              ))}
            </ul>
            <AirlineNotice className="mt-8" />
          </div>
        </div>
      </section>

      <FinalCta
        heading="Found your route?"
        copy="Call Travlcares to talk through dates, options and the total price, including any service fees."
        label="Call About Flights"
        location="airlines-final"
      />
    </>
  );
}
