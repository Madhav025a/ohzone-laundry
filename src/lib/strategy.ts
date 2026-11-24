export type Milestone = { year: string; title: string; text: string };

// Milestones from Dave Heberle's "Microwave Comparison" article (wording kept, typos fixed).
export const microwaveTimeline: readonly Milestone[] = [
  { year: "1945", title: "Eureka!", text: "A defense technician accidentally melts a candy bar with a radar magnetron — Eureka! A while later he deliberately pops popcorn with it." },
  { year: "1946", title: "First commercial “RadarRange”", text: "First commercial “RadarRange”: 750 lbs., 6 feet tall, $5,000." },
  { year: "1947", title: "“Speedy Weeny” debuts", text: "“Speedy Weeny” vending machine debuts in Grand Central Station. Large units are positioned in restaurants, ships, canteens, and travel hubs for several decades." },
  { year: "1967", title: "Twenty years later", text: "First residential model (Amana), under $500." },
  { year: "1970", title: "Three years later", text: "1% of Americans own a home microwave." },
  { year: "1986", title: "Sixteen years later", text: "25% ownership." },
  { year: "1997", title: "Eleven years later", text: "90% ownership." },
  { year: "Now", title: "Everyday appliance", text: "Who doesn’t have one?" },
];

export const ozoneTimeline: readonly Milestone[] = [
  { year: "1970s–80s", title: "Commercial, industrial, and institutional", text: "Large-scale initial tries by U.S. correctional institutions underperformed due to lack of ozone chemistry knowledge and poor vendor maintenance. Newer systems and operations were corrected and improved, with verified results." },
  { year: "1990s–now", title: "Reliable installations", text: "Reliable installations across commercial, industrial, and institutional sectors — including hotels, hospitals, prisons, nursing homes, and commercial laundries — rely on ozone washing to slash energy costs, greatly extend linen life, and reduce carbon footprints. Ozone laundering continues to be unparalleled in deodorization and microbiological inactivation." },
  { year: "2004", title: "Residential: the first add-on", text: "The first residential ozone laundry conversion add-on unit is invented, using ultraviolet (UV) light to generate ozone." },
  { year: "2005", title: "LaundryPure launches", text: "That unit launches under the brand name LaundryPure at $799." },
  { year: "2007", title: "NSF confirmation", text: "NSF confirmed LaundryPure ozone technology kills mold and bacteria." },
  { year: "2009–2018", title: "More advanced home units", text: "More advanced residential conversion add-on units become available." },
  { year: "2019–now", title: "Storm Deluxe & Storm OPL Deluxe", text: "The Water Energy Storm Deluxe becomes available via a NASA spin-off technology the company developed in the ’90s. After 25 years of applying the technology to industrial laundries, they introduced the compact Storm Deluxe for residential use, and its big brother, the Storm OPL Deluxe, for light-commercial laundering applications." },
];
