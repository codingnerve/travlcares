/**
 * Cruise content.
 *
 * TODO(business): confirm the cruise services, departure ports and
 * destinations actually offered before launch. No prices, sailings or cruise
 * line names are published on purpose: sailings change often, and naming a
 * line could suggest an affiliation that does not exist.
 */

export const cruiseServices = [
  {
    title: "Finding a sailing",
    body: "Tell us where you want to go, when, and for how long. We help you compare itineraries, ship sizes and departure ports.",
  },
  {
    title: "Cabin selection",
    body: "Talk through inside, ocean-view, balcony and suite cabins, and where on the ship each one sits.",
  },
  {
    title: "Flights to the port",
    body: "Plan a flight that lands with time to spare before embarkation, or a pre-cruise night near the port.",
  },
  {
    title: "Port transfers",
    body: "Arrange a cab from the airport or your hotel to the cruise terminal, and back again after you disembark.",
  },
];

export const cabinTypes = [
  {
    name: "Inside",
    bestFor: "Travelers who mostly sleep in the cabin and want the lowest fare",
    features: ["No window", "Usually the most affordable", "Often the darkest and quietest"],
  },
  {
    name: "Ocean view",
    bestFor: "Natural light and a look at the sea without a balcony",
    features: ["Window or porthole", "Some views may be partly obstructed", "A step up from inside"],
  },
  {
    name: "Balcony",
    bestFor: "Private outdoor space for sail-aways and quiet mornings",
    features: ["Private veranda", "Floor-to-ceiling door", "Popular on scenic routes"],
  },
  {
    name: "Suite",
    bestFor: "More room, and extra perks that vary by cruise line",
    features: ["Larger living space", "Perks differ by line", "Book early: fewer are available"],
  },
];

/** Destinations, illustrated with existing destination photography. */
export const cruiseRegions = [
  {
    name: "Eastern Caribbean",
    ports: "San Juan, St. Thomas, St. Maarten",
    image: "/images/destinations/sju.jpg",
    alt: "Tall palm trees against a bright blue Caribbean sky",
  },
  {
    name: "Western Caribbean",
    ports: "Cozumel, Grand Cayman, Roatán",
    image: "/images/destinations/cun.jpg",
    alt: "Palm trees and a thatched-roof hut on a sandy Caribbean beach",
  },
  {
    name: "Jamaica and the islands",
    ports: "Montego Bay, Ocho Rios, Falmouth",
    image: "/images/destinations/mbj.jpg",
    alt: "Beachfront resort on calm blue water in Montego Bay",
  },
  {
    name: "Dominican Republic",
    ports: "Punta Cana, La Romana, Puerto Plata",
    image: "/images/destinations/puj.jpg",
    alt: "A leaning palm tree over the beach at sunset in Punta Cana",
  },
];

/** Departure ports near the airports the site already covers. */
export const departurePorts = [
  { code: "FLL", port: "Port Everglades", city: "Fort Lauderdale", airport: "Fort Lauderdale (FLL)" },
  { code: "MCO", port: "Port Canaveral", city: "Cape Canaveral", airport: "Orlando (MCO)" },
  { code: "JFK", port: "Manhattan and Brooklyn cruise terminals", city: "New York", airport: "New York JFK" },
  { code: "BOS", port: "Flynn Cruiseport", city: "Boston", airport: "Boston Logan (BOS)" },
];

export const cruiseDetails = [
  "Where you would like to sail, and roughly when",
  "How many nights, and how flexible your dates are",
  "Number of travelers, ages, and how many cabins",
  "Your preferred cabin type and any accessibility needs",
  "Whether you need a flight or a transfer to the port",
];
