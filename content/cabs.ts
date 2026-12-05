/**
 * Cab service content.
 *
 * TODO(business): confirm the services, vehicle types, capacities and areas
 * actually offered before launch. No prices are published on purpose.
 */

export const cabServices = [
  {
    title: "Airport pickup and drop-off",
    body: "A ride to the airport for your departure, or a pickup when you land. Share your flight details so the timing can be planned around them.",
  },
  {
    title: "City rides",
    body: "Point-to-point travel for hotels, meetings, dinners and appointments.",
  },
  {
    title: "Long-distance rides",
    body: "Travel between cities, or from an airport to a destination further out.",
  },
  {
    title: "Hourly booking",
    body: "Keep a car and driver for several stops, events or a full day of errands.",
  },
];

export const vehicles = [
  {
    name: "Sedan",
    image: "/images/travel/vehicle-sedan.jpg",
    passengers: "Up to 3",
    bags: "About 2 large bags",
    bestFor: "Solo travelers, couples and business trips",
  },
  {
    name: "SUV",
    image: "/images/travel/vehicle-suv.jpg",
    passengers: "Up to 5",
    bags: "About 4 large bags",
    bestFor: "Families and travelers with extra luggage",
  },
  {
    name: "Passenger van",
    image: "/images/travel/vehicle-van.jpg",
    passengers: "6 or more",
    bags: "About 6 large bags",
    bestFor: "Groups, events and cruise transfers",
  },
];

export const airportRides = [
  { airport: "JFK", from: "New York JFK", to: "Midtown Manhattan", miles: 17 },
  { airport: "BOS", from: "Boston Logan", to: "Back Bay", miles: 5 },
  { airport: "FLL", from: "Fort Lauderdale", to: "Miami Beach", miles: 28 },
  { airport: "MCO", from: "Orlando", to: "Walt Disney World area", miles: 20 },
  { airport: "LAX", from: "Los Angeles LAX", to: "Santa Monica", miles: 9 },
  { airport: "SFO", from: "San Francisco SFO", to: "Union Square", miles: 14 },
];

export const rideDetails = [
  "Pickup address and drop-off address",
  "Date and time, plus your flight number for airport pickups",
  "Number of passengers and bags",
  "Anything special, such as a child seat or wheelchair space",
];
