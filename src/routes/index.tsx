import { absoluteAssetUrl } from "@/lib/asset-origin";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  WashingMachine,
  Smartphone,
  Droplets,
  Snowflake,
  Heart,
  MapPin,
  Sparkles,
  Check,
  Wind,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { OpenNow } from "@/components/visit-tools";
import { business, quickAnswers } from "@/lib/ohzone";
import { pageHead } from "@/lib/seo";
import laundryImage from "@/assets/laundry-reference.asset.json";
import dogImage from "@/assets/kabuka-woodland.asset.json";
import articlePage from "@/assets/ozone-news-page-20.asset.json";
import stormPhoto from "@/assets/storm-deluxe-product.asset.json";
import stormOplUnit from "@/assets/storm-opl-deluxe-unit.asset.json";
import kitchen70s from "@/assets/kitchen-1970s-microwave.webp.asset.json";
import heroInterior from "@/assets/hero-laundromat-interior.webp.asset.json";
import heroTowels from "@/assets/hero-fresh-towels.webp.asset.json";
import heroBubbles from "@/assets/hero-ozone-bubbles.webp.asset.json";
import heroFolding from "@/assets/hero-folding-corner.webp.asset.json";
import heroLake from "@/assets/hero-lake-erie.webp.asset.json";
import { facilityPhotos, FacilityGallery } from "@/components/facility-photos";
import { HeroSlider, type HeroSlide } from "@/components/hero-slider";

