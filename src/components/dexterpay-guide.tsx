import { absoluteAssetUrl } from "@/lib/asset-origin";
import { Download, MapPin, CreditCard, BellRing, ArrowUpRight } from "lucide-react";
import { business } from "@/lib/ohzone";
import poster from "@/assets/dexterpay-poster.webp.asset.json";

const steps = [
  { Icon: Download, title: "Download the app", copy: "Get DexterPay from the App Store or Google Play." },
  { Icon: MapPin, title: "Select our location", copy: "Choose your machine and cycle options." },
  { Icon: CreditCard, title: "Pay for your laundry", copy: "Use mobile pay right on your device." },
  { Icon: BellRing, title: "View progress", copy: "Receive cycle notifications as your load runs." },
];

export function DexterPayGuide() {
  return (
    <div className="dexterpay-guide">
      <div className="dexterpay-card">
        <div className="dexterpay-head">
          <span className="eyebrow">DEXTERPAY · LAUNDRY MADE EASY</span>
          <div className="dexterpay-location">
            <small>Location #</small>
            <strong>{business.dexterPayLocation}</strong>
          </div>
        </div>
        <ol className="dexterpay-steps">
          {steps.map(({ Icon, title, copy }, i) => (
            <li key={title}>
              <span className="dexterpay-num">{i + 1}</span>
              <div>
                <h3>
                  <Icon size={16} aria-hidden="true" /> {title}
                </h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="dexterpay-foot">
          Accepted in the app: Visa, Mastercard, Discover, Apple Pay and Google Pay.
        </p>
      </div>
      <figure className="dexterpay-poster">
        <a href={absoluteAssetUrl(poster.url)} target="_blank" rel="noreferrer" aria-label="Open the official DexterPay poster full size">
          <img src={absoluteAssetUrl(poster.url)} alt="Official DexterPay instruction poster for Ohzone Laundry, location 12513" loading="lazy" />
        </a>
        <figcaption>
          Official in-store poster · <a href={absoluteAssetUrl(poster.url)} target="_blank" rel="noreferrer">view full size <ArrowUpRight size={12} /></a>
        </figcaption>
      </figure>
    </div>
  );
}
