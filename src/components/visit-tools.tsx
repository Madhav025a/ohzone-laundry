import { useEffect, useState } from "react";
import { ArrowUp, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/ohzone";
import { laundryMinutes, openingStatus } from "@/lib/interactive-tools";

export function OpenNow() {
  const [status, setStatus] = useState<ReturnType<typeof openingStatus> | null>(null);
  useEffect(() => {
    const update = () => setStatus(openingStatus(new Date()));
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);
  const duration = status ? `${Math.floor(status.minutesUntilChange / 60)}h ${status.minutesUntilChange % 60}m` : "";
  return <span className="open-status" data-open={status?.isOpen}>
    <Clock size={14} />
    {status ? <><strong>{status.isOpen ? "Open now" : "Closed now"}</strong><span> · {status.isOpen ? "Closes" : "Opens"} in {duration}</span></> : <span>Daily · {business.hours.display}</span>}
  </span>;
}

export function NumericField({ label, value, onChange, min = 0, max = 1000, step = 1 }: { label: string; value: number; onChange: (value: number) => void; min?: number; max?: number; step?: number }) {
  return <label className="tool-field"><span>{label}</span><input type="number" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value))))} /></label>;
}

export function LoadEstimator() {
  const [size, setSize] = useState("standard");
  const [cycle, setCycle] = useState("normal");
  const [wash, setWash] = useState(30);
  const [dry, setDry] = useState(30);
  const [handling, setHandling] = useState(15);
  const [batches, setBatches] = useState(1);
  const total = laundryMinutes(wash, dry, handling, batches);
  return <section className="interactive-tool" aria-labelledby="load-heading">
    <div className="eyebrow">YOUR LAUNDRY DAY</div><h2 id="load-heading">Plan your laundry time</h2>
    <p className="small-note">Adjustable example only. Washer sizes and cycle durations at Ohzone are not yet confirmed. Queue time is not included; drying varies with fabric and load.</p>
    <div className="tool-fields">
      <label className="tool-field"><span>Washer size (planning category)</span><select value={size} onChange={(e) => { setSize(e.target.value); setDry(e.target.value === "large" ? 45 : 30); }}><option value="standard">Standard load</option><option value="large">Large / bulky load</option></select></label>
      <label className="tool-field"><span>Wash cycle (example)</span><select value={cycle} onChange={(e) => { setCycle(e.target.value); setWash(e.target.value === "extended" ? 45 : 30); }}><option value="normal">Normal</option><option value="extended">Extended</option></select></label>
      <NumericField label="Wash minutes per batch" value={wash} onChange={setWash} min={1} max={180} />
      <NumericField label="Dry minutes per batch" value={dry} onChange={setDry} max={180} />
      <NumericField label="Loading & folding minutes" value={handling} onChange={setHandling} max={120} />
      <NumericField label="Sequential batches" value={batches} onChange={setBatches} min={1} max={10} />
    </div>
    <div className="tool-result" role="status"><strong>{total} minutes</strong><span>Estimated visit · {wash * batches} washing + {dry * batches} drying + {handling} handling</span></div>
  </section>;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 600);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  if (!visible) return null;
  return <Button className="back-to-top" size="icon" aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}><ArrowUp /></Button>;
}