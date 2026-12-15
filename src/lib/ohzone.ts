export const business = {
  name: "Ohzone Laundry",
  street: "1301 East Grandview Blvd",
  city: "Erie",
  region: "PA",
  postalCode: "16504",
  ozoneSupplier: "Pro-O3",
  ozoneStatus: "coming-soon",
  email: "dave03zone@gmail.com",
  phones: [
    { display: "814-449-0726", href: "tel:+18144490726" },
    { display: "814-490-7636", href: "tel:+18144907636" },
  ],
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "06:00",
    closes: "22:00",
    display: "6:00 AM – 10:00 PM",
    timeZone: "America/New_York",
  },
  dexterPayLocation: "12513",
  payments: ["Traditional coins", "DexterPay"],
  initiativeEmail: "dave03zone@gmail.com",
  historicalRescue: { bottles: 220, fluidOuncesPerBottle: 10, maxLoads: 1050, currentTotal: false },
};
export const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=1301+East+Grandview+Blvd+Erie+PA+16504";
/** Short factual answers shown on the homepage; every one comes from confirmed business facts. */
export const quickAnswers = [
  {
    question: "Where is Ohzone Laundry?",
    answer: `Ohzone Laundry is a self-service laundromat at ${business.street}, ${business.city}, ${business.region} ${business.postalCode}.`,
    to: "/location",
    linkLabel: "Map and directions",
  },
  {
    question: "What are Ohzone Laundry’s hours?",
    answer: `Ohzone Laundry is open every day, Monday through Sunday, from ${business.hours.display.replace(" – ", " to ")}.`,
    to: "/location",
    linkLabel: "See hours and plan your time",
  },
  {
    question: "How do I pay at Ohzone Laundry?",
    answer: `Pay with traditional coins or with the DexterPay mobile app. In the app, select location #${business.dexterPayLocation}.`,
    to: "/equipment",
    linkLabel: "DexterPay in four steps",
  },
  {
    question: "What machines does Ohzone Laundry have?",
    answer: "The rebuilt laundromat has new Dexter X-Series washers and dryers, including large-capacity washers.",
    to: "/equipment",
    linkLabel: "Explore our equipment",
  },
  {
    question: "Does Ohzone Laundry use ozone now?",
    answer: `Not yet. Ozone technology is coming soon to this location, with ${business.ozoneSupplier} as the announced supplier.`,
    to: "/why-ozone",
    linkLabel: "How ozone laundry works",
  },
  {
    question: "How do I contact Ohzone Laundry?",
    answer: `Call ${business.phones.map((p) => p.display).join(" or ")}, email ${business.email}, or send a message through the contact form.`,
    to: "/contact",
    linkLabel: "Open the contact form",
  },
] as const;
