import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Eye, Home, HelpCircle, Wallet, Presentation, Snowflake, Droplets, Wind, Shirt, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Block, External } from "@/components/content-page";
import { SavingsCalculator } from "@/components/ozone-tools";
import speedyWeeny from "@/assets/speedy-weeny-1947.asset.json";
import stormDeluxeUnit from "@/assets/storm-deluxe-product.asset.json";
import stormPhoto from "@/assets/storm-deluxe.asset.json";
import stormOplUnit from "@/assets/storm-opl-deluxe-unit.asset.json";
import stormOplInstallation from "@/assets/storm-opl-installation.asset.json";
import { microwaveTimeline, ozoneTimeline, type Milestone } from "@/lib/strategy";

function Timeline({ items, label }: { items: readonly Milestone[]; label: string }) {
  const [active, setActive] = useState(0);
  const current = items[active];
  return (
    <div className="strategy-timeline">
      <div className="timeline-track" role="tablist" aria-label={label}>
        {items.map((m, i) => (
          <button
            key={m.year}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={i === active ? "timeline-dot active" : "timeline-dot"}
            onClick={() => setActive(i)}
          >
            <span>{m.year}</span>
          </button>
        ))}
      </div>
      {current && (
        <div className="timeline-panel" role="tabpanel" aria-live="polite">
          <span className="product-label">{current.year}</span>
          <h3>{current.title}</h3>
          <p>{current.text}</p>
        </div>
      )}
    </div>
  );
}

const barriers = [
  { icon: Eye, title: "Limited consumer awareness", text: "Many people have simply never heard of home ozone laundry add-on units." },
  { icon: Home, title: "Familiar laundry habits", text: "Many of us link clean laundry with hot water, plenty of detergent, suds, and added fragrance." },
  { icon: HelpCircle, title: "Ozone is not well understood", text: "Ozone works in cold water and leaves no artificial scent, so it can be harder to “see” or “smell” that it worked." },
  { icon: Wallet, title: "Initial equipment investment", text: "Dave’s document notes typical conversion units cost roughly $400 to $900 upfront. Payback depends on each household." },
  { icon: Presentation, title: "Little education or demonstration", text: "Unlike microwaves, there have been few ads, classes, or demonstrations explaining ozone laundering." },
];

const benefits = [
  { icon: Snowflake, title: "Cold-water washing", text: "Ozone-assisted systems are designed to work with cold or ambient water rather than heated water." },
  { icon: Droplets, title: "Potentially less detergent", text: "Some households may be able to use smaller amounts of conventional detergent, depending on the load." },
  { icon: Wind, title: "Odor management", text: "Ozone is widely used in laundry to help manage odors without added fragrance." },
  { icon: Shirt, title: "Fabric care", text: "Lower water temperatures and fewer harsh chemicals may be gentler on some fabrics." },
  { icon: Zap, title: "Possible energy savings", text: "Heating less water may reduce gas or electricity use. Actual savings vary by home and are not guaranteed." },
];

