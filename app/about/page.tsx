import Image from "next/image";
import { FinalCta } from "@/components/home/FinalCta";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhoneLink } from "@/components/ui/CallButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brand, business, images } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Travlcares",
  description:
    "Travlcares is an independent travel service helping people in the United States plan flights and cab rides by phone.",
  path: "/about",
});

const principles = [
  {
    title: "Conversation first",
    body: "Trips have moving parts. Our website exists to help you reach a real person who can talk them through.",
  },
  {
    title: "Clear about who we are",
    body: "We are an independent travel service. We are not an airline and we do not present ourselves as one.",
  },
  {
    title: "Prices before commitment",
    body: "Ask for the total price, including any fees and conditions, before you agree to book.",
  },
  {
    title: "Honest about limits",
    body: "Schedules and availability change. Nothing is booked until it is confirmed.",
  },
];

export default function AboutPage() {
  const photo = images.about;

  return (
    <>
      <section className="on-dark bg-navy-900 text-white">
        <div className="container-page py-14 lg:py-20">
          <Breadcrumbs tone="dark" items={[{ label: "About Us", href: "/about" }]} />
          <h1 className="h-display mt-8 max-w-3xl !text-white !text-[clamp(2.25rem,1.5rem+3.4vw,3.75rem)]">
            Helping you plan the journey, one call at a time.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
            {brand.name} is built around a simple idea: travel plans go
            better when you can talk them through with a person.
          </p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="prose-copy text-lg lg:col-span-7">
            <h2>What we do</h2>
            <p>
              {brand.name} is an independent travel service that helps people
              in the United States plan flights and cab rides by phone. This
              website shows selected airline routes and ride options so you can
              arrive at the call knowing what you want.
            </p>
            <p>
              We are not an airline and are not affiliated with JetBlue.
              Nothing is booked through this website, and viewing a route does
              not reserve a seat or a vehicle.
            </p>
            <h2>Business information</h2>
            <dl className="not-prose mt-2 divide-y divide-line border-y border-line text-base">
              {[
                ["Legal business name", business.legalName],
                ["Seller of travel registration", business.licensing],
                ["States where registered", business.licensedStates],
                ["Office location", business.address],
                ["Business hours", business.hours],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label} className="grid gap-1 py-4 sm:grid-cols-3">
                    <dt className="font-semibold text-navy-900">{label}</dt>
                    <dd className="sm:col-span-2">{value}</dd>
                  </div>
                ))}
              <div className="grid gap-1 py-4 sm:grid-cols-3">
                <dt className="font-semibold text-navy-900">Phone</dt>
                <dd className="sm:col-span-2">
                  <PhoneLink location="about-details" />
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            {photo.src ? (
              <div className="overflow-hidden rounded-2xl shadow-card ring-1 ring-line">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="relative flex aspect-[4/5] items-end overflow-hidden bg-brand-100 p-8"
              >
                <svg
                  viewBox="0 0 400 500"
                  className="absolute inset-0 size-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <g fill="none" stroke="#fff" strokeWidth="2" strokeOpacity=".8">
                    <circle cx="200" cy="250" r="190" />
                    <circle cx="200" cy="250" r="140" />
                    <circle cx="200" cy="250" r="90" />
                  </g>
                  <circle cx="200" cy="250" r="52" fill="#102A43" />
                  <path
                    d="M178 246a22 22 0 0 1 44 0c-7-5-14-5-22 0-8-5-15-5-22 0Z"
                    fill="#fff"
                  />
                  <path d="M200 246v16c0 6-9 7-11 2" fill="none" stroke="#F4B942" strokeWidth="4" strokeLinecap="round" />
                </svg>
                <p className="relative max-w-[16rem] font-display text-2xl font-extrabold leading-tight text-navy-900">
                  Real conversations about real journeys.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-page">
          <SectionHeading eyebrow="How we approach it" title="Principles we hold ourselves to" />
          <ul className="mt-12 grid gap-x-16 border-t border-navy-900 md:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className="border-b border-line py-8">
                <span className="font-display text-sm font-extrabold tabular-nums text-aqua-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-navy-900">
                  {p.title}
                </h3>
                <p className="mt-3 text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta
        heading="Ready to talk?"
        copy="Call Travlcares to ask about flights and cab rides."
        location="about-final"
      />
    </>
  );
}
