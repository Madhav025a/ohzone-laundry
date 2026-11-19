import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { directionsUrl } from "@/lib/ohzone";

export function LocationMap() {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let disposed = false;
    let map: import("leaflet").Map | undefined;
    void import("leaflet").then((L) => {
      if (disposed || !host.current) return;
      map = L.map(host.current, { scrollWheelZoom: false }).setView([42.1064197, -80.0324205], 16);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>', maxZoom: 19 }).addTo(map);
      L.circleMarker([42.1064197, -80.0324205], { radius: 9, className: "ohzone-map-pin" }).addTo(map).bindPopup("Ohzone Laundry · 1301 East Grandview Blvd").openPopup();
    }).catch(() => { if (!disposed) setFailed(true); });
    return () => { disposed = true; map?.remove(); };
  }, []);
  return <section className="location-map-section" aria-label="Ohzone location map">
    <div ref={host} className="location-map" role="region" aria-label="Zoomable street map of Ohzone Laundry" />
    {failed && <p role="status">The map could not load. Get directions below.</p>}
    <div className="map-footer"><span>1301 East Grandview Blvd · Erie, PA 16504</span><Button asChild variant="outline"><a href={directionsUrl} target="_blank" rel="noreferrer">Get directions ↗</a></Button></div>
  </section>;
}