import { absoluteAssetUrl } from "@/lib/asset-origin";
import dryersAisle from "@/assets/facility-dryers-aisle.webp.asset.json";
import dryersFolding from "@/assets/facility-dryers-folding.webp.asset.json";
import washersAisle from "@/assets/facility-washers-aisle.webp.asset.json";
import washersCorner from "@/assets/facility-washers-corner.webp.asset.json";
import lounge from "@/assets/facility-lounge.webp.asset.json";
import exterior from "@/assets/facility-exterior.webp.asset.json";

export const facilityPhotos = {
  dryersAisle: { url: absoluteAssetUrl(dryersAisle.url), alt: "Row of stacked Dexter dryers and folding tables inside the rebuilt Ohzone Laundry", caption: "Stacked Dexter dryers and folding area" },
  dryersFolding: { url: absoluteAssetUrl(dryersFolding.url), alt: "Stacked Dexter dryers beside a folding table, laundry cart and seating at Ohzone Laundry", caption: "Dryers, carts and folding tables" },
  washersAisle: { url: absoluteAssetUrl(washersAisle.url), alt: "Aisle between rows of new Dexter washers at Ohzone Laundry", caption: "Washer aisle with new Dexter washers" },
  washersCorner: { url: absoluteAssetUrl(washersCorner.url), alt: "Large-capacity Dexter washers in a bright corner of Ohzone Laundry", caption: "Large-capacity washers" },
  lounge: { url: absoluteAssetUrl(lounge.url), alt: "Seating, change machine, soap vending and restrooms at Ohzone Laundry", caption: "Seating, change machine and soap vending" },
  exterior: { url: absoluteAssetUrl(exterior.url), alt: "Outside of Ohzone Laundry on East Grandview Blvd with its green OZONE sign and entrance", caption: "Our entrance on East Grandview Blvd" },
};

type Key = keyof typeof facilityPhotos;

export function FacilityPhoto({ id, className = "" }: { id: Key; className?: string }) {
  const p = facilityPhotos[id];
  return (
    <figure className={`facility-photo ${className}`}>
      <img src={p.url} alt={p.alt} loading="lazy" />
      <figcaption>{p.caption} · photo of the rebuilt Ohzone facility</figcaption>
    </figure>
  );
}

export function FacilityGallery({ ids }: { ids: Key[] }) {
  return (
    <div className="facility-gallery">
      {ids.map((id) => {
        const p = facilityPhotos[id];
        return (
          <figure key={id} className="facility-tile">
            <img src={p.url} alt={p.alt} loading="lazy" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