export function StrategyContent() {
  return (
    <>
      <Block title="From unfamiliar technology to everyday convenience">
        <p>
          When microwave ovens were first introduced, they were unfamiliar, expensive, and primarily
          associated with commercial applications. Over time, technology evolved, consumer awareness
          increased, and microwave ovens became a familiar household appliance.
        </p>
        <p>
          Residential ozone laundry technology presents an interesting opportunity. While
          ozone-assisted laundering has been used in commercial and institutional environments, many
          homeowners are still unfamiliar with systems that can bring this technology into their
          existing laundry setup.
        </p>
        <p>
          Could greater awareness and education help make residential ozone laundering more widely
          understood?
        </p>
      </Block>

      <Block title="The microwave adoption story">
        <div className="photo-side">
          <div className="photo-side-copy">
            <p>
              Consumers were once baffled and even afraid of microwaves. It took decades for them to
              evolve from bulky commercial units into affordable home appliances, as myths were
              debunked, engineering improved, and prices fell. Tap through the milestones from
              Dave’s document.
            </p>
            <Timeline items={microwaveTimeline} label="Microwave adoption milestones" />
            <p className="small-note">
              The microwave story is an analogy, not a prediction that ozone laundry will follow the
              same adoption curve.
            </p>
          </div>
          <figure className="guide-photo side-photo">
            <img src={speedyWeeny.url} alt="1940s photograph of a woman using the Radio Chef Speedy Weeny microwave vending machine" loading="lazy" />
            <figcaption>Historical photograph of the “Speedy Weeny” microwave vending machine, supplied in Dave’s document.</figcaption>
          </figure>
        </div>
      </Block>

      <Block title="Could residential laundry be the next frontier?">
        <p>
          Ozone laundering moved from large commercial and institutional laundries toward compact
          add-on units that work with a home’s existing washing machine — no need to replace the
          washer.
        </p>
        <Timeline items={ozoneTimeline} label="Ozone laundering milestones" />
      </Block>

      <Block title="What is holding homeowners back?">
        <div className="strategy-cards">
          {barriers.map(({ icon: Icon, title, text }) => (
            <article className="feature-card" key={title}>
              <div className="icon-well"><Icon size={20} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <blockquote className="strategy-quote">
          “The opportunity may not simply be to introduce another laundry product. It may be to help
          homeowners understand a different way of doing laundry.”
        </blockquote>
      </Block>

      <Block title="Meet the Storm Deluxe — ozone laundry for your home">
        <div className="photo-side">
          <div className="photo-side-copy">
            <p>
              Water Energy’s Storm Deluxe is a residential ozone laundry add-on system. It is
              designed to connect with a home’s existing washing machine and introduce ozone into the
              incoming wash water.
            </p>
            <ul className="strategy-list">
              <li>Residential application</li>
              <li>Wall-mounted above the washer</li>
              <li>Connects to the cold-water supply</li>
              <li>Ozone-assisted washing</li>
              <li>Designed to work with an existing washing machine</li>
            </ul>
            <p className="small-note">
              Ohzone does not manufacture, sell, or install the Storm Deluxe. Check details with
              Water Energy.
            </p>
            <External href="https://waterenergy.com/product/storm-deluxe/">Explore Storm Deluxe</External>
          </div>
          <figure className="guide-photo unit-photo side-unit">
            <img src={stormDeluxeUnit.url} alt="Water Energy Storm Deluxe residential ozone laundry unit" loading="lazy" />
            <figcaption>Water Energy Storm Deluxe. Manufacturer product image.</figcaption>
          </figure>
        </div>
      </Block>
      <figure className="guide-photo wide-photo">
        <img src={stormPhoto.url} alt="Storm Deluxe unit mounted above a residential washing machine" loading="lazy" />
        <figcaption>Actual home installation photograph supplied by Dave.</figcaption>
      </figure>

      <SavingsCalculator />

      <Block title="A different approach to everyday laundry">
        <div className="strategy-cards">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article className="feature-card" key={title}>
              <div className="icon-well"><Icon size={20} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="small-note">
          Results depend on the equipment, water, loads, and washing practices. Ozone laundering is
          not a medical treatment and no specific sanitation result is guaranteed.
        </p>
      </Block>

      <Block title="Ozone technology for commercial laundry">
        <div className="photo-side">
          <div className="photo-side-copy">
            <span className="product-label">Water Energy Storm OPL Deluxe</span>
            <p>
              The Storm OPL Deluxe is designed for commercial and on-premise laundry applications.
              For laundry operations, the focus is on consistent processes, linen management, and
              potential operating efficiencies from reduced heated water and conventional chemicals.
            </p>
            <p>
              Suitability depends on washer capacity, wash programs, and each facility’s own
              sanitation and regulatory requirements — consult Water Energy for specifications.
            </p>
            <div className="flex flex-wrap gap-4">
              <External href="https://waterenergy.com/product/storm-opl-deluxe/">Explore Storm OPL Deluxe</External>
              <Button asChild>
                <Link to="/commercial-ozone" hash="commercial-calc-heading">
                  Try the commercial calculator <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
          <figure className="guide-photo unit-photo side-unit">
            <img src={stormOplUnit.url} alt="Water Energy Storm OPL Deluxe commercial ozone laundry unit" loading="lazy" />
            <figcaption>Water Energy Storm OPL Deluxe. Manufacturer product image.</figcaption>
          </figure>
        </div>
      </Block>
      <figure className="guide-photo wide-photo">
        <img src={stormOplInstallation.url} alt="Two Storm OPL Deluxe units mounted above a commercial washer" loading="lazy" />
        <figcaption>Storm OPL Deluxe units above a commercial washer. Water Energy installation, not Ohzone’s facility.</figcaption>
      </figure>

      <Block title="Introducing residential ozone laundry to the Erie community">
        <p>
          At Ohzone Laundry, we believe more people should understand the possibilities of
          ozone-assisted laundering. Through education and awareness, we hope to introduce
          residential ozone laundry technology to more households in the Erie community.
        </p>
        <p className="small-note">
          This is an educational initiative. No distribution or sales partnership with Water Energy
          is implied.
        </p>
        <Button asChild>
          <Link to="/contact" search={{ topic: "residential" }}>Ask Dave about home ozone laundry <ArrowRight /></Link>
        </Button>
      </Block>
    </>
  );
}
