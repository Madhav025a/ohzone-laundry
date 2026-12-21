import { absoluteAssetUrl } from "@/lib/asset-origin";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Droplets, Wind, Zap, WashingMachine, Snowflake, Thermometer, Flame, FlaskConical, Sparkles, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { NumericField } from "@/components/visit-tools";
import { savingsEstimate } from "@/lib/interactive-tools";
import laundry from "@/assets/laundry-reference.asset.json";

const stages = [
  { title: "Oxygen from the air", copy: "The system draws on oxygen in the surrounding air.", Icon: Wind },
  { title: "Ozone generation", copy: "The generator converts some oxygen (O₂) into ozone (O₃).", Icon: Zap },
  { title: "Into the wash water", copy: "Ozone is introduced into flowing water using the system’s mixing equipment.", Icon: Droplets },
  { title: "The laundry cycle", copy: "Ozonated water enters the washer. Follow the system, machine, detergent, and fabric-care instructions.", Icon: WashingMachine },
];
export function OzoneSequence() {
  const [step, setStep] = useState(0);
  const current = stages[step];
  if (!current) return null;
  return <section className="interactive-tool" aria-label="How ozone works">
    <h2>From oxygen to wash water</h2>
    <div className="step-nav">{stages.map((stage, i) => <Button key={stage.title} variant={i === step ? "default" : "outline"} aria-pressed={i === step} onClick={() => setStep(i)}><stage.Icon /><span>{i + 1}. {stage.title}</span></Button>)}</div>
    <div className="ozone-stage" key={step} role="status"><current.Icon className="ozone-stage-icon" /><div><span className="eyebrow">STEP {step + 1} OF 4</span><h3>{current.title}</h3><p>{current.copy}</p></div></div>
    <div className="step-controls"><Button variant="outline" size="icon" aria-label="Previous ozone step" title="Previous step" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeft /></Button><span>{step + 1} / 4</span><Button variant="outline" size="icon" aria-label="Next ozone step" title="Next step" disabled={step === 3} onClick={() => setStep(step + 1)}><ArrowRight /></Button></div>
    <p className="small-note">Simplified educational sequence. Pro-O3 ozone technology is coming soon to Ohzone.</p>
  </section>;
}

export function WashComparison() {
  const [position, setPosition] = useState(50);
  return <section className="interactive-tool" aria-labelledby="comparison-heading">
    <h2 id="comparison-heading">Before & after: a change in approach</h2>
    <p className="small-note">Illustrative process comparison using the same stock towel photograph on both sides. Ozone doesn’t change how clothes look—the icons show what changes in the wash process instead.Not before/after test results or a claim that one wash cleans better. Ozone is coming soon to Ohzone.</p>
    <div className="wash-comparison" ref={(node) => { node?.style.setProperty("--comparison-position", `${position}%`); }}>
      <img src={absoluteAssetUrl(laundry.url)} alt="Illustrative stock photograph of folded towels; no measured cleaning comparison" loading="lazy" />
      <div className="comparison-after-layer" aria-hidden="true">
        <span className="comparison-tag after">After · ozone-assisted</span>
        {[12, 28, 46, 64, 82].map((left, i) => <span key={left} className="ozone-bubble" style={{ left: `${left}%`, animationDelay: `${i * 0.7}s` }} />)}
        <span className="comparison-badge after" style={{ top: "22%", right: "8%" }}><Snowflake />Cold water wash</span>
        <span className="comparison-badge after" style={{ top: "44%", right: "14%" }}><Leaf />Potentially less detergent</span>
        <span className="comparison-badge after" style={{ top: "66%", right: "6%" }}><Sparkles />Ozone oxidizes odor compounds</span>
      </div>
      <div className="comparison-before"><img src={absoluteAssetUrl(laundry.url)} alt="" loading="lazy" />
        <div className="comparison-before-layer" aria-hidden="true">
          <span className="comparison-tag before">Before · conventional</span>
          {[14, 34, 54].map((left, i) => <span key={left} className="steam-wisp" style={{ left: `${left}%`, animationDelay: `${i * 0.9}s` }} />)}
          <span className="comparison-badge before" style={{ top: "22%", left: "8%" }}><Flame />Heated water</span>
          <span className="comparison-badge before" style={{ top: "44%", left: "14%" }}><FlaskConical />Full detergent dose</span>
          <span className="comparison-badge before" style={{ top: "66%", left: "6%" }}><Thermometer />More energy to heat</span>
        </div>
      </div>
      <div className="comparison-divider" aria-hidden="true">↔</div>
      <Slider className="comparison-drag" aria-label="Before and after comparison" min={0} max={100} step={1} value={[position]} onValueChange={(values) => setPosition(values[0] ?? 50)} />
    </div>
    <div className="comparison-legend"><div><Thermometer /><strong>Before: conventional approach</strong><span>Heated water and detergent according to the wash program</span></div><div><Snowflake /><strong>After: ozone-assisted approach</strong><span>Potentially less heated water and detergent, depending on the program</span></div></div>
  </section>;
}

export function SavingsCalculator() {
  const [loads, setLoads] = useState(5);
  const [water, setWater] = useState(10);
  const [detergent, setDetergent] = useState(1);
  const [waterReduction, setWaterReduction] = useState(0);
  const [detergentReduction, setDetergentReduction] = useState(0);
  const result = savingsEstimate(loads, water, detergent, waterReduction, detergentReduction);
  return <section className="interactive-tool" aria-labelledby="savings-heading"><div className="eyebrow">EXPLORE YOUR ASSUMPTIONS</div><h2 id="savings-heading">Hot-water & detergent savings</h2>
    <p className="small-note">Hypothetical estimates, not measured Ohzone or Storm savings. Starting usage values are editable examples; reduction rates start at zero. Use manufacturer-supported figures for your system. This estimates hot-water use, not total water or dollar savings.</p>
    <div className="tool-fields"><NumericField label="Loads per week" value={loads} onChange={setLoads} max={100} /><NumericField label="Baseline hot water (gal/load)" value={water} onChange={setWater} max={100} step={0.5} /><NumericField label="Baseline detergent (fl oz/load)" value={detergent} onChange={setDetergent} max={20} step={0.1} /><NumericField label="Assumed hot-water reduction (%)" value={waterReduction} onChange={setWaterReduction} max={100} /><NumericField label="Assumed detergent reduction (%)" value={detergentReduction} onChange={setDetergentReduction} max={100} /></div>
    <div className="tool-result" role="status"><strong>{result.water.toFixed(1)} gal hot water · {result.detergent.toFixed(1)} fl oz detergent</strong><span>Potential weekly reduction under your assumptions</span><span>{(result.water * 52).toFixed(1)} gal · {(result.detergent * 52).toFixed(1)} fl oz per 52 weeks</span></div>
    <p className="small-note">Do not reduce detergent solely on this estimate. Follow manufacturer guidance and fabric-care requirements.</p>
  </section>;
}