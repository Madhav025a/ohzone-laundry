import { absoluteAssetUrl } from "@/lib/asset-origin";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { checkDetergent } from "@/lib/interactive-tools";
import type { DetergentCondition } from "@/lib/rescue-guide";

export type RescueStep = { title: string; copy: string; asset: { url: string }; alt: string };
export function RescueStepper({ steps }: { steps: RescueStep[] }) {
  const [active, setActive] = useState(0);
  const step = steps[active];
  if (!step) return null;
  return <section className="interactive-tool" aria-label="Seven-step detergent rescue guide"><div className="step-nav">{steps.map((item, i) => <Button variant={i === active ? "default" : "outline"} key={item.title} aria-pressed={active === i} onClick={() => setActive(i)}>{i + 1}. {item.title}</Button>)}</div>
    <div className="rescue-active" key={active}><div role="status"><span className="eyebrow">STEP {active + 1} OF {steps.length}</span><h3>{step.title}</h3><p>{step.copy}</p></div><figure><img src={absoluteAssetUrl(step.asset.url)} alt={step.alt} loading="lazy" /><figcaption>Photograph from Dave Heberle’s detergent rescue guide.</figcaption></figure></div>
    <div className="step-controls"><Button size="icon" variant="outline" aria-label="Previous rescue step" title="Previous step" disabled={active === 0} onClick={() => setActive(active - 1)}><ArrowLeft /></Button><span>{active + 1} / {steps.length}</span><Button size="icon" variant="outline" aria-label="Next rescue step" title="Next step" disabled={active === steps.length - 1} onClick={() => setActive(active + 1)}><ArrowRight /></Button></div>
  </section>;
}
export function DetergentChecker() {
  const [condition, setCondition] = useState<DetergentCondition>("empty");
  const [owner, setOwner] = useState(false);
  const [shelter, setShelter] = useState(false);
  const [requirements, setRequirements] = useState(false);
  const [pure, setPure] = useState(false);
  const result = checkDetergent(condition, owner, shelter, requirements, pure);
  const messages = {
    unsafe: "Keep separate. Confirm this is detergent only, with no bleach or other cleaning chemicals. Unknown or mixed contents must not enter the collection.",
    exclude: "Keep out of the main shelter collection. This residue is not suitable under Dave’s guide.",
    permission: "Approval needed. Obtain owner and shelter permission and confirm fragrance, dye, and other restrictions before collecting.",
    evaluate: "Evaluate before collecting. Small scrapable amounts need careful assessment, even with approvals.",
    collect: "Candidate for collection, subject to final shelter acceptance. Use clean containers and follow local repackaging and labeling rules.",
  };
  return <section className="interactive-tool" aria-labelledby="checker-heading"><h2 id="checker-heading">Can this detergent be rescued?</h2><label className="tool-field"><span>What remains in the bottle?</span><select value={condition} onChange={(e) => setCondition(e.target.value as DetergentCondition)}><option value="empty">Nothing available</option><option value="dried">Dried or tacky residue</option><option value="watery">Watery detergent</option><option value="scrapable">Small scrapable amount</option><option value="medium">Medium usable amount</option><option value="large">Larger usable amount</option></select></label>
    <div className="checker-questions">{[
      { label: "Detergent only—no bleach, other chemicals, or unknown contents", checked: pure, set: setPure },
      { label: "The laundromat owner has given permission", checked: owner, set: setOwner },
      { label: "The receiving shelter has approved rescued detergent", checked: shelter, set: setShelter },
      { label: "Fragrance, dye, and other shelter restrictions are satisfied", checked: requirements, set: setRequirements },
    ].map((item) => <label key={item.label}><input type="checkbox" checked={item.checked} onChange={(e) => item.set(e.target.checked)} /><span>{item.label}</span></label>)}</div><div className="tool-result" role="status"><strong>{result === "collect" ? "Potentially suitable" : result === "evaluate" ? "Needs assessment" : result === "permission" ? "Approval needed" : "Do not collect yet"}</strong><span>{messages[result]}</span></div></section>;
}