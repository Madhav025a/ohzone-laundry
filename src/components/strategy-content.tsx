import { absoluteAssetUrl } from "@/lib/asset-origin";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Block, External } from "@/components/content-page";
import speedyWeeny from "@/assets/speedy-weeny-1947.asset.json";
import stormDeluxeUnit from "@/assets/storm-deluxe-product.asset.json";
import kitchen70s from "@/assets/kitchen-1970s-microwave.webp.asset.json";
import waterTreatment from "@/assets/ozone-water-treatment.webp.asset.json";
import homeLaundry from "@/assets/home-laundry-concept.asset.json";
import stormOplUnit from "@/assets/storm-opl-deluxe-unit.asset.json";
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

const notCaughtOn = [
  ["High Cost and Size:", "Early microwave ovens, like the 1946 Radarange, were huge, standing nearly 6 feet tall and weighing over 750 pounds — too expensive for households at about $5,000 (equivalent to over $50,000 today). This restricted them to commercial use in restaurants, transit hubs, ship galleys, and workplace canteens."],
  ["Public Fears and Skepticism:", "The concept of “microwave radiation” was new and unfamiliar — the stuff of horror movies — leading to public concerns about the safety and health effects of food cooked using this technology."],
  ["Limited Understanding and Marketing:", "Initial sales efforts lacked effective strategies to address consumer doubts and provide education about the benefits of microwave cooking compared to traditional methods."],
  ["Technological Limitations:", "Early models were not only massive but also lacked advanced features for convenience. Some required time to warm up before cooking, and had few adjustable controls for cooking different foods."],
  ["No Supporting Infrastructure:", "Microwave-safe packaging and dedicated microwaveable food products were not yet developed, further preventing mainstream adoption."],
] as const;

const mainstream = [
  ["Technological Advancements:", "The invention of smaller, more affordable magnetrons (the heart of the microwave oven) allowed for the creation of compact, countertop models suitable for home kitchens."],
  ["Affordable Models:", "Companies like Amana (acquired by Raytheon) introduced countertop microwave ovens at a significantly lower price point ($495 in 1967), making them more accessible to the average consumer."],
  ["Addressing Safety Concerns:", "Stricter government regulations, like the U.S. Radiation Control for Health and Safety Act of 1968, set limits on microwave radiation leakage, reassuring consumers about the safety of these appliances."],
  ["Aggressive Marketing and Education:", "Manufacturers actively promoted the benefits of microwave cooking, such as speed and convenience, while cookbooks and classes helped familiarize consumers with microwave recipes and usage."],
  ["Changing Lifestyles:", "The 1970s witnessed family social changes, with more dual-income households seeking convenience in the kitchen. The quick and easy meal preparation offered by microwave ovens with advanced features fit those needs. Food could be quickly reheated or fully cooked in minutes instead of waiting for a conventional oven or stovetop, with less mess and fuss. A microwave didn’t need gas lines, carpentry, or contractors to deliver and install. Just set it on the counter and plug it into the nearest outlet. Plenty of microwavable products became available in grocery stores. Who hasn’t popped popcorn in one? Or cooked a frozen TV dinner after a hard day’s work?"],
  ["Most of the rest of the population", "got microwaves too, by the 1990s."],
  ["Today,", "nearly 126 million (95% of all) households own at least one microwave oven, making it one of the most common kitchen appliances in the country."],
] as const;

const industries = [
  ["Water and Wastewater Treatment.", "Municipalities and industrial plants use ozone to disinfect drinking water, treat sewage, and remove micropollutants, heavy metals, odors, and color. It serves as a strong replacement for chlorine because it inactivates chlorine-resistant pathogens without creating chlorinated disinfection by-products."],
  ["Food and Beverage Processing.", "Processors apply ozonated water and gas to wash fresh produce, sanitize meat and poultry, sterilize bottling equipment, and disinfect aseptic packaging. Cold storage facilities also use gaseous ozone to control mold, eliminate odors, and extend the shelf life of perishable goods."],
  ["Healthcare and Pharmaceuticals.", "Hospitals, clinics, and laboratories use ozone systems to sterilize heat-sensitive medical devices, sanitize unoccupied patient rooms, and decontaminate medical waste. Pharmaceutical manufacturers rely on dissolved ozone to keep ultra-pure water loops free of microbial biofilms."],
  ["Aquaculture and Zoos.", "Fish farms, hatcheries, and public aquariums inject ozone into recirculating water systems to control fish pathogens and break down organic waste. Maintaining high water clarity and low bacteria counts improves animal health without introducing harsh chemicals into aquatic habitats."],
  ["Commercial Laundry and Hospitality.", "Hotels, nursing homes, and industrial laundries infuse wash water with ozone to sanitize linens and eliminate odors at lower water temperatures. Hospitality businesses also use controlled ozone shock treatments to deodorize and sanitize vacant hotel rooms and vehicles."],
  ["Recreation and Swimming Pools.", "Commercial pools, spas, and water parks combine ozone with low levels of chlorine or bromine to destroy swimmer-introduced contaminants and chloramines. This approach produces cleaner, clearer water with less skin and eye irritation."],
  ["Semiconductor and Electronics Manufacturing.", "Microchip fabricators use ultra-pure ozonated water to clean silicon wafers and remove organic residues during production. Because ozone decomposes completely into oxygen, it leaves zero mineral or chemical traces on sensitive components."],
] as const;

