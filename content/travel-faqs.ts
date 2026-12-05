import type { Faq } from "@/content/faqs";

const independence: Faq = {
  q: "Is Travlcares part of JetBlue?",
  a: "No. Travlcares is an independent travel service. We are not JetBlue, not endorsed by JetBlue, and not JetBlue's customer service. You can also book or manage a trip directly with the airline at jetblue.com.",
};

const howToCall =
  "Call the Travlcares phone number shown on this page. On a mobile device, tapping any call button opens your phone's dialer.";

const liveData: Faq = {
  q: "Are the routes and flight times on this site live?",
  a: "No. They are general reference information. Routes and schedules change, some routes are seasonal, and flight times shown are estimates based on distance. Availability and exact times are confirmed for your travel dates.",
};

const beforeCalling: Faq = {
  q: "What should I have ready when I call about a flight?",
  a: "Your departure and arrival cities, travel dates, number of travelers and any seat or baggage needs. Please do not share passport or payment details until you have confirmed how they will be handled.",
};

/** Homepage FAQs: flights only. */
export const flightFaqs: Faq[] = [
  independence,
  { q: "How do I book a flight?", a: howToCall },
  liveData,
  {
    q: "How much does a flight cost?",
    a: "Prices depend on the date, route, fare type and availability, so we do not publish them here. Ask for the total price, including any service fees, before you agree to anything.",
  },
  beforeCalling,
];

/** Contact page FAQs. */
export const travelFaqs: Faq[] = [
  independence,
  { q: "How do I book a flight or a cab?", a: howToCall },
  liveData,
];

export const cabFaqs: Faq[] = [
  {
    q: "How early should I book an airport cab?",
    a: "Earlier is better, especially for early-morning pickups, holidays and larger vehicles. Availability is confirmed when you book.",
  },
  {
    q: "What happens if my flight is delayed?",
    a: "Give your flight number when you book and ask how delays, waiting time and any related charges are handled.",
  },
  {
    q: "Can I request a child seat or an accessible vehicle?",
    a: "Ask when you call. These depend on availability in your area, so mention them before the ride is confirmed.",
  },
  {
    q: "Is the fare fixed in advance?",
    a: "Ask for the full price before you confirm, including tolls, waiting time, extra stops, gratuity and any service fees.",
  },
];
