import type { Metadata } from "next";
import {
  BookingSteps,
  FleetPreview,
  FlightHero,
  OnboardPreview,
  PopularRoutes,
  TravelFaq,
} from "@/components/travel/HomeSections";
import { FinalCta } from "@/components/home/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { brand, phone, SITE_URL } from "@/config/site";

const title = `${brand.name} | Plan Your Flights by Phone`;
const description =
  "Explore JetBlue routes, aircraft and cabins, then call Travlcares to plan your trip. Independent travel service, not affiliated with JetBlue.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_US",
    title,
    description,
    url: SITE_URL,
  },
};

export default function HomePage() {
  return (
    <>
      <FlightHero />
      <PopularRoutes />
      <OnboardPreview />
      <FleetPreview />
      <BookingSteps />
      <TravelFaq />
      <FinalCta />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: brand.name,
          url: SITE_URL,
          logo: `${SITE_URL}/icon.svg`,
          description: brand.description,
          ...(phone.isPlaceholder
            ? {}
            : { telephone: phone.e164, areaServed: "US" }),
        }}
      />
    </>
  );
}