function Points({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ul className="strategy-list article-points">
      {items.map(([lead, text]) => (
        <li key={lead}><strong>{lead}</strong> {text}</li>
      ))}
    </ul>
  );
}

export function StrategyContent() {
  return (
    <>
      <Block title="Consider upgrading the way you launder at home — think microwave ovens, and their benefits">
        <p className="small-note">By Dave Heberle, Ohzone Laundry</p>
        <div className="photo-side">
          <div className="photo-side-copy">
            <p>
              Introducing a new household technology is never easy. If you’re old enough to recall
              when microwaves first appeared, consumers were baffled and afraid. What were
              microwaves? Wasn’t that radiation? Couldn’t they make food dangerous? It took decades
              for microwave ovens to evolve from bulky commercial units to affordable home
              appliances. Myths were debunked, engineering and manufacturing techniques and
              materials improved, and purchase prices dropped into the 1990s, when nine out of ten
              American households owned one.
            </p>
          </div>
          <figure className="guide-photo side-photo">
            <img src={absoluteAssetUrl(kitchen70s.url)} alt="1970s kitchen with a wood-grain countertop microwave oven" loading="lazy" />
            <figcaption>Illustrative photo of a 1970s home kitchen microwave.</figcaption>
          </figure>
        </div>
      </Block>

      <Block title="Microwave timeline: commercial and industrial… to residential">
        <div className="photo-side">
          <div className="photo-side-copy">
            <p>Tap through each milestone.</p>
            <Timeline items={microwaveTimeline} label="Microwave adoption milestones" />
          </div>
          <figure className="guide-photo side-photo">
            <img src={absoluteAssetUrl(speedyWeeny.url)} alt="1940s photograph of a woman using the Radio Chef Speedy Weeny microwave vending machine" loading="lazy" />
            <figcaption>Historical photograph of the “Speedy Weeny” microwave vending machine, supplied in Dave’s article.</figcaption>
          </figure>
        </div>
      </Block>

      <Block title="Why did microwave ovens take so long to catch on?">
        <p>
          Adoption of microwave ovens, despite their invention in 1946, took decades to become a
          household staple, due to:
        </p>
        <Points items={notCaughtOn} />
      </Block>

      <Block title="Microwaves finally became mainstream in the late 1970s and 1980s, due to:">
        <Points items={mainstream} />
      </Block>

      <Block title="Could residential ozone laundry add-on conversion units follow an adoption path similar to that of microwaves?">
        <p>
          This new household technology may launch a lot quicker when its benefits are understood.
          If microwave technology could overcome fear, skepticism, and high cost to become
          universal, residential ozone laundering can do the same — maybe faster, considering the
          quality, health, environmental, and cost-saving benefits offered today.
        </p>
        <p>
          Ozone is literally the most powerful sanitizer in the Universe. Well, after black holes
          and exploding supernovas, which are both out of the question for home use. Ozone destroys
          microbiological contaminants in a matter of seconds, where other products, like bleach,
          can take several minutes, maybe… if they work at all.
        </p>
        <p>
          Some pathogens, like C. diff, are unaffected by bleach and hot water because they
          propagate as a spore with a tough spore coat. Ozone, in cold water, blasts through that
          tough spore coat in short order and destroys what’s inside. It’s truly remarkable. When
          it’s done, the only residuals you have are oxygen, carbon dioxide, and water. No toxic
          residues. In fact, no residues at all in the fabric. All of this in cold water only,
          which saves on energy bills and could cut your carbon footprint enough to considerably
          offset AC energy use during summer.
        </p>
      </Block>

      <Block title="Ozone laundering timelines: commercial, industrial, institutional, and residential">
        <Timeline items={ozoneTimeline} label="Ozone laundering milestones" />
      </Block>

      <Block title="New home ozone laundry conversion units are available now…">
        <div className="photo-side">
          <div className="photo-side-copy">
            <p>
              Most commonly over the Internet — reasonably priced ozone conversion units that mount
              to the wall above an existing washing machine in about 30 minutes or less, and work
              automatically by turning on and off in unison with the washer filling with cold
              water. Ozone acts with cold (ambient) normal household water to destroy germs,
              deodorize linen, and boost the cleaning power of small amounts of detergent, which
              may (or may not) be used.
            </p>
            <p>
              Roughly 85% of around 135 million US households own a washing machine. That’s about
              115 million households doing their laundry at home. The other 15% (including many
              urban apartment renters and lower-income families) instead use laundromats or shared
              facilities to wash their linen.
            </p>
            <p>
              But less than one-half of one percent of those 115 million households with a washer
              currently use an ozone conversion unit like the Storm Deluxe to greatly enhance their
              laundry efficiency.
            </p>
          </div>
          <figure className="guide-photo side-photo">
            <img src={absoluteAssetUrl(homeLaundry.url)} alt="Home laundry room with a wall-mounted ozone unit above the washer" loading="lazy" />
            <figcaption>Illustrative concept image of a home laundry room.</figcaption>
          </figure>
        </div>
      </Block>

      <Block title="What’s the hold-up? Why aren’t home ozone laundry add-on units more common today?">
        <p>Is it because many people have never heard of these units? That’s one big, understandable reason.</p>
        <p>
          Is it because most of us associate cleanliness with grandma’s hot or warm water, plenty
          of heavy detergent, bleach, conditioners, slippery suds, and artificial floral or sweet
          laundry scents? Because ozone excels in cold or ambient water — with little to no
          detergent — and leaves no artificial fragrance, it’s harder for skeptical homeowners to
          “see” or “smell” that it worked.
        </p>
        <p>
          Is it because the ozone conversion unit isn’t a standalone appliance, and must be
          manually attached to the wall above the home washing machine to divert the cold water
          through it, powered by a simple electrical outlet? My daughter installed mine in 25
          minutes, using a small drill and screwdriver.
        </p>
        <p>
          Is it because of the upfront purchase investment? Yes, cold-water washing, with less
          spending on detergent and other laundering chemicals (bleach, softeners, fragrances),
          takes a while to recapture the typical upfront conversion unit cost ($400 to $900). But
          also think of those smaller gas/electricity bills from not using heated water.
        </p>
        <p>
          Is it because the giant manufacturers and marketers of washing machines, equipment, and
          replenishable supplies are ignoring the benefits of ozone-assisted laundering, for their
          own financially motivated reasons? They need to keep selling the chemical laundering
          products that support “traditional” laundering. Remember seeing a television commercial
          where a young mother or father dances around a home dryer, gushing about how their newly
          ozone-washed towels did <strong>not</strong> artificially smell like lemons, buttercups,
          or the seashore? Unlikely, because there hasn’t been such an ad.
        </p>
        <p>
          Or is it because many people are suspicious of any “newfangled technology” threatening
          to replace laundering the way it’s been done since World War II? Your grandma or mom
          surely didn’t involve ozone.
        </p>
        <blockquote className="strategy-quote">
          Fortunately, improved technology for our homes almost always works. It did with
          microwaves, heating/cooling systems, televisions, cell phones, sound systems, porch
          cameras, and more. Now we can add home laundering to the list.
        </blockquote>
      </Block>

      <Block title="It’s not only laundering that’s currently being helped by ozone — other industries rely on ozone in major ways, including:">
        <figure className="guide-photo wide-photo">
          <img src={absoluteAssetUrl(waterTreatment.url)} alt="Water treatment plant with stainless steel ozone generators and blue pipes" loading="lazy" />
          <figcaption>Illustrative photo of ozone equipment at a water treatment plant.</figcaption>
        </figure>
        <Points items={industries} />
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
            <div className="flex flex-wrap gap-4">
              <External href="https://waterenergy.com/product/storm-deluxe/">Explore Storm Deluxe</External>
              <Button asChild>
                <Link to="/residential-ozone" hash="savings-heading">
                  Try residential calculator <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
          <figure className="guide-photo unit-photo side-unit">
            <img src={absoluteAssetUrl(stormDeluxeUnit.url)} alt="Water Energy Storm Deluxe residential ozone laundry unit" loading="lazy" />
            <figcaption>Water Energy Storm Deluxe. Manufacturer product image.</figcaption>
          </figure>
        </div>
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
            <img src={absoluteAssetUrl(stormOplUnit.url)} alt="Water Energy Storm OPL Deluxe commercial ozone laundry unit" loading="lazy" />
            <figcaption>Water Energy Storm OPL Deluxe. Manufacturer product image.</figcaption>
          </figure>
        </div>
      </Block>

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
