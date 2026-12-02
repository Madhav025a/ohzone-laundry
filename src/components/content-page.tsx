import { Link } from "@tanstack/react-router";
import {
  ChevronRight,
  Image as ImageIcon,
  ArrowUpRight,
  ArrowRight,
  Mail,
  Copy,
  Check,
  Phone,
  Clock,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { business, directionsUrl } from "@/lib/ohzone";
import { ArticleReader } from "@/components/article-reader";
import { OpenNow, LoadEstimator } from "@/components/visit-tools";
import { CommercialCalculator } from "@/components/commercial-calculator";
import { LocationMap } from "@/components/location-map";
import { OzoneSequence, WashComparison, SavingsCalculator } from "@/components/ozone-tools";
import { RescueStepper, DetergentChecker } from "@/components/community-tools";
import { classifyRescuedDetergent, rescueGuide, type DetergentCondition } from "@/lib/rescue-guide";
import { DexterPayGuide } from "@/components/dexterpay-guide";
import { FacilityPhoto, FacilityGallery } from "@/components/facility-photos";
import kabuka from "@/assets/kabuka-woodland.asset.json";
import stormPhoto from "@/assets/storm-deluxe.asset.json";
import stormOplUnit from "@/assets/storm-opl-deluxe-unit.asset.json";
import stormDeluxeUnit from "@/assets/storm-deluxe-product.asset.json";
import stormOplInstallation from "@/assets/storm-opl-installation.asset.json";
import homeConcept from "@/assets/home-laundry-concept.asset.json";
import collection from "@/assets/rescue-collection.asset.json";
import rescueSign from "@/assets/rescue-sign.asset.json";
import cut from "@/assets/rescue-cut.asset.json";
import collect from "@/assets/rescue-collect.asset.json";
import consolidate from "@/assets/rescue-consolidate.asset.json";
import bottle from "@/assets/rescue-bottle.asset.json";
import delivery from "@/assets/rescue-delivery.asset.json";
import containers from "@/assets/rescue-containers.asset.json";
export function ContentPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main>
      <section className="page-heading">
        <div className="site-container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={12} />
            <span>{title}</span>
          </div>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </section>
      <section className="section">
        <div className="site-container content-stack">{children}</div>
      </section>
    </main>
  );
}
export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="content-block">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function Placeholder({ label }: { label: string }) {
  return (
    <div className="placeholder-photo">
      <ImageIcon size={30} />
      <span>{label}</span>
      <span className="small-note">Actual photograph to be supplied</span>
    </div>
  );
}
function GuidePhoto({
  url,
  alt,
  caption,
  className,
}: {
  url: string;
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={className ? `guide-photo ${className}` : "guide-photo"}>
      <img src={url} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
export function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Button asChild variant="outline">
      <a href={href} target="_blank" rel="noreferrer">
        {children}
        <ArrowUpRight />
      </a>
    </Button>
  );
}
export function AboutContent() {
  return (
    <>
      <FacilityPhoto id="exterior" />
      <Block title="A modern laundromat, a local story">
        <p>
          Ohzone Laundry is a self-service laundromat in Erie, Pennsylvania, bringing together
          modern laundry equipment with ozone technology coming soon to this location.
        </p>
        <p>
          After the original facility was destroyed by fire, owner Dave Heberle rebuilt the
          laundromat with new Dexter X-Series washers and dryers, coin and DexterPay payment
          options. Pro-O3 ozone technology is coming soon to this location.
        </p>
        <FacilityGallery ids={["washersAisle", "dryersAisle", "lounge"]} />
      </Block>
      <Block title="More than a place to wash">
        <p>
          Dave’s commitment extends beyond laundry day: educating the Erie community about
          residential ozone-assisted laundering and helping local animal shelters through detergent
          rescuing.
        </p>
        <ul>
          <li>A modern self-service laundry experience.</li>
          <li>Practical education about ozone-assisted laundering.</li>
          <li>Community involvement and animal-shelter support.</li>
        </ul>
      </Block>
      <Button asChild>
        <Link to="/location">
          Plan your visit <ArrowRight />
        </Link>
      </Button>
    </>
  );
}
export function OzoneContent() {
  return (
    <>
      <Block title="What is ozone?">
        <p>
          Ozone is a form of oxygen made up of three oxygen atoms (O₃). In ozone-assisted
          laundering, a system generates ozone from oxygen and introduces it into water. That
          ozonated water is then used in the washing process.
        </p>
      </Block>
      <OzoneSequence />
      <WashComparison />
      <Block title="The difference is in the water">
        <p>
          Conventional laundering often relies on heated water and laundry chemicals. Ozone-assisted
          programs can reduce reliance on these inputs, depending on the system, fabric, soil level,
          and wash program.
        </p>
      </Block>
      <Block title="Cold water, chemicals, and fabric care">
        <p>
          Reducing hot-water demand can lower the energy required for washing. Reduced reliance on
          harsh chemicals and hot water can also support fabric care and linen longevity. Ozone
          helps address odor-causing contaminants during the wash.
        </p>
        <div className="notice">
          <p>
            Ozone is not a promise of chemical-free washing or universal pathogen elimination.
            Results depend on the application and wash program. Always follow machine, system,
            detergent, and fabric-care instructions.
          </p>
        </div>
      </Block>
      <Block title="Coming soon: Pro-O3 ozone technology">
        <p>
          Ozone technology is coming soon to the rebuilt Ohzone Laundry, with Pro-O3 as the
          announced supplier. Pro-O3 develops systems for vended laundromats and commercial
          on-premise operations. We do not claim a specific installed model or certification without
          confirmation.
        </p>
        <External href="https://pro-o3.com/">Explore Pro-O3</External>
      </Block>
      <Block title="At home and at work">
        <p>
          Ozone-assisted laundering also has residential and commercial applications. Water Energy’s
          Storm systems are separate product offerings, not the announced equipment for Ohzone.
        </p>
        <div className="flex flex-wrap gap-5">
          <Link className="text-link" to="/residential-ozone">
            Residential ozone <ArrowRight size={16} />
          </Link>
          <Link className="text-link" to="/commercial-ozone">
            Commercial ozone <ArrowRight size={16} />
          </Link>
        </div>
      </Block>
    </>
  );
}
export function EquipmentContent() {
  return (
    <>
      <FacilityPhoto id="washersCorner" />
      <Block title="New Dexter X-Series washers and dryers">
        <p>
          New Dexter X-Series washers bring modern controls and customizable cycle options to our
          rebuilt laundromat. Modern Dexter dryers complete the upgraded equipment experience.
        </p>
        <p>
          Machine capacities, cycle pricing, and installed configuration will be shared once
          confirmed.
        </p>
        <FacilityGallery ids={["washersAisle", "dryersFolding", "dryersAisle"]} />
      </Block>
      <Block title="Pay your way with DexterPay">
        <p>
          Traditional coins remain available. Prefer your phone? DexterPay provides mobile payment
          and lets you track the progress of your laundry.
        </p>
        <DexterPayGuide />
        <p>
          Supported payment options and machine features depend on the installed configuration.
          Check the app and on-site instructions.
        </p>
        <div className="flex flex-wrap gap-3">
          <External href="https://www.dexterpay.com/">Official DexterPay app information</External>
          <External href="https://www.dexter.com/vended-laundry/dexterpay/">
            Dexter’s payment guide
          </External>
        </div>
      </Block>
      <Block title="Common questions">
        <details>
          <summary>Can I still use coins?</summary>
          <p>Yes. Traditional coin payment remains available alongside DexterPay.</p>
        </details>
        <details>
          <summary>Is DexterLive the payment app?</summary>
          <p>
            No. DexterPay is the customer payment app. DexterLive belongs to Dexter’s equipment
            management and programming ecosystem.
          </p>
        </details>
        <details>
          <summary>Where can I find the latest app instructions?</summary>
          <p>
            Visit the official DexterPay website using the link above. Follow the posted
            instructions at the laundromat for location and machine selection.
          </p>
        </details>
      </Block>
    </>
  );
}
export function ResidentialContent() {
  return (
    <>
      <Block title="Bringing a new laundry technology to Erie">
        <p>
          Dave Heberle wants more Erie households to understand residential ozone-assisted
          laundering. Through education and local outreach, the initiative introduces the
          possibilities of using ozone with home washing machines; it is not a claim of widespread
          local adoption.
        </p>
      </Block>
      <GuidePhoto
        className="wide-photo"
        url={homeConcept.url}
        alt="A bright home laundry room with a front-load washer and dryer and a wall-mounted ozone laundry unit"
        caption="Illustrative concept image of a home laundry room with a wall-mounted ozone unit. Not an Ohzone facility or a real Erie home."
      />
      <Block title="How a home system connects">
        <p>
          A compact residential ozone unit can connect to a washing machine’s incoming cold-water
          supply. It generates ozone from oxygen in the air and introduces it into the water before
          the water reaches the washer.
        </p>
        <div className="process">
          <span>Cold-water supply</span>
          <ArrowRight size={18} />
          <span>Residential ozone unit</span>
          <ArrowRight size={18} />
          <span>Home washing machine</span>
        </div>
        <p>
          Installation requirements and compatibility must be checked with the manufacturer and a
          qualified installer.
        </p>
      </Block>
      <Block title="Meet the Storm Deluxe">
        <div className="photo-side">
          <div className="photo-side-copy">
            <p>
              Water Energy’s Storm Deluxe is a compact residential ozone laundry unit designed to
              connect to the cold-water supply. It is a Water Energy product, not Ohzone’s
              announced Pro-O3 system.
            </p>
            <p>
              The unit is small enough to mount above a home washing machine, where it draws on
              oxygen in the surrounding air and converts some of it into ozone (O₃). That ozone is
              introduced into the incoming water before it reaches the washer, so the machine
              itself needs no modification.
            </p>
            <p>
              Because it works with the cold-water supply, the Storm Deluxe lets households try
              ozone-assisted washing without heating water for every load. Depending on the
              application, ozone-assisted washing can reduce hot-water demand and conventional
              chemical use while supporting odor management and fabric care.
            </p>
            <External href="https://waterenergy.com/product/storm-deluxe/">
              Explore Storm Deluxe
            </External>
          </div>
          <GuidePhoto
            className="unit-photo side-unit"
            url={stormDeluxeUnit.url}
            alt="Water Energy Storm Deluxe residential ozone laundry unit"
            caption="Water Energy Storm Deluxe. Manufacturer product image, shown for education only."
          />
        </div>
      </Block>
      <Block title="A first conversation for the Erie community">
        <div className="photo-side">
          <div className="photo-side-copy">
            <p>
              Dave’s “Residential Laundering Strategy for the Erie Community—First Contact”
              introduces a compact Storm Deluxe mounted above a home washer and connected to the
              cold-water supply. The goal is to make the technology understandable, invite
              questions, and help households assess whether it suits their laundry needs.
            </p>
            <p>
              The setup is deliberately simple. The unit draws on oxygen in the surrounding air,
              converts some of it into ozone (O₃), and introduces that ozone into the water before
              it enters the washer. Because it connects to the cold-water supply, households can
              explore ozone-assisted washing without relying on heated water for every load.
            </p>
            <p>
              For a community connected to Lake Erie, the initiative opens a conversation about
              heated water, conventional laundry chemicals, and wastewater. Environmental outcomes
              depend on the equipment and washing practices; no local water-quality improvement is
              guaranteed.
            </p>
          </div>
          <GuidePhoto
            className="side-photo"
            url={stormPhoto.url}
            alt="Water Energy Storm Deluxe unit mounted above a residential washing machine"
            caption="Actual photograph supplied in Dave’s Erie residential laundering document. This is a home installation, not Ohzone’s Pro-O3 system."
          />
        </div>
      </Block>
      <Block title="Possibilities, not guarantees">
        <p>
          Depending on the application, ozone-assisted washing can reduce hot-water demand and
          conventional chemical use while supporting odor management and fabric care. It is not a
          medical treatment or a guarantee of chemical-free washing.
        </p>
      </Block>
      <SavingsCalculator />
      <div className="flex flex-wrap gap-4">
        <Button asChild>
          <Link to="/ozone-news">
            Explore Dave’s article <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/storm-systems">Compare Storm systems</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/residential-ozone-strategy">Could ozone be the next microwave?</Link>
        </Button>
        <Button asChild>
          <Link to="/contact" search={{ topic: "residential" }}>Ask about Storm Deluxe <ArrowRight /></Link>
        </Button>
      </div>
    </>
  );
}
export function CommercialContent() {
  return (
    <>
      <Block title="Ozone technology for larger laundry operations">
        <p>
          Commercial ozone systems are designed for larger laundry environments where consistent
          processes, linen care, and operating efficiency are important, including hospitality and
          other on-premise laundry operations.
        </p>
        <p>
          Potential reductions in heated water and conventional laundry chemicals depend on the
          system, wash program, water conditions, and laundry requirements. Facilities must validate
          their own sanitation and regulatory requirements.
        </p>
        <Button asChild>
          <Link to="/contact" search={{ topic: "commercial" }}>Request a commercial consultation <ArrowRight /></Link>
        </Button>
      </Block>
      <GuidePhoto
        url={stormOplInstallation.url}
        alt="Two Storm OPL Deluxe units wall-mounted above a commercial washer in a laundry facility"
        caption="Storm OPL Deluxe units installed above a commercial washer. Photograph of a Water Energy installation — not Ohzone’s facility or equipment."
      />
      <Block title="Water Energy’s Storm OPL Deluxe">
        <p>
          The Storm OPL Deluxe is a Water Energy product intended for commercial washer
          applications. Consult Water Energy for capacity compatibility, installation requirements,
          and current product specifications.
        </p>
        <p>
          This is a separate product offering for education. It is not represented as installed at
          Ohzone, and no sales partnership or endorsement arrangement is implied.
        </p>
        <External href="https://waterenergy.com/product/storm-opl-deluxe/">
          Explore Storm OPL Deluxe
        </External>
      </Block>
      <Block title="The technology at Ohzone">
        <p>
          Pro-O3 ozone technology is coming soon to our rebuilt vended laundromat. Pro-O3 also
          develops ozone systems for commercial on-premise laundry.
        </p>
        <External href="https://pro-o3.com/">Visit Pro-O3</External>
      </Block>
      <CommercialCalculator />
      <Block title="Discuss your facility">
        <p>Share your facility type and approximate daily pounds so Dave can understand your laundry operation.</p>
        <Button asChild>
          <Link to="/contact" search={{ topic: "commercial" }}>Start a commercial inquiry <ArrowRight /></Link>
        </Button>
      </Block>
    </>
  );
}
export function StormContent() {
  return (
    <>
      <Block title="Ozone laundering for homes and businesses">
        <p>
          Water Energy’s Storm systems introduce ozone into wash water for residential and
          commercial applications. These products are separate from Ohzone’s announced Pro-O3
          system.
        </p>
      </Block>
      <div className="two-grid mb-8">
        {[
          {
            name: "Storm Deluxe",
            type: "Residential ozone laundry",
            url: "https://waterenergy.com/product/storm-deluxe/",
            copy: "A compact ozone laundry unit designed for home washing machines, connecting to the cold-water supply.",
            photo: stormDeluxeUnit,
            caption: "Water Energy Storm Deluxe. Manufacturer product image.",
          },
          {
            name: "Storm OPL Deluxe",
            type: "Commercial / on-premise laundry",
            url: "https://waterenergy.com/product/storm-opl-deluxe/",
            copy: "Designed for larger commercial washer applications and on-premise laundry environments.",
            photo: stormOplUnit,
            caption: "Water Energy Storm OPL Deluxe. Manufacturer product image.",
          },
        ].map((p) => (
          <article key={p.name} className="product-card">
            <GuidePhoto
              className="unit-photo"
              url={p.photo.url}
              alt={`${p.name} ozone laundry unit`}
              caption={p.caption}
            />
            <span className="product-label">{p.type}</span>
            <h3>{p.name}</h3>
            <p>{p.copy}</p>
            <p>
              Consult Water Energy for current compatibility, operating indicators, installation
              details, and specifications.
            </p>
            <External href={p.url}>Explore {p.name}</External>
          </article>
        ))}
      </div>
      <GuidePhoto
        url={stormOplInstallation.url}
        alt="Two Storm OPL Deluxe units wall-mounted above a commercial washer in a laundry facility"
        caption="Storm OPL Deluxe units wall-mounted above a commercial washer. Photograph of a Water Energy installation — not Ohzone’s facility or equipment."
      />
      <Block title="A resource, not a sales promise">
        <p>
          Ohzone does not manufacture these units. No product price, availability, guarantee, or
          sales relationship is claimed. Discuss the exact application and installation with Water
          Energy.
        </p>
        <External href="https://waterenergy.com/">Visit Water Energy</External>
      </Block>
    </>
  );
}
export function NewsContent() {
  return (
    <>
      <Block title="Residential Ozone-Assisted Laundering">
        <p>
          <strong>By Dave Heberle · OZONE NEWS · Volume 53, Number 6 · November 2025</strong>
        </p>
        <p>
          Dave explores how ozone-assisted laundering is evolving beyond commercial and
          institutional facilities and entering residential laundry. His article considers the
          technology’s development, compact home units, barriers to wider adoption, and how
          laundromats can introduce the concept to more households.
        </p>
      </Block>
      <Block title="A local perspective on a wider conversation">
        <p>
          The article examines how laundering has evolved, the adoption of ozone in commercial and
          institutional operations, and the emerging role of residential ozone systems. Community
          outreach is central to introducing the technology to a broader audience.
        </p>
      </Block>
      <Block title="Why home ozone hasn’t reached everyone">
        <p>
          Dave identifies awareness, education, limited promotion, memories of older equipment, and
          confusion about ozone as barriers to wider residential adoption. He suggests that
          laundromats can provide a familiar place for people to ask questions and see the
          technology in context.
        </p>
      </Block>
      <Block title="Turning interest into a conversation">
        <p>
          The article encourages demonstrations, community outreach, visits to ozone-equipped
          laundromats, collaboration with advocates, and conversations with manufacturers. Its focus
          is behavioral as well as technical: how people encounter a new idea and decide to explore
          it.
        </p>
      </Block>
      <ArticleReader />
      <Block title="Continue the conversation">
        <p>Explore Dave’s residential education initiative for the Erie community.</p>
        <Button asChild>
          <Link to="/residential-ozone">
            Ozone laundering in Erie <ArrowRight />
          </Link>
        </Button>
      </Block>
    </>
  );
}
export function ShelterContent() {
  const [copied, setCopied] = useState(false);
  const [shareError, setShareError] = useState(false);
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setShareError(false);
    } catch {
      setShareError(true);
    }
  }
  return (
    <>
      <Block title="A volunteer, no-cost community method by Dave Heberle">
        <p>
          Laundromat customers often discard bottles that still contain usable detergent. With owner
          and shelter approval, volunteers can collect acceptable detergent, prepare it for reuse,
          and deliver it to animal shelters at no charge.
        </p>
        <p>
          Shelters regularly wash bedding, blankets, towels, cloths, and other washable items.
          Rescuing detergent can reduce waste while helping with a recurring operating expense.
        </p>
      </Block>
      <div className="shelter-intro-photo">
        <GuidePhoto
          className="kabuka-photo"
          url={kabuka.url}
          alt="Kabuka, Dave Heberle’s Anatolian Shepherd"
          caption="Kabuka, Dave’s Anatolian Shepherd, rescued from and by The ANNA Shelter in Erie. Original photo from Dave’s guide; woodland background extended with AI."
        />
      </div>
      <Block title="Seven years of hands-on learning">
        <p>
          Dave’s guide grew out of {rescueGuide.trialYears} years of trials, observations, and
          practical work in Erie. It shows how a small routine at a cooperating laundromat can give
          usable detergent a second purpose.
        </p>
      </Block>
      <div className="impact-row">
        <div>
          <strong>220</strong>
          <span>Bottles delivered</span>
        </div>
        <div>
          <strong>1,050</strong>
          <span>Up to laundry loads</span>
        </div>
      </div>
      <p className="small-note mb-8">
        Historical result from Dave’s guide: 220 bottles of 10 fluid ounces each, collected in less
        than two months at one laundromat. Not a current cumulative total.
      </p>
      <Block title="Why a bottle that feels empty may still help">
        <p>
          Concentrated liquid detergent can cling to the bottle walls and spout. Once a discarded
          bottle stands upright, some of that detergent slowly drains to the bottom. The guide
          collects this usable remainder, subject to shelter approval.
        </p>
      </Block>
      <Block title="What you’ll need">
        <ul>
          <li>A cooperating owner, an organizer, and an approved receiving shelter.</li>
          <li>Clearly distinguished collection containers, a clear pitcher, and a spatula.</li>
          <li>Suitable cutting tools, handled carefully on a clean work surface.</li>
          <li>
            Clean, inspected, leakproof delivery bottles and sturdy open-topped carrying boxes.
          </li>
          <li>A clearly worded collection sign and gloves if desired.</li>
        </ul>
      </Block>
      <Block title="How the process works">
        <p>
          Actual photographs and practical steps from Dave’s “Rescuing Laundry Detergent for Animal
          Shelters” guide.
        </p>
      </Block>
      <RescueStepper steps={[
          {
            title: "Gather and drain",
            copy: "With the owner’s permission, stand discarded bottles upright so remaining detergent drains to the bottom overnight.",
            asset: collection,
            alt: "Discarded detergent bottles collected in a recycling bin",
          },
          {
            title: "Cut",
            copy: "The owner, attendant, or organizer carefully separates bottle bottoms from upper portions. Keep the work surface clean and handle tools cautiously.",
            asset: cut,
            alt: "Cut detergent bottle bottoms with collection tools",
          },
          {
            title: "Evaluate",
            copy: "Exclude dried, tacky, or empty residue. Assess small scrapable amounts carefully. Medium and larger usable amounts may be collected when they meet shelter requirements. Keep watery detergent out of the main shelter collection.",
            asset: cut,
            alt: "Bottle bottoms used to evaluate remaining detergent",
          },
          {
            title: "Collect",
            copy: "Pour or scrape acceptable detergent into the main collection bottle. Keep other products separate; never add bleach or other cleaning chemicals.",
            asset: collect,
            alt: "Transferring remaining detergent into a collection bottle",
          },
          {
            title: "Consolidate",
            copy: "When the main bottle is about three-quarters full, transfer it to a clear pitcher and inspect its consistency again.",
            asset: consolidate,
            alt: "Blue rescued detergent being poured into a clear pitcher",
          },
          {
            title: "Bottle",
            copy: "Transfer approved detergent into clean, inspected reusable bottles. Fill below the neck and securely close each leakproof top. Follow applicable repackaging and labeling requirements.",
            asset: bottle,
            alt: "Pouring rescued detergent from a pitcher into small delivery bottles",
          },
          {
            title: "Box and deliver",
            copy: "Arrange bottles in sturdy carrying boxes and deliver only to the shelter that approved the detergent. Agree on returning empty containers for reuse.",
            asset: delivery,
            alt: "Rescued detergent bottles arranged in carrying boxes for shelter delivery",
          },
        ]} />
      <DetergentChecker />
      <Block title="Make the collection easy to understand">
        <GuidePhoto
          url={rescueSign.url}
          alt="Laundry Detergent Rescue collection sign"
          caption="The actual collection sign from Dave’s guide."
        />
        <p>
          A short, friendly sign helps customers understand the program. Explain that usable
          detergent remaining in discarded bottles is collected for an approved local shelter.
        </p>
      </Block>
      <Block title="Give containers another purpose">
        <GuidePhoto
          url={containers.url}
          alt="Small reusable detergent bottles with removed manufacturer labels"
          caption="Reusable delivery containers shown in Dave’s guide."
        />
        <p>
          The guide uses small, leakproof 10-fluid-ounce containers that are often discarded at
          laundromats. Inspect and clean containers, identify the contents accurately, and check
          local labeling requirements before reuse.
        </p>
        <p>
          The guide discusses estimated loads per bottle, not a universal dosage. Follow the
          shelter’s requirements and the washer and detergent instructions for each load.
        </p>
      </Block>
      <Block title="A quick suitability check">
        <ul>
          {(
            [
              ["dried", "Dried or tacky residue"],
              ["empty", "Nothing available"],
              ["scrapable", "Small amount that can be scraped"],
              ["medium", "Medium usable amount"],
              ["large", "Larger usable amount"],
              ["watery", "Watery detergent"],
            ] satisfies [DetergentCondition, string][]
          ).map(([condition, label]) => (
            <li key={condition}>
              <strong>{label}:</strong>{" "}
              {classifyRescuedDetergent(condition) === "exclude"
                ? "Keep out of the main shelter collection."
                : classifyRescuedDetergent(condition) === "evaluate"
                  ? "Evaluate before collecting."
                  : "Collect only when accepted by the receiving shelter."}
            </li>
          ))}
        </ul>
      </Block>
      <Block title="Safety and suitability come first">
        <div className="notice">
          <p>
            <strong>Never mix detergent with bleach or other cleaning chemicals.</strong> Not every
            shelter accepts rescued detergent. Some require only dye-free or fragrance-free
            products.
          </p>
        </div>
        <ul>
          <li>Obtain permission from the laundromat owner and receiving shelter.</li>
          <li>Confirm the shelter’s detergent requirements before collecting or delivering.</li>
          <li>Make sure staff understand and approve the process.</li>
          <li>Use clean surfaces, clean containers, and careful handling of cutting tools.</li>
          <li>
            Check local rules for collecting, repackaging, labeling, and donating cleaning products.
          </li>
        </ul>
      </Block>
      <Block title="A small team can make a difference">
        <ul>
          <li>
            <strong>Owners and attendants:</strong> approve collection and help set aside suitable
            bottles.
          </li>
          <li>
            <strong>Volunteers:</strong> coordinate preparation and delivery.
          </li>
          <li>
            <strong>Shelters:</strong> specify their requirements and agree on container reuse where
            appropriate.
          </li>
        </ul>
      </Block>
      <Block title="Start in your community">
        <ol>
          <li>Find one cooperating laundromat and one interested shelter.</li>
          <li>Get approval from both and confirm detergent restrictions.</li>
          <li>Explain the process to staff and display a clear collection sign.</li>
          <li>Start small and track collection and delivery results.</li>
        </ol>
      </Block>
      <Block title="Help bring detergent rescuing to your community">
        <p>
          Whether you operate a laundromat, volunteer with a shelter, or care about reducing waste,
          contact Dave to discuss the initiative.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/contact" search={{ topic: "shelter" }}>
              <Mail /> Contact Dave
            </Link>
          </Button>
          <Button variant="outline" onClick={share}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Link copied" : "Share this initiative"}
          </Button>
        </div>
        {shareError && <p role="status">Copy this page’s address from your browser to share it.</p>}
      </Block>
    </>
  );
}
export function LocationContent() {
  return (
    <>
      <Block title="Ohzone Laundry">
        <OpenNow />
        <p>
          {business.street}
          <br />
          Erie, PA {business.postalCode}
          <br />
          United States
        </p>
        <External href={directionsUrl}>Get directions</External>
      </Block>
      <FacilityPhoto id="exterior" />
      <LocationMap />
      <LoadEstimator />
      <div className="two-grid mb-10">
        <Block title="Hours">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Clock size={18} />
            <span className="text-sm font-semibold">Open every day</span>
          </div>
          <dl className="grid gap-3">
            {business.hours.days.map((day) => (
              <div className="flex justify-between gap-4 text-sm" key={day}>
                <dt>{day}</dt>
                <dd className="font-semibold whitespace-nowrap">{business.hours.display}</dd>
              </div>
            ))}
          </dl>
          <p className="small-note mt-4">All hours are local Erie time.</p>
        </Block>
        <Block title="Contact us">
          <div className="grid gap-3">
            {business.phones.map((phone) => (
              <Button asChild variant="outline" key={phone.href}>
                <a href={phone.href}>
                  <Phone />
                  {phone.display}
                </a>
              </Button>
            ))}
            <Button asChild variant="outline">
              <a href={`mailto:${business.email}`}>
                <Mail />
                {business.email}
              </a>
            </Button>
          </div>
          <div className="notice">
            <p>Ozone technology coming soon to this location.</p>
          </div>
        </Block>
      </div>
      <FacilityPhoto id="lounge" />
      <Block title="Before your visit">
        <p>
          Visit us any day from 6:00 AM to 10:00 PM. Call either number above or email us if you have
          a question before your visit.
        </p>
        <p>
          Ohzone is a self-service laundromat with new Dexter X-Series washers and dryers. Bring
          traditional coins or use the DexterPay mobile app — select location #{business.dexterPayLocation}
          in the app.
        </p>
        <Button asChild variant="outline">
          <Link to="/equipment">
            Equipment & payment information <ArrowRight />
          </Link>
        </Button>
      </Block>
      <Block title="Pay with DexterPay">
        <p>
          Skip the coins. The DexterPay app lets you start and watch your machines from your phone —
          select location #{business.dexterPayLocation} for Ohzone Laundry. The poster below shows the
          four steps.
        </p>
        <DexterPayGuide />
      </Block>
      <Block title="Questions about the community initiative?">
        <p>
          For the animal-shelter detergent rescue initiative, contact Dave at{" "}
          <a className="text-primary underline" href={`mailto:${business.initiativeEmail}`}>
            {business.initiativeEmail}
          </a>
          .
        </p>
      </Block>
    </>
  );
}
export function PrivacyContent() {
  return (
    <>
      <Block title="About this website">
        <p>
          This website provides information about Ohzone Laundry, ozone-assisted laundering, and
          community initiatives. It does not offer customer accounts, online payment processing, or
          a donation portal.
        </p>
      </Block>
      <Block title="External resources">
        <p>
          Links to maps, equipment manufacturers, DexterPay, and other resources open services with
          their own privacy policies. If you contact Dave by email, your email service sends your
          message and contact details to him.
        </p>
        <p>
          If you use the contact form, Ohzone stores your name, email, optional phone number,
          inquiry topic, optional facility details, message, and submission time in Lovable Cloud
          to review your inquiry and respond. These submissions are not publicly accessible.
        </p>
      </Block>
      <Block title="Technical services">
        <p>
          The site’s hosting provider may process technical request information needed to deliver
          pages and maintain security. External font requests are sent to Google Fonts. Copying the
          initiative link uses your device’s clipboard only when you press the share button.
          The interactive location map requests street tiles from OpenStreetMap, which receives
          technical request information such as your IP address. Calculators and suitability checks
          run on your device without saving your answers.
        </p>
      </Block>
      <Block title="Policy review">
        <p>
          This notice describes the current informational website. Ohzone should review and approve
          the final privacy policy before publication, especially if analytics, forms, or other
          services are added.
        </p>
      </Block>
    </>
  );
}
