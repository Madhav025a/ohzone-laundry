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
export function pageHead(title: string, description: string, path: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `https://www.ohzonelaundry.com${path}` }],
  };
}
