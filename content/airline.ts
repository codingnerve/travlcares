/**
 * JetBlue route and aircraft information shown on the site.
 *
 * Travlcares is NOT affiliated with JetBlue. This is hand-maintained reference
 * content, not a live feed: there are deliberately no fares, flight numbers or
 * departure times here.
 *
 * TODO(business): airline networks change often. Check every route against
 * JetBlue's published schedule before launch and on a regular basis after,
 * then update `ROUTES_REVIEWED`.
 */

export const ROUTES_REVIEWED = "December 2026";

export const airline = {
  name: "JetBlue",
  officialUrl: "https://www.jetblue.com",
} as const;

export const airports = {
  JFK: { city: "New York", name: "John F. Kennedy Intl.", lat: 40.64, lon: -73.78, image: "/images/destinations/jfk.jpg" },
  BOS: { city: "Boston", name: "Logan Intl.", lat: 42.37, lon: -71.01, image: "/images/destinations/bos.jpg" },
  FLL: { city: "Fort Lauderdale", name: "Fort Lauderdale–Hollywood Intl.", lat: 26.07, lon: -80.15, image: "/images/destinations/fll.jpg" },
  MCO: { city: "Orlando", name: "Orlando Intl.", lat: 28.43, lon: -81.31, image: "/images/destinations/mco.jpg" },
  LAX: { city: "Los Angeles", name: "Los Angeles Intl.", lat: 33.94, lon: -118.41, image: "/images/destinations/lax.jpg" },
  SFO: { city: "San Francisco", name: "San Francisco Intl.", lat: 37.62, lon: -122.38, image: "/images/destinations/sfo.jpg" },
  SJU: { city: "San Juan", name: "Luis Muñoz Marín Intl.", lat: 18.44, lon: -66.0, image: "/images/destinations/sju.jpg" },
  CUN: { city: "Cancún", name: "Cancún Intl.", lat: 21.04, lon: -86.88, image: "/images/destinations/cun.jpg" },
  MBJ: { city: "Montego Bay", name: "Sangster Intl.", lat: 18.5, lon: -77.91, image: "/images/destinations/mbj.jpg" },
  PUJ: { city: "Punta Cana", name: "Punta Cana Intl.", lat: 18.57, lon: -68.36, image: "/images/destinations/puj.jpg" },
  LHR: { city: "London", name: "Heathrow", lat: 51.47, lon: -0.45, image: "/images/destinations/lhr.jpg" },
  CDG: { city: "Paris", name: "Charles de Gaulle", lat: 49.01, lon: 2.55, image: "/images/destinations/cdg.jpg" },
  AMS: { city: "Amsterdam", name: "Schiphol", lat: 52.31, lon: 4.77, image: "/images/destinations/ams.jpg" },
} as const;

export type AirportCode = keyof typeof airports;

export type Region = "Coast to coast" | "East Coast" | "Caribbean & Mexico" | "Europe";

export type Route = {
  from: AirportCode;
  to: AirportCode;
  region: Region;
  /** JetBlue's premium Mint cabin is offered on at least some flights. */
  mint?: boolean;
  /** Set when the route does not run all year. */
  season?: string;
};

export const routes: Route[] = [
  { from: "JFK", to: "LAX", region: "Coast to coast", mint: true },
  { from: "JFK", to: "SFO", region: "Coast to coast", mint: true },
  { from: "JFK", to: "LHR", region: "Europe", mint: true },
  { from: "JFK", to: "CDG", region: "Europe", mint: true },
  { from: "JFK", to: "MCO", region: "East Coast" },
  { from: "JFK", to: "FLL", region: "East Coast" },
  { from: "JFK", to: "SJU", region: "Caribbean & Mexico" },
  { from: "JFK", to: "CUN", region: "Caribbean & Mexico" },
  { from: "JFK", to: "MBJ", region: "Caribbean & Mexico" },
  { from: "JFK", to: "PUJ", region: "Caribbean & Mexico" },
  { from: "BOS", to: "LAX", region: "Coast to coast", mint: true },
  { from: "BOS", to: "SFO", region: "Coast to coast", mint: true },
  { from: "BOS", to: "LHR", region: "Europe", mint: true },
  { from: "BOS", to: "AMS", region: "Europe", mint: true, season: "Summer only from winter 2026/27" },
  { from: "BOS", to: "MCO", region: "East Coast" },
  { from: "BOS", to: "FLL", region: "East Coast" },
  { from: "BOS", to: "SJU", region: "Caribbean & Mexico" },
  { from: "FLL", to: "LAX", region: "Coast to coast" },
  { from: "FLL", to: "SJU", region: "Caribbean & Mexico" },
  { from: "FLL", to: "CUN", region: "Caribbean & Mexico" },
  { from: "MCO", to: "SJU", region: "Caribbean & Mexico" },
];

export const origins: AirportCode[] = ["JFK", "BOS", "FLL", "MCO"];

export const routeId = (r: Route) => `${r.from}-${r.to}`;

/** Great-circle distance in statute miles, rounded to the nearest 10. */
export function routeMiles(r: Route): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const a = airports[r.from];
  const b = airports[r.to];
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return Math.round((2 * 3959 * Math.asin(Math.sqrt(h))) / 10) * 10;
}

/** Rough nonstop duration estimated from distance. Not a schedule. */
export function routeDuration(r: Route): string {
  const minutes = Math.round(((routeMiles(r) / 480 + 0.6) * 60) / 15) * 15;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

/** Routes highlighted on the homepage. */
export const featuredRouteIds = [
  "JFK-LAX",
  "JFK-LHR",
  "BOS-SFO",
  "JFK-SJU",
  "FLL-CUN",
  "BOS-MCO",
];

export const getRoute = (id: string) => routes.find((r) => routeId(r) === id);

export const aircraft = [
  {
    name: "Airbus A220-300",
    role: "Newest narrow-body",
    image: "/images/travel/a220.jpg",
    body: "A quieter, modern jet with roughly 140 seats in a two-and-three layout, so there are fewer middle seats.",
  },
  {
    name: "Airbus A320",
    role: "Core of the fleet",
    image: "/images/travel/a320.jpg",
    body: "A single-aisle workhorse used widely on domestic, Caribbean and Latin American flying.",
  },
  {
    name: "Airbus A321",
    role: "Larger single-aisle",
    image: "/images/travel/a321.jpg",
    body: "More seats for busy routes. Selected aircraft are fitted with the Mint premium cabin.",
  },
  {
    name: "Airbus A321neo and long-range versions",
    role: "Long haul",
    image: "/images/travel/a321neo.jpg",
    body: "Newer-engine A321s, including long-range variants used for flights between the US and Europe.",
  },
];

export const cabins = [
  {
    name: "Economy",
    image: "/images/travel/cabin-economy.jpg",
    body: "JetBlue's main cabin. What is included, such as bags, seat choice and changes, depends on the fare type you choose.",
    points: ["Seatback entertainment", "Onboard Wi-Fi", "Complimentary snacks and soft drinks"],
  },
  {
    name: "Extra legroom seats",
    image: "/images/travel/cabin-legroom.jpg",
    body: "Economy seats with more room, available to select when you book or later, for an added charge on most fares.",
    points: ["More space to stretch out", "Located in selected rows", "Availability varies by flight"],
  },
  {
    name: "Mint",
    image: "/images/travel/cabin-mint.jpg",
    body: "JetBlue's premium cabin with lie-flat seats, offered on select longer routes.",
    points: ["Lie-flat seating", "Upgraded dining", "Select coast-to-coast and Europe flights"],
  },
];
