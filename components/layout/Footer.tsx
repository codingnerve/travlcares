import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { CallButton } from "@/components/ui/CallButton";
import { Placeholder } from "@/components/ui/Placeholder";
import { brand, business, legalNav, mainNav, phone } from "@/config/site";
import { airline, airports, featuredRouteIds, getRoute } from "@/content/airline";

export function Footer() {
  const featured = featuredRouteIds.map(getRoute).filter((r) => r !== undefined);

  return (
    <footer className="on-dark bg-navy-950 text-navy-200 pb-24 md:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo tone="dark" />
          <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed">
            {brand.description}
          </p>
          <div className="mt-6">
            <CallButton location="footer" label="Call to Book" />
          </div>
          <p className="mt-4 text-sm">
            <a
              href={phone.href}
              data-cta="call"
              data-cta-location="footer-number"
              className="font-display text-2xl font-extrabold text-white hover:text-sun-300"
            >
              {phone.display}
            </a>
          </p>
        </div>

        <nav aria-label="Popular routes" className="md:col-span-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest !text-white">
            Popular routes
          </h2>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {featured.map((r) => (
              <li key={`${r.from}-${r.to}`}>
                <Link
                  href="/airlines#routes"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  {airports[r.from].city} to {airports[r.to].city}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-4">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest !text-white">
            Company
          </h2>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-1.5 text-sm">
            <p>
              <span className="font-semibold text-white">Hours: </span>
              {business.hours ?? <Placeholder>Business hours</Placeholder>}
            </p>
            {business.address && (
              <p>
                <span className="font-semibold text-white">Address: </span>
                {business.address}
              </p>
            )}
          </div>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page space-y-5 py-8 text-[0.8125rem] leading-relaxed">
          <p>
            <strong className="text-white">Important information.</strong>{" "}
            {brand.name} is an independent travel service. We are not
            affiliated with, endorsed by, or acting as customer service for{" "}
            {airline.name} or any other airline. Airline names belong to their
            owners. Route and aircraft information is general reference, not a
            live schedule or an offer of a fare. Prices, availability, fees and
            conditions are confirmed at the time of booking.
          </p>
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {brand.copyrightYear} {brand.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
