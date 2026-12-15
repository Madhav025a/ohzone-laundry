import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/ohzone";
import { facilityPhotos } from "@/components/facility-photos";

const sections = [
  {
    id: "time-and-convenience", title: "Time, convenience, and everyday costs", start: 1,
    reasons: [
      "It’s quick and easy. Dexter commercial washers average 26 minutes per turn for terrific ozone technology!",
      "Save oodles of time by using multiple washers and dryers simultaneously.",
      "Many home laundries are in basements. At OHZONE LAUNDRY there are no steps to climb.",
      "Use our machines and save maintenance and repair costs on your washer and dryer. Home washers and dryers are expensive appliances and can quickly decline in performance after extended use.",
      "Consider the cost of maintenance that comes with any major home appliance. It’s expensive to schedule “at-home” service calls and replacement parts. Many laundromat customers are the result of long periods of time when their own units are down for repair—and even new laundry appliances can break down.",
      "Use our wash system to reduce your water, sewer, gas, and electric bills.",
    ],
  },
  {
    id: "people-and-larger-loads", title: "People, machines, and larger loads", start: 7,
    reasons: [
      "Meet new people. Customers are a diverse lot.",
      "Our washers clean clothes more thoroughly in comparison to washers made for homes.",
      "Home washers and dryers are generally smaller than many of ours. At home you can spend hours loading and unloading, then drying each small load. At OHZONE LAUNDRY, several machines and larger machines make it possible to do all your laundry at once.",
      "Your comforters, quilts, and sleeping bags should be washed at least twice per year, typically during spring and fall cleaning. Home washers are not designed or built to handle such large items and could easily be damaged from those heavy loads. Laundromat washers are perfect for laundering those oversized possessions by giving them enough room to move around for a thorough cleaning and rinsing.",
    ],
  },
  {
    id: "space-and-your-day", title: "More space at home, more from your day", start: 11,
    reasons: [
      "If your home is small, or you live in an apartment, you may not have the proper space for a washer and dryer.",
      "Home-sized washers and dryers can take up a lot of room in a house. Instead, you could build a shower or mini-sauna, or set up a workbench with additional shelving.",
      "Many laundromat customers come to OHZONE LAUNDRY because the one or two washers in their apartment get too crowded, have too many steps to carry things up and down, or experience lengthy breakdowns that make washing clothes there almost impossible.",
      "Use time here to relax and unwind. While your clothes are washing and drying, you can take a few moments to read some of a newspaper, magazine, or book, check up on your social media, or make phone calls.",
      "You can do other helpful duties on the same trip, to and from the laundry. Our convenient location is near many businesses, restaurants, banks, pharmacies, convenience stores, barbers, and schools.",
    ],
  },
] as const;

export function ReasonsContent() {
  const photo = facilityPhotos.washersAisle;
  return (
    <>
      <div className="reasons-intro">
        <div>
          <span className="eyebrow">A fresh look at laundry day</span>
          <h2>Why make Ohzone part of your routine?</h2>
          <p>Read the complete supplied article below, with all 15 reasons retained and only typographical and punctuation corrections. Section headings and visitor guidance have been added separately.</p>
          <div className="reasons-actions">
            <Button asChild><Link to="/location">Plan your visit <ArrowRight /></Link></Button>
            <Button asChild variant="outline"><Link to="/equipment">Explore our equipment <ArrowRight /></Link></Button>
          </div>
        </div>
        <figure className="reasons-photo">
          <img src={photo.url} alt={photo.alt} width={1600} height={1000} fetchPriority="high" />
          <figcaption>Inside the rebuilt Ohzone Laundry · actual facility photograph</figcaption>
        </figure>
      </div>

      <aside className="reasons-note" aria-label="Current information and article context">
        <h2>A note before you read</h2>
        <p>Ozone technology is coming soon to this location, not currently available. The original article’s 26-minute average, cleaning comparisons, and cost-saving statements are the author’s claims, not independently verified performance guarantees. Cycle times vary by selection and load; moving laundry out of your home does not necessarily reduce your total laundry costs.</p>
        <p>For comforters, quilts, and sleeping bags, always follow the item’s care label and the machine’s capacity guidance. Not every oversized item is machine-washable, and home-machine suitability varies by model.</p>
      </aside>

      <nav className="reasons-jumps" aria-label="Article sections">
        {sections.map((section) => <Link key={section.id} to="/15-reasons-to-ohzone" hash={section.id}>{section.start}–{section.start + section.reasons.length - 1} · {section.title}</Link>)}
      </nav>

      <article aria-label="15 More Reasons To Consider the OHZONE LAUNDRY" className="reasons-article">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="reasons-section" aria-labelledby={`${section.id}-heading`}>
            <span className="eyebrow">Reasons {section.start}–{section.start + section.reasons.length - 1}</span>
            <h2 id={`${section.id}-heading`}>{section.title}</h2>
            <ol start={section.start}>
              {section.reasons.map((reason, index) => <li key={section.start + index}><p>{reason}</p></li>)}
            </ol>
          </section>
        ))}
        <div className="reasons-original-footer">
          <strong>The OHZONE LAUNDRY</strong>
          <p>OPEN DAILY 6:00 AM to 10:00 PM<br />1301 E. Grandview Blvd.<br />Erie, PA 16504</p>
          <p>Website: <a href="https://www.ohzonelaundry.com/" target="_blank" rel="noreferrer">www.ohzonelaundry.com</a><br />Email: <a href={`mailto:${business.email}`}>{business.email}</a></p>
        </div>
      </article>

      <section className="reasons-visit" aria-labelledby="reasons-visit-heading">
        <div>
          <span className="eyebrow">Your next laundry day</span>
          <h2 id="reasons-visit-heading">Come see the rebuilt Ohzone Laundry</h2>
          <p><MapPin size={17} aria-hidden="true" /> {business.street}, {business.city}, {business.region} {business.postalCode}</p>
          <p><Clock size={17} aria-hidden="true" /> Open every day · {business.hours.display}</p>
          <p>Find directions, check hours, and learn how to pay with coins or DexterPay. Have a question before you come? Send us a general inquiry.</p>
          <div className="reasons-actions">
            <Button asChild><Link to="/location">Get directions and visit details <ArrowRight /></Link></Button>
            <Button asChild variant="outline"><Link to="/contact" search={{ topic: "general" }}>Ask a laundry question <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}