const heroSlides: HeroSlide[] = [
  {
    url: facilityPhotos.washersAisle.url,
    alt: facilityPhotos.washersAisle.alt,
    label: "Inside the rebuilt Ohzone Laundry",
  },
  {
    url: facilityPhotos.dryersAisle.url,
    alt: facilityPhotos.dryersAisle.alt,
    label: "Inside the rebuilt Ohzone Laundry",
  },
  {
    url: absoluteAssetUrl(heroInterior.url),
    alt: "Illustrative photo of a bright modern laundromat interior with a row of front-load washers",
    label: "Illustrative photo · not the Ohzone facility",
  },
  {
    url: absoluteAssetUrl(heroBubbles.url),
    alt: "Illustrative photo of oxygen bubbles rising through clear blue water",
    label: "Illustrative photo · oxygen in water",
  },
  {
    url: absoluteAssetUrl(heroFolding.url),
    alt: "Illustrative photo of a laundromat folding counter with a basket of clean laundry",
    label: "Illustrative photo · not the Ohzone facility",
  },
  {
    url: absoluteAssetUrl(heroTowels.url),
    alt: "Illustrative photo of a stack of freshly washed fluffy towels",
    label: "Illustrative photo",
  },
  {
    url: absoluteAssetUrl(heroLake.url),
    alt: "Illustrative photo of a calm Great Lakes shoreline at sunrise",
    label: "Illustrative photo · Lake Erie inspiration",
  },
];
export const Route = createFileRoute("/")({
  head: () => pageHead("/"),
  component: Home,
});
function Home() {
  return (
    <main>
      <section className="hero">
        <HeroSlider slides={heroSlides} />
        <div className="site-container hero-content">
          <div className="eyebrow">
            <span className="h-px w-7 bg-aqua" /> A FRESH NEW CHAPTER IN ERIE, PENNSYLVANIA
          </div>
          <h1>
            A fresher way to
            <br />
            do laundry
            <br />
            <span>A smarter way to clean</span>
          </h1>
          <p>
            Welcome to the new Ohzone Laundry. Modern Dexter machines and easy mobile payments —
            with ozone technology coming soon to your neighborhood laundromat.
          </p>
          <div className="hero-actions">
            <Button asChild variant="hero">
              <Link to="/location">
                Plan your visit <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="heroOutline">
              <Link to="/why-ozone">
                Discover ozone laundry <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="hero-foot">
            <Check size={13} /> Modern equipment <span className="mx-2">·</span> Convenient payments{" "}
            <span className="mx-2">·</span> Ozone coming soon
          </div>
        </div>
      </section>
      <section className="promise-strip">
        <div className="site-container promise-grid">
          <div className="promise">
            <WashingMachine />
            <div>
              <strong>New machines. A fresh start.</strong>
              <small>Upgraded Dexter X-Series washers & dryers</small>
            </div>
          </div>
          <div className="promise">
            <Smartphone />
            <div>
              <strong>Your laundry. Your way to pay.</strong>
              <small>Traditional coins or the DexterPay app</small>
            </div>
          </div>
          <div className="promise">
            <Leaf />
            <div>
              <strong>A little more mindful.</strong>
              <small>Ozone technology coming soon.</small>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="site-container split">
          <div>
            <div className="eyebrow">REBUILT. REFRESHED. READY FOR YOU.</div>
            <h2 className="section-heading">
              A new chapter
              <br />
              The same Erie spirit
            </h2>
            <p className="section-copy">
              A fresh start means more than new machines. After a fire destroyed our original
              facility, owner Dave Heberle rebuilt Ohzone Laundry with a renewed commitment to the
              community we call home.
            </p>
            <p className="section-copy">
              Today, new Dexter X-Series washers and dryers and convenient payment options make
              laundry day easier. Pro-O3 ozone technology is coming soon to this location.
            </p>
            <Link className="text-link" to="/about">
              Get to know the new Ohzone <ArrowRight size={16} />
            </Link>
          </div>
          <figure className="photo-frame">
            <img
              src={facilityPhotos.exterior.url}
              alt={facilityPhotos.exterior.alt}
              loading="lazy"
            />
            <div className="photo-note">
              <Sparkles size={19} className="text-primary" /> A fresh start for your laundry day.
            </div>
            <figcaption>
              The rebuilt Ohzone Laundry on East Grandview Blvd.
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="section section-muted">
        <div className="site-container">
          <div className="center-heading">
            <div className="eyebrow">MADE FOR YOUR LAUNDRY DAY</div>
            <h2 className="section-heading">Not your everyday laundromat</h2>
            <p className="section-copy">
              Thoughtfully upgraded, from the machines you use to the way you pay.
            </p>
          </div>
          <div className="features">
            {[
              {
                Icon: WashingMachine,
                title: "A new generation of washers",
                copy: "New Dexter X-Series washers bring modern controls and customizable cycle options to your laundry routine.",
              },
              {
                Icon: Wind,
                title: "Freshly upgraded dryers",
                copy: "Modern Dexter dryers complete the new equipment experience at our rebuilt laundromat.",
              },
              {
                Icon: Smartphone,
                title: "Pay the way that suits you",
                copy: "Bring your coins or use DexterPay on your smartphone. Convenient choices for a simpler laundry day.",
              },
            ].map(({ Icon, title, copy }) => (
              <article className="feature-card" key={title}>
                <div className="icon-well">
                  <Icon size={23} />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <FacilityGallery ids={["washersCorner", "dryersFolding", "lounge"]} />
          <p className="small-note text-center mt-3">Photos of our rebuilt Erie facility.</p>
          <div className="text-center mt-7">
            <Link className="text-link" to="/equipment">
              Explore our equipment & payments <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="site-container split">
          <figure className="photo-frame">
            <img
              src={absoluteAssetUrl(laundryImage.url)}
              alt="Illustrative stock photograph of freshly folded towels"
              loading="lazy"
            />
            <figcaption>Illustrative stock photography.</figcaption>
          </figure>
          <div>
            <div className="eyebrow">
              <Droplets size={15} /> THE OHZONE DIFFERENCE
            </div>
            <h2 className="section-heading">
              The difference
              <br />
              is in the water
            </h2>
            <p className="section-copy">
              A fresh approach starts with oxygen. Ozone technology, coming soon to Ohzone,
              introduces ozone into wash water to support the laundry process, with less reliance on
              heat and conventional chemicals.
            </p>
            <div className="ozone-list">
              <div className="ozone-item">
                <Snowflake />
                <div>
                  <h3>Cold water, new possibilities</h3>
                  <p>Ozone-assisted washing can reduce the need for heated wash water.</p>
                </div>
              </div>
              <div className="ozone-item">
                <Droplets />
                <div>
                  <h3>A more considered clean</h3>
                  <p>Help manage odors and reduce chemical use, depending on the wash program.</p>
                </div>
              </div>
              <div className="ozone-item">
                <Leaf />
                <div>
                  <h3>Mindful of fabrics — and the planet</h3>
                  <p>
                    Less hot water and fewer harsh chemicals can support fabric care and a smaller
                    environmental footprint.
                  </p>
                </div>
              </div>
            </div>
            <Link to="/why-ozone" className="text-link">
              A simple guide to ozone laundry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="supplier-band">
        <div className="site-container supplier-inner">
          <div className="flex gap-5 items-start">
            <div className="icon-well shrink-0">
              <Droplets />
            </div>
            <div>
              <h3>New chapter — ozone technology coming soon</h3>
              <p>
                Pro-O3 is the announced supplier for our new ozone laundry technology. Ozone
                technology is coming soon to this location.
              </p>
            </div>
          </div>
          <Button asChild variant="outline">
            <a href="https://pro-o3.com/" target="_blank" rel="noreferrer">
              Meet Pro-O3 <ArrowUpRight />
            </a>
          </Button>
        </div>
      </section>
      <section className="section section-muted">
        <div className="site-container">
          <div className="center-heading">
            <div className="eyebrow">BEYOND THE LAUNDROMAT</div>
            <h2 className="section-heading">A fresh idea, a wider impact</h2>
            <p className="section-copy">
              Explore how ozone-assisted laundering is finding its place in homes and businesses —
              and right here in Erie.
            </p>
          </div>
          <div className="two-grid">
            <article className="product-card">
              <figure className="home-product-photo unit-photo">
                <img
                  src={absoluteAssetUrl(stormPhoto.url)}
                  alt="Water Energy Storm Deluxe residential ozone laundry unit"
                  loading="lazy"
                />
                <figcaption>Storm Deluxe. Supplied product photo, shown for education only.</figcaption>
              </figure>
              <div className="product-label mt-6">AT HOME · WATER ENERGY STORM DELUXE</div>
              <h3>Rethink your home laundry</h3>
              <p>
                Compact residential systems introduce ozone into your washing machine’s incoming
                cold water. Dave’s local initiative helps Erie households discover what’s possible.
              </p>
              <Link to="/residential-ozone" className="text-link">
                Explore residential ozone <ArrowRight size={16} />
              </Link>
            </article>
            <article className="product-card">
              <figure className="home-product-photo unit-photo">
                <img
                  src={absoluteAssetUrl(stormOplUnit.url)}
                  alt="Water Energy Storm OPL Deluxe commercial ozone laundry unit"
                  loading="lazy"
                />
                <figcaption>
                  Storm OPL Deluxe. Manufacturer product image, shown for education only.
                </figcaption>
              </figure>
              <div className="product-label mt-6">AT WORK · WATER ENERGY STORM OPL DELUXE</div>
              <h3>A new approach at scale</h3>
              <p>
                Commercial ozone systems support larger laundry operations, where consistent wash
                processes, linen care, and operating efficiency matter.
              </p>
              <Link to="/commercial-ozone" className="text-link">
                Explore commercial ozone <ArrowRight size={16} />
              </Link>
            </article>
          </div>
          <p className="small-note text-center mt-6">
            Storm systems are Water Energy products, separate from Ohzone’s announced Pro-O3 system.
          </p>
          <div className="text-center">
            <Link to="/storm-systems" className="text-link">
              Meet the Water Energy Storm systems <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section article-band">
        <div className="site-container split">
          <div>
            <div className="eyebrow">IDEAS WORTH SHARING</div>
            <h2 className="section-heading">
              Introducing ozone technology
              <br />
              to the masses
            </h2>
            <p>
              From commercial facilities to the family laundry room, Dave Heberle explores the next
              chapter of ozone-assisted laundering — and how laundromats can help lead the
              conversation.
            </p>
            <Button asChild variant="heroOutline">
              <Link to="/ozone-news">
                Explore Dave’s article <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="article-meta">
            <Link to="/ozone-news" aria-label="Read Dave’s OZONE NEWS article">
              <img
                className="home-article-thumbnail"
                src={absoluteAssetUrl(articlePage.url)}
                alt="Opening page of Dave Heberle’s OZONE NEWS article"
                loading="lazy"
              />
            </Link>
            <strong>OZONE NEWS</strong>
            <span>Residential Ozone-Assisted Laundering</span>
            <span>By Dave Heberle</span>
            <span>Volume 53 · Number 6 · November 2025</span>
            <p className="mt-5">
              Pages 20–21 · © International Ozone Association.
              <br />
              Displayed with permission.
            </p>
          </div>
        </div>
      </section>
      <section className="section strategy-band">
        <div className="site-container split">
          <figure className="photo-frame photo-contain">
            <img
              src={absoluteAssetUrl(kitchen70s.url)}
              alt="Illustrative photo of a 1970s home kitchen with a wood-grain countertop microwave oven"
              loading="lazy"
            />
            <figcaption>Illustrative photo of a 1970s home kitchen microwave.</figcaption>
          </figure>
          <div>
            <div className="eyebrow">FROM DAVE’S WRITING</div>
            <h2 className="section-heading">
              Could ozone laundry
              <br />
              be the next microwave?
            </h2>
            <p className="section-copy">
              Microwaves were once baffling, bulky, and feared. It took decades to go from a
              750-pound commercial unit to a kitchen staple in most American homes. Dave Heberle
              tells that story — and asks whether residential ozone laundry can follow the same
              path, faster.
            </p>
            <div className="strategy-years" aria-hidden="true">
              <span>1945</span>
              <span>1947</span>
              <span>1967</span>
              <span>1986</span>
              <span>Now</span>
            </div>
            <p className="small-note">
              The full page walks through the microwave and ozone timelines, the barriers, and
              what could change things.
            </p>
            <Button asChild>
              <Link to="/residential-ozone-strategy">
                Read Dave’s microwave story <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section section-mint">
        <div className="site-container split">
          <div>
            <div className="eyebrow">
              <Heart size={14} /> CLEAN LAUNDRY. KINDER COMMUNITIES.
            </div>
            <h2 className="section-heading">
              A little leftover detergent
              <br />A lot of good for local animals
            </h2>
            <p className="section-copy">
              What’s left in a detergent bottle can make a real difference. Dave’s volunteer-led
              initiative rescues usable detergent and gives it a second purpose: helping animal
              shelters wash bedding, blankets, and towels.
            </p>
            <div className="impact-row">
              <div>
                <strong>{business.historicalRescue.bottles}</strong>
                <span>Bottles delivered</span>
              </div>
              <div>
                <strong>1,050</strong>
                <span>Up to laundry loads</span>
              </div>
            </div>
            <p className="small-note">
              Historical results documented in Dave’s guide — not a current program total.
            </p>
            <Link to="/animal-shelter-initiative" className="text-link">
              Meet the detergent rescue initiative <ArrowRight size={16} />
            </Link>
          </div>
          <figure className="photo-frame kabuka-photo">
            <img
              src={absoluteAssetUrl(dogImage.url)}
              alt="Kabuka, Dave Heberle’s Anatolian Shepherd, rescued through The ANNA Shelter"
              loading="lazy"
            />
            <figcaption>
              Kabuka, Dave’s Anatolian Shepherd, rescued through The ANNA Shelter in Erie.
              Original photo from his guide; woodland background extended with AI.
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="section" aria-labelledby="answers-heading">
        <div className="site-container">
          <div className="center-heading">
            <div className="eyebrow">GOOD TO KNOW</div>
            <h2 className="section-heading" id="answers-heading">
              Quick answers about Ohzone Laundry
            </h2>
          </div>
          <div className="answers-grid">
            {quickAnswers.map((item) => (
              <article className="feature-card answer-card" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
                <Link className="text-link" to={item.to}>
                  {item.linkLabel} <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="visit-band">
        <div className="site-container visit-inner">
          <div>
            <div className="eyebrow mb-3">
              <MapPin size={14} /> RIGHT HERE IN ERIE
            </div>
            <h2>Your next laundry day starts here</h2>
            <p>
              {business.street} · Erie, PA {business.postalCode}
            </p>
            <p>Open every day · {business.hours.display}</p>
            <OpenNow />
          </div>
          <Button asChild size="lg">
            <Link to="/location">
              Plan your visit <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
