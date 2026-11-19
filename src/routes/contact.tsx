import { createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContentPage, Block } from "@/components/content-page";
import { ContactForm } from "@/components/contact-form";
import { business, pageHead } from "@/lib/ohzone";
import { inquiryTopic } from "@/lib/contact";
export const Route = createFileRoute("/contact")({
  validateSearch: zodValidator(z.object({ topic: fallback(z.string(), "general").default("general") })),
  head: () => ({ ...pageHead("Contact Ohzone Laundry | Erie Ozone Inquiries", "Contact Ohzone Laundry in Erie about commercial ozone consultations, residential Storm Deluxe questions, shelter detergent collection, or general laundromat questions.", "/contact"), links: [{ rel: "canonical", href: "/contact" }], }),
  component: ContactPage,
});
function ContactPage() {
  const { topic } = Route.useSearch();
  const selected = inquiryTopic(topic);
  return <ContentPage title="Contact Ohzone Laundry" intro="Send a question about commercial ozone, residential Storm Deluxe systems, the shelter detergent initiative, or your visit."><div className="contact-layout"><Block title="Send an inquiry"><ContactForm key={selected} initialTopic={selected} /></Block><aside className="contact-aside" aria-label="Other ways to contact Ohzone"><h2>Prefer to call or email?</h2>{business.phones.map((p) => <a key={p.href} href={p.href}><Phone />{p.display}</a>)}<a href={`mailto:${business.email}`}><Mail />{business.email}</a><p><MapPin /><span>{business.street}<br />{business.city}, {business.region} {business.postalCode}</span></p><p className="small-note">Open daily · {business.hours.display}</p></aside></div></ContentPage>;
}
