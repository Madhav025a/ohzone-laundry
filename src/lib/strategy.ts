export type Milestone = { year: string; title: string; text: string };

// Milestones from Dave Heberle's "Microwave Comparison" document.
export const microwaveTimeline: readonly Milestone[] = [
  { year: "1945", title: "A melted candy bar", text: "A defense technician accidentally melts a candy bar with a radar magnetron, then deliberately pops popcorn with it." },
  { year: "1946", title: "First commercial “RadarRange”", text: "About 750 lbs., 6 feet tall, and $5,000 — far too big and costly for homes." },
  { year: "1947", title: "“Speedy Weeny” debuts", text: "A microwave vending machine appears in Grand Central Station. Large units serve restaurants, ships, canteens, and travel hubs for decades." },
  { year: "1967", title: "First residential model", text: "Twenty years later, Amana introduces a countertop home microwave for under $500." },
  { year: "1970", title: "1% of households", text: "Three years later, about 1% of Americans own a home microwave." },
  { year: "1986", title: "25% of households", text: "Sixteen years later, ownership reaches about 25%." },
  { year: "1997", title: "90% of households", text: "Eleven years later, about nine in ten households own one." },
  { year: "Now", title: "Everyday appliance", text: "Who doesn’t have one? The microwave is one of the most common kitchen appliances." },
];

export const ozoneTimeline: readonly Milestone[] = [
  { year: "1970s–80s", title: "Early institutional trials", text: "Large-scale early tries in U.S. correctional institutions underperformed; newer systems and operations were improved." },
  { year: "1990s–now", title: "Commercial & institutional use", text: "Installations across hotels, hospitals, nursing homes, and commercial laundries use ozone washing to help reduce energy costs and extend linen life." },
  { year: "2004", title: "First residential add-on", text: "The first residential ozone laundry conversion add-on unit is invented, using UV light to generate ozone." },
  { year: "2005", title: "LaundryPure launches", text: "That unit launches under the LaundryPure brand at $799." },
  { year: "2009–2018", title: "More advanced home units", text: "More advanced residential conversion add-on units become available." },
  { year: "2019–now", title: "Storm Deluxe & Storm OPL Deluxe", text: "Water Energy introduces the compact Storm Deluxe for homes and the Storm OPL Deluxe for light-commercial laundering." },
];
